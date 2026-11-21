import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const consumer = mkdtempSync(join(tmpdir(), 'neurai-rpc-package-'));
try {
  const run = (command, args, cwd) => execFileSync(command, args, { cwd, encoding: 'utf8' });
  const packed = JSON.parse(run('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', consumer], root));
  const { filename } = Object.values(packed)[0];
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ private: true }));
  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', join(consumer, filename)], consumer);
  const probe = `
    const request = { protocol: 6, request_id: 'ab'.repeat(32), timestamp_ms: 100 };
    if (api.getDepinRequest({request}) !== request) throw Error('named parameters');
    if (!api.methods.depinopenmsg || api.isDepinRemoteMethod('depinopenmsg')) throw Error('local wallet method');
    const target = { ...request, network:'aa'.repeat(32), pool_root:'&POOL', pool_pubkey:'02'+'11'.repeat(32), instance_id:'bb'.repeat(32) };
    const pool = { rpc: async () => target };
    const router = api.createDepinNodeRouter(() => [pool], () => request.request_id);
    if (await router('depinsubmitmsg', [target]) !== pool) throw Error('routing failed');
  `;
  for (const [file, load] of [['gate.mjs', "import * as api from '@neuraiproject/neurai-rpc';"],
                              ['gate.cjs', "const api = require('@neuraiproject/neurai-rpc');"]]) {
    writeFileSync(join(consumer, file), load + '\n(async () => {' + probe + '})().catch(e => { console.error(e); process.exitCode=1; });');
    run(process.execPath, [file], consumer);
  }
  for (const suffix of ['mts', 'cts']) {
    writeFileSync(join(consumer, 'types.' + suffix), "import { DEPIN_RPC_PROTOCOL, type DepinBootstrapRequest } from '@neuraiproject/neurai-rpc';\nconst req: DepinBootstrapRequest = { protocol: DEPIN_RPC_PROTOCOL, request_id: 'id', timestamp_ms: 1 };\n");
  }
  run(process.execPath, [join(root, 'node_modules/typescript/bin/tsc'), '--noEmit', '--strict', '--module', 'NodeNext', '--target', 'ES2022', 'types.mts', 'types.cts'], consumer);
  assert.equal(JSON.parse(readFileSync(join(consumer, 'node_modules/@neuraiproject/neurai-rpc/package.json'))).version, JSON.parse(readFileSync(join(root,'package.json'))).version);
  console.log('Installed RPC tarball passed ESM, CommonJS, types and protocol 6 routing.');
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
