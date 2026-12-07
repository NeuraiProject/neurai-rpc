const { createDepinNodeRouter, getDepinRequest, DEPIN_REMOTE_METHODS, stringifyRpcJson, parseRpcJson } = require('../dist/index.cjs');
const crypto = require('node:crypto');
const id = (n) => ({ protocol: 6, network: 'aa'.repeat(32), pool_pubkey: n.repeat(66), pool_root: '&POOL', instance_id: n.repeat(64) });
const params = (identity) => [
  {
    ...identity,
    membership_revision: 'cc'.repeat(32),
    request_id: 'dd'.repeat(32),
    timestamp_ms: 123,
    token: '&POOL',
    address: 'identity',
    challenge: 'ee'.repeat(32),
    signature: 'signature',
    args: { cursor: { after_seq: 9007199254740993n } },
  },
];
test('catalog includes sequence reads and excludes removed signers', () => {
  expect(DEPIN_REMOTE_METHODS).toContain('depinreceiveseq');
  expect(DEPIN_REMOTE_METHODS).not.toContain('depinsignrpc');
});
test('request shape requires exactly one RPC 6 object, without rewriting it', () => {
  const p = params(id('1'));
  expect(getDepinRequest(p)).toBe(p[0]);
  expect(getDepinRequest({ request: p[0] })).toBe(p[0]);
  for (const bad of [[], [p[0], p[0]], [{ protocol: 2 }], [{ protocol: 5 }], { address: 'x', args: [] }, { request: p[0], extra: 1 }])
    expect(() => getDepinRequest(bad)).toThrow();
  expect(stringifyRpcJson(p)).toContain('9007199254740993');
  expect(parseRpcJson(stringifyRpcJson(p))[0].args.cursor.after_seq).toBe('9007199254740993');
});
test('routes to exact pool identity, never broadcasts private requests or retries writes', async () => {
  const a = { rpc: jest.fn(async () => id('1')) },
    b = { rpc: jest.fn(async () => id('2')) };
  const route = createDepinNodeRouter(
    () => [a, b],
    () => crypto.randomBytes(32).toString('hex'),
  );
  const p = params(id('2'));
  expect(await route('depinsubmitmsg', p)).toBe(b);
  for (const node of [a, b]) expect(node.rpc.mock.calls.every(([m]) => m === 'depingetmsginfo')).toBe(true);
  const calls = a.rpc.mock.calls.length + b.rpc.mock.calls.length;
  expect(await route('depinreceiveseq', p)).toBe(b);
  expect(a.rpc.mock.calls.length + b.rpc.mock.calls.length).toBe(calls);
  await expect(route('depinsubmitmsg', params(id('3')))).rejects.toMatchObject({ data: { depin_error: 'service_mismatch' } });
  expect(a.rpc.mock.calls.length + b.rpc.mock.calls.length).toBe(calls);
});
test('concurrent discovery coalesces, and unavailable matching pool cannot fall back', async () => {
  let active = [];
  const a = { rpc: jest.fn(async () => id('1')) };
  active = [a];
  const route = createDepinNodeRouter(
    () => active,
    () => crypto.randomBytes(32).toString('hex'),
  );
  await Promise.all(Array.from({ length: 20 }, () => route('depinreceiveseq', params(id('1')))));
  expect(a.rpc).toHaveBeenCalledTimes(1);
  active = [];
  await expect(route('depinclearmsg', params(id('1')))).rejects.toThrow('No healthy');
});

// --- Protocol 7 (PQ mode) ---------------------------------------------------
const { isDepinSealedRequest, DEPIN_RPC_PROTOCOLS } = require('../dist/index.cjs');
const pq = (n) => ({
  protocol: 7,
  network: 'aa'.repeat(32),
  pool_address: 'tpq1' + n.repeat(20),
  pool_root: '&POOL',
  instance_id: n.repeat(64),
  transport_key_id: n.repeat(64),
});
const publicPQ = (identity) => [
  {
    protocol: 7,
    network: identity.network,
    pool_address: identity.pool_address,
    pool_root: identity.pool_root,
    instance_id: identity.instance_id,
    outer_hash: '00'.repeat(32),
    membership_revision: 'cc'.repeat(32),
    request_id: 'dd'.repeat(32),
    timestamp_ms: 123,
    token: '&POOL',
    address: '',
    challenge: '',
    signature: '',
    args: { addresses: ['tpq1x'] },
  },
];
const sealedPQ = (identity) => [
  {
    protocol: 7,
    network: identity.network,
    pool_address: identity.pool_address,
    instance_id: identity.instance_id,
    transport_key_id: identity.transport_key_id,
    kem_ct: 'ab'.repeat(1088),
    sealed: 'cd'.repeat(64),
  },
];
/** A node that serves protocol 7 only, as a PQ pool answers through getRPC. */
const pqNode = (identity) => ({
  rpc: jest.fn(async (method, [request]) => {
    if (request.protocol !== 7)
      throw {
        error: { code: -8, message: 'DePIN unsupported_protocol', data: { depin_error: 'unsupported_protocol', expected_protocol: 7, mode: 'pq' } },
      };
    return identity;
  }),
});
test('protocol 7: public and sealed requests are accepted unchanged; other protocols are not', () => {
  expect(DEPIN_RPC_PROTOCOLS).toEqual([6, 7]);
  expect(DEPIN_REMOTE_METHODS).toContain('depingetkemkeys');
  const open = publicPQ(pq('1')),
    sealed = sealedPQ(pq('1'));
  expect(getDepinRequest(open)).toBe(open[0]);
  expect(getDepinRequest({ request: sealed[0] })).toBe(sealed[0]);
  expect(isDepinSealedRequest(sealed[0])).toBe(true);
  expect(isDepinSealedRequest(open[0])).toBe(false);
  expect(getDepinRequest([{ protocol: 7, request_id: 'dd'.repeat(32), timestamp_ms: 1 }]).protocol).toBe(7);
  for (const bad of [[{ protocol: 8 }], [{ protocol: '7' }], [{ protocol: 5 }]]) {
    expect(() => getDepinRequest(bad)).toThrow();
    try {
      getDepinRequest(bad);
    } catch (e) {
      expect(e.data).toMatchObject({ depin_error: 'unsupported_protocol', accepted_protocols: [6, 7] });
    }
  }
  const lossless = { isLosslessNumber: true, value: '7', toString: () => '7' };
  expect(getDepinRequest([{ ...open[0], protocol: lossless }])).toBeTruthy();
});
test('classic and PQ pools behind one router: each request reaches its own pool only', async () => {
  const classic = { rpc: jest.fn(async () => id('1')) };
  const post = pqNode(pq('2'));
  const route = createDepinNodeRouter(
    () => [classic, post],
    () => crypto.randomBytes(32).toString('hex'),
  );
  expect(await route('depinsubmitmsg', sealedPQ(pq('2')))).toBe(post);
  expect(await route('depingetkemkeys', publicPQ(pq('2')))).toBe(post);
  expect(await route('depinsubmitmsg', params(id('1')))).toBe(classic);
  // Discovery only: no request is forwarded by the router itself
  for (const node of [classic, post]) expect(node.rpc.mock.calls.every(([m]) => m === 'depingetmsginfo')).toBe(true);
  // A sealed request for another transport key, pool or instance has no destination
  for (const other of [
    { ...pq('2'), transport_key_id: '9'.repeat(64) },
    { ...pq('2'), pool_address: 'tpq1other' },
    { ...pq('2'), instance_id: '9'.repeat(64) },
  ])
    await expect(route('depinsubmitmsg', sealedPQ(other))).rejects.toMatchObject({
      data: { depin_error: 'service_mismatch', expected_protocol: 7 },
    });
  // The same pool fields under the other protocol do not match
  await expect(route('depinsubmitmsg', params({ ...id('2'), protocol: 6 }))).rejects.toMatchObject({ data: { depin_error: 'service_mismatch' } });
  // Bootstraps go to a node that serves their protocol
  expect(await route('depingetmsginfo', [{ protocol: 7, request_id: 'dd'.repeat(32), timestamp_ms: 1 }])).toBe(post);
  expect(await route('depingetmsginfo', [{ protocol: 6, request_id: 'dd'.repeat(32), timestamp_ms: 1 }])).toBe(classic);
});
test('a first bootstrap of protocol 7 discovers the nodes before choosing', async () => {
  const classic = { rpc: jest.fn(async () => id('1')) };
  const post = pqNode(pq('3'));
  const route = createDepinNodeRouter(
    () => [classic, post],
    () => crypto.randomBytes(32).toString('hex'),
  );
  expect(await route('depingetmsginfo', [{ protocol: 7, request_id: 'dd'.repeat(32), timestamp_ms: 1 }])).toBe(post);
  expect(post.rpc.mock.calls.map(([, [r]]) => r.protocol)).toEqual([6, 7]);
});
