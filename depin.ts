/** Transport types only. Build and verify signatures with neurai-depin-msg.
 *
 * A pool serves one of two protocols: 6 (classic mode, secp256k1 envelopes) or
 * 7 (PQ mode, ML-KEM-768; Neurai doc/depin-pq-mode.md). In protocol 7, public
 * requests travel in clear and authenticated ones travel sealed to the pool
 * transport key: the outer object shows only the pool, its instance and its key.
 */
export const DEPIN_RPC_PROTOCOL = 6 as const;
export const DEPIN_RPC_PROTOCOL_PQ = 7 as const;
export const DEPIN_RPC_PROTOCOLS = Object.freeze([DEPIN_RPC_PROTOCOL, DEPIN_RPC_PROTOCOL_PQ] as const);
export type DepinRpcProtocol = (typeof DEPIN_RPC_PROTOCOLS)[number];
export type DepinMode = 'classic' | 'pq';
export const DEPIN_REMOTE_METHODS = Object.freeze([
  'depingetmsginfo',
  'depinpoolstats',
  'depinmcpstatus',
  'depinchallenge',
  'depinreceivemsg',
  'depinreceiveseq',
  'depinlistsections',
  'depinclearmsg',
  'depinsubmitmsg',
  'depingetancestorrecipients',
  'depingetkemkeys', // protocol 7 only: the registered ML-KEM-768 keys of up to 50 addresses
] as const);
export type DepinRemoteMethod = (typeof DEPIN_REMOTE_METHODS)[number];
export interface DepinBootstrapRequest {
  protocol: DepinRpcProtocol;
  request_id: string;
  timestamp_ms: number | bigint;
}
export interface DepinSequenceCursor {
  version: 1;
  stream_id: string;
  after_seq: number | bigint;
  scope: string;
  address: string;
  from_timestamp: number | bigint;
}
interface DepinRequestCommon {
  request_id: string;
  timestamp_ms: number | bigint;
  network: string;
  pool_root: string;
  instance_id: string;
  membership_revision: string;
  token: string;
  address: string;
  challenge: string;
  args: Record<string, unknown>;
  signature: string;
}
/** Protocol 6 (classic mode). */
export interface DepinRpcRequest extends DepinRequestCommon {
  protocol: 6;
  pool_pubkey: string;
}
/** Protocol 7: a public request in clear, or the inner object of a sealed one. */
export interface DepinRpcRequestPQ extends DepinRequestCommon {
  protocol: 7;
  pool_address: string;
  outer_hash: string;
}
/** Protocol 7 authenticated request, sealed to the pool transport key. */
export interface DepinSealedRequest {
  protocol: 7;
  network: string;
  pool_address: string;
  instance_id: string;
  transport_key_id: string;
  kem_ct: string;
  sealed: string;
}
export type DepinAnyRequest = DepinBootstrapRequest | DepinRpcRequest | DepinRpcRequestPQ | DepinSealedRequest;
export type DepinRpcParams = [DepinAnyRequest] | { request: DepinAnyRequest };
interface DepinResponseCommon {
  network: string;
  pool_root: string;
  instance_id: string;
  membership_revision: string;
  membership_height: number;
  membership_blockhash: string;
  request_hash: string;
  body_kind: 0 | 1;
  body?: string;
  encrypted?: string;
  poolsig: string;
}
export interface DepinRpcResponse extends DepinResponseCommon {
  protocol: 6;
  pool_pubkey: string;
}
export interface DepinRpcResponsePQ extends DepinResponseCommon {
  protocol: 7;
  pool_address: string;
  transport_key_id: string;
  outer_hash: string;
}
export function isDepinRemoteMethod(method: string): method is DepinRemoteMethod {
  return (DEPIN_REMOTE_METHODS as readonly string[]).includes(method);
}

/** 6 or 7 from a JSON number, or from a LosslessNumber of an HTTP service; null otherwise. */
function protocolOf(value: any): DepinRpcProtocol | null {
  for (const protocol of DEPIN_RPC_PROTOCOLS) {
    if (value === protocol) return protocol;
    if (
      value?.isLosslessNumber === true &&
      value.value === String(protocol) &&
      typeof value.toString === 'function' &&
      value.toString() === String(protocol)
    )
      return protocol;
  }
  return null;
}

/** Keep every signed byte intact. The node performs canonical validation. */
export function getDepinRequest(params: unknown): DepinAnyRequest {
  const request =
    Array.isArray(params) && params.length === 1
      ? params[0]
      : params && typeof params === 'object' && Object.keys(params).length === 1
        ? (params as any).request
        : null;
  if (!request || typeof request !== 'object' || Array.isArray(request) || protocolOf(request.protocol) === null) {
    throw Object.assign(new Error('DePIN protocol 6 or 7 requires one request object'), {
      code: -8,
      data: { depin_error: 'unsupported_protocol', expected_protocol: DEPIN_RPC_PROTOCOL, accepted_protocols: [...DEPIN_RPC_PROTOCOLS] },
    });
  }
  return request;
}

/** Whether a request is the outer object of a sealed protocol 7 request. */
export function isDepinSealedRequest(request: unknown): request is DepinSealedRequest {
  return !!request && typeof request === 'object' && protocolOf((request as any).protocol) === 7 && 'sealed' in (request as any);
}

/** Pool identity of a discovered node, as its descriptor gives it. */
export interface DepinPoolIdentity {
  protocol: DepinRpcProtocol;
  network: string;
  pool_root: string;
  instance_id: string;
  pool_pubkey?: string;
  pool_address?: string;
  transport_key_id?: string;
}

/** The identity fields a request names, and so the ones its node must match. */
function targetKeys(request: DepinAnyRequest): (keyof DepinPoolIdentity)[] {
  if (protocolOf(request.protocol) === DEPIN_RPC_PROTOCOL) return ['network', 'pool_pubkey', 'pool_root', 'instance_id'];
  // The sealed outer object hides the root: the transport key names the pool too
  if (isDepinSealedRequest(request)) return ['network', 'pool_address', 'instance_id', 'transport_key_id'];
  return ['network', 'pool_address', 'pool_root', 'instance_id'];
}

/** The identity a descriptor gives, or null. */
function identityOf(reply: any): DepinPoolIdentity | null {
  if (typeof reply?.network !== 'string' || typeof reply.pool_root !== 'string' || typeof reply.instance_id !== 'string') return null;
  const common = { network: reply.network, pool_root: reply.pool_root, instance_id: reply.instance_id };
  if (reply.protocol === DEPIN_RPC_PROTOCOL && typeof reply.pool_pubkey === 'string')
    return { protocol: DEPIN_RPC_PROTOCOL, ...common, pool_pubkey: reply.pool_pubkey };
  if (reply.protocol === DEPIN_RPC_PROTOCOL_PQ && typeof reply.pool_address === 'string' && typeof reply.transport_key_id === 'string')
    return { protocol: DEPIN_RPC_PROTOCOL_PQ, ...common, pool_address: reply.pool_address, transport_key_id: reply.transport_key_id };
  return null;
}

type RpcNode = { rpc: (method: string, params: any) => Promise<any> };
/** Route signed requests to their exact pool/instance, with no request rewriting.
 * Discovery is advisory routing metadata; the client verifies the final reply.
 * A node is discovered with protocol 6 and, if it answers that it serves 7,
 * with protocol 7, so classic and PQ pools can sit behind the same proxy.
 * No private request is broadcast and no write is retried by this router.
 */
export function createDepinNodeRouter<T extends RpcNode>(healthyNodes: () => T[], randomId: () => string) {
  const identities = new WeakMap<T, DepinPoolIdentity>();
  const pending = new WeakMap<T, Promise<void>>();
  const discoveredAt = new WeakMap<T, number>();
  const describe = (node: T, protocol: DepinRpcProtocol) =>
    node.rpc('depingetmsginfo', [{ protocol, request_id: randomId(), timestamp_ms: Date.now() }]);
  async function discover(node: T) {
    let promise = pending.get(node);
    if (!promise && Date.now() - (discoveredAt.get(node) ?? 0) < 1000) return;
    if (!promise) {
      discoveredAt.set(node, Date.now());
      promise = (async () => {
        let reply: any;
        try {
          reply = await describe(node, DEPIN_RPC_PROTOCOL);
        } catch (e: any) {
          // A PQ pool names the protocol it serves; the unsigned hint is enough to route
          const data = e?.error?.data ?? e?.data;
          if (data?.depin_error !== 'unsupported_protocol' || data?.expected_protocol !== DEPIN_RPC_PROTOCOL_PQ) throw e;
          reply = await describe(node, DEPIN_RPC_PROTOCOL_PQ);
        }
        const identity = identityOf(reply);
        if (!identity) throw new Error('Node has no RPC 6 or RPC 7 pool identity');
        identities.set(node, identity);
      })().finally(() => pending.delete(node));
      pending.set(node, promise);
    }
    await promise;
  }
  const discoverAll = (nodes: T[]) => Promise.all(nodes.map((node) => discover(node).catch(() => identities.delete(node))));
  return async function route(method: string, params: unknown): Promise<T> {
    const request = getDepinRequest(params);
    const protocol = protocolOf(request.protocol) as DepinRpcProtocol;
    const nodes = healthyNodes();
    if (!nodes.length) throw new Error('No healthy RPC node');
    if (method === 'depingetmsginfo') {
      // A bootstrap names no pool: the first node that serves its protocol
      const serving = () => nodes.find((node) => identities.get(node)?.protocol === protocol);
      if (!serving()) await discoverAll(nodes);
      return serving() ?? nodes[0];
    }
    const keys = targetKeys(request);
    const matches = (node: T) => {
      const identity = identities.get(node);
      return !!identity && identity.protocol === protocol && keys.every((key) => identity[key] === (request as any)[key]);
    };
    let found = nodes.find(matches);
    if (found) return found;
    // One discovery per healthy node, coalesced across concurrent requests.
    await discoverAll(nodes);
    found = nodes.find(matches);
    if (!found)
      throw Object.assign(new Error('DePIN service_mismatch: target pool or instance is unavailable; refresh bootstrap'), {
        code: -32600,
        data: { depin_error: 'service_mismatch', expected_protocol: protocol },
      });
    return found;
  };
}
