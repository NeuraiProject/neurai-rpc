## 0.12.0

Method catalog synced with the `help` output of Neurai 0.9.0 Positronic (`d5dbe01`). The client, the DePIN transport and the genesis constants are unchanged.

- Removed from `methods`: `getprivacypoolinfo` and `getprivacypoolupdates`. Positronic nodes no longer serve the C7 pool reads. Earlier nodes still do: call them by name, `rpc("getprivacypoolupdates", [...])`.
- New public reads: `getseldonstate` (Seldon v1 pool) and `getblockdeltas`.
- New wallet methods for Seldon v1 private payments: `getnewprivateaddress`, `getprivatebalance`, `getprivatepayment`, `listprivatetransactions`, `privatedeposit`, `privatesend`, `privatewithdraw`, `rescanprivatewallet`, `restoreprivateaccounts` and `retryprivatepayment`. They use the keys and the history of the node's own wallet, so they do not belong in a proxy whitelist.
- 118 entries refreshed, the `depin*` ones included. Among them:
  - `createrawtransaction`: tagging burns 0.2 XNA per address and untagging burns nothing. It said 0.1 for both.
  - `checkaddresstag` tells whether an address qualifies for a tag, also through a sub-qualifier. `listtagsforaddress` and `listaddressesfortag` list direct assignments.
  - `getblockchaininfo` reports the `positronic` schedule: whether each rule has a height, and whether it is active.

## 0.11.0

DePIN PQ mode (Neurai `doc/depin-pq-mode.md`). The transport accepts RPC protocol 6 (classic mode) and 7 (PQ mode); a pool serves one of them.

- `getDepinRequest` accepts protocol 7 request objects: public ones in clear and the outer object of sealed ones. Its rejection lists `accepted_protocols: [6, 7]`.
- New method `depingetkemkeys` in `DEPIN_REMOTE_METHODS`. New types `DepinRpcRequestPQ`, `DepinSealedRequest`, `DepinRpcResponsePQ`, `DepinPoolIdentity`, and `isDepinSealedRequest`.
- `createDepinNodeRouter` discovers PQ pools (protocol 6, then 7 when the node names it) and routes by `pool_pubkey` (6) or `pool_address` and `transport_key_id` (7). A bootstrap goes to the first node that serves its protocol.
- Catalog synced with the node: `depingetkemkeys`, `depinkeminfo`, `depinpublishkemkey`, `getpubkey` (`kem_keys`, strict PQ addresses), `depinsignrpc` and `depinpoolpkey` (PQ mode).

## 0.10.0

DePIN transport now requires RPC protocol 6. Upgrade the messaging client to 5.x and the proxy together. Signed requests target a single pool instance. Clients must verify format-3 envelopes using their network and message or transport context.

# 0.9.1

- Testnet reset of 2026-11-05: `TESTNET_GENESIS_HASH` is now `000000c710413a4265a996d30c86043aedef6a563900f1bc43fea61d5b2dc77d`, so `assertRpcGenesis(rpc, TESTNET_GENESIS_HASH)` rejects a node of the previous testnet. The client and the method catalog are unchanged.

# 0.9.0

- Follow the node's RBF removal (no-RBF sequence rule): drop `bumpfee` from the method catalog, drop the `replaceable` argument from `sendtoaddress` / `sendfromaddress` / `sendmany` and the `bip125-replaceable` field from `gettransaction` / `listtransactions` / `listsinceblock`, and document the allowed `createrawtransaction` sequences.
- Sync `docs.json` with the `help` output of a node built from Neurai `c665ba3`. New methods in the catalog: NIP-048 reward plans (`getdistributionplan`, `getdistributionproof`, `getdistributionbatches`, `verifydistribution`, `createdistributionbatch`, `getsnapshotannouncement`, `replaysnapshot`, `getsnapshotrecipients`), `getchannelmessages`, the DEPIN transfer state (`opendepin`, `closedepin`, `sealdepin`), the privacy pool reads (`getprivacypoolinfo`, `getprivacypoolupdates`) and NIP-047 silent payments (`getsilentpaymenttweaks`, `getsilentpaymenttweaksrange`, `getsilentpaymentindexinfo` and the wallet calls). 24 existing entries refreshed. The rewritten `depin*` contracts and the `validateaddress` AuthScript fields are kept.

# 0.8.0

- Add RPC 5 messaging requests, sequence cursors, response types and exact pool/instance routing.
- Replace removed local signers with depinsignrpc in the catalog; keep wallet helpers out of relay whitelists.
- Update messaging examples and migration guidance for Legacy/ECDSA and ECIES 2.

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.7.0] - 2026-09-27

### Reset testnet

- Export the new testnet and mainnet genesis hashes and `assertRpcGenesis` so
  clients can reject an endpoint from the previous testnet before reading
  balances or sending transactions.
- Preserve JSON-RPC errors returned with HTTP 200 as rejections.
- Verify genesis, asset marker and RPC error propagation against a node built
  from Neurai-DePIN commit `0fe5a74943210508ec3be34c78e0f9192b7fefec`.

## [0.6.2] - 2026-09-22

### Documentation — neurai-key 5 address types

Documentation only; the runtime client (`rpc(method, params)`) is unchanged.
`docs.json` entries refreshed from the node's `help` output and `docs.ts` /
`neurai_methods.md` regenerated with `npm run create-docs`:

- `getnewaddress ( "account" "address_type" )`: new `address_type` argument,
  `"legacy"` (Base58), `"pq"` (strict post-quantum, witness v2,
  `pq1…`/`tpq1…`) or `"ecdsa"` (strict ECDSA, witness v3,
  `nq1r…`/`tnq1r…`). Without it the wallet's default family is used.
- `getrawchangeaddress ( "address_type" )`: same optional argument.
- `listpqaddresses`: returns generic AuthScript v1 addresses with a PQ key
  (`nc1p…`/`tnc1p…`), no longer `nq1…`.
- `validateaddress`: documents the fields returned for AuthScript witness
  addresses (`isauthscript`, `witness_version`, `family`, `commitment`) and
  uses a Neurai example address instead of a Bitcoin one.

## [0.6.0] - 2026-08-22

### Breaking — Neurai DePIN protocol 2

- Removed the raw-TCP `@neuraiproject/neurai-rpc/depin` entry and
  `getDePinRPC`. DePIN now uses the standard authenticated HTTP JSON-RPC
  endpoint through `getRPC`.
- Removed the retired `depingetpoolcontent` method.
- Updated the parameter contracts for `depinsendmsg`, `depingetmsg`,
  `depinsubmitmsg`, `depinreceivemsg`, `depinlistsections`, and
  `depinclearmsg`.

### Added

- `depinchallenge`
- `depinsignrequest`
- `depinsignchallenge`
- `depindecrypt`
- `getibdstatus`

### Documentation

- Replaced the dual-transport DePIN documentation and examples with the
  protocol 2 single-RPC-port challenge flow.

> Entries below describe the behavior of older releases and are retained as
> history; their TCP gateway configuration does not apply to 0.6.0 or later.

## [0.5.0] - 2026-08-01

### Breaking — DePIN client rewritten for the gateway's real protocol

The DePIN messaging gateway (port 19002) speaks a raw TCP line protocol, not
HTTP. The previous `fetch`-based client could never talk to a real node, so
the client was rewritten:

- **Transport**: raw TCP via `node:net` — one request line terminated by `\n`
  per connection, response read up to `\n`, 30 s timeout (matches the node's
  `DEPIN_SOCKET_TIMEOUT`), safe handling of fragmented and multibyte
  responses.
- **Node.js-only entry**: the DePIN client moved to the subpath
  `@neuraiproject/neurai-rpc/depin`, and is no longer re-exported from the
  package root, which stays free of Node built-ins and browser-safe.
  Migrate imports:
  `import { getDePinRPC } from "@neuraiproject/neurai-rpc/depin"`.
- **Constructor**: `getDePinRPC({ host, port }, authOptions?)` — URL strings
  are rejected. Auth options are now optional: without them the client serves
  the gateway's unauthenticated methods and fails clearly on authenticated
  ones.
- **Correct per-method authentication** (the old client applied one generic
  flow to every method, which the gateway rejects):
  - `depinsendmsg` — SEND challenge, signs `DEPIN-SEND|token|address|challenge`,
    appends challenge/signature (gateway validates and trims them).
  - `depinclearmsg` — ADMIN challenge (owner only), signs
    `DEPIN-CLEAR|token|address|challenge`, sends
    `[mode, (scope,) address, challenge, signature]`; with a scope the
    challenge is requested for that scope token.
  - RECEIVE challenges now sign `DEPIN-GET|…` (the old `DEPIN-RECEIVE|…` was
    never accepted by the node).
  - Unauthenticated gateway methods (`depinreceivemsg`, `depinsubmitmsg`,
    `depingetmsginfo`, `depingetpoolcontent`, `depinpoolstats`,
    `depinmcpstatus`, `depinlistsections`, `depinpoolpkey`) are sent with
    their params untouched.
  - `depingetmsg` over the gateway is rejected with a clear error: it is
    blocked by a node-side bug (the gateway reads `fromaddress` from
    `params[3]`, where this method carries it at index 1 or 2). Use
    `depinreceivemsg` or the standard RPC port.
- Challenges are single-use on the node (the nonce is consumed on
  validation), so the client requests a fresh challenge for every
  authenticated call — never cached or reused — with one automatic retry
  (new nonce) on expiration.
- `DePinAuthOptions.mode` is only honored by `requestDePinChallenge()`
  (`"SEND" | "RECEIVE" | "ADMIN"`); `getDePinRPC` derives the challenge type
  per method and rejects a conflicting override.

### Added

- New RPC methods in the catalog (node from July 2026, except where noted):
  - `depinreceivemsg` - Retrieve pool messages with pagination (`after_hash`, `limit`)
  - `depingetancestorrecipients` - Active holders of a DEPIN branch with revealed pubkeys
  - `depinlistsections` - Hierarchical DePIN sections
  - `depinpoolpkey` - DePIN pool public key
  - `dumpextkeypq` - Master post-quantum extended private key (PQ wallet build)
  - `exportxpqpub` - Batch of ML-DSA-44 public keys (PQ wallet build)
- Node compatibility notes in the README.

### Fixed

- `getRPC` now rejects JSON-RPC errors that arrive with HTTP 200 (previously
  it resolved `undefined`, silently swallowing the error object).
- All documentation examples now use Neurai's real ports instead of
  Ravencoin's: standard RPC 19001 (was 8766) and P2P 19000 (was 8767 in
  `addnode`/`disconnectnode` examples).

### Changed

- `docs.json` fully re-synchronized against a node at today's HEAD: 61
  existing entries refreshed, including `depinclearmsg` (new `scope`
  parameter), `createrawtransaction` (new `refinputs` parameter, NIP-014 v3
  transactions, node from April 2026) and `getaddressdeltas` (wildcard `*`
  asset name).
- Build switched from parcel to tsup with two entries (`.` and `./depin`),
  each shipping ESM (`.mjs`), CJS (`.cjs`) and type declarations; `exports`
  map rewritten with `types`/`import`/`require` conditions per entry.
- Dropped the now-unused parcel toolchain and `buffer` polyfill from
  devDependencies and pinned esbuild to a patched version via `overrides` —
  `npm audit` reports 0 vulnerabilities.
- `files` whitelist added to `package.json` (internal working notes and tests
  are no longer published).
- Fixed the `create-docs` npm script (`node createDocs.mjs`).

## [0.4.6] - 2025-12-10

### Fixed
- Clarified the DePIN documentation to distinguish between:
  - the messaging token configured in `depintoken`, which can be any asset
  - the dedicated DePIN asset type used by asset-management RPCs, which uses the `&` prefix in current core
- Corrected examples for the dedicated DePIN asset-management RPCs.

### Changed
- Documented the dedicated DePIN asset behavior for package consumers as enabled on mainnet and testnet, with `units=0` on issue/reissue.
- Added missing RPC documentation for `listdepinaddresses` and `listpqaddresses`.

## [0.4.5] - 2025-12-09

### Added
- 13 new RPC commands for the DePIN (Decentralized Physical Infrastructure Networks) system:

  **DePIN Asset Management:**
  - `checkdepinvalidity` - Verify whether a DePIN asset is valid for an address
  - `listdepinholders` - List all holders of a DePIN asset with their validity status
  - `freezedepin` - Freeze a DePIN asset for an address (owner only)
  - `unfreezedepin` - Unfreeze a DePIN asset (owner only)
  - `selfrevokedepin` - Self-revoke a DePIN asset (holder)

  **DePIN Messaging System:**
  - `depingetmsginfo` - Get messaging system information
  - `depinsendmsg` - Send encrypted messages through a remote gateway (challenge/response)
  - `depinsubmitmsg` - Submit pre-encrypted messages to the local pool
  - `depingetmsg` - Retrieve and decrypt DePIN messages
  - `depinclearmsg` - Remove messages from the pool
  - `depingetpoolcontent` - Inspect the message pool
  - `depinpoolstats` - Get message pool statistics

  **AI/MCP Worker:**
  - `depinmcpstatus` - MCP (Model Context Protocol) worker status

### Changed
- TypeScript configuration updated with `tsconfig.json`.
- Targeting ES2015 for full Promise/Buffer/startsWith support.
- Parcel package versions consolidated to 2.16.3.

### Fixed
- Removed TypeScript compilation warnings.
- Resolved version conflicts in Parcel dependencies.

### Documentation
- Added `DEPIN_IMPLEMENTATION_GUIDE.md` - full technical guide to implement DePIN in web wallets.
- Detailed documentation of the dual-port architecture (8766 RPC + 19002 DePIN).
- Complete code examples with `DePINClient` and `DePINChat` classes.
- Documentation of the shared ECIES encryption protocol.
- Documentation of the challenge/response authentication protocol.

## [0.4.4] - 2025-12-08

### Added
- `getpubkey` command - Retrieve the public key associated with an address
- Specific documentation in `GETPUBKEY.md`
- Test scripts: `test-getpubkey.js` with CLI argument support

### Changed
- Added `@types/node` as a development dependency

## Previous Versions

See repository commits for the full history of changes.

---

## Migration Notes

### From 0.4.5 to 0.4.6

**IMPORTANT**: Distinguish between DePIN messaging tokens and dedicated DePIN assets:

❌ **Incorrect (treating them as the same thing):**
```javascript
const token = 'FRANCE';
await rpc('checkdepinvalidity', [token, address]);
```

✅ **Correct (0.4.6+):**
```javascript
const messagingToken = 'FRANCE';
const depinAsset = '&FRANCE';

// Messaging token for depinmsg can be any asset.
// Dedicated DePIN asset-management commands use the &-prefixed DePIN asset type.
const validity = await rpc('checkdepinvalidity', [depinAsset, address]);
if (!validity.has_asset || validity.valid === 0) {
  throw new Error('Invalid DePIN asset for this address');
}
```

**Updated examples:**
- Messaging token: `FRANCE` can still be any asset
- Dedicated DePIN asset: `&FRANCE`
- Owner token for a dedicated DePIN asset: `&FRANCE!`

### Node configuration

Ensure the following in `neurai.conf`:

```ini
# DePIN Messaging
depinmsg=1
depintoken=YOUR_TOKEN_HERE    # Messaging token, can be any valid asset
depinport=19002
depinmaxmessagesize=1024
depinmessageexpiry=168
depinmaxpoolsize=100

# Asset indexes (required for listdepinholders/listdepinaddresses)
assetindex=1
pubkeyindex=1
```

---

## Links

- [GitHub repository](https://github.com/NeuraiProject/neurai-rpc)
- [NPM Package](https://www.npmjs.com/package/@neuraiproject/neurai-rpc)
- [DePIN documentation](./DEPIN_IMPLEMENTATION_GUIDE.md)
- [Issues & Support](https://github.com/NeuraiProject/neurai-rpc/issues)
