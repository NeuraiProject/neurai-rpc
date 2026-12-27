var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// index.ts
var index_exports = {};
__export(index_exports, {
  DEPIN_REMOTE_METHODS: () => DEPIN_REMOTE_METHODS,
  DEPIN_RPC_PROTOCOL: () => DEPIN_RPC_PROTOCOL,
  DEPIN_RPC_PROTOCOLS: () => DEPIN_RPC_PROTOCOLS,
  DEPIN_RPC_PROTOCOL_PQ: () => DEPIN_RPC_PROTOCOL_PQ,
  MAINNET_GENESIS_HASH: () => MAINNET_GENESIS_HASH,
  TESTNET_GENESIS_HASH: () => TESTNET_GENESIS_HASH,
  assertNoDuplicateJsonKeys: () => assertNoDuplicateJsonKeys,
  assertRpcGenesis: () => assertRpcGenesis,
  createDepinNodeRouter: () => createDepinNodeRouter,
  getDepinRequest: () => getDepinRequest,
  getRPC: () => getRPC,
  isDepinRemoteMethod: () => isDepinRemoteMethod,
  isDepinSealedRequest: () => isDepinSealedRequest,
  methods: () => methods,
  parseRpcJson: () => parseRpcJson,
  rpcNumber: () => rpcNumber,
  stringifyRpcJson: () => stringifyRpcJson
});
module.exports = __toCommonJS(index_exports);
var import_lossless_json = require("lossless-json");

// docs.ts
var methods = {
  /** abandontransaction "txid"
  
  Mark in-wallet transaction <txid> as abandoned
  This will mark this transaction and all its in-wallet descendants as abandoned which will allow
  for their inputs to be respent.  It can be used to replace "stuck" or evicted transactions.
  It only works on transactions which are not included in a block and are not currently in the mempool.
  It has no effect on transactions which are already conflicted or abandoned.
  
  Arguments:
  1. "txid"    (string, required) The transaction id
  
  Result:
  
  Examples:
  > neurai-cli abandontransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "abandontransaction", "params": ["1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  abandontransaction: "abandontransaction",
  /** abortrescan
  
  Stops current wallet rescan triggered e.g. by an importprivkey call.
  
  Examples:
  
  Import a private key
  > neurai-cli importprivkey "mykey"
  
  Abort the running wallet rescan
  > neurai-cli abortrescan
  
  As a JSON-RPC call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "abortrescan", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  abortrescan: "abortrescan",
  /** addmultisigaddress nrequired ["key",...] ( "account" )
  
  Add a nrequired-to-sign multisignature address to the wallet.
  Each key is a Neurai address or hex-encoded public key.
  If 'account' is specified (DEPRECATED), assign address to that account.
  
  Arguments:
  1. nrequired        (numeric, required) The number of required signatures out of the n keys or addresses.
  2. "keys"         (string, required) A json array of neurai addresses or hex-encoded public keys
       [
         "address"  (string) neurai address or hex-encoded public key
         ...,
       ]
  3. "account"      (string, optional) DEPRECATED. An account to assign the addresses to.
  
  Result:
  "address"         (string) A neurai address associated with the keys.
  
  Examples:
  
  Add a multisig address from 2 addresses
  > neurai-cli addmultisigaddress 2 "[\"<address1>\",\"<address2>\"]"
  
  As json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addmultisigaddress", "params": [2, ["<address1>", "<address2>"]] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  addmultisigaddress: "addmultisigaddress",
  /** addnode "node" "add|remove|onetry"
  
  Attempts to add or remove a node from the addnode list.
  Or try a connection to a node once.
  Nodes added using addnode (or -connect) are protected from DoS disconnection and are not required to be
  full nodes/support SegWit as other outbound peers are (though such peers will not be synced from).
  
  Arguments:
  1. "node"     (string, required) The node (see getpeerinfo for nodes)
  2. "command"  (string, required) 'add' to add a node to the list, 'remove' to remove a node from the list, 'onetry' to try a connection to the node once
  
  Examples:
  > neurai-cli addnode "192.168.0.6:19000" "onetry"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addnode", "params": ["192.168.0.6:19000", "onetry"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  addnode: "addnode",
  /** addtagtoaddress tag_name to_address (change_address) (asset_data)
  
  Assign a tag to an address
  
  Arguments:
  1. "tag_name"            (string, required) the name of the tag you are assigning to the address, if it does not have '#' at the front it will be added
  2. "to_address"          (string, required) the address that will be assigned the tag
  3. "change_address"      (string, optional) The change address for the qualifier token to be sent to
  4. "asset_data"          (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the qualifier token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli addtagtoaddress "#TAG" "to_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addtagtoaddress", "params": ["#TAG", "to_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli addtagtoaddress "#TAG" "to_address" "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "addtagtoaddress", "params": ["#TAG", "to_address", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  addtagtoaddress: "addtagtoaddress",
  /** addwitnessaddress "address"
  
  Add a witness address for a script (with pubkey or redeemscript known).
  It returns the witness script.
  
  Arguments:
  1. "address"       (string, required) An address known to the wallet
  
  Result:
  "witnessaddress",  (string) The value of the new address (P2SH of witness script).
  }
  **/
  addwitnessaddress: "addwitnessaddress",
  /** backupwallet "destination"
  
  Safely copies current wallet file to destination, which can be a directory or a path with filename.
  
  Arguments:
  1. "destination"   (string) The destination directory or file
  
  Examples:
  > neurai-cli backupwallet "backup.dat"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "backupwallet", "params": ["backup.dat"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  backupwallet: "backupwallet",
  /** cancelsnapshotrequest "asset_name" block_height
  
  Cancels the specified snapshot request.
  
  Arguments:
  1. "asset_name"              (string, required) The asset name for which the snapshot will be taken
  2. "block_height"            (number, required) The block height at which the snapshot will be take
  
  Result:
  {
    request_status: (string),
  }
  
  Examples:
  > neurai-cli cancelsnapshotrequest "TRONCO" 12345
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "cancelsnapshotrequest", "params": ["PHATSTACKS", 34987] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  cancelsnapshotrequest: "cancelsnapshotrequest",
  /** checkaddressrestriction address restricted_name
  
  Checks to see if an address has been frozen by the given restricted asset
  
  Arguments:
  1. "address"          (string, required) the XNA address to search
  2. "restricted_name"   (string, required) the restricted asset to search
  
  Result:
  "true/false", (boolean) If the address is frozen
  
  Examples:
  > neurai-cli checkaddressrestriction "address" "restricted_name"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "checkaddressrestriction", "params": ["address", "restricted_name"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  checkaddressrestriction: "checkaddressrestriction",
  /** checkaddresstag address tag_name
  
  Check effective eligibility at the active tip. A qualifying child also grants its root.
  After activation, children issued before the cutoff grant no permissions. The listing RPCs show stored assignments.
  
  Arguments:
  1. "address"          (string, required) the XNA address to search
  2. "tag_name"         (string, required) the tag to search
  
  Result:
  "true/false", (boolean) If the address has the tag
  
  Examples:
  > neurai-cli checkaddresstag "address" "tag_name"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "checkaddresstag", "params": ["address", "tag_name"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  checkaddresstag: "checkaddresstag",
  /** checkdepinvalidity "asset_name" "address"
  
  Check if a DEPIN asset is valid/active for a specific address
  
  Arguments:
  1. "asset_name"      (string, required) The DEPIN asset name (must start with &)
  2. "address"         (string, required) The address to check
  
  Result:
  {
    "has_asset": true|false,      (boolean) Whether the address holds the asset
    "amount": n,                  (numeric) The amount (if has_asset is true)
    "valid": 1|0,                 (numeric) 1 = active/valid, 0 = blocked/revoked (if has_asset is true)
    "blocked": true|false         (boolean) Whether the asset is blocked (if has_asset is true)
  }
  
  Examples:
  > neurai-cli checkdepinvalidity "&FRANCE" "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "checkdepinvalidity", "params": ["&FRANCE", "address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  checkdepinvalidity: "checkdepinvalidity",
  /** checkglobalrestriction restricted_name
  
  Checks to see if a restricted asset is globally frozen
  
  Arguments:
  1. "restricted_name"   (string, required) the restricted asset to search
  
  Result:
  "true/false", (boolean) If the restricted asset is frozen globally
  
  Examples:
  > neurai-cli checkglobalrestriction "restricted_name"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "checkglobalrestriction", "params": ["restricted_name"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  checkglobalrestriction: "checkglobalrestriction",
  /** clearbanned
  
  Clear all banned IPs.
  
  Examples:
  > neurai-cli clearbanned
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "clearbanned", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  clearbanned: "clearbanned",
  /** clearmempool
  
  Remove all transactions from the local mempool.
  
  Examples:
  > neurai-cli clearmempool
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "clearmempool", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  clearmempool: "clearmempool",
  /** clearmessages
  
  Delete current database of messages
  
  Result:
  (string) Confirmation with the number of erased messages.
  
  Examples:
  > neurai-cli clearmessages
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "clearmessages", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  clearmessages: "clearmessages",
  /** closedepin "asset_name" ("change_address")
  
  Close transfers of a DEPIN asset (owner only): the asset becomes soulbound
  again and only the owner can move it. Valid from the open state; takes effect
  from the block after the one that confirms it. Pending holder transfers are
  dropped from the mempool when the close confirms.
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  2. "change_address"   (string, optional) The change address for the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli closedepin "&FRANCE"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "closedepin", "params": ["&FRANCE"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  closedepin: "closedepin",
  /** combinerawtransaction ["hexstring",...]
  
  Combine multiple partially signed transactions into one transaction.
  The combined transaction may be another partially signed transaction or a
  fully signed transaction.
  Arguments:
  1. "txs"         (string) A json array of hex strings of partially signed transactions
      [
        "hexstring"     (string) A transaction hash
        ,...
      ]
  
  Result:
  "hex"            (string) The hex-encoded raw transaction with signature(s)
  
  Examples:
  > neurai-cli combinerawtransaction '["myhex1", "myhex2", "myhex3"]'
  **/
  combinerawtransaction: "combinerawtransaction",
  /** createdistributionbatch "plan_hash" {plan} batch_index ( {options} )
  
  Builds, funds and signs one batch of a distribution plan from this wallet (NIP-048), and locks the inputs it
  spends. It does NOT broadcast: store the result in your batch records first, then send it with
  sendrawtransaction. The plan must still hash to plan_hash, so a payment is always bound to the plan the
  operator approved.
  To replace a version that left the mempool, build a new one with the same anchor: every version of a batch
  spends the anchor, so at most one of them can confirm.
  
  Arguments:
  1. "plan_hash"                  (string, required) The approved plan hash, from getdistributionplan
  2. plan                         (object, required) The plan parameters
     {
       "asset_name": "name",              (string, required) as in getdistributionplan
       "snapshot_height": n,              (number, required)
       "distribution_asset_name": "name", (string, required)
       "amount": x.xxx,                   (numeric, required) gross_distribution_amount
       "exception_addresses": "a,b",      (string, optional)
       "remainder": "payer"|"largest",    (string, optional, default "payer")
       "allow_legacy_snapshot": bool,     (boolean, optional, default false)
       "announcement": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "qualifier": "#TAG",           (string, optional) as in getdistributionplan
       "weights": {"address": n, ...}, (object, optional) as in getdistributionplan
       "report": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "allocation": "holdings"|"equal", (string, optional, default "holdings") as in getdistributionplan
       "min_held": x.xxx,               (numeric, optional) as in getdistributionplan
     }
  3. batch_index                  (number, required) The batch to build, from getdistributionbatches
  4. options                      (object, optional)
     {
       "max_outputs": n,            (number, default 500) batch size, as in getdistributionbatches
       "anchor": {"txid": "hex", "vout": n}, (object, optional) the anchor of earlier versions of this batch
       "max_fee": x.xxx             (numeric, optional) refuse a fee above this amount of XNA
     }
  
  Result:
  {
    "plan_hash": "hex",
    "batch_index": n,
    "batch_id": "hex",
    "txid": "hex",
    "hex": "hex",                     (string) the signed transaction, not broadcast
    "fee": x.xxx,
    "anchor": {"txid": "hex", "vout": n}, (object) the XNA input every later version must spend
    "inputs": [ {"txid": "hex", "vout": n}, ... ] (array) inputs, now locked in this wallet
  }
  
  Examples:
  > neurai-cli createdistributionbatch "planhash" '{"asset_name":"TRONCO","snapshot_height":12345,"distribution_asset_name":"XNA","amount":1000}' 0
  **/
  createdistributionbatch: "createdistributionbatch",
  /** createmultisig nrequired ["key",...]
  
  Creates a multi-signature address with n signature of m keys required.
  It returns a json object with the address and redeemScript.
  
  Arguments:
  1. nrequired      (numeric, required) The number of required signatures out of the n keys or addresses.
  2. "keys"       (string, required) A json array of keys which are neurai addresses or hex-encoded public keys
       [
         "key"    (string) neurai address or hex-encoded public key
         ,...
       ]
  
  Result:
  {
    "address":"multisigaddress",  (string) The value of the new multisig address.
    "redeemScript":"script"       (string) The string value of the hex-encoded redemption script.
  }
  
  Examples:
  
  Create a multisig address from 2 addresses
  > neurai-cli createmultisig 2 "[\"<address1>\",\"<address2>\"]"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createmultisig", "params": [2, ["<address1>", "<address2>"]] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  createmultisig: "createmultisig",
  /** createrawtransaction [{"txid":"id","vout":n},...] {"address":(amount or object),"data":"hex",...}
  createrawtransaction [{"txid":"id","vout":n},...] [{"address":(amount or object)},{"data":"hex"},...]
                       ( locktime ) ( [{"txid":"id","vout":n},...] )
  
  Create a transaction spending the given inputs and creating new outputs.
  Outputs are addresses (paired with a XNA amount, data or object specifying an asset operation) or data.
  Returns hex-encoded raw transaction.
  Note that the transaction's inputs are not signed, and
  it is not stored in the wallet or transmitted to the network.
  
  Paying for Asset Operations:
    Some operations require an amount of XNA to be sent to a burn address:
  
      Operation          Amount + Burn Address
      transfer                 0
      transferwithmessage      0
      issue                  1000 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      issue (subasset)       200 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      issue_unique             10 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy (per asset)
      reissue                200 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      issue_restricted      3000 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      reissue_restricted     200 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      issue_qualifier       2000 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      issue_qualifier (sub)  200 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy
      tag_addresses          0.20000000 to tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy (per address)
      untag_addresses          0
      freeze_addresses         0
      unfreeze_addresses       0
      freeze_asset             0
      unfreeze_asset           0
      open_depin               0
      close_depin              0
      seal_depin               0
  
  Assets For Authorization:
    These operations require a specific asset input for authorization:
      Root Owner Token:
        reissue
        issue_unique
        issue_restricted
        reissue_restricted
        freeze_addresses
        unfreeze_addresses
        freeze_asset
        unfreeze_asset
      DEPIN Owner Token (&NAME!):
        open_depin
        close_depin
        seal_depin
      Root Qualifier Token:
        issue_qualifier (when issuing subqualifier)
      Qualifier Token:
        tag_addresses
        untag_addresses
  
  Output Ordering:
    Asset operations require the following:
      1) All coin outputs come first (including the burn output).
      2) The owner token change output comes next (if required).
      3) An issue, reissue, or any number of transfers comes last
         (different types can't be mixed in a single transaction).
  
  Arguments:
  1. "inputs"                                (array, required) A json array of json objects
       [
         {
           "txid":"id",                      (string, required) The transaction id
           "vout":n,                         (number, required) The output number
           "sequence":n                      (number, optional) The sequence number. Once the no-RBF sequence rule
                                               applies to the next block it must be 4294967295, 4294967294 or, in a
                                               version 2 or 3 transaction, a BIP 68 relative lock (bit 31 clear)
         }
         ,...
       ]
  2. "outputs"                               (object or array, required) outputs in object or ordered-array form
       {
         "address":                          (string, required) The destination neurai address.
                                                 Each output must have a different address.
           x.xxx                             (number or string, required) The XNA amount
             or
           {                                 (object) A json object of assets to send
             "transfer":
               {
                 "asset-name":               (string, required) asset name
                 asset-quantity              (number or string, required) the number of raw units to transfer
                 ,...
               }
           }
       }
             or
           {                                 (object) A json object of describing the transfer and message contents to send
             "transferwithmessage":
               {
                 "asset-name":              (string, required) asset name
                 asset-quantity,            (number or string, required) the number of raw units to transfer
                 "message":"hash",          (string, required) ipfs hash or a txid hash
                 "expire_time": n           (number, required) utc time in seconds to expire the message
               }
           }
             or
           {                                 (object) A json object describing new assets to issue
             "issue":
               {
                 "asset_name":"asset-name",  (string, required) new asset name
                 "asset_quantity":n,         (number or string, required) the number of raw units to issue
                 "units":[1-8],              (number, required) display units, between 1 (integral) to 8 (max precision)
                 "reissuable":[0-1],         (number, required) 1=reissuable asset
                 "has_ipfs":[0-1],           (number, required) 1=passing ipfs_hash
                 "ipfs_hash":"hash"          (string, optional) an ipfs hash for discovering asset metadata
               }
           }
             or
           {                                 (object) A json object describing new unique assets to issue
             "issue_unique":
               {
                 "root_name":"root-name",         (string, required) name of the asset the unique asset(s)
                                                        are being issued under
                 "asset_tags":["asset_tag", ...], (array, required) the unique tag for each asset which is to be issued
                 "ipfs_hashes":["hash", ...],     (array, optional) ipfs hashes corresponding to each supplied tag
                                                        (should be same size as "asset_tags")
               }
           }
             or
           {                                 (object) A json object describing follow-on asset issue.
             "reissue":
               {
                 "asset_name":"asset-name", (string, required) name of asset to be reissued
                 "asset_quantity":n,          (number or string, required) the number of raw units to issue
                 "reissuable":[0-1],          (number, optional) default is 1, 1=reissuable asset
                 "units":[-1-8],             (number, optional) default is -1: keep the current units; 0-8 sets new units (never fewer than now)
                 "ipfs_hash":"hash",        (string, optional) An ipfs hash for discovering asset metadata,
                                                  Overrides the current ipfs hash if given
                 "owner_change_address"       (string, optional) the address where the owner token will be sent to.
                                                  If not given, it will be sent to the output address
               }
           }
             or
           {                                 (object) A json object describing how restricted asset to issue
             "issue_restricted":
               {
                 "asset_name":"asset-name",(string, required) new asset name
                 "asset_quantity":n,         (number or string, required) the number of raw units to issue
                 "verifier_string":"text", (string, required) the verifier string to be used for a restricted
                                                 asset transfer verification
                 "units":[0-8],              (number, required) display units, between 0 (integral) and 8 (max precision)
                 "reissuable":[0-1],         (number, required) 1=reissuable asset
                 "has_ipfs":[0-1],           (number, required) 1=passing ipfs_hash
                 "ipfs_hash":"hash",       (string, optional) an ipfs hash for discovering asset metadata
                 "owner_change_address"      (string, optional) the address where the owner token will be sent to.
                                                 If not given, it will be sent to the output address
               }
           }
             or
           {                                 (object) A json object describing follow-on asset issue.
             "reissue_restricted":
               {
                 "asset_name":"asset-name", (string, required) name of asset to be reissued
                 "asset_quantity":n,          (number or string, required) the number of raw units to issue
                 "reissuable":[0-1],          (number, optional) default is 1, 1=reissuable asset
                 "units":[-1-8],             (number, optional) default is -1: keep the current units; 0-8 sets new units (never fewer than now)
                 "verifier_string":"text",  (string, optional) the verifier string to be used for a restricted asset
                                                  transfer verification
                 "ipfs_hash":"hash",        (string, optional) An ipfs hash for discovering asset metadata,
                                                  Overrides the current ipfs hash if given
                 "owner_change_address"       (string, optional) the address where the owner token will be sent to.
                                                  If not given, it will be sent to the output address
               }
           }
             or
           {                                 (object) A json object describing a new qualifier to issue.
             "issue_qualifier":
               {
                 "asset_name":"asset_name", (string, required) a qualifier name (starts with '#')
                 "asset_quantity":n,          (number or string, optional, default=1) the number of units to be issued (1 to 10)
                 "has_ipfs":[0-1],            (boolean, optional, default=false), whether an IPFS hash is going
                                                  to be added to the asset
                 "ipfs_hash":"hash",        (string, optional but required if has_ipfs = 1), an ipfs hash or a
                                                  transaction ID when messaging is active
                 "root_change_address"        (string, optional) Only applies when issuing subqualifiers.
                                                  The address where the root qualifier will be sent.
                                                  If not specified, it will be sent to the output address.
                 "change_quantity":"qty"    (number or string, optional) the asset change amount (defaults to 1)
               }
           }
             or
           {                                 (object) A json object describing addresses to be tagged.
                                               The address in the key will used as the asset change address.
             "tag_addresses":
               {
                 "qualifier":"qualifier",          (string, required) a qualifier name (starts with '#')
                 "addresses":["addr", ...],        (array, required) the addresses to be tagged (up to 10)
                 "change_quantity":"qty",          (number or string, optional) the asset change amount (defaults to 1)
               }
           }
             or
           {                                 (object) A json object describing addresses to be untagged.
                                               The address in the key will be used as the asset change address.
             "untag_addresses":
               {
                 "qualifier":"qualifier",          (string, required) a qualifier name (starts with '#')
                 "addresses":["addr", ...],        (array, required) the addresses to be untagged (up to 10)
                 "change_quantity":"qty",          (number or string, optional) the asset change amount (defaults to 1)
               }
           }
             or
           {                                 (object) A json object describing addresses to be frozen.
                                               The address in the key will used as the owner change address.
             "freeze_addresses":
               {
                 "asset_name":"asset_name",        (string, required) a restricted asset name (starts with '$')
                 "addresses":["addr", ...],        (array, required) the addresses to be frozen (up to 10)
               }
           }
             or
           {                                 (object) A json object describing addresses to be frozen.
                                               The address in the key will be used as the owner change address.
             "unfreeze_addresses":
               {
                 "asset_name":"asset_name",        (string, required) a restricted asset name (starts with '$')
                 "addresses":["addr", ...],        (array, required) the addresses to be untagged (up to 10)
               }
           }
             or
           {                                 (object) A json object describing an asset to be frozen.
                                               The address in the key will used as the owner change address.
             "freeze_asset":
               {
                 "asset_name":"asset_name",        (string, required) a restricted asset name (starts with '$')
               }
           }
             or
           {                                 (object) A json object describing an asset to be frozen.
                                               The address in the key will be used as the owner change address.
             "unfreeze_asset":
               {
                 "asset_name":"asset_name",        (string, required) a restricted asset name (starts with '$')
               }
           }
             or
           {                                 (object) A json object describing a DEPIN transfer state operation.
                                               The address in the key will be used as the owner token change address.
             "open_depin" | "close_depin" | "seal_depin":
               {
                 "asset_name":"asset_name",        (string, required) a DEPIN asset name (starts with '&')
               }
           }
             or
         "data": "hex"                       (string, required) The key is "data", the value is hex encoded data
         ,...
       }
       or
       [
         {"address":x.xxx},                  (object, required) exactly one key per entry
         {"address":{...}},                  (object, required) ordered form allows duplicate addresses
         {"data":"hex"},
         ...
       ]
                                                 Array form must be non-empty.
  3. locktime                  (numeric, optional, default=0) Raw locktime. Non-0 value also locktime-activates inputs
  4. "refinputs"               (array, optional) NIP-014: reference inputs (forces v3 transaction)
       [
         {
           "txid":"id",                      (string, required) The transaction id
           "vout":n                          (number, required) The output number
         }
         ,...
       ]
  
  Result:
  "transaction"              (string) hex string of the transaction
  
  Examples:
  Replace angle-bracketed values with your inputs and destinations. Include change and owner token outputs as required.
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0}]' '{"<address>":0.01}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0}]' '{"data":"00010203"}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0}]' '{"tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy":1000.00000000,"<issuer>":{"issue":{"asset_name":"MYASSET","asset_quantity":1000000,"units":1,"reissuable":1,"has_ipfs":0}}}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0},{"txid":"<owner_txid>","vout":0}]' '{"tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy":3000.00000000,"<issuer>":{"issue_restricted":{"asset_name":"$MYASSET","asset_quantity":1000000,"verifier_string":"true","units":1,"reissuable":1,"has_ipfs":0}}}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0},{"txid":"<owner_txid>","vout":0}]' '{"tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy":20.00000000,"<issuer>":{"issue_unique":{"root_name":"MYASSET","asset_tags":["ALPHA","BETA"]}}}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0},{"txid":"<owner_txid>","vout":0}]' '{"tBURNXXXXXXXXXXXXXXXXXXXXXXXVZLroy":200.00000000,"<issuer>":{"reissue":{"asset_name":"MYASSET","asset_quantity":2000000}}}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0},{"txid":"<asset_txid>","vout":0}]' '{"<address>":{"transfer":{"MYASSET":50}}}'
  > neurai-cli createrawtransaction '[{"txid":"<txid>","vout":0},{"txid":"<asset_txid>","vout":0}]' '{"<address>":{"transferwithmessage":{"MYASSET":50,"message":"QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E","expire_time":0}}}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "createrawtransaction", "params": [[{"txid":"<txid>","vout":0}], {"data":"00010203"}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  createrawtransaction: "createrawtransaction",
  /** decodeblock "blockhex"
  
  Arguments:
  1. "blockhex"          (string, required) The block hex
  
  Result:
  {
    "hash" : "hash",     (string) the computed block hash
    "size" : n,            (numeric) The block size
    "strippedsize" : n,    (numeric) The block size excluding witness data
    "weight" : n           (numeric) The block weight as defined in BIP 141
    "height" : n,          (numeric) The height field in the header
    "version" : n,         (numeric) The block version
    "versionHex" : "00000000", (string) The block version formatted in hexadecimal
    "merkleroot" : "xxxx", (string) The merkle root
    "tx": [ {...}, ... ],   (array) Decoded transactions including inputs and outputs
    "time" : ttt,          (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
    "headerhash": "hex",    (string) KAWPOW header hash
    "mixhash": "hex",       (string) KAWPOW mix hash
    "nonce64": n,           (numeric) KAWPOW nonce
    "nonce" : n,           (numeric) The nonce
    "bits" : "1d00ffff", (string) The bits
  }
  
  Examples:
  > neurai-cli decodeblock "<block_hex>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "decodeblock", "params": ["<block_hex>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  decodeblock: "decodeblock",
  /** decoderawtransaction "hexstring"
  
  Return a JSON object representing the serialized, hex-encoded transaction.
  
  Arguments:
  1. "hexstring"      (string, required) The transaction hex string
  
  Result:
  {
    "txid" : "id",        (string) The transaction id
    "hash" : "id",        (string) The transaction hash (differs from txid for witness transactions)
    "size" : n,             (numeric) The transaction size
    "vsize" : n,            (numeric) The virtual transaction size (differs from size for witness transactions)
    "version" : n,          (numeric) The version
    "locktime" : ttt,       (numeric) The lock time
    "vin" : [               (array of json objects)
       {
         "txid": "id",    (string) The transaction id
         "vout": n,         (numeric) The output number
         "scriptSig": {     (json object) The script
           "asm": "asm",  (string) asm
           "hex": "hex"   (string) hex
         },
         "txinwitness": ["hex", ...] (array of string) hex-encoded witness data (if any)
         "sequence": n     (numeric) The script sequence number
       }
       ,...
    ],
    "vout" : [             (array of json objects)
       {
         "value" : x.xxx,            (numeric) The value in XNA
         "n" : n,                    (numeric) index
         "scriptPubKey" : {          (json object)
           "asm" : "asm",          (string) the asm
           "hex" : "hex",          (string) the hex
           "reqSigs" : n,            (numeric) The required sigs
           "type" : "pubkeyhash",  (string) The type, eg 'pubkeyhash'
           "asset" : {               (json object) optional
             "name" : "name",      (string) the asset name
             "amount" : n,           (numeric) the amount of asset that was sent
             "message" : "message", (string optional) the message if one was sent
             "expire_time" : n,      (numeric optional) the message epoch expiration time if one was set
           "addresses" : [           (json array of string)
             "<address>"   (string) neurai address
             ,...
           ]
         }
       }
       ,...
    ],
  }
  
  Examples:
  > neurai-cli decoderawtransaction "hexstring"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "decoderawtransaction", "params": ["hexstring"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  decoderawtransaction: "decoderawtransaction",
  /** decodescript "hexstring"
  
  Decode a hex-encoded script.
  
  Arguments:
  1. "hexstring"     (string) the hex encoded script
  
  Result:
  {
    "asm":"asm",   (string) Script public key
    "hex":"hex",   (string) hex encoded public key
    "type":"type", (string) The output type
    "asset" : {               (json object) optional
       "name" : "name",      (string) the asset name
       "amount" : n,           (numeric) the amount of asset that was sent
       "message" : "message", (string optional) the message if one was sent
       "expire_time" : n,      (numeric optional ) the message epoch expiration time if one was set
    "reqSigs": n,    (numeric) The required signatures
    "addresses": [   (json array of string)
       "address"     (string) neurai address
       ,...
    ],
    "p2sh":"address",       (string) address of P2SH script wrapping this redeem script (not returned if the script is already a P2SH).
    "(The following only appears if the script is an asset script)
    "asset_name":"name",      (string) Name of the asset.
    "amount":"x.xx",          (numeric) The amount of assets interacted with.
    "units": n,                (numeric) The units of the asset. (Only appears in the type (new_asset))
    "reissuable": true|false, (boolean) If this asset is reissuable. (Only appears in type (new_asset|reissue_asset))
    "hasIPFS": true|false,    (boolean) If this asset has an IPFS hash. (Only appears in type (new_asset if hasIPFS is true))
    "ipfs_hash": "hash",      (string) The ipfs hash for the new asset. (Only appears in type (new_asset))
    "new_ipfs_hash":"hash",    (string) If new ipfs hash (Only appears in type. (reissue_asset))
  }
  
  Examples:
  > neurai-cli decodescript "hexstring"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "decodescript", "params": ["hexstring"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  decodescript: "decodescript",
  /** decodesilentpaymentcode "code"
  
  Validates a silent payment code for this network and returns its keys.
  
  Arguments:
  1. "code"       (string, required) payment code
  
  Result:
  {
    "isvalid": true|false,  (boolean)
    "error": "str",         (string) reason when invalid
    "network", "scan_pubkey", "spend_pubkey" when valid
  }
  
  Examples:
  > neurai-cli decodesilentpaymentcode "tnsp1q..."
  **/
  decodesilentpaymentcode: "decodesilentpaymentcode",
  /**
   * depinchallenge request
   * Sign a request with args.type set to receive or admin. Returns challenge, expires_in and type.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinchallenge: "depinchallenge",
  /**
   * depinclearmsg request
   * Use an admin challenge and args.mode (expired, all or hours). Set args.hours for hours mode. Returns removed and remaining.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinclearmsg: "depinclearmsg",
  /**
   * depindecrypt "address" "encrypted"
   *
   * Open an encrypted DePIN reply (depinchallenge, depinreceivemsg, ...) with a
   * wallet key: the client half of the transport layer, for scripting with
   * neurai-cli. It only decrypts. Verify the whole reply first, poolsig and
   * request_hash included; this RPC does not, and what it returns is not
   * authentic until that is done. Messages are opened with depinopenmsg.
   *
   * Arguments:
   * 1. "address"    (string, required) Wallet address the reply was encrypted for
   * 2. "encrypted"  (string, required) The reply's "encrypted" hex
   *
   * Result:
   * The decrypted JSON value (a string if the plaintext is not JSON)
   *
   * Examples:
   * > neurai-cli depindecrypt "NXholder..." "<hex>"
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depindecrypt", "params": ["NXholder...", "<hex>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depindecrypt: "depindecrypt",
  /**
   * depingetancestorrecipients request
   * Public token query with optional args.max_results and args.stop_at. Returns eligible ancestor recipients.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depingetancestorrecipients: "depingetancestorrecipients",
  /**
   * depingetkemkeys request
   * Protocol 7 only. Supply 1 to 50 entries in args.addresses. Returns keys with address and kem_key (null when unavailable).
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depingetkemkeys: "depingetkemkeys",
  /**
   * depingetmsg "token" ( "fromaddress" )
   *
   * Retrieve and decrypt this node's pool messages for your wallet addresses
   *
   * Reads the local pool only (-depinmsg must be enabled on this node). To read
   * a remote pool, query its depinreceivemsg and decrypt client-side.
   *
   * Arguments:
   * 1. "token"        (string, required) Token name. May be a section (sub-asset) such as
   *                     "&TOKEN/GENERAL"; only that section's subtree is returned
   * 2. "fromaddress"  (string, optional) Decrypt only with this wallet address
   *
   * Result:
   * [
   *   {
   *     "recipient": "address",      (string) Recipient address (your address)
   *     "sender": "address",         (string) Sender address
   *     "token": "name",             (string) Token/section the message belongs to
   *     "message": "text",           (string) Decrypted message
   *     "message_type": "private|group", (string) Message type (private=1-to-1, group=broadcast)
   *     "timestamp": n,              (numeric) Unix timestamp
   *     "date": "YYYY-MM-DD HH:MM:SS", (string) Formatted date
   *     "expires": "YYYY-MM-DD HH:MM:SS" (string) Expiration date
   *   },
   *   ...
   * ]
   *
   * Examples:
   * > neurai-cli depingetmsg "&MYTOKEN"
   *  (all wallet addresses)
   * > neurai-cli depingetmsg "&MYTOKEN" "NXyouraddress..."
   *  (specific address)
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depingetmsg", "params": ["&MYTOKEN"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depingetmsg: "depingetmsg",
  /**
   * depingetmsginfo request
   * Discover the pool with protocol, request_id and timestamp_ms. Returns its identity, accepted_protocols and server_time_ms.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depingetmsginfo: "depingetmsginfo",
  /**
   * depinkeminfo "address"
   *
   * The DePIN reception key (ML-KEM-768) of a wallet address and the state of its registration.
   * The key is derived from the wallet seed, the network and the address (doc/depin-pq-mode.md).
   *
   * Arguments:
   * 1. "address"   (string, required) A Legacy, strict PQ or strict ECDSA address of this wallet
   *
   * Result:
   * {
   *   "address": "...",
   *   "suite": "ML-KEM-768",
   *   "key_id": "hex",          (string) SHA256 of the key this wallet derives
   *   "pubkey": "hex",          (string) The key this wallet derives
   *   "registration": {...},    (object, if any) The registration in the active chain
   *   "pending_txid": "hex",    (string, if any) An unconfirmed registration sent by this wallet
   *   "state": "none|pending|confirmed|mismatch",
   *   "mnemonic_words": n,
   *   "warning": "..."          (string, if any)
   * }
   *
   * Examples:
   * > neurai-cli depinkeminfo "taddress"
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depinkeminfo", "params": ["taddress"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depinkeminfo: "depinkeminfo",
  /**
   * depinlistsections request
   * Use empty args. Returns sections with names, labels and depths. A receive challenge enables personal access information.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinlistsections: "depinlistsections",
  /**
   * depinmcpstatus request
   * Public query with empty args. Returns enabled, running and worker statistics when configured.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinmcpstatus: "depinmcpstatus",
  /**
   * depinopenmsg "address" message
   *
   * Open a DePIN message, as served by depinreceivemsg or depinreceiveseq, with a
   * wallet key, the way its recipient reads it: the public key belongs to the
   * sender, the signature is valid, and the envelope opens under the header of
   * the message. The envelope only opens with the header it was made for.
   * Check that the message is in the section you are reading: its token is part
   * of what is verified, not of what is chosen.
   *
   * Arguments:
   * 1. "address"   (string, required) Wallet address the message is encrypted for
   * 2. message     (object, required) The message as served:
   *    {
   *      "token": "name",                 (string, required)
   *      "sender": "address",             (string, required)
   *      "timestamp": n,                    (numeric, required)
   *      "message_type": "private|group", (string, required)
   *      "encrypted_payload_hex": "hex",  (string, required)
   *      "signature_hex": "hex",          (string, required)
   *      "sender_pubkey_hex": "hex"       (string, optional) Looked up on chain when absent
   *    }
   *
   * Result:
   * "text"        (string) The text of the message
   *
   * Examples:
   * > neurai-cli depinopenmsg "<recipient>" '{"token":"&TEST","sender":"<sender>","timestamp":1700000000,"message_type":"private","encrypted_payload_hex":"<payload>","signature_hex":"<signature>"}'
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depinopenmsg", "params": ["<recipient>", {"token":"&TEST","sender":"<sender>","timestamp":1700000000,"message_type":"private","encrypted_payload_hex":"<payload>","signature_hex":"<signature>"}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depinopenmsg: "depinopenmsg",
  /**
   * depinpoolpkey
   *
   * Returns the public key of the DePIN pool address from the internal wallet.
   * This command only works if the wallet is loaded and unlocked at node startup.
   *
   * Derived path:
   *   Mainnet:  m/44'/1900'/200'/0/0
   *   Testnet:  m/44'/1'/200'/1/0
   *   Regtest:  m/44'/1'/200'/0/0
   *
   * Result:
   * {
   *   "pubkey": "hex",           (string) Public key in hex format
   *   "address": "address",      (string) Corresponding Neurai address
   *   "path": "derivation_path"  (string) BIP44 derivation path used
   * }
   *
   * With -depinmode=pq the pool is the strict PQ address of m_pq/100'/C'/200'/0'/slot'
   * (C = 1900 on mainnet, 1 elsewhere; slot from -depinidentityslot), see doc/depin-pq-mode.md:
   * {
   *   "mode": "pq",
   *   "address": "address",      (string) Strict PQ address of the pool
   *   "pubkey": "hex",           (string) Its ML-DSA-44 public key
   *   "slot": n,                 (numeric) Identity slot
   *   "path": "derivation_path", (string) Derivation path used
   *   "transport_kem_suite": "ML-KEM-768",
   *   "transport_key_id": "hex"  (string) SHA256 of the transport key the descriptor announces
   * }
   *
   * Examples:
   * > neurai-cli depinpoolpkey
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depinpoolpkey", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depinpoolpkey: "depinpoolpkey",
  /**
   * depinpoolstats request
   * Public query with empty args. Returns message counts, payload sizes and memory use.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinpoolstats: "depinpoolstats",
  /**
   * depinpublishkemkey "address" ( fee_rate )
   *
   * Publish the DePIN reception key (ML-KEM-768) of a wallet address with a self-send: one input of
   * plain XNA of the address, the rest back to it and the key in a data output (NKEM). Senders encrypt
   * messages of the PQ mode to this key. Nothing is sent if the address already has a confirmed or a
   * pending registration: an address has one key for life.
   * The transaction also reveals the signing key of the address and links it publicly to DePIN.
   *
   * Arguments:
   * 1. "address"    (string, required) A Legacy, strict PQ or strict ECDSA address of this wallet,
   *                  with an unspent output of plain XNA that covers the fee
   * 2. fee_rate     (numeric, optional) Fee rate in XNA/kB; the wallet estimate by default
   *
   * Result: the object of depinkeminfo, with "sent": true|false and, when sent, "txid" and "fee".
   *
   * Examples:
   * > neurai-cli depinpublishkemkey "taddress"
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depinpublishkemkey", "params": ["taddress"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depinpublishkemkey: "depinpublishkemkey",
  /**
   * depinreceivemsg request
   * Use a receive challenge and optional args.timestamp, after_hash and limit. Returns messages and has_more.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinreceivemsg: "depinreceivemsg",
  /**
   * depinreceiveseq request
   * Use a receive challenge and optional args.cursor, limit and from_timestamp. Returns messages, cursor and has_more.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinreceiveseq: "depinreceiveseq",
  /**
   * depinsendmsg "token" "message" "fromaddress"
   *
   * Encrypt, sign and add a message to this node's DePIN pool
   *
   * The pool must be enabled on this node (-depinmsg) and the wallet must hold
   * the token, or one of its ancestors, at fromaddress. To publish through a
   * remote node, prepare the message client-side and call its depinsubmitmsg.
   *
   * Arguments:
   * 1. "token"        (string, required) Token name. May be a section (sub-asset) such as
   *                   "&TOKEN/GENERAL": recipients are the active holders of the section
   *                   and of every ancestor up to the pool root; sending is authorized by
   *                   holding the section or any ancestor.
   * 2. "message"      (string, required) Message to send (max 1KB)
   * 3. "fromaddress"  (string, required) Wallet address used for signing/encryption
   *
   * Result:
   * {
   *   "result": "success",          (string) Status
   *   "hash": "hash",                (string) Message hash
   *   "token": "name",               (string) Token/section the message was sent to
   *   "ancestors": [...],           (array) Ancestor chain whose holders form the recipient set
   *   "recipients": n,              (numeric) Number of recipients
   *   "skipped_no_pubkey": n,       (numeric) Holders skipped for lacking a revealed public key
   *   "skipped_restricted": n,      (numeric) Holders skipped as frozen or self-revoked
   *   "timestamp": n                (numeric) Message timestamp
   * }
   *
   * Examples:
   * > neurai-cli depinsendmsg "&MYTOKEN" "Hello team!" "NXsender..."
   * > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "depinsendmsg", "params": ["&MYTOKEN", "Hello team!", "NXsender..."] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
   */
  depinsendmsg: "depinsendmsg",
  /**
   * depinsignrpc method request
   * Sign a complete protocol 6 or 7 request for the explicit remote destination. Returns request, preimage and request_hash.
   * A protocol 7 request may be signed by a strict PQ address; the caller seals it afterwards (doc/depin-pq-mode.md).
   */
  depinsignrpc: "depinsignrpc",
  /**
   * depinsubmitmsg request
   * Submit a signed request with args.encrypted in classic mode or args.message in PQ mode. Returns result, hash and timestamp.
   * Pass one JSON request object. The result above describes the signed response body.
   * The pool serves protocol 6 (classic) or 7 (PQ). Use depinsignrpc on the signing wallet for authenticated requests.
   * See doc/depin-request-signatures.md and doc/depin-pq-mode.md for request and envelope formats.
   */
  depinsubmitmsg: "depinsubmitmsg",
  /** disconnectnode "[address]" [nodeid]
  
  Immediately disconnects from the specified peer node.
  
  Strictly one out of 'address' and 'nodeid' can be provided to identify the node.
  
  To disconnect by nodeid, either set 'address' to the empty string, or call using the named 'nodeid' argument only.
  
  Arguments:
  1. "address"     (string, optional) The IP address/port of the node
  2. "nodeid"      (number, optional) The node ID (see getpeerinfo for node IDs)
  
  Examples:
  > neurai-cli disconnectnode "192.168.0.6:19000"
  > neurai-cli disconnectnode "" 1
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "disconnectnode", "params": ["192.168.0.6:19000"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "disconnectnode", "params": ["", 1] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  disconnectnode: "disconnectnode",
  /** distributereward "asset_name" snapshot_height "distribution_asset_name" gross_distribution_amount ( "exception_addresses" ) ( "change_address" )
  
  Retired (NIP-048): the node no longer sends reward payments.
  Use getdistributionplan to compute the payments, then send them from your wallet.
  **/
  distributereward: "distributereward",
  /** dumpextkeypq
  
  Returns the master extended private key of an unlocked PQ wallet.
  WARNING: exposes the master secret — keep it safe.
  
  Result:
  A Base58Check string starting with xpqp on mainnet or tpqp on testnet and regtest.
  
  Examples:
  > neurai-cli dumpextkeypq
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "dumpextkeypq", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  dumpextkeypq: "dumpextkeypq",
  /** dumpprivkey "address"
  
  Reveals the private key corresponding to 'address'.
  Then the importprivkey can be used with this output
  
  Arguments:
  1. "address"   (string, required) The neurai address for the private key
  
  Result:
  "key"                (string) The private key
  
  Examples:
  > neurai-cli dumpprivkey "myaddress"
  > neurai-cli importprivkey "mykey"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "dumpprivkey", "params": ["myaddress"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  dumpprivkey: "dumpprivkey",
  /** dumpwallet "filename"
  
  Dumps all wallet keys in a human-readable format to a server-side file. This does not allow overwriting existing files.
  
  Arguments:
  1. "filename"    (string, required) The filename with path (either absolute or relative to neuraid)
  
  Result:
  {                           (json object)
    "filename" : "path",   (string) The filename with full absolute path
  }
  
  Examples:
  > neurai-cli dumpwallet "test"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "dumpwallet", "params": ["test"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  dumpwallet: "dumpwallet",
  /** encryptwallet "passphrase"
  
  Encrypts the wallet with 'passphrase'. This is for first time encryption.
  After this, any calls that interact with private keys such as sending or signing
  will require the passphrase to be set prior the making these calls.
  Use the walletpassphrase call for this, and then walletlock call.
  If the wallet is already encrypted, use the walletpassphrasechange call.
  Note that this will shutdown the server.
  
  Arguments:
  1. "passphrase"    (string) The pass phrase to encrypt the wallet with. It must be at least 1 character, but should be long.
  
  Examples:
  
  Encrypt your wallet
  > neurai-cli encryptwallet "my pass phrase"
  
  Now set the passphrase to use the wallet, such as for signing or sending neurai
  > neurai-cli walletpassphrase "my pass phrase"
  
  Now we can do something like sign
  > neurai-cli signmessage "address" "test message"
  
  Now lock the wallet again by removing the passphrase
  > neurai-cli walletlock
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "encryptwallet", "params": ["my pass phrase"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  encryptwallet: "encryptwallet",
  /** estimatefee nblocks
  
  DEPRECATED. Please use estimatesmartfee for more intelligent estimates.
  Estimates the approximate fee per kilobyte needed for a transaction to begin
  confirmation within nblocks blocks. Uses virtual transaction size of transaction
  as defined in BIP 141 (witness data is discounted).
  
  Arguments:
  1. nblocks     (numeric, required)
  
  Result:
  n              (numeric) estimated fee-per-kilobyte
  
  A negative value is returned if not enough transactions and blocks
  have been observed to make an estimate.
  -1 is always returned for nblocks == 1 as it is impossible to calculate
  a fee that is high enough to get reliably included in the next block.
  
  Example:
  > neurai-cli estimatefee 6
  **/
  estimatefee: "estimatefee",
  /** estimatesmartfee conf_target ("estimate_mode")
  
  Estimates the approximate fee per kilobyte needed for a transaction to begin
  confirmation within conf_target blocks if possible and return the number of blocks
  for which the estimate is valid. Uses virtual transaction size as defined
  in BIP 141 (witness data is discounted).
  
  Arguments:
  1. conf_target     (numeric) Confirmation target in blocks (1 - 1008)
  2. "estimate_mode" (string, optional, default=CONSERVATIVE) The fee estimate mode.
                     Whether to return a more conservative estimate which also satisfies
                     a longer history. A conservative estimate potentially returns a
                     higher feerate and is more likely to be sufficient for the desired
                     target, but is not as responsive to short term drops in the
                     prevailing fee market.  Must be one of:
         "UNSET" (defaults to CONSERVATIVE)
         "ECONOMICAL"
         "CONSERVATIVE"
  
  Result:
  {
    "feerate" : x.x,     (numeric, optional) estimate fee rate in XNA/kB
    "errors": [ str... ] (json array of strings, optional) Errors encountered during processing
    "blocks" : n         (numeric) block number where estimate was found
  }
  
  The request target will be clamped between 2 and the highest target
  fee estimation is able to return based on how long it has been running.
  An error is returned if not enough transactions and blocks
  have been observed to make an estimate for any number of blocks.
  
  Example:
  > neurai-cli estimatesmartfee 6
  **/
  estimatesmartfee: "estimatesmartfee",
  /** exportprivateauditkey ( account )
  Export a sensitive, long-lived Seldon test account read key. Requires an unlocked wallet.
  View keys disclose incoming notes including change. Audit keys also reveal spends and sender copies.
  The key covers past and future activity and cannot be revoked. Keep it out of logs and shell history.
  Returns an encoded key for importprivateviewkey. Account defaults to 0.**/
  exportprivateauditkey: "exportprivateauditkey",
  /** exportprivateauditreport handle ( startheight endheight )
  Scan confirmed test-chain activity for one imported session. Heights are inclusive.
  Incoming keys show receipts including change. Audit keys additionally match spent notes.
  Returns JSON in integer base units, up to 1000 events. No files are written.**/
  exportprivateauditreport: "exportprivateauditreport",
  /** exportprivateviewkey ( account )
  Export a sensitive, long-lived Seldon test account read key. Requires an unlocked wallet.
  View keys disclose incoming notes including change. Audit keys also reveal spends and sender copies.
  The key covers past and future activity and cannot be revoked. Keep it out of logs and shell history.
  Returns an encoded key for importprivateviewkey. Account defaults to 0.**/
  exportprivateviewkey: "exportprivateviewkey",
  /** exportsilentpaymentviewkey "acknowledge"
  
  Returns the view key (b_scan and B_spend) of this wallet's silent payment code.
  Whoever holds it can find and link every payment to the code, but cannot spend them.
  Never combine it with an exported payment private key: together they reveal the spend key.
  The result is a secret: from a shell, prefer a terminal that is not recorded or logged.
  
  Arguments:
  1. "acknowledge"   (string, required) must be "reveal view key"
  
  Result:
  {
    "scan_private_key": "hex", "spend_pubkey": "hex", "network": "str"
  }
  
  Examples:
  > neurai-cli exportsilentpaymentviewkey "reveal view key"
  **/
  exportsilentpaymentviewkey: "exportsilentpaymentviewkey",
  /** exportxpqpub count ( chain offset )
  
  Generate ML-DSA-44 public keys from an unlocked PQ wallet.
  
  Arguments:
  1. count   (numeric, required) Number of pubkeys to generate (max 1000)
  2. chain   (numeric, optional, default=0) Chain index (0=external, 1=change)
  3. offset  (numeric, optional, default=0) Starting index
  
  Result:
  An object with chain, offset and count (numbers), merkle_root (hex string)
  and hex (the hex-encoded xpqpub binary blob).
  
  Examples:
  > neurai-cli exportxpqpub 20
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "exportxpqpub", "params": [20, 0, 0] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  exportxpqpub: "exportxpqpub",
  /** forgetprivateviewkey handle
  Remove a read session. Copies of the exported key remain usable.**/
  forgetprivateviewkey: "forgetprivateviewkey",
  /** freezeaddress asset_name address (change_address) (asset_data)
  
  Freeze an address from transferring a restricted asset
  
  Arguments:
  1. "asset_name"       (string, required) the name of the restricted asset you want to freeze
  2. "address"          (string, required) the address that will be frozen
  3. "change_address"   (string, optional) The change address for the owner token of the restricted asset
  4. "asset_data"       (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli freezeaddress '$RESTRICTED_ASSET' "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "freezeaddress", "params": ["$RESTRICTED_ASSET", "address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli freezeaddress '$RESTRICTED_ASSET' "address" "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "freezeaddress", "params": ["$RESTRICTED_ASSET", "address", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  freezeaddress: "freezeaddress",
  /** freezedepin "asset_name" "address" ("change_address")
  
  Freeze a DEPIN asset for a specific address (owner only)
  
  The address will still hold the asset but it will be marked as invalid
  
  Requires the owner token (&ASSET!) in the wallet
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  2. "address"          (string, required) The address to freeze
  3. "change_address"   (string, optional) The change address for the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli freezedepin "&FRANCE" "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "freezedepin", "params": ["&FRANCE", "address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  freezedepin: "freezedepin",
  /** freezerestrictedasset asset_name (change_address) (asset_data)
  
  Freeze all trading for a specific restricted asset
  
  Arguments:
  1. "asset_name"       (string, required) the name of the restricted asset you want to unfreeze
  2. "change_address"   (string, optional) The change address for the owner token of the restricted asset
  3. "asset_data"       (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli freezerestrictedasset '$RESTRICTED_ASSET'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "freezerestrictedasset", "params": ["$RESTRICTED_ASSET"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli freezerestrictedasset '$RESTRICTED_ASSET' "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "freezerestrictedasset", "params": ["$RESTRICTED_ASSET", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  freezerestrictedasset: "freezerestrictedasset",
  /** fundrawtransaction "hexstring" ( options )
  
  Add inputs to a transaction until it has enough in value to meet its out value.
  This will not modify existing inputs, and will add at most one change output to the outputs.
  No existing outputs will be modified unless "subtractFeeFromOutputs" is specified.
  Note that inputs which were signed may need to be resigned after completion since in/outputs have been added.
  The inputs added will not be signed, use signrawtransaction for that.
  Note that all existing inputs must have their previous output transaction be in the wallet.
  Note that all inputs selected must be of standard form and P2SH scripts must be
  in the wallet using importaddress or addmultisigaddress (to calculate fees).
  You can see whether this is the case by checking the "solvable" field in the listunspent output.
  Only pay-to-pubkey, multisig, and P2SH versions thereof are currently supported for watch-only
  
  Arguments:
  1. "hexstring"           (string, required) The hex string of the raw transaction
  2. options                 (object, optional)
     {
       "changeAddress"          (string, optional, default pool address) The neurai address to receive the change
       "changePosition"         (numeric, optional, default random) The index of the change output
       "includeWatching"        (boolean, optional, default false) Also select inputs which are watch only
       "lockUnspents"           (boolean, optional, default false) Lock selected unspent outputs
       "feeRate"                (numeric, optional, default not set: makes wallet determine the fee) Set a specific fee rate in XNA/kB
       "subtractFeeFromOutputs" (array, optional) A json array of integers.
                                The fee will be equally deducted from the amount of each specified output.
                                The outputs are specified by their zero-based index, before any change output is added.
                                Those recipients will receive less neurais than you enter in their corresponding amount field.
                                If no outputs are specified here, the sender pays the fee.
                                    [vout_index,...]
       "conf_target"            (numeric, optional) Confirmation target (in blocks)
       "estimate_mode"          (string, optional, default=UNSET) The fee estimate mode, must be one of:
           "UNSET"
           "ECONOMICAL"
           "CONSERVATIVE"
     }
                           for backward compatibility: passing in a true instead of an object will result in {"includeWatching":true}
  
  Result:
  {
    "hex":       "value", (string)  The resulting raw transaction (hex-encoded string)
    "fee":       n,         (numeric) Fee in XNA the resulting transaction pays
    "changepos": n          (numeric) The position of the added change output, or -1
  }
  
  Examples:
  
  Create a transaction with no inputs
  > neurai-cli createrawtransaction "[]" "{\"myaddress\":0.01}"
  
  Add sufficient unsigned inputs to meet the output value
  > neurai-cli fundrawtransaction "rawtransactionhex"
  
  Sign the transaction
  > neurai-cli signrawtransaction "fundedtransactionhex"
  
  Send the transaction
  > neurai-cli sendrawtransaction "signedtransactionhex"
  **/
  fundrawtransaction: "fundrawtransaction",
  /** generate nblocks ( maxtries )
  
  Mine up to nblocks blocks immediately (before the RPC call returns) to an address in the wallet.
  
  Arguments:
  1. nblocks      (numeric, required) How many blocks are generated immediately.
  2. maxtries     (numeric, optional) How many iterations to try (default = 1000000).
  
  Result:
  [ blockhashes ]     (array) hashes of blocks generated
  
  Examples:
  
  Generate 11 blocks
  > neurai-cli generate 11
  **/
  generate: "generate",
  /** generatetoaddress nblocks address (maxtries)
  
  Mine blocks immediately to a specified address (before the RPC call returns)
  
  Arguments:
  1. nblocks      (numeric, required) How many blocks are generated immediately.
  2. address      (string, required) The address to send the newly generated neurai to.
  3. maxtries     (numeric, optional) How many iterations to try (default = 1000000).
  
  Result:
  [ blockhashes ]     (array) hashes of blocks generated
  
  Examples:
  
  Generate 11 blocks to myaddress
  > neurai-cli generatetoaddress 11 "myaddress"
  **/
  generatetoaddress: "generatetoaddress",
  /** getaccount "address"
  
  DEPRECATED. Returns the account associated with the given address.
  
  Arguments:
  1. "address"         (string, required) The neurai address for account lookup.
  
  Result:
  "accountname"        (string) the account address
  
  Examples:
  > neurai-cli getaccount "<address1>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaccount", "params": ["<address1>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaccount: "getaccount",
  /** getaccountaddress "account"
  
  DEPRECATED. Returns the current Neurai address for receiving payments to this account.
  
  Arguments:
  1. "account"       (string, required) The account name for the address. It can also be set to the empty string "" to represent the default account. The account does not need to exist, it will be created and a new address created  if there is no account by the given name.
  
  Result:
  "address"          (string) The account neurai address
  
  Examples:
  > neurai-cli getaccountaddress
  > neurai-cli getaccountaddress ""
  > neurai-cli getaccountaddress "myaccount"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaccountaddress", "params": ["myaccount"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaccountaddress: "getaccountaddress",
  /** getaddednodeinfo ( "node" )
  
  Returns information about the given added node, or all added nodes
  (note that onetry addnodes are not listed here)
  
  Arguments:
  1. "node"   (string, optional) If provided, return information about this specific node, otherwise all nodes are returned.
  
  Result:
  [
    {
      "addednode" : "192.168.0.201",   (string) The node IP address or name (as provided to addnode)
      "connected" : true|false,          (boolean) If connected
      "addresses" : [                    (list of objects) Only when connected = true
         {
           "address" : "192.168.0.201:19000",  (string) The neurai server IP and port we're connected to
           "connected" : "outbound"           (string) connection, inbound or outbound
         }
       ]
    }
    ,...
  ]
  
  Examples:
  > neurai-cli getaddednodeinfo "192.168.0.201"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddednodeinfo", "params": ["192.168.0.201"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddednodeinfo: "getaddednodeinfo",
  /** getaddressbalance {"addresses":["address",...]} ( includeAssets )
  
  Return balances for one or more addresses (requires addressindex to be enabled).
  
  Arguments:
  {
    "addresses":
      [
        "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
        ,...
      ]
  },
  "includeAssets" (boolean, optional, default false)  If true this will return an expanded result which includes asset balances
  
  
  Result:
  {
    "balance"  (number) Current balance in base units
    "received"  (number) Base units received (including change)
  }
  OR
  [
    {
      "assetName"  (string) The asset associated with the balance (XNA for Neurai)
      "balance"  (number) Current balance in base units
      "received"  (number) Base units received (including change)
    },...
  
  ]
  Examples:
  > neurai-cli getaddressbalance '{"addresses": ["<address>"]}'
  > neurai-cli getaddressbalance '{"addresses": ["<address>"]}' true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressbalance", "params": [{"addresses": ["<address>"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressbalance", "params": [{"addresses": ["<address>"]}, true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddressbalance: "getaddressbalance",
  /** getaddressdeltas {"addresses":["address",...]}
  
  Returns all changes for an address (requires addressindex to be enabled).
  
  Arguments:
  {
    "addresses"
      [
        "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
        ,...
      ]
    "start" (number) The start block height
    "end" (number) The end block height
    "chainInfo" (boolean) Include chain info in results, only applies if start and end specified
    "assetName"   (string, optional) Get deltas for a particular asset instead of XNA ('*' for all assets).
  }
  
  Result:
  [
    {
      "assetName"  (string) The asset associated with the deltas (XNA for Neurai)
      "satoshis"  (number) The difference of satoshis
      "txid"  (string) The related txid
      "index"  (number) The related input or output index
      "blockindex" (number) Transaction position in the block
      "height"  (number) The block height
      "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
    }
  ]
  With chainInfo and a height range, the result is an object containing deltas, start and end.
  
  Examples:
  > neurai-cli getaddressdeltas '{"addresses": ["<address>"]}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressdeltas", "params": [{"addresses": ["<address>"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getaddressdeltas '{"addresses": ["<address>"],"assetName":"MY_ASSET"}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressdeltas", "params": [{"addresses": ["<address>"],"assetName":"MY_ASSET"}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddressdeltas: "getaddressdeltas",
  /** getaddressesbyaccount "account"
  
  DEPRECATED. Returns the list of addresses for the given account.
  
  Arguments:
  1. "account"        (string, required) The account name.
  
  Result:
  [                     (json array of string)
    "address"         (string) a neurai address associated with the given account
    ,...
  ]
  
  Examples:
  > neurai-cli getaddressesbyaccount "tabby"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressesbyaccount", "params": ["tabby"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddressesbyaccount: "getaddressesbyaccount",
  /** getaddressmempool {"addresses":["address",...]} ( includeAssets )
  
  Returns all mempool deltas for an address (requires addressindex to be enabled).
  
  Arguments:
  {
    "addresses"
      [
        "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
        ,...
      ]
  },
  "includeAssets" (boolean, optional, default false)  If true this will return an expanded result which includes asset deltas
  
  Result:
  [
    {
      "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
      "assetName"  (string) The name of the associated asset (XNA for Neurai)
      "txid"  (string) The related txid
      "index"  (number) The related input or output index
      "satoshis"  (number) The difference of satoshis
      "timestamp"  (number) The time the transaction entered the mempool (seconds)
      "prevtxid"  (string) The previous txid (if spending)
      "prevout"  (number) The previous transaction output index (if spending)
    }
  ]
  
  Examples:
  > neurai-cli getaddressmempool '{"addresses": ["<address>"]}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressmempool", "params": [{"addresses": ["<address>"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getaddressmempool '{"addresses": ["<address>"]}' true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressmempool", "params": [{"addresses": ["<address>"]}, true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddressmempool: "getaddressmempool",
  /** getaddresstxids {"addresses":["address",...]} ( includeAssets )
  
  Return transaction IDs for one or more addresses (requires addressindex to be enabled).
  
  Arguments:
  {
    "addresses"
      [
        "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
        ,...
      ]
    "start" (number, optional) The start block height
    "end" (number, optional) The end block height
  },
  "includeAssets" (boolean, optional, default false)  If true this will return an expanded result which includes asset transactions
  
  Result:
  [
    "transactionid"  (string) The transaction id
    ,...
  ]
  
  Examples:
  > neurai-cli getaddresstxids '{"addresses": ["<address>"]}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddresstxids", "params": [{"addresses": ["<address>"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getaddresstxids '{"addresses": ["<address>"]}' true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddresstxids", "params": [{"addresses": ["<address>"]}, true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddresstxids: "getaddresstxids",
  /** getaddressutxos {"addresses":["address",...]}
  
  Returns all unspent outputs for an address (requires addressindex to be enabled).
  
  Arguments:
  {
    "addresses"
      [
        "address"  (string) A Neurai address (Base58, AuthScript, strict PQ or strict ECDSA)
        ,...
      ],
    "chainInfo"  (boolean, optional, default false) Include chain info with results
    "assetName"   (string, optional) Get UTXOs for a particular asset instead of XNA ('*' for all assets).
  }
  
  Result
  [
    {
      "address"  (string) The Neurai address
      "assetName" (string) The asset associated with the UTXOs (XNA for Neurai)
      "txid"  (string) The output txid
      "height"  (number) The block height
      "outputIndex"  (number) The output index
      "script"  (string) The script hex encoded
      "satoshis"  (number) The number of satoshis of the output
    }
  ]
  With chainInfo, the result is an object containing utxos, hash and height.
  
  Examples:
  > neurai-cli getaddressutxos '{"addresses": ["<address>"]}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressutxos", "params": [{"addresses": ["<address>"]}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getaddressutxos '{"addresses": ["<address>"],"assetName":"MY_ASSET"}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getaddressutxos", "params": [{"addresses": ["<address>"],"assetName":"MY_ASSET"}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getaddressutxos: "getaddressutxos",
  /** getassetdata "asset_name"
  
  Returns assets metadata if that asset exists
  
  Arguments:
  1. "asset_name"               (string, required) the name of the asset
  
  Result:
  {
    name: (string),
    amount: (number),
    units: (number),
    reissuable: (number),
    has_ipfs: (number),
    ipfs_hash: (hash), (only if has_ipfs = 1 and that data is a ipfs hash)
    txid_hash: (hash), (only if has_ipfs = 1 and that data is a txid hash)
    verifier_string: (string)
    transfer_state: (string) "closed" | "open" | "sealed" (only for DEPIN assets, names starting with &)
  }
  
  Examples:
  > neurai-cli getassetdata "ASSET_NAME"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getassetdata", "params": ["ASSET_NAME"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getassetdata: "getassetdata",
  /** getbalance ( "account" minconf include_watchonly )
  
  If account is not specified, returns the server's total available balance.
  If account is specified (DEPRECATED), returns the balance in the account.
  Note that the account "" is not the same as leaving the parameter out.
  The server total may be different to the balance in the default "" account.
  
  Arguments:
  1. "account"         (string, optional) DEPRECATED. The account string may be given as a
                       specific account name to find the balance associated with wallet keys in
                       a named account, or as the empty string ("") to find the balance
                       associated with wallet keys not in any named account, or as "*" to find
                       the balance associated with all wallet keys regardless of account.
                       When this option is specified, it calculates the balance in a different
                       way than when it is not specified, and which can count spends twice when
                       there are conflicting pending transactions (such as those created by
                       the bumpfee command), temporarily resulting in low or even negative
                       balances. In general, account balance calculation is not considered
                       reliable and has resulted in confusing outcomes, so it is recommended to
                       avoid passing this argument.
  2. minconf           (numeric, optional, default=1) Only include transactions confirmed at least this many times.
  3. include_watchonly (bool, optional, default=false) Also include balance in watch-only addresses (see 'importaddress')
  
  Result:
  amount              (numeric) The total amount in XNA received for this account.
  
  Examples:
  
  The total amount in the wallet with 1 or more confirmations
  > neurai-cli getbalance
  
  The total amount in the wallet at least 6 blocks confirmed
  > neurai-cli getbalance "*" 6
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getbalance", "params": ["*", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getbalance: "getbalance",
  /** getbestblockhash
  
  Return the hash of the active chain tip.
  
  Result:
  "hex"      (string) the block hash hex encoded
  
  Examples:
  > neurai-cli getbestblockhash
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getbestblockhash", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getbestblockhash: "getbestblockhash",
  /** getblock "blockhash" ( verbosity )
  
  If verbosity is 0, returns a string that is serialized, hex-encoded data for block 'hash'.
  If verbosity is 1, returns an Object with information about block <hash>.
  If verbosity is 2, returns an Object with information about block <hash> and information about each transaction.
  If verbosity is 3, returns the same as verbosity 2 plus a "prevout" object in each input with the spent output
  (generated, height, value, scriptPubKey), read from the block undo data. This works without -txindex.
  
  Arguments:
  1. "blockhash"          (string, required) The block hash
  2. verbosity              (numeric, optional, default=1) 0 for hex encoded data, 1 for a json object, 2 for json object with transaction data, and 3 for json object with transaction data and spent outputs
  
  Result (for verbosity = 0):
  "data"             (string) A string that is serialized, hex-encoded data for block 'hash'.
  
  Result (for verbosity = 1):
  {
    "hash" : "hash",     (string) the block hash (same as provided)
    "confirmations" : n,   (numeric) The number of confirmations, or -1 if the block is not on the main chain
    "size" : n,            (numeric) The block size
    "strippedsize" : n,    (numeric) The block size excluding witness data
    "weight" : n           (numeric) The block weight as defined in BIP 141
    "height" : n,          (numeric) The block height or index
    "version" : n,         (numeric) The block version
    "versionHex" : "00000000", (string) The block version formatted in hexadecimal
    "merkleroot" : "xxxx", (string) The merkle root
    "tx" : [               (array of string) The transaction ids
       "transactionid"     (string) The transaction id
       ,...
    ],
    "time" : ttt,          (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
    "mediantime" : ttt,    (numeric) The median block time in seconds since epoch (Jan 1 1970 GMT)
    "headerhash": "hex",    (string) KAWPOW header hash
    "mixhash": "hex",       (string) KAWPOW mix hash
    "nonce64": n,           (numeric) KAWPOW nonce
    "nonce" : n,           (numeric) The nonce
    "bits" : "1d00ffff", (string) The bits
    "difficulty" : x.xxx,  (numeric) The difficulty
    "chainwork" : "xxxx",  (string) Expected number of hashes required to produce the chain up to this block (in hex)
    "previousblockhash" : "hash",  (string) The hash of the previous block
    "nextblockhash" : "hash"       (string) The hash of the next block
  }
  
  Result (for verbosity = 2):
  {
    ...,                     Same output as verbosity = 1.
    "tx" : [               (array of Objects) The transactions in the format of the getrawtransaction RPC. Different from verbosity = 1 "tx" result.
           ,...
    ],
    ,...                     Same output as verbosity = 1.
  }
  
  Examples:
  > neurai-cli getblock "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblock", "params": ["00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblock: "getblock",
  /** getblockchaininfo
  Returns an object containing various state info regarding blockchain processing.
  
  Result:
  {
    "chain": "xxxx",        (string) current network name as defined in BIP70 (main, test, regtest)
    "blocks": xxxxxx,         (numeric) the current number of blocks processed in the server
    "asset_marker": "xxxx",  (string) marker required for new asset outputs in the next block ("rvn" or "xna")
    "headers": xxxxxx,        (numeric) the current number of headers we have validated
    "bestblockhash": "...", (string) the hash of the currently best block
    "difficulty": xxxxxx,     (numeric) the current difficulty
    "difficulty_algorithm": "xxx", (string) BTC or DGW-180
    "DGW_activation_height": n,    (number) included before DGW activation
    "seldon": {...},               (object) independent activation_height, active_at_tip and active_for_next_block when compiled in
    "zk_portable_tree": {...},     (object) activation_height, active_at_tip and active_for_next_block
    "mediantime": xxxxxx,     (numeric) median time for the current best block
    "verificationprogress": xxxx, (numeric) estimate of verification progress [0..1]
    "chainwork": "xxxx"     (string) total amount of work in active chain, in hexadecimal
    "size_on_disk": xxxxxx,   (numeric) the estimated size of the block and undo files on disk
    "pruned": xx,             (boolean) if the blocks are subject to pruning
    "positronic": {           (object) Positronic flags exclude the independent seldon_v1 height
      "unified": b,           (boolean) whether all rules share the same schedule
      "activation_height": n, (numeric or null) common height, null if split or unscheduled
      "active_at_tip": b,     (boolean) all rules apply to the current block
      "active_for_next_block": b, (boolean) all rules apply to the candidate block
      "heights": {...}        (object) first block per rule, null if unscheduled
    },
    "zk_public_tree": {       (object) profile-2 public-transition activation
      "activation_height": n, (numeric or null) scheduled height, null when unscheduled
      "active_at_tip": b,     (boolean) whether the current block uses profile 2
      "active_for_next_block": b (boolean) whether a candidate block uses profile 2
    },
    "signature_opcodes": {    (object) activation of the optional signature opcodes, which share one height
      "activation_height": n, (numeric or null) scheduled height, null when unscheduled
      "active_at_tip": b,     (boolean) whether the current block accepts them
      "active_for_next_block": b, (boolean) whether a candidate block accepts them
      "opcodes": {            (object) whether each opcode is enabled on this network
        "checksigfromstack": b, "checksig_ed25519": b, "checksigadd": b, "checksig_p256": b
      }
    },
    "pruneheight": xxxxxx,    (numeric) lowest-height complete block stored (only present if pruning is enabled)
    "automatic_pruning": xx,  (boolean) whether automatic pruning is enabled (only present if pruning is enabled)
    "prune_target_size": xxxxxx,  (numeric) the target size used by pruning (only present if automatic pruning is enabled)
    "softforks": [            (array) status of softforks in progress
       {
          "id": "xxxx",        (string) name of softfork
          "version": xx,         (numeric) block version
          "reject": {            (object) progress toward rejecting pre-softfork blocks
             "status": xx,       (boolean) true if threshold reached
          },
       }, ...
    ],
    "bip9_softforks": {          (object) status of BIP9 softforks in progress
       "xxxx" : {                (string) name of the softfork
          "status": "xxxx",    (string) one of "defined", "started", "locked_in", "active", "failed"
          "bit": xx,             (numeric) the bit (0-28) in the block version field used to signal this softfork (only for "started" status)
          "startTime": xx,       (numeric) the minimum median time past of a block at which the bit gains its meaning
          "timeout": xx,         (numeric) the median time past of a block at which the deployment is considered failed if not yet locked in
          "since": xx,           (numeric) height of the first block to which the status applies
          "statistics": {        (object) numeric statistics about BIP9 signalling for a softfork (only for "started" status)
             "period": xx,       (numeric) the length in blocks of the BIP9 signalling period
             "threshold": xx,    (numeric) the number of blocks with the version bit set required to activate the feature
             "elapsed": xx,      (numeric) the number of blocks elapsed since the beginning of the current period
             "count": xx,        (numeric) the number of blocks with the version bit set in the current period
             "possible": xx      (boolean) returns false if there are not enough blocks left in this period to pass activation threshold
          }
       }
    }
    "asset_services": {          (object) legacy asset modules (NIP-048)
       "messages": {
          "active": xx,          (boolean) legacy asset messaging stores are open
          "store_on_disk": xx    (boolean) the data directory has a messages store
       },
       "rewards": {
          "active": xx,          (boolean) reward snapshot stores are open
          "store_on_disk": xx,   (boolean) the data directory has a rewards store
          "assetindex": xx       (boolean) -assetindex, which the reward RPCs require
       }
    },
    "warnings" : "...",         (string) any network and blockchain warnings.
  }
  
  Examples:
  > neurai-cli getblockchaininfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockchaininfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:28701/**/
  getblockchaininfo: "getblockchaininfo",
  /** getblockcount
  
  Return the height of the active chain tip. Genesis has height zero.
  
  Result:
  n    (numeric) The current block count
  
  Examples:
  > neurai-cli getblockcount
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockcount", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblockcount: "getblockcount",
  /** getblockdeltas "blockhash"
  
  Return address changes for an active-chain block. Requires the block data on disk
  and -spentindex for previous outputs. Pruned blocks may be unavailable.
  
  Arguments:
  1. "blockhash" (string, required) The block hash in hex.
  
  Result:
  A block object with hash, height, confirmations and a deltas array. Each entry
  contains txid, index, inputs and outputs. Amounts in satoshis are signed base units.
  
  Examples:
  > neurai-cli getblockdeltas "<blockhash>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockdeltas", "params": ["<blockhash>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblockdeltas: "getblockdeltas",
  /** getblockhash height
  
  Returns hash of block in best-block-chain at height provided.
  
  Arguments:
  1. height         (numeric, required) The height index
  
  Result:
  "hash"         (string) The block hash
  
  Examples:
  > neurai-cli getblockhash 1000
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockhash", "params": [1000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblockhash: "getblockhash",
  /** getblockhashes high low ( options )
  
  List block hashes in the given timestamp range. Requires -timestampindex.
  
  Arguments:
  1. high         (numeric, required) The newer block timestamp
  2. low          (numeric, required) The older block timestamp
  3. options      (object, optional) Filters and output format
      {
        "noOrphans":true   (boolean) will only include blocks on the main chain
        "logicalTimes":true   (boolean) will include logical timestamps with hashes
      }
  
  Result:
  [
    "hash"         (string) The block hash
  ]
  [
    {
      "blockhash": (string) The block hash
      "logicalts": (numeric) The logical timestamp
    }
  ]
  
  Examples:
  > neurai-cli getblockhashes 1231614698 1231024505
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockhashes", "params": [1231614698, 1231024505] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getblockhashes 1231614698 1231024505 '{"noOrphans":false, "logicalTimes":true}'
  **/
  getblockhashes: "getblockhashes",
  /** getblockheader "blockhash" ( verbose )
  
  If verbose is false, returns a string that is serialized, hex-encoded data for the block header.
  If verbose is true, returns an Object with information about the block header.
  
  Arguments:
  1. "blockhash"     (string, required) The block hash
  2. verbose           (boolean, optional, default=true) true for a json object, false for the hex encoded data
  
  Result (for verbose = true):
  {
    "hash" : "hash",     (string) the block hash (same as provided)
    "confirmations" : n,   (numeric) The number of confirmations, or -1 if the block is not on the main chain
    "height" : n,          (numeric) The block height or index
    "version" : n,         (numeric) The block version
    "versionHex" : "00000000", (string) The block version formatted in hexadecimal
    "merkleroot" : "xxxx", (string) The merkle root
    "time" : ttt,          (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
    "mediantime" : ttt,    (numeric) The median block time in seconds since epoch (Jan 1 1970 GMT)
    "nonce" : n,           (numeric) The nonce
    "bits" : "1d00ffff", (string) The bits
    "difficulty" : x.xxx,  (numeric) The difficulty
    "chainwork" : "0000...1f3"     (string) Expected number of hashes required to produce the current chain (in hex)
    "previousblockhash" : "hash",  (string) The hash of the previous block
    "nextblockhash" : "hash",      (string) The hash of the next block
  }
  
  Result (for verbose=false):
  "data"             (string) A string that is serialized, hex-encoded data for block 'hash'.
  
  Examples:
  > neurai-cli getblockheader "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblockheader", "params": ["00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblockheader: "getblockheader",
  /** getblocktemplate ( template_request )
  
  If the request parameters include a 'mode' key, that is used to explicitly select between the default 'template' request or a 'proposal'.
  It returns data needed to construct a block to work on.
  For full specification, see BIPs 22, 23, 9, and 145:
      https://github.com/neurai/bips/blob/master/bip-0022.mediawiki
      https://github.com/neurai/bips/blob/master/bip-0023.mediawiki
      https://github.com/neurai/bips/blob/master/bip-0009.mediawiki#getblocktemplate_changes
      https://github.com/neurai/bips/blob/master/bip-0145.mediawiki
  
  Arguments:
  1. template_request         (json object, optional) A json object in the following spec
       {
         "mode":"template"    (string, optional) This must be set to "template", "proposal" (see BIP 23), or omitted
         "capabilities":[     (array, optional) A list of strings
             "support"          (string) client side supported feature, 'longpoll', 'coinbasetxn', 'coinbasevalue', 'proposal', 'serverlist', 'workid'
             ,...
         ],
         "rules":[            (array, optional) A list of strings
             "support"          (string) client side supported softfork deployment
             ,...
         ]
       }
  
  
  Result:
  {
    "version" : n,                    (numeric) The preferred block version
    "rules" : [ "rulename", ... ],    (array of strings) specific block rules that are to be enforced
    "vbavailable" : {                 (json object) set of pending, supported versionbit (BIP 9) softfork deployments
        "rulename" : bitnumber          (numeric) identifies the bit number as indicating acceptance and readiness for the named softfork rule
        ,...
    },
    "vbrequired" : n,                 (numeric) bit mask of versionbits the server requires set in submissions
    "previousblockhash" : "xxxx",     (string) The hash of current highest block
    "transactions" : [                (array) contents of non-coinbase transactions that should be included in the next block
        {
           "data" : "xxxx",             (string) transaction data encoded in hexadecimal (byte-for-byte)
           "txid" : "xxxx",             (string) transaction id encoded in little-endian hexadecimal
           "hash" : "xxxx",             (string) hash encoded in little-endian hexadecimal (including witness data)
           "depends" : [                (array) array of numbers
               n                          (numeric) transactions before this one (by 1-based index in 'transactions' list) that must be present in the final block if this one is
               ,...
           ],
           "fee": n,                    (numeric) difference in value between transaction inputs and outputs (in satoshis); for coinbase transactions, this is a negative Number of the total collected block fees (ie, not including the block subsidy); if key is not present, fee is unknown and clients MUST NOT assume there isn't one
           "sigops" : n,                (numeric) total SigOps cost, as counted for purposes of block limits; if key is not present, sigop cost is unknown and clients MUST NOT assume it is zero
           "weight" : n,                (numeric) total transaction weight, as counted for purposes of block limits
           "required" : true|false      (boolean) if provided and true, this transaction must be in the final block
        }
        ,...
    ],
    "coinbaseaux" : {                 (json object) data that should be included in the coinbase's scriptSig content
        "flags" : "xx"                  (string) key name is to be ignored, and value included in scriptSig
    },
    "coinbasevalue" : n,              (numeric) maximum allowable input to coinbase transaction, including the generation award and transaction fees (in satoshis)
    "coinbasetxn" : { ... },          (json object) information for coinbase transaction
    "target" : "xxxx",                (string) The hash target
    "mintime" : xxx,                  (numeric) The minimum timestamp appropriate for next block time in seconds since epoch (Jan 1 1970 GMT), after the median time past and within the consensus cleanup bounds
    "mutable" : [                     (array of string) list of ways the block template may be changed
       "value"                          (string) A way the block template may be changed, e.g. 'time', 'transactions', 'prevblock'
       ,...
    ],
    "noncerange" : "00000000ffffffff",(string) A range of valid nonces
    "sigoplimit" : n,                 (numeric) limit of sigops in blocks
    "sizelimit" : n,                  (numeric) limit of block size
    "weightlimit" : n,                (numeric) limit of block weight
    "curtime" : ttt,                  (numeric) current timestamp in seconds since epoch (Jan 1 1970 GMT)
    "bits" : "xxxxxxxx",              (string) compressed target of next block
    "height" : n                      (numeric) The height of the next block
  }
  
  Examples:
  > neurai-cli getblocktemplate
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getblocktemplate: "getblocktemplate",
  /** getcacheinfo
  
  Result:
  An array containing one object with memory estimates in bytes.
  The object includes "uxto cache size" (legacy spelling), "asset total (exclude dirty)",
  "reissue tracking (memory only)", "asset metadata map", "asset metadata list (est)",
  "dirty cache (est)" and "dirty cache V2 (est)".
  The nested "asset data" object contains "asset address balance" and "reissue data".
  
  Examples:
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getcacheinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli getcacheinfo
  **/
  getcacheinfo: "getcacheinfo",
  /** getchaintips
  Return information about all known tips in the block tree, including the main chain as well as orphaned branches.
  
  Result:
  [
    {
      "height": xxxx,         (numeric) height of the chain tip
      "hash": "xxxx",         (string) block hash of the tip
      "branchlen": 0          (numeric) zero for main chain
      "status": "active"      (string) "active" for the main chain
    },
    {
      "height": xxxx,
      "hash": "xxxx",
      "branchlen": 1          (numeric) length of branch connecting the tip to the main chain
      "status": "xxxx"        (string) status of the chain (active, valid-fork, valid-headers, headers-only, invalid)
    }
  ]
  Possible values for status:
  1.  "invalid"               This branch contains at least one invalid block
  2.  "headers-only"          Not all blocks for this branch are available, but the headers are valid
  3.  "valid-headers"         All blocks are available for this branch, but they were never fully validated
  4.  "valid-fork"            This branch is not part of the active chain, but is fully validated
  5.  "active"                This is the tip of the active main chain, which is certainly valid
  
  Examples:
  > neurai-cli getchaintips
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getchaintips", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getchaintips: "getchaintips",
  /** getchaintxstats ( nblocks blockhash )
  
  Compute statistics about the total number and rate of transactions in the chain.
  
  Arguments:
  1. nblocks      (numeric, optional) Size of the window in number of blocks (default: one month).
  2. "blockhash"  (string, optional) The hash of the block that ends the window.
  
  Result:
  {
    "time": xxxxx,                (numeric) The timestamp for the final block in the window in UNIX format.
    "txcount": xxxxx,             (numeric) The total number of transactions in the chain up to that point.
    "window_block_count": xxxxx,  (numeric) Size of the window in number of blocks.
    "window_tx_count": xxxxx,     (numeric) The number of transactions in the window. Only returned if "window_block_count" is > 0.
    "window_interval": xxxxx,     (numeric) The elapsed time in the window in seconds. Only returned if "window_block_count" is > 0.
    "txrate": x.xx,               (numeric) The average rate of transactions per second in the window. Only returned if "window_interval" is > 0.
  }
  
  Examples:
  > neurai-cli getchaintxstats
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getchaintxstats", "params": [2016] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getchaintxstats: "getchaintxstats",
  /** getchannelmessages "channel" ( {options} )
  
  Returns the messages of an asset channel from the chain-wide index (-channelmessageindex, NIP-048): every
  message an owner token (NAME!) or message channel token (NAME~CHANNEL) carried back to the address it came
  from, whatever the wallet. Expiry is decided at query time against reference_time, so nodes with the same
  chain answer alike.
  
  Arguments:
  1. "channel"                    (string, required) The owner token or message channel
  2. options                      (object, optional)
     {
       "from_height": n,            (number, default 0)
       "to_height": n,              (number, default the tip)
       "include_expired": bool,     (boolean, default false)
       "reference_time": n,         (number, default the median time past of the tip) expiry reference
       "message": "hash",          (string, optional) only messages with this payload
       "include_tx": bool,          (boolean, default false) add the raw transaction
       "include_proof": bool,       (boolean, default false) add a gettxoutproof-style proof
       "limit": n                   (number, default 1000, max 10000) messages per call;
                                     a block is never split, so the last block may go past it
     }
  
  Result:
  {
    "channel": "name",
    "synced_height": n,
    "reference_time": n,
    "messages": [                   (array) in chain order
      {
        "channel": "name",
        "authority": "owner"|"channel",  (string) the token that carried the message
        "txid": "hex", "vout": n,
        "height": n, "block_hash": "hash", "block_time": n,
        "expire_time": n,             (number) 0: never expires
        "expired": true|false,
        "message": "hash",            (string) IPFS hash or 64-hex hash
        "address": "address",         (string) the address that sent it to itself
        "op_return": "hex",           (string, optional) data of the transaction's OP_RETURN output
        "op_return_matches": bool,     (boolean, with op_return) the message is the SHA-256 of that data, so
                                     the data is content the token holder published in full (NIP-048 D1)
        "tx": "hex",                  (string, optional)
        "proof": "hex"                (string, optional) checked with verifytxoutproof
      }, ...
    ],
    "next_from_height": n|null       (number) the limit stopped here: pass it as from_height for the next page
  }
  
  Examples:
  > neurai-cli getchannelmessages "ASSET!"
  > neurai-cli getchannelmessages "ASSET~NEWS" '{"from_height":1000,"include_expired":true}'
  **/
  getchannelmessages: "getchannelmessages",
  /** getconnectioncount
  
  Returns the number of connections to other nodes.
  
  Result:
  n          (numeric) The connection count
  
  Examples:
  > neurai-cli getconnectioncount
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getconnectioncount", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getconnectioncount: "getconnectioncount",
  /** getdifficulty
  
  Returns the proof-of-work difficulty as a multiple of the minimum difficulty.
  
  Result:
  n.nnn       (numeric) the proof-of-work difficulty as a multiple of the minimum difficulty.
  
  Examples:
  > neurai-cli getdifficulty
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getdifficulty", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getdifficulty: "getdifficulty",
  /** getdistributestatus "asset_name" snapshot_height "distribution_asset_name" gross_distribution_amount ( "exception_addresses" )
  
  Look up a historical distribution recorded before NIP-048. Requires -assetindex and -assetrewards.
  Use getdistributionplan for new distributions.
  
  Arguments:
  1. "asset_name"                 (string, required) The asset whose holders received the distribution
  2. "snapshot_height"            (number, required) The block height of the ownership snapshot
  3. "distribution_asset_name"    (string, required) The asset distributed, or XNA
  4. "gross_distribution_amount"  (number, required) The original gross distribution amount
  5. "exception_addresses"        (string, optional) Ownership addresses that should be excluded
  
  Result:
  An object with Asset Name, Height (string), Distribution Name, Distribution Amount and Status,
  or the string "Distribution not found" when no matching record exists.
  
  Examples:
  > neurai-cli getdistributestatus "TRONCO" 12345 "XNA" 1000
  > neurai-cli getdistributestatus "PHATSTACKS" 12345 "DIVIDENDS" 1000 "<address1>,<address2>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getdistributestatus", "params": ["TRONCO", 34987, "DIVIDENDS", 100000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getdistributestatus", "params": ["PHATSTACKS", 34987, "XNA", 100000, "<address1>,<address2>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getdistributestatus: "getdistributestatus",
  /** getdistributionbatches {plan} ( {options} )
  
  Splits the payments of a distribution plan into batches of at most max_outputs recipients, in plan order
  (NIP-048). Each batch pays all its recipients in one transaction. Nothing is spent or locked.
  
  Arguments:
  1. plan                         (object, required) The plan parameters
     {
       "asset_name": "name",              (string, required) as in getdistributionplan
       "snapshot_height": n,              (number, required)
       "distribution_asset_name": "name", (string, required)
       "amount": x.xxx,                   (numeric, required) gross_distribution_amount
       "exception_addresses": "a,b",      (string, optional)
       "remainder": "payer"|"largest",    (string, optional, default "payer")
       "allow_legacy_snapshot": bool,     (boolean, optional, default false)
       "announcement": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "qualifier": "#TAG",           (string, optional) as in getdistributionplan
       "weights": {"address": n, ...}, (object, optional) as in getdistributionplan
       "report": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "allocation": "holdings"|"equal", (string, optional, default "holdings") as in getdistributionplan
       "min_held": x.xxx,               (numeric, optional) as in getdistributionplan
     }
  2. options                      (object, optional)
     {
       "max_outputs": n             (number, default 500, max 1000) recipients per batch
     }
  
  Result:
  {
    "plan_hash": "hex",
    "max_outputs": n,
    "batches": [
      {
        "index": n,
        "batch_id": "hex",          (string) SHA-256 of 0x04 || plan hash || max_outputs || index
        "first_recipient": n,
        "recipient_count": n,
        "amount": x.xxx,            (numeric) total paid by the batch
        "outputs": { ... }          (object) the payments in createrawtransaction format
      }, ...
    ]
  }
  
  Examples:
  > neurai-cli getdistributionbatches '{"asset_name":"TRONCO","snapshot_height":12345,"distribution_asset_name":"XNA","amount":1000}'
  **/
  getdistributionbatches: "getdistributionbatches",
  /** getdistributionplan "asset_name" snapshot_height "distribution_asset_name" gross_distribution_amount ( "exception_addresses" {options} )
  
  Computes, without spending anything, how gross_distribution_amount of the distribution asset is split among the
  holders of asset_name in its snapshot at snapshot_height (NIP-048). Each holder gets floor(amount * held / total)
  in whole units of the distribution asset, or floor(amount / holders) with equal allocation. The plan hash commits
  to the snapshot, the parameters and every payment;
  pay the recipients from any wallet, for instance with getdistributionbatches and createdistributionbatch.
  
  Arguments:
  1. "asset_name"                 (string, required) The asset whose holders receive the distribution
  2. "snapshot_height"            (number, required) The height of a snapshot taken with requestsnapshot
  3. "distribution_asset_name"    (string, required) The asset to distribute, or XNA
  4. "gross_distribution_amount"  (number, required) The amount to split, a multiple of the distribution asset's smallest unit
  5. "exception_addresses"        (string, optional) Comma-separated holder addresses to exclude
  6. options                      (object, optional)
     {
       "remainder": "payer"|"largest", (string, default "payer") Where the undivided remainder goes: it stays with the
                                         payer, or one unit each to the largest fractional parts (ties by script)
       "allow_legacy_snapshot": bool,   (boolean, default false) Accept a snapshot captured before NIP-048, which has no block identity
       "announcement": {                (object, optional) The transaction that announced snapshot_height in advance
         "txid": "hex",                 (see getsnapshotannouncement); the plan then commits to it (format version 2)
         "block_hash": "hex"            (optional) Its block, for nodes without -txindex
       },
       "qualifier": "#TAG",           (string, optional) Only holders directly tagged at the height. Retired subqualifiers are ineligible
       "weights": {"address": n, ...}, (object, optional) Weights of a work report, positive integers; they replace
                                         the holdings, and holders without a weight are excluded
       "report": {"txid": "hex", "block_hash": "hex"} (object, optional) The owner token transfer that anchored
                                         the report hash (SHA-256 of 0x07 || weights)
       "allocation": "holdings"|"equal", (string, default "holdings") Split in proportion to the holdings (or the
                                         report weights), or in equal shares among the eligible holders, whatever
                                         they hold; equal cannot be combined with weights
       "min_held": x.xxx,               (numeric, optional) Only holders with at least this amount of asset_name
     }
  
  A snapshot taken since NIP-048 D3 records, per holder, freezes, DEPIN self-revocations and qualifier tags; such
  holders are excluded. With a qualifier, report weights or both, the plan hash commits to them (format version 3);
  with equal allocation or a minimum holding, it commits to those too (format version 4).
  
  Result:
  {
    "plan_hash": "hex",               (string) SHA-256 commitment to the header and the Merkle root
    "merkle_root": "hex",             (string) RFC 6962 root over the recipients, in order
    "version": n,                     (number) plan format version
    "network": "name",                (string) network the plan belongs to
    "snapshot": {
      "asset_name": "name",
      "height": n,
      "block_hash": "hash",           (string) block the snapshot was captured on; empty for a legacy snapshot
      "snapshot_hash": "hex",         (string) commitment to the snapshot content
      "legacy": true|false,
      "confirmations": n
    },
    "distribution_asset_name": "name",
    "amount": x.xxx,                  (numeric) gross_distribution_amount
    "remainder_policy": "payer"|"largest",
    "allocation": "holdings"|"equal",
    "min_held": x.xxx,                (numeric) minimum holding to be eligible, 0 if none
    "exception_addresses": [ "address", ... ], (array) sorted, as committed in the plan hash
    "total_held": x.xxx,              (numeric) holdings of the eligible holders
    "distributed": x.xxx,             (numeric) sum of the payments: the funds the payer needs, before fees
    "remainder": x.xxx,               (numeric) amount left undistributed
    "recipients": [                  (array) payments, ordered by output script
      { "address": "address", "script": "hex", "held": x.xxx, "amount": x.xxx }, ...
    ],
    "zero_amount": [ { "address": "address", "held": x.xxx }, ... ], (array) holders whose share rounds to zero
    "excluded": [ { "address": "address", "held": x.xxx, "reason": "..." }, ... ], (array) reason: exception, burn,
                                     globally_frozen, frozen, self_revoked, missing_qualifier, below_minimum or no_weight
    "announcement": {                (object or null) The announcement, when given
      "txid": "hex", "height": n, "notice": n, "minimum_notice": n   (notice: blocks between announcement and snapshot)
    },
    "verifiability": "announced"|"late_announcement"|"unannounced"  (string) Whether other nodes could capture the
                                     same snapshot: without an announcement made with the minimum notice (-minsnapshotnotice),
                                     recipients rely on the issuer's snapshot or on replaysnapshot
    "qualifier": "#TAG"|null,
    "report": {"hash": "hex", "txid": "hex", "height": n}|null  (recipients then also show their "weight")
  }
  
  Examples:
  > neurai-cli getdistributionplan "TRONCO" 12345 "XNA" 1000
  > neurai-cli getdistributionplan "PHATSTACKS" 12345 "DIVIDENDS" 1000 "" '{"remainder":"largest"}'
  > neurai-cli getdistributionplan "&GRID" 12345 "XNA" 1000 "" '{"allocation":"equal","min_held":1}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getdistributionplan", "params": ["TRONCO", 34987, "DIVIDENDS", 100000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getdistributionplan: "getdistributionplan",
  /** getdistributionproof {plan} "address"
  
  Returns the RFC 6962 inclusion proof of one recipient of a distribution plan (NIP-048). With the plan's
  merkle_root it shows that the payment is part of the plan; it does not show that the amount is right or that
  no recipient is missing (recompute the plan for that).
  
  Arguments:
  1. plan                         (object, required) The plan parameters
     {
       "asset_name": "name",              (string, required) as in getdistributionplan
       "snapshot_height": n,              (number, required)
       "distribution_asset_name": "name", (string, required)
       "amount": x.xxx,                   (numeric, required) gross_distribution_amount
       "exception_addresses": "a,b",      (string, optional)
       "remainder": "payer"|"largest",    (string, optional, default "payer")
       "allow_legacy_snapshot": bool,     (boolean, optional, default false)
       "announcement": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "qualifier": "#TAG",           (string, optional) as in getdistributionplan
       "weights": {"address": n, ...}, (object, optional) as in getdistributionplan
       "report": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "allocation": "holdings"|"equal", (string, optional, default "holdings") as in getdistributionplan
       "min_held": x.xxx,               (numeric, optional) as in getdistributionplan
     }
  2. "address"                    (string, required) A recipient of the plan
  
  Result:
  {
    "plan_hash": "hex",
    "merkle_root": "hex",
    "leaf_count": n,
    "index": n,                       (number) position of the recipient in the plan
    "address": "address",
    "script": "hex",
    "amount": x.xxx,
    "leaf_hash": "hex",               (string) SHA-256 of 0x00 || script || amount
    "path": [ "hex", ... ]            (array) sibling hashes, deepest first
  }
  
  Examples:
  > neurai-cli getdistributionproof '{"asset_name":"TRONCO","snapshot_height":12345,"distribution_asset_name":"XNA","amount":1000}' "address"
  **/
  getdistributionproof: "getdistributionproof",
  /** getgenerate
  
  Return if the server is set to generate coins or not. The default is false.
  It is set with the command line argument -gen (or neurai.conf setting gen)
  It can also be set with the setgenerate call.
  
  Result
  true|false      (boolean) If the server is set to generate coins or not
  
  Examples:
  > neurai-cli getgenerate
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getgenerate", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getgenerate: "getgenerate",
  /** getibdstatus
  Returns header synchronization timing collected since process start.
  request_to_response_us includes peer response and local queueing time.
  
  Result:
  {
    "blocks": n,                         (numeric) current active-chain height
    "headers": n,                        (numeric) best validated header height
    "header_batches": n,                 (numeric) requested header batches received
    "headers_in_batches": n,             (numeric) headers in those batches
    "unsolicited_header_responses": n,      (numeric) header responses without a matching request
    "average_request_to_response_us": n, (numeric) average request-to-response time
    "average_validation_us": n,          (numeric) average local processing time
    "peers": [ ... ]                      (array) per-peer timing counters
  }
  
  Examples:
  > neurai-cli getibdstatus
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getibdstatus", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getibdstatus: "getibdstatus",
  /** getinfo
  
  DEPRECATED. Use getblockchaininfo, getnetworkinfo and getwalletinfo for current node and wallet details.
  
  Result:
  {
    "version": xxxxx,           (numeric) the server version
    "protocolversion": xxxxx,   (numeric) the protocol version
    "walletversion": xxxxx,     (numeric) the wallet version
    "balance": xxxxxxx,         (numeric) the total Neurai balance of the wallet
    "blocks": xxxxxx,           (numeric) the current number of blocks processed in the server
    "timeoffset": xxxxx,        (numeric) the time offset
    "connections": xxxxx,       (numeric) the number of connections
    "proxy": "host:port",       (string, optional) the proxy used by the server
    "difficulty": xxxxxx,       (numeric) the current difficulty
    "testnet": true|false,      (boolean) if the server is using testnet or not
    "keypoololdest": xxxxxx,    (numeric) the timestamp (seconds since Unix epoch) of the oldest pre-generated key in the key pool
    "keypoolsize": xxxx,        (numeric) how many new keys are pre-generated
    "unlocked_until": ttt,      (numeric) the timestamp in seconds since epoch (midnight Jan 1 1970 GMT) that the wallet is unlocked for transfers, or 0 if the wallet is locked
    "paytxfee": x.xxxx,         (numeric) the transaction fee set in XNA/kB
    "relayfee": x.xxxx,         (numeric) minimum relay fee for transactions in XNA/kB
    "errors": "..."             (string) any error messages
  }
  
  Examples:
  > neurai-cli getinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getinfo: "getinfo",
  /** getkawpowhash "header_hash" "mix_hash" "nonce" height ( "target" )
  
  Get the kawpow hash for a block given its block data
  
  Arguments
  1. "header_hash"        (string, required) the header hash given to the GPU miner (exactly 64 hex digits)
  2. "mix_hash"           (string, required) the mix hash mined by the GPU miner (exactly 64 hex digits)
  3. "nonce"              (string, required) 1 to 16 hex digits, optionally prefixed with 0x
  4. "height"             (number, required) the height of the block data that is being hashed
  5. "target"             (string, optional) the target to meet (exactly 64 hex digits)
  
  Result:
  An object with digest and mix_hash (hex), info (string) and result (string "true" or "false")
  indicating whether the mix hash matches. If a target is supplied, meets_target is also a string flag.
  
  Examples:
  > neurai-cli getkawpowhash "header_hash" "mix_hash" "0x100000" 2456
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getkawpowhash", "params": ["header_hash", "mix_hash", "0x100000", 2456] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getkawpowhash: "getkawpowhash",
  /** getmasterkeyinfo
  
  Display the master private and public keys.
  WARNING: This reveals private keys that control wallet funds. Never share this output.
  
  Result:
  {                           (json object)
    "bip32_root_private" : (string) extended master private key,
    "bip32_root_public" :  (string) extended master public key,
    "address_type" : (string) the wallet address type (-addresstype): legacy, pq or ecdsa
    "strict_ecdsa_derivation_path" : (string, ecdsa wallets) account path of its witness v3 keys
    "account_derivation_path" : (string) The derivation path to the account public/private keys
    "external_derivation_path" : (string) The derivation path prefix for receiving addresses
    "internal_derivation_path" : (string) The derivation path prefix for change addresses
    "account_extended_private_key" : (string) extended account private key,
    "account_extended_public_key" :  (string) extended account public key,
  }
  
  Examples:
  > neurai-cli getmasterkeyinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmasterkeyinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmasterkeyinfo: "getmasterkeyinfo",
  /** getmemoryinfo ("mode")
  Returns an object containing information about memory usage.
  Arguments:
  1. "mode" determines what kind of information is returned. This argument is optional, the default mode is "stats".
    - "stats" returns general statistics about memory usage in the daemon.
    - "mallocinfo" returns an XML string describing low-level heap state (only available if compiled with glibc 2.10+).
  
  Result (mode "stats"):
  {
    "locked": {               (json object) Information about locked memory manager
      "used": xxxxx,          (numeric) Number of bytes used
      "free": xxxxx,          (numeric) Number of bytes available in current arenas
      "total": xxxxxxx,       (numeric) Total number of bytes managed
      "locked": xxxxxx,       (numeric) Amount of bytes that succeeded locking. If this number is smaller than total, locking pages failed at some point and key data could be swapped to disk.
      "chunks_used": xxxxx,   (numeric) Number allocated chunks
      "chunks_free": xxxxx,   (numeric) Number unused chunks
    }
  }
  
  Result (mode "mallocinfo"):
  "<malloc version="1">..."
  
  Examples:
  > neurai-cli getmemoryinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmemoryinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmemoryinfo: "getmemoryinfo",
  /** getmempoolancestors txid (verbose)
  
  If txid is in the mempool, returns all in-mempool ancestors.
  
  Arguments:
  1. "txid"                 (string, required) The transaction id (must be in mempool)
  2. verbose                  (boolean, optional, default=false) True for a json object, false for array of transaction ids
  
  Result (for verbose=false):
  [                       (json array of strings)
    "transactionid"           (string) The transaction id of an in-mempool ancestor transaction
    ,...
  ]
  
  Result (for verbose=true):
  {                           (json object)
    "transactionid" : {       (json object)
      "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted. From the NIP-028 height on it also counts the weight of the script work (Poseidon and OP_CHECKASSETAUTH).
      "fee" : n,              (numeric) transaction fee in XNA
      "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority
      "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
      "height" : n,           (numeric) block height when transaction entered pool
      "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
      "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
      "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one)
      "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
      "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
      "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one)
      "poseidonwork" : n,     (numeric) reserved Poseidon permutations for this transaction
      "assetauthwork" : n,    (numeric) OP_CHECKASSETAUTH work units of this transaction
      "wtxid" : hash,         (string) hash of serialized transaction, including witness data
      "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
          "transactionid",    (string) parent transaction id
         ... ]
    }, ...
  }
  
  Examples:
  > neurai-cli getmempoolancestors "mytxid"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolancestors", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmempoolancestors: "getmempoolancestors",
  /** getmempooldescendants txid (verbose)
  
  If txid is in the mempool, returns all in-mempool descendants.
  
  Arguments:
  1. "txid"                 (string, required) The transaction id (must be in mempool)
  2. verbose                  (boolean, optional, default=false) True for a json object, false for array of transaction ids
  
  Result (for verbose=false):
  [                       (json array of strings)
    "transactionid"           (string) The transaction id of an in-mempool descendant transaction
    ,...
  ]
  
  Result (for verbose=true):
  {                           (json object)
    "transactionid" : {       (json object)
      "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted. From the NIP-028 height on it also counts the weight of the script work (Poseidon and OP_CHECKASSETAUTH).
      "fee" : n,              (numeric) transaction fee in XNA
      "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority
      "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
      "height" : n,           (numeric) block height when transaction entered pool
      "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
      "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
      "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one)
      "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
      "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
      "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one)
      "poseidonwork" : n,     (numeric) reserved Poseidon permutations for this transaction
      "assetauthwork" : n,    (numeric) OP_CHECKASSETAUTH work units of this transaction
      "wtxid" : hash,         (string) hash of serialized transaction, including witness data
      "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
          "transactionid",    (string) parent transaction id
         ... ]
    }, ...
  }
  
  Examples:
  > neurai-cli getmempooldescendants "mytxid"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempooldescendants", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmempooldescendants: "getmempooldescendants",
  /** getmempoolentry txid
  
  Returns mempool data for given transaction
  
  Arguments:
  1. "txid"                   (string, required) The transaction id (must be in mempool)
  
  Result:
  {                           (json object)
      "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted. From the NIP-028 height on it also counts the weight of the script work (Poseidon and OP_CHECKASSETAUTH).
      "fee" : n,              (numeric) transaction fee in XNA
      "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority
      "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
      "height" : n,           (numeric) block height when transaction entered pool
      "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
      "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
      "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one)
      "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
      "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
      "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one)
      "poseidonwork" : n,     (numeric) reserved Poseidon permutations for this transaction
      "assetauthwork" : n,    (numeric) OP_CHECKASSETAUTH work units of this transaction
      "wtxid" : hash,         (string) hash of serialized transaction, including witness data
      "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
          "transactionid",    (string) parent transaction id
         ... ]
  }
  
  Examples:
  > neurai-cli getmempoolentry "mytxid"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolentry", "params": ["mytxid"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmempoolentry: "getmempoolentry",
  /** getmempoolinfo
  
  Returns details on the active state of the TX memory pool.
  
  Result:
  {
    "size": xxxxx,               (numeric) Current tx count
    "bytes": xxxxx,              (numeric) Sum of all virtual transaction sizes as defined in BIP 141. Differs from actual serialized size because witness data is discounted
    "usage": xxxxx,              (numeric) Total memory usage for the mempool
    "maxmempool": xxxxx,         (numeric) Maximum memory usage for the mempool
    "mempoolminfee": xxxxx       (numeric) Minimum fee rate in XNA/kB for tx to be accepted
  }
  
  Examples:
  > neurai-cli getmempoolinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmempoolinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmempoolinfo: "getmempoolinfo",
  /** getmininginfo
  
  Returns a json object containing mining-related information.
  Result:
  {
    "blocks": nnn,             (numeric) The current block
    "currentblockweight": nnn, (numeric) The last block weight
    "currentblocktx": nnn,     (numeric) The last block transaction
    "difficulty": xxx.xxxxx    (numeric) The current difficulty
    "networkhashps": nnn,      (numeric) The network hashes per second
    "hashespersec": nnn,       (numeric) The hashes per second of built-in miner
    "pooledtx": n              (numeric) The size of the mempool
    "chain": "xxxx",           (string) current network name as defined in BIP70 (main, test, regtest)
    "warnings": "..."          (string) any network and blockchain warnings
    "errors": "..."            (string) DEPRECATED. Same as warnings. Only shown when neuraid is started with -deprecatedrpc=getmininginfo
  }
  
  Examples:
  > neurai-cli getmininginfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmininginfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmininginfo: "getmininginfo",
  /** getmywords
  
  Return the BIP39 recovery words and optional passphrase of the unlocked wallet.
  WARNING: Anyone with these recovery secrets can control the wallet. Never share them.
  
  Result:
  An object with word_list (space-separated words) and optional passphrase (string).
  
  Examples:
  > neurai-cli getmywords
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getmywords", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getmywords: "getmywords",
  /** getnettotals
  
  Returns information about network traffic, including bytes in, bytes out,
  and current time.
  
  Result:
  {
    "totalbytesrecv": n,   (numeric) Total bytes received
    "totalbytessent": n,   (numeric) Total bytes sent
    "timemillis": t,       (numeric) Current UNIX time in milliseconds
    "uploadtarget":
    {
      "timeframe": n,                         (numeric) Length of the measuring timeframe in seconds
      "target": n,                            (numeric) Target in bytes
      "target_reached": true|false,           (boolean) True if target is reached
      "serve_historical_blocks": true|false,  (boolean) True if serving historical blocks
      "bytes_left_in_cycle": t,               (numeric) Bytes left in current time cycle
      "time_left_in_cycle": t                 (numeric) Seconds left in current time cycle
    }
  }
  
  Examples:
  > neurai-cli getnettotals
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnettotals", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getnettotals: "getnettotals",
  /** getnetworkhashps ( nblocks height )
  
  Returns the estimated network hashes per second based on the last n blocks.
  Pass in [blocks] to override # of blocks, -1 specifies since last difficulty change.
  Pass in [height] to estimate the network speed at the time when a certain block was found.
  
  Arguments:
  1. nblocks     (numeric, optional, default=120) The number of blocks, or -1 for blocks since last difficulty change.
  2. height      (numeric, optional, default=-1) To estimate at the time of the given height.
  
  Result:
  x             (numeric) Hashes per second estimated
  
  Examples:
  > neurai-cli getnetworkhashps
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnetworkhashps", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getnetworkhashps: "getnetworkhashps",
  /** getnetworkinfo
  Returns an object containing various state info regarding P2P networking.
  
  Result:
  {
    "version": xxxxx,                      (numeric) the server version
    "subversion": "/Neurai:x.x.x/",     (string) the server subversion string
    "protocolversion": xxxxx,              (numeric) the protocol version
    "localservices": "xxxxxxxxxxxxxxxx", (string) the services we offer to the network
    "localrelay": true|false,              (bool) true if transaction relay is requested from peers
    "timeoffset": xxxxx,                   (numeric) the time offset
    "connections": xxxxx,                  (numeric) the number of connections
    "networkactive": true|false,           (bool) whether p2p networking is enabled
    "networks": [                          (array) information per network
    {
      "name": "xxx",                     (string) network (ipv4, ipv6 or onion)
      "limited": true|false,               (boolean) is the network limited using -onlynet?
      "reachable": true|false,             (boolean) is the network reachable?
      "proxy": "host:port"               (string) the proxy that is used for this network, or empty if none
      "proxy_randomize_credentials": true|false,  (string) Whether randomized credentials are used
    }
    ,...
    ],
    "relayfee": x.xxxxxxxx,                (numeric) minimum relay fee for transactions in XNA/kB
    "incrementalfee": x.xxxxxxxx,          (numeric) minimum fee increment for mempool limiting or BIP 125 replacement in XNA/kB
    "localaddresses": [                    (array) list of local addresses
    {
      "address": "xxxx",                 (string) network address
      "port": xxx,                         (numeric) network port
      "score": xxx                         (numeric) relative score
    }
    ,...
    ]
    "warnings": "..."                    (string) any network and blockchain warnings
  }
  
  Examples:
  > neurai-cli getnetworkinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnetworkinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getnetworkinfo: "getnetworkinfo",
  /** getnewaddress ( "account" "address_type" )
  
  Returns a new Neurai address for receiving payments.
  If 'account' is specified (DEPRECATED), it is added to the address book
  so payments received with the address will be credited to 'account'.
  
  Arguments:
  1. "account"        (string, optional) DEPRECATED. The account name for the address to be linked to. If not provided, the default account "" is used. It can also be set to the empty string "" to represent the default account. The account does not need to exist, it will be created if there is no account by the given name.
  2. "address_type"   (string, optional) The address family: "legacy" (Base58, secp256k1), "pq" (strict post-quantum, witness v2, pq1.../tpq1...) or "ecdsa" (strict ECDSA, witness v3, nq1r.../tnq1r...). If omitted, the wallet's address type (-addresstype when it was created, see getwalletinfo) is used. "pq" needs a pq wallet; an ecdsa wallet refuses "legacy". Strict addresses are handed out before the network activates them, but payments to them are refused until then. Generic AuthScript v1 (nc1p.../tnc1p...) is a contract family and is never handed out by the wallet.
  
  Result:
  "address"    (string) The new neurai address
  
  Examples:
  > neurai-cli getnewaddress
  > neurai-cli getnewaddress "" "ecdsa"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getnewaddress", "params": ["", "pq"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getnewaddress: "getnewaddress",
  /** getnewprivateaddress
  Derive a new experimental Seldon v1 network recipient from the unlocked BIP39 wallet.
  Returns a lowercase SLA1 address with the xsel prefix for private payments on the configured network.
  Issuing an address reserves one of 64 accounts in this scope. Back up the wallet after each issue.
  Use for testing only. Issuing an address does not transfer funds or recover previous accounts.**/
  getnewprivateaddress: "getnewprivateaddress",
  /** getpeerinfo
  
  Returns data about each connected network node as a json array of objects.
  
  Result:
  [
    {
      "id": n,                   (numeric) Peer index
      "addr":"host:port",      (string) The IP address and port of the peer
      "addrbind":"ip:port",    (string) Bind address of the connection to the peer
      "addrlocal":"ip:port",   (string) Local address as reported by the peer
      "services":"xxxxxxxxxxxxxxxx",   (string) The services offered
      "relaytxes":true|false,    (boolean) Whether peer has asked us to relay transactions to it
      "lastsend": ttt,           (numeric) The time in seconds since epoch (Jan 1 1970 GMT) of the last send
      "lastrecv": ttt,           (numeric) The time in seconds since epoch (Jan 1 1970 GMT) of the last receive
      "bytessent": n,            (numeric) The total bytes sent
      "bytesrecv": n,            (numeric) The total bytes received
      "conntime": ttt,           (numeric) The connection time in seconds since epoch (Jan 1 1970 GMT)
      "timeoffset": ttt,         (numeric) The time offset in seconds
      "pingtime": n,             (numeric) ping time (if available)
      "minping": n,              (numeric) minimum observed ping time (if any at all)
      "pingwait": n,             (numeric) ping wait (if non-zero)
      "version": v,              (numeric) The peer version, such as 7001
      "subver": "/Neurai:x.x.x/",  (string) The string version
      "inbound": true|false,     (boolean) Inbound (true) or Outbound (false)
      "addnode": true|false,     (boolean) Whether connection was due to addnode/-connect or if it was an automatic/inbound connection
      "startingheight": n,       (numeric) The starting height (block) of the peer
      "banscore": n,             (numeric) The ban score
      "synced_headers": n,       (numeric) The last header we have in common with this peer
      "synced_blocks": n,        (numeric) The last block we have in common with this peer
      "inflight": [
         n,                        (numeric) The heights of blocks we're currently asking from this peer
         ...
      ],
      "whitelisted": true|false, (boolean) Whether the peer is whitelisted
      "bytessent_per_msg": {
         "addr": n,              (numeric) The total bytes sent aggregated by message type
         ...
      },
      "bytesrecv_per_msg": {
         "addr": n,              (numeric) The total bytes received aggregated by message type
         ...
      }
    }
    ,...
  ]
  
  Examples:
  > neurai-cli getpeerinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getpeerinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getpeerinfo: "getpeerinfo",
  /** getprivatebalance ( minconf account )
  Return Seldon v1 network balances as decimal base-unit strings. Defaults to one confirmation and all issued accounts.
  Issue or restore an address before scanning. The result contains height (number) and confirmed, immature,
  pending, reserved, spent and orphaned (separate amount strings). Only confirmed counts as available.**/
  getprivatebalance: "getprivatebalance",
  /** getprivatepayment ( original_txid )
  Inspect an outgoing Seldon v1 payment. Defaults to the last saved payment. Requires an unlocked wallet.
  Returns the recipient, net amount and fee in base units, account, attempt count, state and review tip.
  The response object includes original, current, attempts, tip, status, destination, amount, fee, account and kind.
  It includes settled for a confirmed attempt or a warning for status spent.
  A spent result can mean a later attempt is missing from this backup. Verify settlement before paying again.**/
  getprivatepayment: "getprivatepayment",
  /** getprivatepaymentproof txid height ( account )
  Disclose the first private output of one confirmed transfer, split or join sent by this account.
  Share the returned fields only with the intended verifier. Anyone with the proof can verify the payment.
  Use verifyprivatepaymentproof on an independent node. Does not identify the sender.**/
  getprivatepaymentproof: "getprivatepaymentproof",
  /** getpubkey "address"
  
  Returns the public key for a Legacy, AuthScript v1, strict PQ or strict ECDSA address that has revealed it by spending (requires pubkeyindex to be enabled),
  and the DePIN reception keys (NKEM registrations) of the address.
  
  Arguments:
  1. "address"      (string, required) The Neurai address
  
  Result:
  {
    "address": "address",         (string) The Neurai address
    "pubkey": "hex",              (string) Public key in hex, empty if unrevealed
    "revealed": n,                  (numeric) 1 if revealed, 0 otherwise
    "height": n,                    (numeric) Block height of the reveal, or 0
    "txid": "hash",               (string) Transaction ID of the reveal, or empty
    "kem_keys": [                   (array) Registered reception keys, at most one per suite
      {
        "suite": "ML-KEM-768",     (string) The KEM suite
        "pubkey": "hex",           (string) The encapsulation key
        "key_id": "hex",           (string) SHA256 of the key, in the byte order of the hash
        "height": n,                 (numeric) Height of the registration
        "blockhash": "hash",       (string) Block of the registration
        "txid": "hash"             (string) Registration transaction
      }
    ]
  }
  
  Examples:
  > neurai-cli getpubkey "<address>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getpubkey", "params": ["<address>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getpubkey: "getpubkey",
  /** getrawchangeaddress ( "address_type" )
  
  Returns a new Neurai address, for receiving change.
  This is for use with raw transactions, NOT normal use.
  
  Arguments:
  1. "address_type"   (string, optional) "legacy", "pq" (strict witness v2) or "ecdsa" (strict witness v3). Default: the wallet's address type (-addresstype when it was created).
  
  Result:
  "address"    (string) The address
  
  Examples:
  > neurai-cli getrawchangeaddress
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawchangeaddress", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getrawchangeaddress: "getrawchangeaddress",
  /** getrawmempool ( verbose )
  
  Returns all transaction ids in memory pool as a json array of string transaction ids.
  
  Hint: use getmempoolentry to fetch a specific transaction from the mempool.
  
  Arguments:
  1. verbose (boolean, optional, default=false) True for a json object, false for array of transaction ids
  
  Result: (for verbose = false):
  [                     (json array of string)
    "transactionid"     (string) The transaction id
    ,...
  ]
  
  Result: (for verbose = true):
  {                           (json object)
    "transactionid" : {       (json object)
      "size" : n,             (numeric) virtual transaction size as defined in BIP 141. This is different from actual serialized size for witness transactions as witness data is discounted. From the NIP-028 height on it also counts the weight of the script work (Poseidon and OP_CHECKASSETAUTH).
      "fee" : n,              (numeric) transaction fee in XNA
      "modifiedfee" : n,      (numeric) transaction fee with fee deltas used for mining priority
      "time" : n,             (numeric) local time transaction entered pool in seconds since 1 Jan 1970 GMT
      "height" : n,           (numeric) block height when transaction entered pool
      "descendantcount" : n,  (numeric) number of in-mempool descendant transactions (including this one)
      "descendantsize" : n,   (numeric) virtual transaction size of in-mempool descendants (including this one)
      "descendantfees" : n,   (numeric) modified fees (see above) of in-mempool descendants (including this one)
      "ancestorcount" : n,    (numeric) number of in-mempool ancestor transactions (including this one)
      "ancestorsize" : n,     (numeric) virtual transaction size of in-mempool ancestors (including this one)
      "ancestorfees" : n,     (numeric) modified fees (see above) of in-mempool ancestors (including this one)
      "poseidonwork" : n,     (numeric) reserved Poseidon permutations for this transaction
      "assetauthwork" : n,    (numeric) OP_CHECKASSETAUTH work units of this transaction
      "wtxid" : hash,         (string) hash of serialized transaction, including witness data
      "depends" : [           (array) unconfirmed transactions used as inputs for this transaction
          "transactionid",    (string) parent transaction id
         ... ]
    }, ...
  }
  
  Examples:
  > neurai-cli getrawmempool true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawmempool", "params": [true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getrawmempool: "getrawmempool",
  /** getrawtransaction "txid" ( verbose )
  
  NOTE: By default this function only works for mempool transactions. If the -txindex option is
  enabled, it also works for blockchain transactions.
  DEPRECATED: for now, it also works for transactions with unspent outputs.
  
  Return the raw transaction data.
  
  If verbose is 'true', returns an Object with information about 'txid'.
  If verbose is 'false' or omitted, returns a string that is serialized, hex-encoded data for 'txid'.
  
  Arguments:
  1. "txid"      (string, required) The transaction id
  2. verbose       (bool, optional, default=false) If false, return a string, otherwise return a json object
  
  Result (if verbose is not set or set to false):
  "data"      (string) The serialized, hex-encoded data for 'txid'
  
  Result (if verbose is set to true):
  {
    "hex" : "data",       (string) The serialized, hex-encoded data for 'txid'
    "txid" : "id",        (string) The transaction id (same as provided)
    "hash" : "id",        (string) The transaction hash (differs from txid for witness transactions)
    "size" : n,             (numeric) The serialized transaction size
    "vsize" : n,            (numeric) The virtual transaction size (differs from size for witness transactions)
    "version" : n,          (numeric) The version
    "locktime" : ttt,       (numeric) The lock time
    "vin" : [               (array of json objects)
       {
         "txid": "id",    (string) The transaction id
         "vout": n,         (numeric)
         "scriptSig": {     (json object) The script
           "asm": "asm",  (string) asm
           "hex": "hex"   (string) hex
         },
         "sequence": n      (numeric) The script sequence number
         "txinwitness": ["hex", ...] (array of string) hex-encoded witness data (if any)
       }
       ,...
    ],
    "vout" : [              (array of json objects)
       {
         "value" : x.xxx,            (numeric) The value in XNA
         "n" : n,                    (numeric) index
         "scriptPubKey" : {          (json object)
           "asm" : "asm",          (string) the asm
           "hex" : "hex",          (string) the hex
           "reqSigs" : n,            (numeric) The required sigs
           "type" : "pubkeyhash",  (string) The type, eg 'pubkeyhash'
           "addresses" : [           (json array of string)
             "address"        (string) neurai address
             ,...
           ]
         }
       }
       ,...
    ],
    "height": n,            (numeric, optional) Block height, or -1 outside the active chain
    "blockhash" : "hash",   (string) the block hash
    "confirmations" : n,      (numeric) The confirmations
    "time" : ttt,             (numeric) The transaction time in seconds since epoch (Jan 1 1970 GMT)
    "blocktime" : ttt         (numeric) The block time in seconds since epoch (Jan 1 1970 GMT)
  }
  
  Examples:
  > neurai-cli getrawtransaction "mytxid"
  > neurai-cli getrawtransaction "mytxid" true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrawtransaction", "params": ["mytxid", true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getrawtransaction: "getrawtransaction",
  /** getreceivedbyaccount "account" ( minconf )
  
  DEPRECATED. Returns the total amount received by addresses with <account> in transactions with at least [minconf] confirmations.
  
  Arguments:
  1. "account"      (string, required) The selected account, may be the default account using "".
  2. minconf          (numeric, optional, default=1) Only include transactions confirmed at least this many times.
  
  Result:
  amount              (numeric) The total amount in XNA received for this account.
  
  Examples:
  
  Amount received by the default account with at least 1 confirmation
  > neurai-cli getreceivedbyaccount ""
  
  Amount received at the tabby account including unconfirmed amounts with zero confirmations
  > neurai-cli getreceivedbyaccount "tabby" 0
  
  The amount with at least 6 confirmations
  > neurai-cli getreceivedbyaccount "tabby" 6
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getreceivedbyaccount", "params": ["tabby", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getreceivedbyaccount: "getreceivedbyaccount",
  /** getreceivedbyaddress "address" ( minconf )
  
  Returns the total amount received by the given address in transactions with at least minconf confirmations.
  
  Arguments:
  1. "address"         (string, required) The neurai address for transactions.
  2. minconf             (numeric, optional, default=1) Only include transactions confirmed at least this many times.
  
  Result:
  amount   (numeric) The total amount in XNA received at this address.
  
  Examples:
  
  The amount from transactions with at least 1 confirmation
  > neurai-cli getreceivedbyaddress "<address1>"
  
  The amount including unconfirmed transactions, zero confirmations
  > neurai-cli getreceivedbyaddress "<address1>" 0
  
  The amount with at least 6 confirmations
  > neurai-cli getreceivedbyaddress "<address1>" 6
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getreceivedbyaddress", "params": ["<address1>", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getreceivedbyaddress: "getreceivedbyaddress",
  /** getrpcinfo
  Returns details of the RPC server.
  
  Result:
  {
   "active_commands" (array) All active commands
    [
     {               (object) Information about an active command
      "method"       (string)  The name of the RPC command
      "duration"     (numeric)  The running time in microseconds
     },...
    ],
  }
  > neurai-cli getrpcinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getrpcinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getrpcinfo: "getrpcinfo",
  /** getseldonstate ( "profile" )
  Read the confirmed Seldon v1 network pool at the active tip.
  The optional profile must match the configured verification key fingerprint.
  Returns protocol, version, profile, height, blockhash, active and the counts leaves and spent.
  updates_max_blocks is the inclusive range limit for getseldonupdates.
  Balance fields balance, deposited and outflow are decimal strings in base units. Outflow includes payouts and pool-paid fees.
  Pending actions are excluded. Before activation the counters and amounts are zero.**/
  getseldonstate: "getseldonstate",
  /** getseldonupdates startheight endheight
  Public confirmed Seldon transactions for local scanning, in chain order. No keys required.
  Heights are inclusive from activation, at most 4096 per request. Empty blocks are omitted.
  Resume at returned endheight + 1. Dense pages stop early at a whole block boundary.
  Returns previousblockhash, blockhash, cumulative leaves and spent, and blocks with txid and hex.
  **/
  getseldonupdates: "getseldonupdates",
  /** getsilentpaymentcode
  
  Returns the reusable silent payment code of this wallet (NIP-047).
  Every payment to the code lands on a new strict ECDSA (witness v3) output
  that only this wallet can link to the code.
  
  Result:
  {
    "code": "str",          (string) payment code (nsp1... / tnsp1...)
    "network": "str",       (string) main, test or regtest
    "scan_pubkey": "hex",   (string) B_scan
    "spend_pubkey": "hex",  (string) B_spend
    "view_only": true|false (boolean) imported view key: payments are detected, not spendable
    "verified": true        (boolean) checked against the wallet seed in this session. An encrypted
                             wallet shows its code only after one unlock in the session
  }
  
  Examples:
  > neurai-cli getsilentpaymentcode
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsilentpaymentcode", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsilentpaymentcode: "getsilentpaymentcode",
  /** getsilentpaymentindexinfo
  
  State of the NIP-047 silent payment index (-silentpaymentindex).
  
  Result:
  {
    "enabled" : true|false,      (boolean) whether the node maintains the index
    "state" : "str",             (string) disabled, ready or incomplete (records missing and their blocks pruned)
    "schema" : n,                (numeric) storage schema of the records
    "formats" : [n,...],         (array) public formats served
    "context" : "hex",           (string) NIP-047 context N: network id, genesis, profile and family
    "start_height" : n,          (numeric) first indexed height: max(1, strict AuthScript activation)
    "synced_height" : n,         (numeric) every active block from start_height to this height has a record
    "synced_hash" : "hash",      (string) hash of the block at synced_height
    "complete" : true|false,     (boolean) ready and synced up to the tip
    "missing" : [[n,n],...],     (array) height ranges without a record or block data to rebuild it
    "pruned" : true|false        (boolean) whether the node has deleted block files
  }
  
  Examples:
  > neurai-cli getsilentpaymentindexinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsilentpaymentindexinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsilentpaymentindexinfo: "getsilentpaymentindexinfo",
  /** getsilentpaymentinfo
  
  Returns the silent payment scanning state of this wallet.
  
  Result:
  {
    "enabled": true|false,     (boolean) the wallet has an identity (own or view key)
    "view_only": true|false,
    "code": "str",             (string) once checked against the seed in this session and while
                                  the identity is sound
    "code_verified": true|false,(boolean) code checked against the seed in this session
    "identity_error": "str",   (string) damaged identity: the code must not be used
    "paused": true|false,      (boolean) locked wallet: scanning waits for walletpassphrase
    "scanned_height": n,       (numeric) last block really scanned (-1: none)
    "scanned_hash": "hex",
    "tip_height": n,
    "blocks_behind": n,
    "error": "str",            (string) why scanning stopped (missing block or undo data)
    "payments": n
  }
  
  Examples:
  > neurai-cli getsilentpaymentinfo
  **/
  getsilentpaymentinfo: "getsilentpaymentinfo",
  /** getsilentpaymenttweaks "blockhash" ( "encoding" )
  
  NIP-047 light client data of one block: every eligible transaction with a native v3 output,
  its public tweak T = h*A and all its native v3 outputs, plus every native v3 output the block spends.
  A receiver computes b_scan*T for each entry; the node learns nothing about it.
  Requires -silentpaymentindex.
  
  Arguments:
  1. "blockhash"     (string, required) the block hash
  2. "encoding"      (string, optional, default=json) json, or hex for the binary message of type 1
  
  Result (json):
  {
    "format" : 1,
    "context" : "hex",          (string) NIP-047 context N
    "block" : {                  (object) immutable for this block hash
      "height" : n,
      "hash" : "hash",
      "prev" : "hash",
      "entries" : [
        {
          "txid" : "hex",
          "tweak" : "hex",          (string) 33-byte compressed point T
          "outputs" : [{ "vout" : n, "commitment" : "hex", "value_sat" : "n" },...]
        },...
      ],
      "spent" : [{ "txid" : "hex", "vout" : n },...],
      "digest" : "hex"            (string) tagged hash of the canonical block bytes
    },
    "in_active_chain" : true|false
  }
  
  Result (hex):
  "hex"                         (string) binary message of type 1
  
  Examples:
  > neurai-cli getsilentpaymenttweaks "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsilentpaymenttweaks", "params": ["00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsilentpaymenttweaks: "getsilentpaymenttweaks",
  /** getsilentpaymenttweaksrange start_height count ( "anchor_hash" "encoding" )
  
  NIP-047 light client data of consecutive blocks of the active chain, as getsilentpaymenttweaks.
  The blocks come from one snapshot of the active chain. Whole blocks only: at least one, up to
  1000 blocks and 4 MB. Requires -silentpaymentindex.
  
  Arguments:
  1. start_height      (numeric, required) first height, from start_height of getsilentpaymentindexinfo
                       up to the tip + 1 (an empty answer with status "tip")
  2. count             (numeric, required) number of blocks wanted
  3. "anchor_hash"     (string, optional) hash the client has at start_height - 1. If it left the active
                       chain the answer is {"reorg": true, "fork_height": n}: continue from fork_height + 1
  4. "encoding"        (string, optional, default=json) json, or hex for the binary message of type 2
  
  Result (json):
  {
    "format" : 1,
    "context" : "hex",
    "snapshot" : { "height" : n, "hash" : "hash" },  (object) tip when the request was served
    "synced_height" : n,
    "blocks" : [ {...},... ],     (array) as "block" in getsilentpaymenttweaks
    "next_height" : n,            (numeric) height after the last block returned
    "status" : "str"             (string) more: ask again now; tip: wait for a new block;
                                  incomplete: the index lacks data from next_height
  }
  
  Examples:
  > neurai-cli getsilentpaymenttweaksrange 1000 100
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsilentpaymenttweaksrange", "params": [1000, 100, "00000000c937983704a73af28acdec37b049d214adbda81d7e2a3dd146f6ed09"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsilentpaymenttweaksrange: "getsilentpaymenttweaksrange",
  /** getsnapshot "asset_name" block_height
  
  Returns details for the asset snapshot, at the specified height
  
  Arguments:
  1. "asset_name"               (string, required) the name of the asset
  2. block_height                 (int, required) the block height of the snapshot
  
  Result:
  {
    name: (string),
    height: (number),
    block_hash: (string) the block the snapshot was captured on; empty for a legacy snapshot
    snapshot_hash: (string) commitment to the snapshot content (NIP-048); empty for a legacy snapshot
    format: (number) 0 legacy, 1 bound to its block, 2 also with holder state (NIP-048 D3)
    global_frozen: (bool, format 2) the asset was globally frozen
    owners: [
      {
        address: (string),
        amount_owned: (number),
        frozen: (bool, format 2) frozen for the asset (restricted asset or DEPIN owner freeze)
        self_revoked: (bool, format 2) a DEPIN holder that revoked itself
        tags: [ (string), ... ] (format 2) qualifier tags of the address
      }
  }
  
  Examples:
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsnapshot", "params": ["ASSET_NAME", 28546] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsnapshot: "getsnapshot",
  /** getsnapshotannouncement "asset_name" snapshot_height
  
  Returns the message that announces a snapshot height before the chain reaches it (NIP-048). The holder of the
  owner token sends it to itself with that message, for instance:
    transfer "ASSET!" 1 "owner_token_address" "message"
  Other nodes that see the announcement request the same snapshot and can check the plan independently.
  A plan names the announcement with its "announcement" option.
  
  Arguments:
  1. "asset_name"                 (string, required) The asset whose holders will be snapshotted
  2. snapshot_height              (number, required) The future snapshot height
  
  Result:
  {
    "asset_name": "name",
    "snapshot_height": n,
    "owner_token": "name",          (string) the token that must carry the message
    "message": "hex",               (string) SHA-256 of 0x05 || network || asset || height
    "minimum_notice": n,            (number) blocks the announcement must precede the height (-minsnapshotnotice)
    "notice_if_mined_next": n       (number) the notice if the announcement is mined in the next block
  }
  
  Examples:
  > neurai-cli getsnapshotannouncement "TRONCO" 12345
  **/
  getsnapshotannouncement: "getsnapshotannouncement",
  /** getsnapshotrecipients "asset_name" snapshot_height
  
  The holders in a snapshot with what an encrypted bulletin to them needs (NIP-048 D5). Encryption follows DePIN
  messaging: a holder is ready when its address is P2PKH or strict ECDSA and its public key is in -pubkeyindex.
  The others are listed too, so no holder is skipped silently. Needs -pubkeyindex.
  
  Arguments:
  1. "asset_name"                 (string, required) The asset of the snapshot
  2. snapshot_height              (number, required) The snapshot height
  
  Result:
  {
    "asset_name": "name",
    "height": n,
    "block_hash": "hash",
    "snapshot_hash": "hex",
    "ready": n, "key_not_revealed": n, "unsupported_type": n,
    "holders": [
      {
        "address": "address",
        "held": x.xxx,
        "state": "ready"|"key_not_revealed"|"unsupported_type",
        "pubkey": "hex",            (string, when ready)
        "frozen": bool, "self_revoked": bool   (snapshots with holder state)
      }, ...
    ]
  }
  
  Examples:
  > neurai-cli getsnapshotrecipients "&TOKEN" 12345
  **/
  getsnapshotrecipients: "getsnapshotrecipients",
  /** getsnapshotrequest "asset_name" block_height
  
  Retrieves the specified snapshot request details.
  
  Arguments:
  1. "asset_name"              (string, required) The asset name for which the snapshot will be taken
  2. "block_height"            (number, required) The block height at which the snapshot will be take
  
  Result:
  {
    asset_name: (string),
    block_height: (number),
  }
  
  Examples:
  > neurai-cli getsnapshotrequest "TRONCO" 12345
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getsnapshotrequest", "params": ["PHATSTACKS", 34987] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getsnapshotrequest: "getsnapshotrequest",
  /** getspentinfo {"txid":"hash","index":n}
  
  Look up a spent output with -spentindex. The named object parameter is txid_index.
  
  Arguments:
  {
    "txid" (string) The hex string of the txid
    "index" (number) The zero-based output number in the funding transaction
  }
  
  Result:
  {
    "txid"  (string) The transaction id
    "height" (number) The spending block height
    "index"  (number) The spending input index
    ,...
  }
  
  Examples:
  > neurai-cli getspentinfo '{"txid": "0437cd7f8525ceed2324359c2d0ba26006d92d856a9c20fa0241106ee5a597c9", "index": 0}'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getspentinfo", "params": [{"txid": "0437cd7f8525ceed2324359c2d0ba26006d92d856a9c20fa0241106ee5a597c9", "index": 0}] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getspentinfo: "getspentinfo",
  /** gettransaction "txid" ( include_watchonly )
  
  Get detailed information about in-wallet transaction <txid>
  
  Arguments:
  1. "txid"                  (string, required) The transaction id
  2. "include_watchonly"     (bool, optional, default=false) Whether to include watch-only addresses in balance calculation and details[]
  
  Result:
  {
    "amount" : x.xxx,        (numeric) The transaction amount in XNA
    "fee": x.xxx,            (numeric) The amount of the fee in XNA. This is negative and only available for the
                                'send' category of transactions.
    "trusted": b,             (boolean, optional) Whether unconfirmed outputs are considered safe to spend
    "walletconflicts": [...], (array) Conflicting wallet transaction IDs
    "confirmations" : n,     (numeric) The number of confirmations
    "blockhash" : "hash",  (string) The block hash
    "blockindex" : xx,       (numeric) The index of the transaction in the block that includes it
    "blocktime" : ttt,       (numeric) The time in seconds since epoch (1 Jan 1970 GMT)
    "txid" : "transactionid",   (string) The transaction id.
    "time" : ttt,            (numeric) The transaction time in seconds since epoch (1 Jan 1970 GMT)
    "timereceived" : ttt,    (numeric) The time received in seconds since epoch (1 Jan 1970 GMT)
    "details" : [
      {
        "account" : "accountname",      (string) DEPRECATED. The account name involved in the transaction, can be "" for the default account.
        "address" : "address",          (string) The neurai address involved in the transaction
        "category" : "send|receive",    (string) The category, either 'send' or 'receive'
        "amount" : x.xxx,                 (numeric) The amount in XNA
        "label" : "label",              (string) A comment for the address/transaction, if any
        "vout" : n,                       (numeric) the vout value
        "fee": x.xxx,                     (numeric) The amount of the fee in XNA. This is negative and only available for the
                                             'send' category of transactions.
        "abandoned": xxx                  (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the
                                             'send' category of transactions.
      }
      ,...
    ],
    "asset_details" : [
      {
        "asset_type" : "new_asset|transfer_asset|reissue_asset", (string) The type of asset transaction
        "asset_name" : "asset_name",          (string) The name of the asset
        "amount" : x.xxx,                 (numeric) The amount in XNA
        "address" : "address",          (string) The neurai address involved in the transaction
        "vout" : n,                       (numeric) the vout value
        "category" : "send|receive",    (string) The category, either 'send' or 'receive'
      }
      ,...
    ],
    "hex" : "data"         (string) Raw data for transaction
  }
  
  Examples:
  > neurai-cli gettransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"
  > neurai-cli gettransaction "1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d" true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettransaction", "params": ["1075db55d416d3ca199f55b6084e2115b9345e16c5cf302fc80e9d5fbf5d48d"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  gettransaction: "gettransaction",
  /** gettxout "txid" n ( include_mempool )
  
  Returns details about an unspent transaction output.
  
  Arguments:
  1. "txid"             (string, required) The transaction id
  2. "n"                (numeric, required) vout number
  3. "include_mempool"  (boolean, optional) Whether to include the mempool. Default: true.     Note that an unspent output that is spent in the mempool won't appear.
  
  Result:
  {
    "bestblock" : "hash",    (string) the block hash
    "confirmations" : n,       (numeric) The number of confirmations
    "value" : x.xxx,           (numeric) The transaction value in XNA
    "scriptPubKey" : {         (json object)
       "asm" : "code",       (string)
       "hex" : "hex",        (string)
       "reqSigs" : n,          (numeric) Number of required signatures
       "type" : "pubkeyhash", (string) The type, eg pubkeyhash
       "addresses" : [          (array of string) array of neurai addresses
          "address"     (string) neurai address
          ,...
       ]
    },
    "coinbase" : true|false   (boolean) Coinbase or not
  }
  
  Examples:
  
  Get unspent transactions
  > neurai-cli listunspent
  
  View the details
  > neurai-cli gettxout "txid" 1
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettxout", "params": ["txid", 1] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  gettxout: "gettxout",
  /** gettxoutproof ["txid",...] ( blockhash )
  
  Returns a hex-encoded proof that "txid" was included in a block.
  
  NOTE: By default this function only works sometimes. This is when there is an
  unspent output in the utxo for this transaction. To make it always work,
  you need to maintain a transaction index, using the -txindex command line option or
  specify the block in which the transaction is included manually (by blockhash).
  
  Arguments:
  1. "txids"       (string) A json array of txids to filter
      [
        "txid"     (string) A transaction hash
        ,...
      ]
  2. "blockhash"   (string, optional) If specified, looks for txid in the block with this hash
  
  Result:
  "data"           (string) A string that is a serialized, hex-encoded data for the proof.
  **/
  gettxoutproof: "gettxoutproof",
  /** gettxoutsetinfo
  
  Returns statistics about the unspent transaction output set.
  Note this call may take some time.
  
  Result:
  {
    "height":n,     (numeric) The current block height (index)
    "bestblock": "hex",   (string) the best block hash hex
    "transactions": n,      (numeric) The number of transactions
    "txouts": n,            (numeric) The number of output transactions
    "bogosize": n,          (numeric) A meaningless metric for UTXO set size
    "hash_serialized_2": "hash", (string) The serialized hash
    "disk_size": n,         (numeric) The estimated size of the chainstate on disk
    "total_amount": x.xxx          (numeric) The total amount
  }
  
  Examples:
  > neurai-cli gettxoutsetinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "gettxoutsetinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  gettxoutsetinfo: "gettxoutsetinfo",
  /** getunconfirmedbalance
  Returns the server's total unconfirmed balance
  **/
  getunconfirmedbalance: "getunconfirmedbalance",
  /** getverifierstring restricted_name
  
  Retrieve the verifier string that belongs to the given restricted asset
  
  Arguments:
  1. "restricted_name"          (string, required) the asset_name
  
  Result:
  "verifier_string", (string) The verifier for the asset
  
  Examples:
  > neurai-cli getverifierstring "restricted_name"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getverifierstring", "params": ["restricted_name"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getverifierstring: "getverifierstring",
  /** getwalletinfo
  Returns an object containing various wallet state info.
  
  Result:
  {
    "walletname": xxxxx,             (string) the wallet name
    "walletdb": "bdb",         (string) wallet database backend (bdb or sqlite)
    "walletversion": xxxxx,          (numeric) the wallet version
    "addresstype": "type",           (string) the address type fixed when the wallet was created (-addresstype): legacy, pq or ecdsa
    "balance": xxxxxxx,              (numeric) the total confirmed balance of the wallet in XNA
    "unconfirmed_balance": xxx,      (numeric) the total unconfirmed balance of the wallet in XNA
    "immature_balance": xxxxxx,      (numeric) the total immature balance of the wallet in XNA
    "txcount": xxxxxxx,              (numeric) the total number of transactions in the wallet
    "keypoololdest": xxxxxx,         (numeric) the timestamp (seconds since Unix epoch) of the oldest pre-generated key in the key pool
    "keypoolsize": xxxx,             (numeric) how many new keys are pre-generated (only counts external keys)
    "keypoolsize_strict_ecdsa": n,          (number, optional) External strict ECDSA keys
    "keypoolsize_strict_ecdsa_internal": n, (number, optional) Internal strict ECDSA keys
    "keypoolsize_hd_internal": xxxx, (numeric) how many new keys are pre-generated for internal use (used for change outputs, only appears if the wallet is using this feature, otherwise external keys are used)
    "unlocked_until": ttt,           (numeric) the timestamp in seconds since epoch (midnight Jan 1 1970 GMT) that the wallet is unlocked for transfers, or 0 if the wallet is locked
    "paytxfee": x.xxxx,              (numeric) the transaction fee configuration, set in XNA/kB
    "hdseedid": "<hash160>"          (string, optional) the Hash160 of the HD seed (only present when HD is enabled)
    "hdmasterkeyid": "<hash160>"     (string, optional) alias for hdseedid retained for backwards-compatibility. Will be removed in V0.18.
  }
  
  Examples:
  > neurai-cli getwalletinfo
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getwalletinfo", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  getwalletinfo: "getwalletinfo",
  /** help ( "command" )
  
  List all commands, or get help for a specified command.
  
  Arguments:
  1. "command"     (string, optional) The command to get help on
  
  Result:
  "text"     (string) The help text
  **/
  help: "help",
  /** importaddress "address" ( "label" rescan p2sh )
  
  Adds a script (in hex) or address that can be watched as if it were in your wallet but cannot be used to spend.
  
  Arguments:
  1. "script"           (string, required) The hex-encoded script (or address)
  2. "label"            (string, optional, default="") An optional label
  3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions
  4. p2sh                 (boolean, optional, default=false) Add the P2SH version of the script as well
     If the wallet already has the keys, registering the redeem script can make its P2SH output spendable.
  
  Note: This call can take minutes to complete if rescan is true.
  If you have the full public key, you should call importpubkey instead of this.
  
  Note: If you import a non-standard raw script in hex form, outputs sending to it will be treated
  as change, and not show up in many RPCs.
  
  Examples:
  
  Import a script with rescan
  > neurai-cli importaddress "myscript"
  
  Import using a label without rescan
  > neurai-cli importaddress "myscript" "testing" false
  
  As a JSON-RPC call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importaddress", "params": ["myscript", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  importaddress: "importaddress",
  /** importmulti "requests" ( "options" )
  
  Import addresses/scripts (with private or public keys, redeem script (P2SH)), rescanning all addresses in one-shot-only (rescan can be disabled via options).
  
  Arguments:
  1. requests     (array, required) Data to be imported
    [     (array of json objects)
      {
        "scriptPubKey": "<script>" | { "address":"<address>" }, (string / json, required) Type of scriptPubKey (string for script, json for address)
        "timestamp": timestamp | "now"                        , (integer / string, required) Creation time of the key in seconds since epoch (Jan 1 1970 GMT),
                                                                or the string "now" to substitute the current synced blockchain time. The timestamp of the oldest
                                                                key will determine how far back blockchain rescans need to begin for missing wallet transactions.
                                                                "now" can be specified to bypass scanning, for keys which are known to never have been used, and
                                                                0 can be specified to scan the entire blockchain. Blocks up to 2 hours before the earliest key
                                                                creation time of all keys being imported by the importmulti call will be scanned.
        "redeemscript": "<script>"                            , (string, optional) Allowed only if the scriptPubKey is a P2SH address or a P2SH scriptPubKey
        "pubkeys": ["<pubKey>", ... ]                         , (array, optional) Array of strings giving pubkeys that must occur in the output or redeemscript
        "keys": ["<key>", ... ]                               , (array, optional) Array of strings giving private keys whose corresponding public keys must occur in the output or redeemscript
        "internal": <true>                                    , (boolean, optional, default: false) Stating whether matching outputs should be treated as not incoming payments
        "watchonly": <true>                                   , (boolean, optional, default: false) Stating whether matching outputs should be considered watched even when they're not spendable, only allowed if keys are empty
        "label": <label>                                      , (string, optional, default: '') Label to assign to the address (aka account name, for now), only allowed with internal=false
      }
    ,...
    ]
  2. options                 (json, optional)
    {
       "rescan": <false>,         (boolean, optional, default: true) Stating if should rescan the blockchain after all imports
    }
  
  Examples:
  > neurai-cli importmulti '[{ "scriptPubKey": { "address": "<my address>" }, "timestamp":1455191478 }, { "scriptPubKey": { "address": "<my 2nd address>" }, "label": "example 2", "timestamp": 1455191480 }]'
  > neurai-cli importmulti '[{ "scriptPubKey": { "address": "<my address>" }, "timestamp":1455191478 }]' '{ "rescan": false}'
  
  Response is an array with the same size as the input that has the execution result :
    [{ "success": true } , { "success": false, "error": { "code": -1, "message": "Internal Server Error"} }, ... ]
  **/
  importmulti: "importmulti",
  /** importprivateviewkey key ( expectedaddress )
  Import an incoming or audit key into a temporary read-only session on a test network.
  Compare the returned account address independently or supply the expected address.
  Returns handle, address, access and lifetime in seconds. Use a confidential local RPC channel.**/
  importprivateviewkey: "importprivateviewkey",
  /** importprivkey "privkey" ( "label" ) ( rescan )
  
  Adds a private key (as returned by dumpprivkey) to your wallet.
  
  Arguments:
  1. "privkey"          (string, required) The private key (see dumpprivkey)
  2. "label"            (string, optional, default="") An optional label
  3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions
  
  Note: This call can take minutes to complete if rescan is true.
  
  Examples:
  
  Dump a private key
  > neurai-cli dumpprivkey "myaddress"
  
  Import the private key with rescan
  > neurai-cli importprivkey "mykey"
  
  Import using a label and without rescan
  > neurai-cli importprivkey "mykey" "testing" false
  
  Import using default blank label and without rescan
  > neurai-cli importprivkey "mykey" "" false
  
  As a JSON-RPC call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importprivkey", "params": ["mykey", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  importprivkey: "importprivkey",
  /** importprunedfunds "rawtransaction" "txoutproof"
  
  Imports funds without rescan. Corresponding address or script must previously be included in wallet. Aimed towards pruned wallets. The end-user is responsible to import additional transactions that subsequently spend the imported outputs or rescan after the point in the blockchain the transaction is included.
  
  Arguments:
  1. "rawtransaction" (string, required) A raw transaction in hex funding an already-existing address in wallet
  2. "txoutproof"     (string, required) The hex output from gettxoutproof that contains the transaction
  **/
  importprunedfunds: "importprunedfunds",
  /** importpubkey "pubkey" ( "label" rescan )
  
  Adds a public key (in hex) that can be watched as if it were in your wallet but cannot be used to spend.
  
  Arguments:
  1. "pubkey"           (string, required) The hex-encoded public key
  2. "label"            (string, optional, default="") An optional label
  3. rescan               (boolean, optional, default=true) Rescan the wallet for transactions
  
  Note: This call can take minutes to complete if rescan is true.
  
  Examples:
  
  Import a public key with rescan
  > neurai-cli importpubkey "mypubkey"
  
  Import using a label without rescan
  > neurai-cli importpubkey "mypubkey" "testing" false
  
  As a JSON-RPC call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importpubkey", "params": ["mypubkey", "testing", false] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  importpubkey: "importpubkey",
  /** importsilentpaymentviewkey "scan_private_key" "spend_pubkey" ( start_height )
  
  Turns this wallet into a watch wallet of a silent payment code: payments are
  detected and shown as watch-only, never spendable. Only for an unencrypted wallet
  without its own silent payment identity (or whose stored view key is damaged); the wallet
  can no longer be encrypted. Pass the secret with "neurai-cli -stdin importsilentpaymentviewkey"
  (one argument per line) so it stays out of the shell history and the process list.
  
  Arguments:
  1. "scan_private_key" (string, required) hex b_scan
  2. "spend_pubkey"     (string, required) hex B_spend
  3. start_height        (numeric, optional, default=0) first block to scan
  
  Result:
  {
    "code": "str", "scanned_height": n, "found": n
  }
  
  Examples:
  > neurai-cli -stdin importsilentpaymentviewkey
  Enter the scan private key, spend public key and optional start height on separate lines, then end input.
  **/
  importsilentpaymentviewkey: "importsilentpaymentviewkey",
  /** importwallet "filename"
  
  Imports keys from a wallet dump file (see dumpwallet).
  
  Arguments:
  1. "filename"    (string, required) The wallet file
  
  Examples:
  
  Dump the wallet
  > neurai-cli dumpwallet "test"
  
  Import the wallet
  > neurai-cli importwallet "test"
  
  Import using the json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "importwallet", "params": ["test"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  importwallet: "importwallet",
  /** issue "asset_name" ( qty "to_address" "change_address" units reissuable has_ipfs "ipfs_hash" )
  
  Issue an asset, subasset or unique asset.
  Asset name must not conflict with any existing asset.
  Units specify the number of decimal places.
  Reissuable is true/false for whether additional units can be issued by the original issuer.
  If issuing a unique asset these values are required (and will be defaulted to): qty=1, units=0, reissuable=false.
  
  Arguments:
  1. "asset_name"            (string, required) a unique name
  2. "qty"                   (numeric, optional, default=1) the number of units to be issued
  3. "to_address"            (string, optional) Destination address. Omit or leave empty to generate a new address.
  4. "change_address"        (string, optional) XNA change address. Omit or leave empty for wallet-selected change.
  5. "units"                 (integer, optional, default=0, min=0, max=8), number of decimal places
  6. "reissuable"            (boolean, optional, default=true (false for unique assets and message channels)), whether future reissuance is allowed
  7. "has_ipfs"              (boolean, optional, default=false), whether ipfs hash is going to be added to the asset
  8. "ipfs_hash"             (string, optional but required if has_ipfs = 1), an IPFS hash or, when messaging is active, a transaction ID
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli issue "ASSET_NAME" 1000
  > neurai-cli issue "ASSET_NAME" 1000 "myaddress"
  > neurai-cli issue "ASSET_NAME" 1000 "myaddress" "changeaddress" 4
  > neurai-cli issue "ASSET_NAME" 1000 "myaddress" "changeaddress" 2 true
  > neurai-cli issue "ASSET_NAME" 1000 "myaddress" "changeaddress" 8 false true QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E
  > neurai-cli issue "ASSET_NAME/SUB_ASSET" 1000 "myaddress" "changeaddress" 2 true
  > neurai-cli issue "ASSET_NAME#uniquetag"
  **/
  issue: "issue",
  /** issuequalifierasset "asset_name" ( qty "to_address" "change_address" has_ipfs "ipfs_hash" )
  
  Issue a qualifier or sub-qualifier asset.
  If the '#' character isn't added, it will be added automatically
  Issue between 1 and 10 whole units.
  Asset name must not conflict with any existing asset.
  Unit is always set to Zero (0) for qualifier assets
  Reissuable is always set to false for qualifier assets
  
  Arguments:
  1. "asset_name"            (string, required) a unique name
  2. "qty"                   (numeric, optional, default=1) the number of units to be issued
  3. "to_address"            (string, optional) Destination address. Omit or leave empty to generate a new address.
  4. "change_address"        (string, optional) XNA change address. Omit or leave empty for wallet-selected change.
  5. "has_ipfs"              (boolean, optional, default=false), whether ipfs hash is going to be added to the asset
  6. "ipfs_hash"             (string, optional but required if has_ipfs = 1), an IPFS hash or, when messaging is active, a transaction ID
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli issuequalifierasset "#QUALIFIER"
  > neurai-cli issuequalifierasset "#QUALIFIER" 5 "<address>"
  > neurai-cli issuequalifierasset "#QUALIFIER" 5 "<address>" "<change_address>" true "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  **/
  issuequalifierasset: "issuequalifierasset",
  /** issuerestrictedasset "asset_name" qty "verifier" "to_address" ( "change_address" units reissuable has_ipfs "ipfs_hash" )
  
  Issue a restricted asset.
  Restricted asset names must not conflict with any existing restricted asset.
  The units setting controls decimal precision from 0 to 8. The default is 0.
  Reissuable is true/false for whether additional asset quantity can be created and if the verifier string can be changed
  
  Arguments:
  1. "asset_name"            (string, required) a unique name, starts with '$', if '$' is not there it will be added automatically
  2. "qty"                   (numeric, required) the quantity of the asset to be issued
  3. "verifier"              (string, required) the verifier string that will be evaluated when restricted asset transfers are made
  4. "to_address"            (string, required) address asset will be sent to, this address must meet the verifier string requirements
  5. "change_address"        (string, optional) XNA change address. Omit or leave empty for wallet-selected change.
  6. "units"                 (integer, optional, default=0, min=0, max=8) number of decimal places
  7. "reissuable"            (boolean, optional, default=true) whether future reissuance is allowed
  8. "has_ipfs"              (boolean, optional, default=false) whether an ipfs hash or txid hash is going to be added to the asset
  9. "ipfs_hash"             (string, optional but required if has_ipfs = 1) an IPFS hash or, when messaging is active, a transaction ID
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli issuerestrictedasset '$ASSET_NAME' 1000 '#KYC & !#AML' "myaddress"
  > neurai-cli issuerestrictedasset '$ASSET_NAME' 1000 '#KYC & !#AML' "myaddress" "changeaddress" 5
  > neurai-cli issuerestrictedasset '$ASSET_NAME' 1000 '#KYC & !#AML' "myaddress" "changeaddress" 8 true
  > neurai-cli issuerestrictedasset '$ASSET_NAME' 1000 '#KYC & !#AML' "myaddress" "changeaddress" 0 false true QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E
  **/
  issuerestrictedasset: "issuerestrictedasset",
  /** issueunique "root_name" [asset_tags] ( [ipfs_hashes] ) "( to_address )" "( change_address )"
  
  Issue unique asset(s).
  root_name must be an asset you own.
  An asset will be created for each element of asset_tags.
  If provided ipfs_hashes must be the same length as asset_tags.
  Five (5) XNA will be burned for each asset created.
  
  Arguments:
  1. "root_name"             (string, required) name of the asset the unique asset(s) are being issued under
  2. "asset_tags"            (array, required) the unique tag for each asset which is to be issued
  3. "ipfs_hashes"           (array, optional) ipfs hashes or txid hashes corresponding to each supplied tag (should be same size as "asset_tags")
  4. "to_address"            (string, optional, default=""), address assets will be sent to, if it is empty, address will be generated for you
  5. "change_address"        (string, optional, default=""), address the the xna change will be sent to, if it is empty, change address will be generated for you
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli issueunique "MY_ASSET" '["primo","secundo"]'
  > neurai-cli issueunique "MY_ASSET" '["primo","secundo"]' '["first_hash","second_hash"]'
  **/
  issueunique: "issueunique",
  /** isvalidverifierstring verifier_string
  
  Checks to see if the given verifier string is valid
  
  Arguments:
  1. "verifier_string"   (string, required) the verifier string to check
  
  Result:
  "xxxxxxx", (string) If the verifier string is valid, and the reason
  
  Examples:
  > neurai-cli isvalidverifierstring "verifier_string"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "isvalidverifierstring", "params": ["verifier_string"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  isvalidverifierstring: "isvalidverifierstring",
  /** keypoolrefill ( newsize )
  
  Fills the keypool.
  
  Arguments
  1. newsize     (numeric, optional, default=100) The new keypool size
  
  Examples:
  > neurai-cli keypoolrefill
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "keypoolrefill", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  keypoolrefill: "keypoolrefill",
  /** listaccounts ( minconf include_watchonly)
  
  DEPRECATED. Returns Object that has account names as keys, account balances as values.
  
  Arguments:
  1. minconf             (numeric, optional, default=1) Only include transactions with at least this many confirmations
  2. include_watchonly   (bool, optional, default=false) Include balances in watch-only addresses (see 'importaddress')
  
  Result:
  {                      (json object where keys are account names, and values are numeric balances
    "account": x.xxx,  (numeric) The property name is the account name, and the value is the total balance for the account.
    ...
  }
  
  Examples:
  
  List account balances where there at least 1 confirmation
  > neurai-cli listaccounts
  
  List account balances including zero confirmation transactions
  > neurai-cli listaccounts 0
  
  List account balances for 6 or more confirmations
  > neurai-cli listaccounts 6
  
  As json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listaccounts", "params": [6] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listaccounts: "listaccounts",
  /** listaddressesbyasset "asset_name" (onlytotal) (count) (start)
  
  Return addresses holding this asset and their balances. Requires -assetindex.
  
  Arguments:
  1. "asset_name"               (string, required) name of asset
  2. "onlytotal"                (boolean, optional, default=false) Return only the number of addresses.
  3. "count"                    (integer, optional, default=50000, MAX=50000) truncates results to include only the first _count_ addresses found
  4. "start"                    (integer, optional, default=0) results skip over the first _start_ addresses found (if negative it skips back from the end)
  
  Result:
  {"address": balance, ...}   (object) Address balances, or the address count (number) with onlytotal=true.
  
  Examples:
  > neurai-cli listaddressesbyasset "ASSET_NAME" false 2 0
  > neurai-cli listaddressesbyasset "ASSET_NAME" true
  > neurai-cli listaddressesbyasset "ASSET_NAME"
  **/
  listaddressesbyasset: "listaddressesbyasset",
  /** listaddressesfortag tag_name
  
  List addresses with this exact stored assignment, including retired subqualifiers. Requires -assetindex.
  
  Arguments:
  1. "tag_name"          (string, required) the tag asset name to search for
  
  Result:
  ["address",        (string) The address
  ...,
  ]
  
  Examples:
  > neurai-cli listaddressesfortag "#TAG"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listaddressesfortag", "params": ["#TAG"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listaddressesfortag: "listaddressesfortag",
  /** listaddressgroupings
  
  Lists groups of addresses which have had their common ownership
  made public by common use as inputs or as the resulting change
  in past transactions
  
  Result:
  [
    [
      [
        "address",            (string) The neurai address
        amount,                 (numeric) The amount in XNA
        "account"             (string, optional) DEPRECATED. The account
      ]
      ,...
    ]
    ,...
  ]
  
  Examples:
  > neurai-cli listaddressgroupings
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listaddressgroupings", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listaddressgroupings: "listaddressgroupings",
  /** listaddressrestrictions address
  
  List all assets that have frozen this address
  
  Arguments:
  1. "address"          (string, required) the address to list restrictions for
  
  Result:
  ["asset_name",        (string) The restriction name
  ...,
  ]
  
  Examples:
  > neurai-cli listaddressrestrictions "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listaddressrestrictions", "params": ["address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listaddressrestrictions: "listaddressrestrictions",
  /** listassetbalancesbyaddress "address" (onlytotal) (count) (start)
  
  Return asset balances for an address. Requires -assetindex.
  
  Arguments:
  1. "address"                  (string, required) a neurai address
  2. "onlytotal"                (boolean, optional, default=false) Return only the number of assets.
  3. "count"                    (integer, optional, default=50000, MAX=50000) truncates results to include only the first _count_ assets found
  4. "start"                    (integer, optional, default=0) results skip over the first _start_ assets found (if negative it skips back from the end)
  
  Result:
  {"asset_name": quantity, ...}   (object) Balances, or the asset count (number) with onlytotal=true.
  
  Examples:
  > neurai-cli listassetbalancesbyaddress "myaddress" false 2 0
  > neurai-cli listassetbalancesbyaddress "myaddress" true
  > neurai-cli listassetbalancesbyaddress "myaddress"
  **/
  listassetbalancesbyaddress: "listassetbalancesbyaddress",
  /** listassets ( "asset" verbose count start )
  
  Returns a list of all assets
  
  This could be a slow/expensive operation as it reads from the database
  
  Arguments:
  1. "asset"                    (string, optional, default="*") filters results -- must be an asset name or a partial asset name followed by '*' ('*' matches all trailing characters)
  2. "verbose"                  (boolean, optional, default=false) when false result is just a list of asset names -- when true results are asset name mapped to metadata
  3. "count"                    (integer, optional, default=ALL) truncates results to include only the first _count_ assets found
  4. "start"                    (integer, optional, default=0) results skip over the first _start_ assets found (if negative it skips back from the end)
  
  Result (verbose=false):
  [
    asset_name,
    ...
  ]
  
  Result (verbose=true):
  {
    (asset_name):
      {
        amount: (number),
        units: (number),
        reissuable: (number),
        has_ipfs: (number),
        ipfs_hash: (hash) (only if has_ipfs = 1 and data is a ipfs hash)
        ipfs_hash: (hash) (only if has_ipfs = 1 and data is a txid hash)
      },
    {...}, {...}
  }
  
  Examples:
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listassets", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli listassets ASSET
  > neurai-cli listassets "ASSET*" true 10 20
  **/
  listassets: "listassets",
  /** listbanned
  
  List all banned IPs/Subnets.
  
  Examples:
  > neurai-cli listbanned
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listbanned", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listbanned: "listbanned",
  /** listdepinaddresses "asset_name" (count) (start)
  
  List asset holders with a revealed public key. Requires -assetindex and -pubkeyindex.
  This is useful for DePIN messaging systems where only addresses with revealed public keys can participate.
  
  Arguments:
  1. "asset_name"               (string, required) name of asset
  2. "count"                    (integer, optional, default=50000, MAX=50000) truncates results to include only the first _count_ addresses found
  3. "start"                    (integer, optional, default=0) results skip over the first _start_ addresses found (if negative it skips back from the end)
  
  Result:
  [
    {
      "address": "address",     (string) The Neurai address
      "pubkey": "pubkey_hex"    (string) The public key in hex format
      "valid": 1|0                (numeric) 1 = active/valid, 0 = blocked/revoked (only meaningful for DEPIN assets; always 1 for regular assets)
    },
    ...
  ]
  
  Examples:
  > neurai-cli listdepinaddresses "ASSET_NAME"
  > neurai-cli listdepinaddresses "ASSET_NAME" 10 0
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listdepinaddresses", "params": ["ASSET_NAME"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listdepinaddresses: "listdepinaddresses",
  /** listdepinholders "asset_name"
  
  List DePIN asset holders and their validity. Requires -assetindex.
  
  Transfers are restricted by default. The owner can open, close or seal transfers. A freeze or self-revocation affects validity.
  
  Arguments:
  1. "asset_name"      (string, required) The DEPIN asset name (must start with &)
  
  Result:
  [
    {
      "address": "address",     (string) The address
      "amount": n,                (numeric) The amount held at the address
      "valid": 1|0                (numeric) 1 = active/valid, 0 = blocked/revoked
    },
    ...
  ]
  
  Examples:
  > neurai-cli listdepinholders "&FRANCE"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listdepinholders", "params": ["&FRANCE"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listdepinholders: "listdepinholders",
  /** listglobalrestrictions
  
  List all global restricted assets
  
  Result:
  ["asset_name", (string) The asset name
  ...,
  ]
  
  Examples:
  > neurai-cli listglobalrestrictions
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listglobalrestrictions", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listglobalrestrictions: "listglobalrestrictions",
  /** listlockunspent
  
  Returns list of temporarily unspendable outputs.
  See the lockunspent call to lock and unlock transactions for spending.
  
  Result:
  [
    {
      "txid" : "transactionid",     (string) The transaction id locked
      "vout" : n                      (numeric) The vout value
    }
    ,...
  ]
  
  Examples:
  
  List the unspent transactions
  > neurai-cli listunspent
  
  Lock an unspent transaction
  > neurai-cli lockunspent false "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"
  
  List the locked transactions
  > neurai-cli listlockunspent
  
  Unlock the transaction again
  > neurai-cli lockunspent true "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listlockunspent", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listlockunspent: "listlockunspent",
  /** listmyassets ( "asset" verbose count start confs )
  
  Returns a list of assets owned by this wallet
  
  Arguments:
  1. "asset"                    (string, optional, default="*") filters results -- must be an asset name or a partial asset name followed by '*' ('*' matches all trailing characters)
  2. "verbose"                  (boolean, optional, default=false) when false results only contain balances -- when true results include outpoints
  3. "count"                    (integer, optional, default=ALL) truncates results to include only the first _count_ assets found
  4. "start"                    (integer, optional, default=0) results skip over the first _start_ assets found (if negative it skips back from the end)
  5. "confs"                    (integer, optional, default=0) minimum number of confirmations
  
  Result (verbose=false):
  {
    (asset_name): balance,
    ...
  }
  
  Result (verbose=true):
  {
    (asset_name):
      {
        "balance": balance,
        "outpoints":
          [
            {
              "txid": txid,
              "vout": vout,
              "amount": amount
            }
            {...}, {...}
          ]
      }
  }
  {...}, {...}
  
  Examples:
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listmyassets", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli listmyassets ASSET
  > neurai-cli listmyassets "ASSET*" true 10 20
  > neurai-cli listmyassets "ASSET*" true 10 20 1
  **/
  listmyassets: "listmyassets",
  /** listpqaddresses
  
  Returns the list of post-quantum (ML-DSA-44) Bech32m addresses in the wallet.
  
  Result:
  [                        (json array of strings)
    "address"             (string) A strict post-quantum (witness v2) address of a PQ key (pq1.../tpq1...)
    ...
  ]
  
  Examples:
  > neurai-cli listpqaddresses
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listpqaddresses", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listpqaddresses: "listpqaddresses",
  /** listprivatetransactions ( count skip )
  List Seldon v1 network receipts, including current status and any spending transaction.
  Issue or restore an address before scanning. Defaults to 10 receipts, maximum 100, skip 0.
  Returns an array with txid, account, amount (decimal base-unit string), status, confirmations and spent_by.**/
  listprivatetransactions: "listprivatetransactions",
  /** listreceivedbyaccount ( minconf include_empty include_watchonly)
  
  DEPRECATED. List balances by account.
  
  Arguments:
  1. minconf           (numeric, optional, default=1) The minimum number of confirmations before payments are included.
  2. include_empty     (bool, optional, default=false) Whether to include accounts that haven't received any payments.
  3. include_watchonly (bool, optional, default=false) Whether to include watch-only addresses (see 'importaddress').
  
  Result:
  [
    {
      "involvesWatchonly" : true,   (bool) Only returned if imported addresses were involved in transaction
      "account" : "accountname",  (string) The account name of the receiving account
      "amount" : x.xxx,             (numeric) The total amount received by addresses with this account
      "confirmations" : n,          (numeric) The number of confirmations of the most recent transaction included
      "label" : "label"           (string) A comment for the address/transaction, if any
    }
    ,...
  ]
  
  Examples:
  > neurai-cli listreceivedbyaccount
  > neurai-cli listreceivedbyaccount 6 true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listreceivedbyaccount", "params": [6, true, true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listreceivedbyaccount: "listreceivedbyaccount",
  /** listreceivedbyaddress ( minconf include_empty include_watchonly)
  
  List balances by receiving address.
  
  Arguments:
  1. minconf           (numeric, optional, default=1) The minimum number of confirmations before payments are included.
  2. include_empty     (bool, optional, default=false) Whether to include addresses that haven't received any payments.
  3. include_watchonly (bool, optional, default=false) Whether to include watch-only addresses (see 'importaddress').
  
  Result:
  [
    {
      "involvesWatchonly" : true,        (bool) Only returned if imported addresses were involved in transaction
      "address" : "receivingaddress",  (string) The receiving address
      "account" : "accountname",       (string) DEPRECATED. The account of the receiving address. The default account is "".
      "amount" : x.xxx,                  (numeric) The total amount in XNA received by the address
      "confirmations" : n,               (numeric) The number of confirmations of the most recent transaction included
      "label" : "label",               (string) A comment for the address/transaction, if any
      "txids": [
         n,                                (numeric) The ids of transactions received with the address
         ...
      ]
    }
    ,...
  ]
  
  Examples:
  > neurai-cli listreceivedbyaddress
  > neurai-cli listreceivedbyaddress 6 true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listreceivedbyaddress", "params": [6, true, true] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listreceivedbyaddress: "listreceivedbyaddress",
  /** listsilentpayments ( include_spent )
  
  Lists the silent payments received by this wallet.
  
  Arguments:
  1. include_spent   (boolean, optional, default=true)
  
  Result:
  [{
    "txid": "hex", "vout": n, "k": n, "amount": x.xxx, "address": "str",
    "status": "pending|unconfirmed|confirmed|spent|conflicted|abandoned|other_chain|unknown",
    "confirmations": n, "blockhash": "hex", "height": n, "view_only": true|false
  }, ...]
  
  Examples:
  > neurai-cli listsilentpayments
  **/
  listsilentpayments: "listsilentpayments",
  /** listsinceblock ( "blockhash" target_confirmations include_watchonly include_removed )
  
  Get all transactions in blocks since block [blockhash], or all transactions if omitted.
  If "blockhash" is no longer a part of the main chain, transactions from the fork point onward are included.
  Additionally, if include_removed is set, transactions affecting the wallet which were removed are returned in the "removed" array.
  
  Arguments:
  1. "blockhash"            (string, optional) The block hash to list transactions since
  2. target_confirmations:    (numeric, optional, default=1) Return the nth block hash from the main chain. e.g. 1 would mean the best block hash. Note: this is not used as a filter, but only affects [lastblock] in the return value
  3. include_watchonly:       (bool, optional, default=false) Include transactions to watch-only addresses (see 'importaddress')
  4. include_removed:         (bool, optional, default=true) Show transactions that were removed due to a reorg in the "removed" array
                                                             (not guaranteed to work on pruned nodes)
  
  Result:
  {
    "transactions": [
      "account":"accountname",       (string) DEPRECATED. The account name associated with the transaction. Will be "" for the default account.
      "address":"address",    (string) The neurai address of the transaction. Not present for move transactions (category = move).
      "category":"send|receive",     (string) The transaction category. 'send' has negative amounts, 'receive' has positive amounts.
      "amount": x.xxx,          (numeric) The amount in XNA. This is negative for the 'send' category, and for the 'move' category for moves
                                            outbound. It is positive for the 'receive' category, and for the 'move' category for inbound funds.
      "vout" : n,               (numeric) the vout value
      "fee": x.xxx,             (numeric) The amount of the fee in XNA. This is negative and only available for the 'send' category of transactions.
      "confirmations": n,       (numeric) The number of confirmations for the transaction. Available for 'send' and 'receive' category of transactions.
                                            When it's < 0, it means the transaction conflicted that many blocks ago.
      "blockhash": "hashvalue",     (string) The block hash containing the transaction. Available for 'send' and 'receive' category of transactions.
      "blockindex": n,          (numeric) The index of the transaction in the block that includes it. Available for 'send' and 'receive' category of transactions.
      "blocktime": xxx,         (numeric) The block time in seconds since epoch (1 Jan 1970 GMT).
      "txid": "transactionid",  (string) The transaction id. Available for 'send' and 'receive' category of transactions.
      "time": xxx,              (numeric) The transaction time in seconds since epoch (Jan 1 1970 GMT).
      "timereceived": xxx,      (numeric) The time received in seconds since epoch (Jan 1 1970 GMT). Available for 'send' and 'receive' category of transactions.
      "abandoned": xxx,         (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the 'send' category of transactions.
      "comment": "...",       (string) If a comment is associated with the transaction.
      "label" : "label"       (string) A comment for the address/transaction, if any
      "to": "...",            (string) If a comment to is associated with the transaction.
    ],
    "removed": [
      <structure is the same as "transactions" above, only present if include_removed=true>
      Note: transactions that were readded in the active chain will appear as-is in this array, and may thus have a positive confirmation count.
    ],
    "lastblock": "lastblockhash"     (string) The hash of the block (target_confirmations-1) from the best block on the main chain. This is typically used to feed back into listsinceblock the next time you call it. So you would generally use a target_confirmations of say 6, so you will be continually re-notified of transactions until they've reached 6 confirmations plus any new ones
  }
  
  Examples:
  > neurai-cli listsinceblock
  > neurai-cli listsinceblock "000000000000000bacf66f7497b7dc45ef753ee9a7d38571037cdb1a57f663ad" 6
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listsinceblock", "params": ["000000000000000bacf66f7497b7dc45ef753ee9a7d38571037cdb1a57f663ad", 6] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listsinceblock: "listsinceblock",
  /** listsnapshotrequests ["asset_name" [block_height]]
  
  List snapshot request details.
  
  Arguments:
  asset_name: (string, optional) List only requests for a specific asset (default is "" for ALL)
  block_height: (number, optional) List only requests for a particular block height (default is 0 for ALL)
  
  Result:
  [
    {
      asset_name: (string),
      block_height: (number)
    }
  ]
  
  Examples:
  > neurai-cli listsnapshotrequests
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listsnapshotrequests", "params": ["TRONCO", 345333] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listsnapshotrequests: "listsnapshotrequests",
  /** listtagsforaddress address
  
  List direct assignments, including retired subqualifiers. Use checkaddresstag for current eligibility.
  
  Arguments:
  1. "address"          (string, required) the address to list tags for
  
  Result:
  ["tag_name",        (string) The tag name
  ...,
  ]
  
  Examples:
  > neurai-cli listtagsforaddress "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listtagsforaddress", "params": ["address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listtagsforaddress: "listtagsforaddress",
  /** listtransactions ( "account" count skip include_watchonly)
  
  Returns up to 'count' most recent transactions skipping the first 'skip' transactions for account 'account'.
  
  Arguments:
  1. "account"    (string, optional) DEPRECATED. The account name. Should be "*".
  2. count          (numeric, optional, default=10) The number of transactions to return
  3. skip           (numeric, optional, default=0) The number of transactions to skip
  4. include_watchonly (bool, optional, default=false) Include transactions to watch-only addresses (see 'importaddress')
  
  Result:
  [
    {
      "account":"accountname",       (string) DEPRECATED. The account name associated with the transaction.
                                                  It will be "" for the default account.
      "address":"address",    (string) The neurai address of the transaction. Not present for
                                                  move transactions (category = move).
      "category":"send|receive|move", (string) The transaction category. 'move' is a local (off blockchain)
                                                  transaction between accounts, and not associated with an address,
                                                  transaction id or block. 'send' and 'receive' transactions are
                                                  associated with an address, transaction id and block details
      "amount": x.xxx,          (numeric) The amount in XNA. This is negative for the 'send' category, and for the
                                           'move' category for moves outbound. It is positive for the 'receive' category,
                                           and for the 'move' category for inbound funds.
      "label": "label",       (string) A comment for the address/transaction, if any
      "vout": n,                (numeric) the vout value
      "fee": x.xxx,             (numeric) The amount of the fee in XNA. This is negative and only available for the
                                           'send' category of transactions.
      "confirmations": n,       (numeric) The number of confirmations for the transaction. Available for 'send' and
                                           'receive' category of transactions. Negative confirmations indicate the
                                           transaction conflicts with the block chain
      "trusted": xxx,           (bool) Whether we consider the outputs of this unconfirmed transaction safe to spend.
      "blockhash": "hashvalue", (string) The block hash containing the transaction. Available for 'send' and 'receive'
                                            category of transactions.
      "blockindex": n,          (numeric) The index of the transaction in the block that includes it. Available for 'send' and 'receive'
                                            category of transactions.
      "blocktime": xxx,         (numeric) The block time in seconds since epoch (1 Jan 1970 GMT).
      "txid": "transactionid", (string) The transaction id. Available for 'send' and 'receive' category of transactions.
      "time": xxx,              (numeric) The transaction time in seconds since epoch (midnight Jan 1 1970 GMT).
      "timereceived": xxx,      (numeric) The time received in seconds since epoch (midnight Jan 1 1970 GMT). Available
                                            for 'send' and 'receive' category of transactions.
      "comment": "...",       (string) If a comment is associated with the transaction.
      "otheraccount": "accountname",  (string) DEPRECATED. For the 'move' category of transactions, the account the funds came
                                            from (for receiving funds, positive amounts), or went to (for sending funds,
                                            negative amounts).
      "abandoned": xxx          (bool) 'true' if the transaction has been abandoned (inputs are respendable). Only available for the
                                           'send' category of transactions.
    }
  ]
  
  Examples:
  
  List the most recent 10 transactions in the systems
  > neurai-cli listtransactions
  
  List transactions 100 to 120
  > neurai-cli listtransactions "*" 20 100
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listtransactions", "params": ["*", 20, 100] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listtransactions: "listtransactions",
  /** listunspent ( minconf maxconf  ["addresses",...] [include_unsafe] [query_options])
  
  Returns array of unspent transaction outputs
  with between minconf and maxconf (inclusive) confirmations.
  Optionally filter to only include txouts paid to specified addresses.
  
  Arguments:
  1. minconf          (numeric, optional, default=1) The minimum confirmations to filter
  2. maxconf          (numeric, optional, default=9999999) The maximum confirmations to filter
  3. "addresses"      (string) A json array of neurai addresses to filter
      [
        "address"     (string) neurai address
        ,...
      ]
  4. include_unsafe (bool, optional, default=true) Include outputs that are not safe to spend
                    See description of "safe" attribute below.
  5. query_options    (json, optional) JSON with query options
      {
        "minimumAmount"    (numeric or string, default=0) Minimum value of each UTXO in XNA
        "maximumAmount"    (numeric or string, default=unlimited) Maximum value of each UTXO in XNA
        "maximumCount"     (numeric or string, default=unlimited) Maximum number of UTXOs
        "minimumSumAmount" (numeric or string, default=unlimited) Minimum sum value of all UTXOs in XNA
      }
  
  Result
  [                   (array of json object)
    {
      "txid" : "txid",          (string) the transaction id
      "vout" : n,               (numeric) the vout value
      "address" : "address",    (string) the neurai address
      "account" : "account",    (string) DEPRECATED. The associated account, or "" for the default account
      "scriptPubKey" : "key",   (string) the script key
      "amount" : x.xxx,         (numeric) the transaction output amount in XNA
      "confirmations" : n,      (numeric) The number of confirmations
      "redeemScript" : n        (string) The redeemScript if scriptPubKey is P2SH
      "spendable" : xxx,        (bool) Whether we have the private keys to spend this output
      "solvable" : xxx,         (bool) Whether we know how to spend this output, ignoring the lack of keys
      "safe" : xxx              (bool) Whether this output is considered safe to spend. Unconfirmed transactions
                                from outside keys and unconfirmed replacement transactions are considered unsafe
                                and are not eligible for spending by fundrawtransaction and sendtoaddress.
    }
    ,...
  ]
  
  Examples
  > neurai-cli listunspent
  > neurai-cli listunspent 6 9999999 "[\"<address2>\",\"<address1>\"]"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listunspent", "params": [6, 9999999, ["<address1>", "<address2>"]] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli listunspent 6 9999999 '[]' true '{ "minimumAmount": 0.005 }'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listunspent", "params": [6, 9999999, [] , true, { "minimumAmount": 0.005 } ] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listunspent: "listunspent",
  /** listwallets
  Returns a list of currently loaded wallets.
  For full information on the wallet, use "getwalletinfo"
  
  Result:
  [                         (json array of strings)
    "walletname"            (string) the wallet name
     ...
  ]
  
  Examples:
  > neurai-cli listwallets
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "listwallets", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  listwallets: "listwallets",
  /** lockunspent unlock ([{"txid":"txid","vout":n},...])
  
  Updates list of temporarily unspendable outputs.
  Temporarily lock (unlock=false) or unlock (unlock=true) specified transaction outputs.
  If no transaction outputs are specified when unlocking then all current locked transaction outputs are unlocked.
  A locked transaction output will not be chosen by automatic coin selection, when spending neurais.
  Locks are stored in memory only. Nodes start with zero locked outputs, and the locked output list
  is always cleared (by virtue of process exit) when a node stops or fails.
  Also see the listunspent call
  
  Arguments:
  1. unlock            (boolean, required) Whether to unlock (true) or lock (false) the specified transactions
  2. "transactions"  (string, optional) A json array of objects. Each object the txid (string) vout (numeric)
       [           (json array of json objects)
         {
           "txid":"id",    (string) The transaction id
           "vout": n         (numeric) The output number
         }
         ,...
       ]
  
  Result:
  true|false    (boolean) Whether the command was successful or not
  
  Examples:
  
  List the unspent transactions
  > neurai-cli listunspent
  
  Lock an unspent transaction
  > neurai-cli lockunspent false "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"
  
  List the locked transactions
  > neurai-cli listlockunspent
  
  Unlock the transaction again
  > neurai-cli lockunspent true "[{\"txid\":\"a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0\",\"vout\":1}]"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "lockunspent", "params": [false, [{"txid": "a08e6907dbbd3d809776dbfc5d82e371b764ed838b5655e72f463568df1aadf0", "vout": 1}]] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  lockunspent: "lockunspent",
  /** move "fromaccount" "toaccount" amount ( minconf "comment" )
  
  DEPRECATED. Move a specified amount from one account in your wallet to another.
  
  Arguments:
  1. "fromaccount"   (string, required) The name of the account to move funds from. May be the default account using "".
  2. "toaccount"     (string, required) The name of the account to move funds to. May be the default account using "".
  3. amount            (numeric) Quantity of XNA to move between accounts.
  4. minconf           (numeric, optional) Ignored. Retained for compatibility.
  5. "comment"       (string, optional) An optional comment, stored in the wallet only.
  
  Result:
  true|false           (boolean) true if successful.
  
  Examples:
  
  Move 0.01 XNA from the default account to the account named tabby
  > neurai-cli move "" "tabby" 0.01
  
  Move 0.01 XNA timotei to akiko with a comment and funds have 6 confirmations
  > neurai-cli move "timotei" "akiko" 0.01 6 "happy birthday!"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "move", "params": ["timotei", "akiko", 0.01, 6, "happy birthday!"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  move: "move",
  /** opendepin "asset_name" ("change_address")
  
  Open transfers of a DEPIN asset (owner only): while open, holders can move
  the asset like a regular asset without the owner token. Transfers from addresses
  frozen by the owner or self-revoked stay rejected. Valid from the closed state;
  takes effect from the block after the one that confirms it.
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  2. "change_address"   (string, optional) The change address for the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli opendepin "&FRANCE"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "opendepin", "params": ["&FRANCE"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  opendepin: "opendepin",
  /** ping
  
  Requests that a ping be sent to all other nodes, to measure ping time.
  Results provided in getpeerinfo, pingtime and pingwait fields are decimal seconds.
  Ping command is handled in queue with all other commands, so it measures processing backlog, not just network ping.
  
  Examples:
  > neurai-cli ping
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "ping", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  ping: "ping",
  /** pprpcsb "header_hash" "mix_hash" "nonce"
  
  Submit work for a KAWPOW template held by this node. Unknown header hashes are rejected.
  
  Arguments
  1. "header_hash"        (string, required) the header hash given to the GPU miner (exactly 64 hex digits)
  2. "mix_hash"           (string, required) the mix hash mined by the GPU miner (exactly 64 hex digits)
  3. "nonce"              (string, required) 1 to 16 hex digits, optionally prefixed with 0x
  
  Result:
  true on acceptance, or a status string such as duplicate, duplicate-invalid, inconclusive or a rejection reason.
  
  Examples:
  > neurai-cli pprpcsb "header_hash" "mix_hash" "0x100000"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "pprpcsb", "params": ["header_hash", "mix_hash", "0x100000"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  pprpcsb: "pprpcsb",
  /** preciousblock "blockhash"
  
  Treats a block as if it were received before others with the same work.
  
  A later preciousblock call can override the effect of an earlier one.
  
  The effects of preciousblock are not retained across restarts.
  
  Arguments:
  1. "blockhash"   (string, required) the hash of the block to mark as precious
  
  Result:
  
  Examples:
  > neurai-cli preciousblock "blockhash"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "preciousblock", "params": ["blockhash"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  preciousblock: "preciousblock",
  /** prepareprivatedeposit txid vout amount fee ( account )
  Return unsigned Seldon v1 deposit transaction hex for an external signer. Does not reserve, sign or broadcast.
  The note credits this wallet's issued private account (default 0). Verify the intended wallet before signing.
  Use one confirmed P2SH or AuthScript v1/v2/v3 output worth amount plus fee in base units.
  Only complete the input script or witness, then submit with sendrawtransaction.
  > neurai-cli prepareprivatedeposit "<txid>" 0 100000000 10000000 0**/
  prepareprivatedeposit: "prepareprivatedeposit",
  /** prioritisetransaction "txid" dummy fee_delta
  Adjust the local fee used for block selection. Inclusion is not guaranteed.
  
  Arguments:
  1. "txid"       (string, required) The transaction id.
  2. dummy          (numeric, optional) API-Compatibility for previous API. Must be zero or null.
                    DEPRECATED. For forward compatibility use named arguments and omit this parameter.
  3. fee_delta      (numeric, required) The fee value (in satoshis) to add (or subtract, if negative).
                    The fee is not actually paid, only the algorithm for selecting transactions into a block
                    considers the transaction as it would have paid a higher (or lower) fee.
  
  Result:
  true              (boolean) Returns true
  
  Examples:
  > neurai-cli prioritisetransaction "txid" 0.0 10000
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "prioritisetransaction", "params": ["txid", 0.0, 10000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  prioritisetransaction: "prioritisetransaction",
  /** privatedeposit txid vout amount fee ( account )
  Submit a Seldon v1 payment. Amount and fee are positive integers in base units (100000000 per XNA).
  Fees are 10000000, 20000000, 40000000, 80000000 or 160000000 base units. Deposits need one confirmed spendable input worth amount plus fee.
  Deposits and withdrawals support P2SH, AuthScript v1, PQ v2 and ECDSA v3. Legacy P2PKH is excluded in both directions.
  Recipients get the requested net amount. Use an issued account from 0 to 63 (default 0). Sends use an exact note, a split or a two-note join. Withdrawals need an exact note covering amount plus fee.
  Returns the transaction ID. Check getprivatepayment after an interrupted send or withdrawal.
  
  Example:
  > neurai-cli privatedeposit "<txid>" 0 100000000 10000000 0**/
  privatedeposit: "privatedeposit",
  /** privatesend amount fee recipient ( account )
  Submit a Seldon v1 payment. Amount and fee are positive integers in base units (100000000 per XNA).
  Fees are 10000000, 20000000, 40000000, 80000000 or 160000000 base units. Deposits need one confirmed spendable input worth amount plus fee.
  Deposits and withdrawals support P2SH, AuthScript v1, PQ v2 and ECDSA v3. Legacy P2PKH is excluded in both directions.
  Recipients get the requested net amount. Use an issued account from 0 to 63 (default 0). Sends use an exact note, a split or a two-note join. Withdrawals need an exact note covering amount plus fee.
  Returns the transaction ID. Check getprivatepayment after an interrupted send or withdrawal.
  
  Example:
  > neurai-cli privatesend 100000000 10000000 "<private_recipient>" 0**/
  privatesend: "privatesend",
  /** privatewithdraw amount fee destination ( account )
  Submit a Seldon v1 payment. Amount and fee are positive integers in base units (100000000 per XNA).
  Fees are 10000000, 20000000, 40000000, 80000000 or 160000000 base units. Deposits need one confirmed spendable input worth amount plus fee.
  Deposits and withdrawals support P2SH, AuthScript v1, PQ v2 and ECDSA v3. Legacy P2PKH is excluded in both directions.
  Recipients get the requested net amount. Use an issued account from 0 to 63 (default 0). Sends use an exact note, a split or a two-note join. Withdrawals need an exact note covering amount plus fee.
  Returns the transaction ID. Check getprivatepayment after an interrupted send or withdrawal.
  
  Example:
  > neurai-cli privatewithdraw 100000000 10000000 "<ecdsa_v3_address>" 0**/
  privatewithdraw: "privatewithdraw",
  /** pruneblockchain height
  
  Arguments:
  1. "height"       (numeric, required) The block height to prune up to. May be set to a discrete height, or a unix timestamp
                    to prune blocks whose block time is at least 2 hours older than the provided timestamp.
  
  Result:
  n    (numeric) Pruning target after applying the minimum retention window. Whole files are removed, so older blocks can remain available.
  
  Examples:
  > neurai-cli pruneblockchain 1000
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "pruneblockchain", "params": [1000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  pruneblockchain: "pruneblockchain",
  /** purgesnapshot "asset_name" block_height
  
  Remove the local snapshot for this asset at a positive block height. This does not cancel the snapshot request.
  
  Arguments:
  1. "asset_name"               (string, required) the name of the asset
  2. block_height                 (int, required) the block height of the snapshot
  
  Result:
  {
    name: (string),
    height: (number),
  }
  
  Examples:
  > neurai-cli purgesnapshot "ASSET_NAME" 28546
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "purgesnapshot", "params": ["ASSET_NAME", 28546] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  purgesnapshot: "purgesnapshot",
  /** reissue "asset_name" qty "to_address" ( "change_address" reissuable new_units "new_ipfs" )
  
  Reissues a quantity of an asset to an owned address if you own the Owner Token
  Can change the reissuable flag during reissuance
  Can change the ipfs hash during reissuance
  Arguments:
  1. "asset_name"               (string, required) name of asset that is being reissued
  2. "qty"                      (numeric, required) number of assets to reissue
  3. "to_address"               (string, required) address to send the asset to
  4. "change_address"           (string, optional) address that the change of the transaction will be sent to
  5. "reissuable"               (boolean, optional, default=true), whether future reissuance is allowed
  6. "new_units"                (numeric, optional, default=-1), the new units that will be associated with the asset
  7. "new_ipfs"                 (string, optional, default=""), an updated IPFS hash or, when messaging is active, a transaction ID
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli reissue "ASSET_NAME" 20 "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "reissue", "params": ["ASSET_NAME", 20, "address", "change_address", true, 8, "Qmd286K6pohQcTKYqnS1YhWrCiS4gz7Xi34sdwMe9USZ7u"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  reissue: "reissue",
  /** reissuerestrictedasset "asset_name" qty "to_address" ( change_verifier "new_verifier" "change_address" new_units reissuable "new_ipfs" )
  
  Reissue an already created restricted asset
  Reissuable is true/false for whether additional asset quantity can be created and if the verifier string can be changed
  
  Arguments:
  1. "asset_name"            (string, required) a unique name, starts with '$'
  2. "qty"                   (numeric, required) the additional quantity of the asset to be issued
  3. "to_address"            (string, required) address asset will be sent to, this address must meet the verifier string requirements
  4. "change_verifier"       (boolean, optional, default=false) if the verifier string will get changed
  5. "new_verifier"          (string, optional, default="") the new verifier string that will be evaluated when restricted asset transfers are made
  6. "change_address"        (string, optional) XNA change address. Omit or leave empty for wallet-selected change.
  7. "new_units"             (numeric, optional, default=-1) the new units that will be associated with the asset
  8. "reissuable"            (boolean, optional, default=true (false for unique assets)) whether future reissuance is allowed
  9. "new_ipfs"              (string, optional, default="") an updated IPFS hash or, when messaging is active, a transaction ID
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli reissuerestrictedasset '$ASSET_NAME' 1000  "myaddress" true 'KYC & !AML'
  > neurai-cli reissuerestrictedasset '$ASSET_NAME' 1000  "myaddress" true 'KYC & !AML' "changeaddress"
  > neurai-cli reissuerestrictedasset '$ASSET_NAME' 1000  "myaddress" true 'KYC & !AML' "changeaddress" -1 true
  > neurai-cli reissuerestrictedasset '$ASSET_NAME' 1000  "myaddress" false "" "changeaddress" -1 false QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E
  **/
  reissuerestrictedasset: "reissuerestrictedasset",
  /** removeprunedfunds "txid"
  
  Deletes the specified transaction from the wallet. Meant for use with pruned wallets and as a companion to importprunedfunds. This will affect wallet balances.
  
  Arguments:
  1. "txid"           (string, required) The hex-encoded id of the transaction you are deleting
  
  Examples:
  > neurai-cli removeprunedfunds "a8d0c0184dde994a09ec054286f1ce581bebf46446a512166eae7628734ea0a5"
  
  As a JSON-RPC call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "removeprunedfunds", "params": ["a8d0c0184dde994a09ec054286f1ce581bebf46446a512166eae7628734ea0a5"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  removeprunedfunds: "removeprunedfunds",
  /** removetagfromaddress tag_name to_address (change_address) (asset_data)
  
  Remove a directly assigned tag. Wallet and relay policy require an exact assignment immediately.
  At activation blocks also require an exact assignment and reject changes to pre-activation children.
  Removing a root leaves eligibility from qualifying children intact.
  
  Arguments:
  1. "tag_name"            (string, required) the name of the tag you are removing from the address
  2. "to_address"          (string, required) the address that the tag will be removed from
  3. "change_address"      (string, optional) The change address for the qualifier token to be sent to
  4. "asset_data"          (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the qualifier token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli removetagfromaddress "#TAG" "to_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "removetagfromaddress", "params": ["#TAG", "to_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli removetagfromaddress "#TAG" "to_address" "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "removetagfromaddress", "params": ["#TAG", "to_address", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  removetagfromaddress: "removetagfromaddress",
  /** repairsilentpaymentidentity
  
  Rewrites the silent payment code of this wallet from its seed after an identity failure
  ("stored silent payment code does not match the wallet seed"). Payments sent to the
  replaced code did not reach this wallet: check your backups before repairing.
  
  Result:
  {
    "previous_code": "str",  (string, optional) the code that was stored (do not use it)
    "code": "str"            (string) the code derived from the seed
  }
  
  Examples:
  > neurai-cli repairsilentpaymentidentity
  **/
  repairsilentpaymentidentity: "repairsilentpaymentidentity",
  /** replaysnapshot "asset_name" snapshot_height ( "expected_snapshot_hash" )
  
  Rebuilds the holders of an asset at a height from the blocks and their undo data, without using any snapshot,
  and returns the snapshot hash they give (NIP-048). A node that did not capture the snapshot can so check a
  plan's snapshot_hash. It reads every block from asset activation to the height: it is slow, and a pruned node
  cannot do it.
  
  Arguments:
  1. "asset_name"                 (string, required) The asset
  2. snapshot_height              (number, required) The height to rebuild
  3. "expected_snapshot_hash"     (string, optional) A snapshot_hash to compare with, for instance from a plan
  
  Result:
  {
    "asset_name": "name",
    "height": n,
    "block_hash": "hash",
    "snapshot_hash": "hex",         (string) as in getsnapshot and getdistributionplan
    "holders": n,
    "scanned_blocks": n,
    "matches_stored": true|false|null,   (null: this node holds no snapshot at that height)
    "matches_expected": true|false|null  (null: no expected hash given)
  }
  
  Examples:
  > neurai-cli replaysnapshot "TRONCO" 12345
  **/
  replaysnapshot: "replaysnapshot",
  /** requestsnapshot "asset_name" block_height
  
  Schedules a snapshot of the specified asset at the specified block height. The node captures it while it
  connects that block, so at most -maxsnapshotrequests different assets are accepted at one height.
  
  Arguments:
  1. "asset_name"              (string, required) The asset name for which the snapshot will be taken
  2. "block_height"            (number, required) The block height at which the snapshot will be take
  
  Result:
  {
    request_status: "Added",
  }
  
  Examples:
  > neurai-cli requestsnapshot "TRONCO" 12345
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "requestsnapshot", "params": ["PHATSTACKS", 34987] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  requestsnapshot: "requestsnapshot",
  /** rescanblockchain ("start_height") ("stop_height")
  
  Rescan the local blockchain for wallet related transactions.
  
  Arguments:
  1. "start_height"    (numeric, optional) block height where the rescan should start
  2. "stop_height"     (numeric, optional) the last block height that should be scanned
  
  Result:
  {
    "start_height"     (numeric) The block height where the rescan has started. If omitted, rescan started from the genesis block.
    "stop_height"      (numeric) The height of the last rescanned block. If omitted, rescan stopped at the chain tip.
  }
  
  Examples:
  > neurai-cli rescanblockchain 100000 120000
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "rescanblockchain", "params": [100000, 120000] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  rescanblockchain: "rescanblockchain",
  /** rescanprivatewallet ( "mode" )
  Seldon v1 network wallet scan. Use start (default) for a full scan, resume for the last complete snapshot, status or abort.
  Use check to inspect the saved paged journal and witnesses, or repair to restore recoverable records and refresh parity.
  Issue or restore an address before scanning. Start reads the blocks. Retry a scan after a tip change.
  Start and resume return balances. Status and abort report progress. Check and repair return storage diagnostics.
  The payment queue is enabled. The status command reports queue_position for this wallet (1 is next, 0 is not waiting). Use abort to cancel a waiting payment.**/
  rescanprivatewallet: "rescanprivatewallet",
  /** rescansilentpayments ( start_height )
  
  Scans the active chain again for silent payments, from start_height to the tip.
  Reads blocks and their undo data; -txindex is not needed. Scanning stops, without
  advancing past it, at the first block whose data is not available (pruned node).
  
  Arguments:
  1. start_height    (numeric, optional, default=0)
  
  Result:
  {
    "start_height": n, "scanned_height": n, "found": n
  }
  
  Examples:
  > neurai-cli rescansilentpayments 100
  **/
  rescansilentpayments: "rescansilentpayments",
  /** restoreprivateaccounts ( issued_count )
  Restore a fresh private scope from this unlocked BIP39 wallet and active history.
  With no backup count, scan and reserve all 64 addresses. This leaves no new addresses.
  Only supply an exact issued count from a trusted backup, including unused addresses.
  Returns the balance object with reserved_accounts, remaining_addresses and an optional warning.
  If interrupted, use rescanprivatewallet start to retry with the reserved accounts.**/
  restoreprivateaccounts: "restoreprivateaccounts",
  /** retryprivatepayment original_txid current_txid tip action
  Approve one outgoing Seldon v1 payment after reviewing getprivatepayment. Use relay for an absent
  transaction or reprove for an expired anchor. The same notes, recipient, amount and fee are required.
  Pass original, current and tip from the same getprivatepayment response. Returns the submitted transaction ID.**/
  retryprivatepayment: "retryprivatepayment",
  /** savemempool
  
  Dumps the mempool to disk.
  
  Examples:
  > neurai-cli savemempool
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "savemempool", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  savemempool: "savemempool",
  /** scanprivateaudit handle ( startheight endheight )
  Scan confirmed test-chain activity for one imported session. Heights are inclusive.
  Incoming keys show receipts including change. Audit keys additionally match spent notes.
  Returns JSON in integer base units, up to 1000 events. No files are written.**/
  scanprivateaudit: "scanprivateaudit",
  /** sealdepin "asset_name" ("change_address")
  
  Seal a DEPIN asset (owner only). WARNING: THIS IS IRREVERSIBLE.
  A sealed asset is soulbound like a closed one, but no transfer state operation
  (open, close or seal) is ever accepted for it again. Only valid from the closed
  state: an open asset must be closed first.
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  2. "change_address"   (string, optional) The change address for the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli sealdepin "&FRANCE"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sealdepin", "params": ["&FRANCE"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sealdepin: "sealdepin",
  /** selfrevokedepin "asset_name"
  
  Self-revoke a DEPIN asset held in this wallet
  
  Builds a self-transfer: one UTXO of the asset is spent and returned to its own
  
  address together with the revocation marker. Spending that UTXO is the proof of
  
  ownership, so the address needs no XNA of its own; the fee is paid by the wallet.
  
  The asset will be marked as invalid but will remain in the address
  
  This action can only be undone by the asset owner (unfreezedepin). If the
  
  revoked address also held the owner token, the owner must first move the owner
  
  token to another address and then unfreeze; this wallet refuses to auto-pick
  
  that address for exactly that reason.
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli selfrevokedepin "&FRANCE"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "selfrevokedepin", "params": ["&FRANCE"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  selfrevokedepin: "selfrevokedepin",
  /** sendfrom "fromaccount" "toaddress" amount ( minconf "comment" "comment_to" )
  
  DEPRECATED (use sendtoaddress). Sent an amount from an account to a neurai address.
  
  Arguments:
  1. "fromaccount"       (string, required) The name of the account to send funds from. May be the default account using "".
                         Specifying an account does not influence coin selection, but it does associate the newly created
                         transaction with the account, so the account's balance computation and transaction history can reflect
                         the spend.
  2. "toaddress"         (string, required) The neurai address to send funds to.
  3. amount                (numeric or string, required) The amount in XNA (transaction fee is added on top).
  4. minconf               (numeric, optional, default=1) Only use funds with at least this many confirmations.
  5. "comment"           (string, optional) A comment used to store what the transaction is for.
                                       This is not part of the transaction, just kept in your wallet.
  6. "comment_to"        (string, optional) An optional comment to store the name of the person or organization
                                       to which you're sending the transaction. This is not part of the transaction,
                                       it is just kept in your wallet.
  
  Result:
  "txid"                 (string) The transaction id.
  
  Examples:
  
  Send 0.01 XNA from the default account to the address, must have at least 1 confirmation
  > neurai-cli sendfrom "" "<address>" 0.01
  
  Send 0.01 from the tabby account to the given address, funds must have at least 6 confirmations
  > neurai-cli sendfrom "tabby" "<address>" 0.01 6 "donation" "seans outpost"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendfrom", "params": ["tabby", "<address>", 0.01, 6, "donation", "seans outpost"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sendfrom: "sendfrom",
  /** sendfromaddress "from_address" "to_address" amount ( "comment" "comment_to" subtractfeefromamount conf_target "estimate_mode")
  
  Send an amount from a specific address to a given address. All xna change will get sent back to the from_address
  
  Arguments:
  1. "from_address"       (string, required) The neurai address to send from.
  2. "to_address"            (string, required) The neurai address to send to.
  3. "amount"             (numeric or string, required) The amount in XNA to send. eg 0.1
  4. "comment"            (string, optional) A comment used to store what the transaction is for.
                               This is not part of the transaction, just kept in your wallet.
  5. "comment_to"         (string, optional) A comment to store the name of the person or organization
                               to which you're sending the transaction. This is not part of the
                               transaction, just kept in your wallet.
  6. subtractfeefromamount  (boolean, optional, default=false) The fee will be deducted from the amount being sent.
                               The recipient will receive less neurais than you enter in the amount field.
  7. conf_target            (numeric, optional) Confirmation target (in blocks)
  8. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
         "UNSET"
         "ECONOMICAL"
         "CONSERVATIVE"
  
  Result:
  "txid"                  (string) The transaction id.
  
  Examples:
  > neurai-cli sendfromaddress "<source>" "<address>" 0.1
  > neurai-cli sendfromaddress "<source>" "<address>" 0.1 "donation" "seans outpost"
  > neurai-cli sendfromaddress "<source>" "<address>" 0.1 "" "" true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendfromaddress", "params": ["<source>", "<address>", "0.1", "donation", "seans outpost"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sendfromaddress: "sendfromaddress",
  /** sendmany "fromaccount" {"address":amount,...} ( minconf "comment" ["address",...] conf_target "estimate_mode")
  
  Send multiple times. Amounts are double-precision floating point numbers.
  
  Arguments:
  1. "fromaccount"         (string, required) DEPRECATED. The account to send the funds from. Should be "" for the default account
  2. "amounts"             (object, required) Recipient addresses and amounts
      {
        "address":amount   (numeric or string) The neurai address is the key, the numeric amount (can be string) in XNA is the value
        ,...
      }
  3. minconf                 (numeric, optional, default=1) Only use the balance confirmed at least this many times.
  4. "comment"             (string, optional) A comment
  5. subtractfeefrom         (array, optional) A json array with addresses.
                             The fee will be equally deducted from the amount of each selected address.
                             Those recipients will receive less neurais than you enter in their corresponding amount field.
                             If no addresses are specified here, the sender pays the fee.
      [
        "address"          (string) Subtract fee from this address
        ,...
      ]
  6. conf_target            (numeric, optional) Confirmation target (in blocks)
  7. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
         "UNSET"
         "ECONOMICAL"
         "CONSERVATIVE"
  
  Result:
  "txid"                   (string) The transaction id for the send. Only 1 transaction is created regardless of
                                      the number of addresses.
  
  Examples:
  
  Send two amounts to two different addresses:
  > neurai-cli sendmany "" "{\"<address1>\":0.01,\"<address2>\":0.02}"
  
  Send two amounts to two different addresses setting the confirmation and comment:
  > neurai-cli sendmany "" "{\"<address1>\":0.01,\"<address2>\":0.02}" 6 "testing"
  
  Send two amounts to two different addresses, subtract fee from amount:
  > neurai-cli sendmany "" "{\"<address1>\":0.01,\"<address2>\":0.02}" 1 "" "[\"<address1>\",\"<address2>\"]"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendmany", "params": ["", {"<address1>": 0.01, "<address2>": 0.02}, 6, "testing"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sendmany: "sendmany",
  /** sendmessage "channel" "ipfs_hash" (expire_time)
  
  Creates and broadcasts a message transaction to the network for a channel this wallet owns
  Arguments:
  1. "channel"             (string, required) Name of the channel that you want to send a message with (message channel, administrator asset), if a non administrator asset name is given, the administrator '!' will be added to it
  2. "ipfs_hash"                (string, required) The IPFS hash of the message
  3. "expire_time"              (numeric, optional) UTC timestamp of when the message expires
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli sendmessage "ASSET_NAME!" "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  **/
  sendmessage: "sendmessage",
  /** sendrawtransaction "hexstring" ( allowhighfees )
  
  Submits raw transaction (serialized, hex-encoded) to local node and network.
  
  Also see createrawtransaction and signrawtransaction calls.
  
  Arguments:
  1. "hexstring"    (string, required) The hex string of the raw transaction)
  2. allowhighfees    (boolean, optional, default=false) Allow high fees
  
  Result:
  "hex"             (string) The transaction hash in hex
  
  Examples:
  
  Create a transaction
  > neurai-cli createrawtransaction "[{\"txid\" : \"mytxid\",\"vout\":0}]" "{\"myaddress\":0.01}"
  Sign the transaction, and get back the hex
  > neurai-cli signrawtransaction "myhex"
  
  Send the transaction (signed hex)
  > neurai-cli sendrawtransaction "signedhex"
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendrawtransaction", "params": ["signedhex"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sendrawtransaction: "sendrawtransaction",
  /** sendsilentpayments [{"code":"str","amount":x},...] ( conf_target "estimate_mode" )
  
  Pays one or more silent payment codes from strict ECDSA (v3) coins only.
  Several payments to the same code are allowed (up to 16 per code); the change
  returns to a new internal v3 address.
  
  Arguments:
  1. payments        (array, required) [{"code": payment code, "amount": amount in XNA}, ...]
  2. conf_target     (numeric, optional) Confirmation target (in blocks)
  3. "estimate_mode" (string, optional, default=UNSET) UNSET, ECONOMICAL or CONSERVATIVE
  
  Result:
  {
    "txid": "hex",
    "fee": x.xxx,
    "payments": [{"code": "str", "amount": x.xxx, "vout": n, "k": n}, ...]
  }
  
  Examples:
  > neurai-cli sendsilentpayments '[{"code":"tnsp1q...","amount":1.5}]'
  **/
  sendsilentpayments: "sendsilentpayments",
  /** sendtoaddress "address" amount ( "comment" "comment_to" subtractfeefromamount conf_target "estimate_mode")
  
  Send an amount to a given address.
  
  Arguments:
  1. "address"            (string, required) The neurai address to send to.
  2. "amount"             (numeric or string, required) The amount in XNA to send. eg 0.1
  3. "comment"            (string, optional) A comment used to store what the transaction is for.
                               This is not part of the transaction, just kept in your wallet.
  4. "comment_to"         (string, optional) A comment to store the name of the person or organization
                               to which you're sending the transaction. This is not part of the
                               transaction, just kept in your wallet.
  5. subtractfeefromamount  (boolean, optional, default=false) The fee will be deducted from the amount being sent.
                               The recipient will receive less neurais than you enter in the amount field.
  6. conf_target            (numeric, optional) Confirmation target (in blocks)
  7. "estimate_mode"      (string, optional, default=UNSET) The fee estimate mode, must be one of:
         "UNSET"
         "ECONOMICAL"
         "CONSERVATIVE"
  
  Result:
  "txid"                  (string) The transaction id.
  
  Examples:
  > neurai-cli sendtoaddress "<address>" 0.1
  > neurai-cli sendtoaddress "<address>" 0.1 "donation" "seans outpost"
  > neurai-cli sendtoaddress "<address>" 0.1 "" "" true
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "sendtoaddress", "params": ["<address>", 0.1, "donation", "seans outpost"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  sendtoaddress: "sendtoaddress",
  /** setaccount "address" "account"
  
  DEPRECATED. Sets the account associated with the given address.
  
  Arguments:
  1. "address"         (string, required) The neurai address to be associated with an account.
  2. "account"         (string, required) The account to assign the address to.
  
  Examples:
  > neurai-cli setaccount "<address1>" "tabby"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "setaccount", "params": ["<address1>", "tabby"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  setaccount: "setaccount",
  /** setban "subnet" "add|remove" (bantime) (absolute)
  
  Attempts to add or remove an IP/Subnet from the banned list.
  
  Arguments:
  1. "subnet"       (string, required) The IP/Subnet (see getpeerinfo for nodes IP) with an optional netmask (default is /32 = single IP)
  2. "command"      (string, required) 'add' to add an IP/Subnet to the list, 'remove' to remove an IP/Subnet from the list
  3. "bantime"      (numeric, optional) time in seconds how long (or until when if [absolute] is set) the IP is banned (0 or empty means using the default time of 24h which can also be overwritten by the -bantime startup argument)
  4. "absolute"     (boolean, optional) If set, the bantime must be an absolute timestamp in seconds since epoch (Jan 1 1970 GMT)
  
  Examples:
  > neurai-cli setban "192.168.0.6" "add" 86400
  > neurai-cli setban "192.168.0.0/24" "add"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "setban", "params": ["192.168.0.6", "add", 86400] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  setban: "setban",
  /** setgenerate generate ( genproclimit )
  
  Enable or disable generation. On regtest use generate or generatetoaddress instead.
  Generation is limited to 'genproclimit' processors, -1 is unlimited.
  See the getgenerate call for the current setting.
  
  Arguments:
  1. generate         (boolean, required) Set to true to turn on generation, false to turn off.
  2. genproclimit     (numeric, optional) Set the processor limit for when generation is on. Can be -1 for unlimited.
  
  Examples:
  
  Set the generation on with a limit of one processor
  > neurai-cli setgenerate true 1
  
  Check the setting
  > neurai-cli getgenerate
  
  Turn off generation
  > neurai-cli setgenerate false
  
  Using json rpc
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "setgenerate", "params": [true, 1] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  setgenerate: "setgenerate",
  /** setnetworkactive true|false
  
  Disable/enable all p2p network activity.
  
  Arguments:
  1. "state"        (boolean, required) true to enable networking, false to disable
  **/
  setnetworkactive: "setnetworkactive",
  /** settxfee amount
  
  Set the transaction fee per kB. Overwrites the paytxfee parameter.
  
  Arguments:
  1. amount         (numeric or string, required) The transaction fee in XNA/kB
  
  Result
  true|false        (boolean) Returns true if successful
  
  Examples:
  > neurai-cli settxfee 0.00001
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "settxfee", "params": [0.00001] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  settxfee: "settxfee",
  /** signmessage "address" "message"
  
  Sign a message with the private key of an address
  
  Arguments:
  1. "address"         (string, required) The neurai address to use for the private key.
  2. "message"         (string, required) The message to create a signature of.
  
  Result:
  "signature"          (string) The signature of the message encoded in base 64
  
  Examples:
  
  Unlock the wallet for 30 seconds
  > neurai-cli walletpassphrase "mypassphrase" 30
  
  Create the signature
  > neurai-cli signmessage "<address1>" "my message"
  
  Verify the signature
  > neurai-cli verifymessage "<address1>" "signature" "my message"
  
  As json rpc
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signmessage", "params": ["<address1>", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  signmessage: "signmessage",
  /** signmessagewithprivkey "privkey" "message"
  
  Sign a message with the private key of an address
  
  Arguments:
  1. "privkey"         (string, required) The private key to sign the message with.
  2. "message"         (string, required) The message to create a signature of.
  
  Result:
  "signature"          (string) The signature of the message encoded in base 64
  
  Examples:
  
  Create the signature
  > neurai-cli signmessagewithprivkey "privkey" "my message"
  
  Verify the signature
  > neurai-cli verifymessage "<address1>" "signature" "my message"
  
  As json rpc
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signmessagewithprivkey", "params": ["privkey", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  signmessagewithprivkey: "signmessagewithprivkey",
  /** signrawtransaction "hexstring" ( [{"txid":"id","vout":n,"scriptPubKey":"hex","redeemScript":"hex"},...] ["privatekey1",...] sighashtype )
  
  Sign inputs for raw transaction (serialized, hex-encoded).
  The second optional argument (may be null) is an array of previous transaction outputs that
  this transaction depends on but may not yet be in the block chain.
  The third optional argument (may be null) is an array of base58-encoded private
  keys that, if given, will be the only keys used to sign the transaction.
  
  
  Arguments:
  1. "hexstring"     (string, required) The transaction hex string
  2. "prevtxs"       (string, optional) An json array of previous dependent transaction outputs
       [               (json array of json objects, or 'null' if none provided)
         {
           "txid":"id",             (string, required) The transaction id
           "vout":n,                  (numeric, required) The output number
           "scriptPubKey": "hex",   (string, required) script key
           "redeemScript": "hex",   (string, required for P2SH or P2WSH) redeem script
           "amount": value            (numeric, required) The amount spent
         }
         ,...
      ]
  3. "privkeys"     (string, optional) A json array of base58-encoded private keys for signing
      [                  (json array of strings, or 'null' if none provided)
        "privatekey"   (string) private key in base58-encoding
        ,...
      ]
  4. "sighashtype"     (string, optional, default=ALL) The signature hash type. Must be one of
         "ALL"
         "NONE"
         "SINGLE"
         "ALL|ANYONECANPAY"
         "NONE|ANYONECANPAY"
         "SINGLE|ANYONECANPAY"
  
  Result:
  {
    "hex" : "value",           (string) The hex-encoded raw transaction with signature(s)
    "complete" : true|false,   (boolean) If the transaction has a complete set of signatures
    "errors" : [                 (json array of objects) Script verification errors (if there are any)
      {
        "txid" : "hash",           (string) The hash of the referenced, previous transaction
        "vout" : n,                (numeric) The index of the output to spent and used as input
        "scriptSig" : "hex",       (string) The hex-encoded signature script
        "sequence" : n,            (numeric) Script sequence number
        "error" : "text"           (string) Verification or signing error related to the input
      }
      ,...
    ]
  }
  
  Examples:
  > neurai-cli signrawtransaction "myhex"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "signrawtransaction", "params": ["myhex"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  signrawtransaction: "signrawtransaction",
  /** stop
  
  Stop Neurai server.**/
  stop: "stop",
  /** submitblock "hexdata"  ( "dummy" )
  
  Attempts to submit new block to network.
  See https://en.bitcoin.it/wiki/BIP_0022 for full specification.
  
  Arguments
  1. "hexdata"        (string, required) the hex-encoded block data to submit
  2. "dummy"          (optional) dummy value, for compatibility with BIP22. This value is ignored.
  
  Result:
  
  Examples:
  > neurai-cli submitblock "mydata"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "submitblock", "params": ["mydata"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  submitblock: "submitblock",
  /** subscribetochannel "channel_name"
  
  Subscribe to a certain message channel
  
  Arguments:
  1. "channel_name"            (string, required) The channel name to subscribe to, it must end with '!' or have an '~' in the name
  
  Result:
  (string) Subscription confirmation with the channel name.
  
  Examples:
  > neurai-cli subscribetochannel "ASSET_NAME!"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "subscribetochannel", "params": ["ASSET_NAME!"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  subscribetochannel: "subscribetochannel",
  /** testmempoolaccept ["rawtxs"] ( allowhighfees )
  
  Returns if raw transaction (serialized, hex-encoded) would be accepted by mempool.
  
  This checks if the transaction violates the consensus or policy rules.
  
  See sendrawtransaction call.
  
  Arguments:
  1. rawtxs           (array, required) An array of hex strings of raw transactions.
                                          Length must be one for now.
  2. allowhighfees    (boolean, optional, default=false) Allow high fees
  
  Result:
  [                   (array) The result of the mempool acceptance test for each raw transaction in the input array.
                              Length is exactly one for now.
   {
    "txid"           (string) The transaction hash in hex
    "allowed"        (boolean) If the mempool allows this tx to be inserted
    "vsize"          (numeric) Virtual size used for the fee, with the weight of the script work
                     from the NIP-028 height on. Only present when it is final: from that height,
                     once the scripts ran (also when the fee is short)
    "reject-reason"  (string) Rejection string (only present when 'allowed' is false)
   }
  ]
  
  Examples:
  
  Create a transaction
  > neurai-cli createrawtransaction "[{\"txid\" : \"mytxid\",\"vout\":0}]" "{\"myaddress\":0.01}"
  Sign the transaction, and get back the hex
  > neurai-cli signrawtransaction "myhex"
  
  Test acceptance of the transaction (signed hex)
  > neurai-cli testmempoolaccept '["signedhex"]'
  
  As a json rpc call
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "testmempoolaccept", "params": [["signedhex"]] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  testmempoolaccept: "testmempoolaccept",
  /** transfer "asset_name" qty "to_address" ( "message" expire_time "change_address" "asset_change_address" )
  
  Transfers a quantity of an owned asset to a given address
  Arguments:
  1. "asset_name"               (string, required) name of asset
  2. "qty"                      (numeric, required) number of assets you want to send to the address
  3. "to_address"               (string, required) address to send the asset to
  4. "message"                  (string, optional) IPFS hash or transaction ID to send with the transfer when messaging is active
  5. "expire_time"              (numeric, optional) UTC timestamp of when the message expires
  6. "change_address"       (string, optional, default = "") the transactions XNA change will be sent to this address
  7. "asset_change_address"     (string, optional, default = "") the transactions Asset change will be sent to this address
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli transfer "ASSET_NAME" 20 "<address>"
  > neurai-cli transfer "ASSET_NAME" 20 "<address>" "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  **/
  transfer: "transfer",
  /** transferfromaddress "asset_name" "from_address" qty "to_address" ( "message" expire_time "xna_change_address" "asset_change_address" )
  
  Transfer a quantity of an owned asset in a specific address to a given address
  Arguments:
  1. "asset_name"               (string, required) name of asset
  2. "from_address"             (string, required) address that the asset will be transferred from
  3. "qty"                      (numeric, required) number of assets you want to send to the address
  4. "to_address"               (string, required) address to send the asset to
  5. "message"                  (string, optional) IPFS hash or transaction ID to send with the transfer when messaging is active
  6. "expire_time"              (numeric, optional) UTC timestamp of when the message expires
  7. "xna_change_address"       (string, optional, default = "") the transaction XNA change will be sent to this address
  8. "asset_change_address"     (string, optional, default = "") the transaction Asset change will be sent to this address
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli transferfromaddress "ASSET_NAME" "fromaddress" 20 "address" "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "transferfromaddress", "params": ["ASSET_NAME", "fromaddress", 20, "address", "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  transferfromaddress: "transferfromaddress",
  /** transferfromaddresses "asset_name" ["from_addresses"] qty "to_address" ( "message" expire_time "xna_change_address" "asset_change_address" )
  
  Transfer a quantity of an owned asset in specific address(es) to a given address
  Arguments:
  1. "asset_name"               (string, required) name of asset
  2. "from_addresses"           (array, required) list of from addresses to send from
  3. "qty"                      (numeric, required) number of assets you want to send to the address
  4. "to_address"               (string, required) address to send the asset to
  5. "message"                  (string, optional) IPFS hash or transaction ID to send with the transfer when messaging is active
  6. "expire_time"              (numeric, optional) UTC timestamp of when the message expires
  7. "xna_change_address"       (string, optional, default = "") the transactions XNA change will be sent to this address
  8. "asset_change_address"     (string, optional, default = "") the transactions Asset change will be sent to this address
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli transferfromaddresses "ASSET_NAME" '["fromaddress1", "fromaddress2"]' 20 "to_address" "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "transferfromaddresses", "params": ["ASSET_NAME", ["fromaddress1", "fromaddress2"], 20, "to_address", "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  transferfromaddresses: "transferfromaddresses",
  /** transferqualifier "qualifier_name" qty "to_address" ( "change_address" "message" expire_time )
  
  Transfer a qualifier asset owned by this wallet to the given address
  Arguments:
  1. "qualifier_name"           (string, required) name of qualifier asset
  2. "qty"                      (numeric, required) number of assets you want to send to the address
  3. "to_address"               (string, required) address to send the asset to
  4. "change_address"           (string, optional) XNA change address. Omit or leave empty for wallet-selected change.
  5. "message"                  (string, optional) IPFS hash or transaction ID to send with the transfer when messaging is active
  6. "expire_time"              (numeric, optional) UTC timestamp of when the message expires
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli transferqualifier "#QUALIFIER" 1 "<address>"
  > neurai-cli transferqualifier "#QUALIFIER" 1 "<address>" "" "QmTqu3Lk3gmTsQVtjU7rYYM37EAW4xNmbuEAp2Mjr4AV7E"
  **/
  transferqualifier: "transferqualifier",
  /** unfreezeaddress asset_name address (change_address) (asset_data)
  
  Unfreeze an address from transferring a restricted asset
  
  Arguments:
  1. "asset_name"       (string, required) the name of the restricted asset you want to unfreeze
  2. "address"          (string, required) the address that will be unfrozen
  3. "change_address"   (string, optional) The change address for the owner token of the restricted asset
  4. "asset_data"       (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli unfreezeaddress '$RESTRICTED_ASSET' "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unfreezeaddress", "params": ["$RESTRICTED_ASSET", "address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli unfreezeaddress '$RESTRICTED_ASSET' "address" "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unfreezeaddress", "params": ["$RESTRICTED_ASSET", "address", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  unfreezeaddress: "unfreezeaddress",
  /** unfreezedepin "asset_name" "address" ("change_address")
  
  Unfreeze a DEPIN asset for a specific address (owner only)
  
  The asset will be marked as valid again
  
  Requires the owner token (&ASSET!) in the wallet
  
  Arguments:
  1. "asset_name"       (string, required) The DEPIN asset name (must start with &)
  2. "address"          (string, required) The address to unfreeze
  3. "change_address"   (string, optional) The change address for the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli unfreezedepin "&FRANCE" "address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unfreezedepin", "params": ["&FRANCE", "address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  unfreezedepin: "unfreezedepin",
  /** unfreezerestrictedasset asset_name (change_address) (asset_data)
  
  Unfreeze all trading for a specific restricted asset
  
  Arguments:
  1. "asset_name"       (string, required) the name of the restricted asset you want to unfreeze
  2. "change_address"   (string, optional) The change address for the owner token of the restricted asset
  3. "asset_data"       (string, optional) The asset data (ipfs or a hash) to be applied to the transfer of the owner token
  
  Result:
  ["txid"]   (array) The ID of the submitted transaction.
  
  Examples:
  > neurai-cli unfreezerestrictedasset '$RESTRICTED_ASSET'
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unfreezerestrictedasset", "params": ["$RESTRICTED_ASSET"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  > neurai-cli unfreezerestrictedasset '$RESTRICTED_ASSET' "change_address"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unfreezerestrictedasset", "params": ["$RESTRICTED_ASSET", "change_address"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  unfreezerestrictedasset: "unfreezerestrictedasset",
  /** unsubscribefromchannel "channel_name"
  
  Unsubscribe from a certain message channel
  
  Arguments:
  1. "channel_name"            (string, required) The channel name to unsubscribe from, must end with '!' or have an '~' in the name
  
  Result:
  (string) Unsubscription confirmation with the channel name.
  
  Examples:
  > neurai-cli unsubscribefromchannel "ASSET_NAME!"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "unsubscribefromchannel", "params": ["ASSET_NAME!"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  unsubscribefromchannel: "unsubscribefromchannel",
  /** uptime
  
  Returns the total uptime of the server.
  
  Result:
  ttt        (numeric) The number of seconds that the server has been running
  
  Examples:
  > neurai-cli uptime
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "uptime", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  uptime: "uptime",
  /** validateaddress "address"
  
  Return information about the given neurai address.
  
  Arguments:
  1. "address"     (string, required) The neurai address to validate
  
  Result:
  {
    "isvalid" : true|false,       (boolean) If the address is valid or not. If not, this is the only property returned.
    "address" : "address", (string) The neurai address validated
    "scriptPubKey" : "hex",       (string) The hex encoded scriptPubKey generated by the address
    "ismine" : true|false,        (boolean) If the address is yours or not
    "iswatchonly" : true|false,   (boolean) If the address is watchonly
    "isscript" : true|false,      (boolean) If the key is a script
    "script" : "type"             (string, optional) The output script type. Possible types: nonstandard, pubkey, pubkeyhash, scripthash, multisig, nulldata, witness_v0_keyhash, witness_v0_scripthash
    "hex" : "hex",                (string, optional) The redeemscript for the p2sh address
    "addresses"                   (string, optional) Array of addresses associated with the known redeemscript
      [
        "address"
        ,...
      ]
    "sigsrequired" : xxxxx        (numeric, optional) Number of signatures required to spend multisig output
    "pubkey" : "publickeyhex",    (string) The hex value of the raw public key
    "iscompressed" : true|false,  (boolean) If the address is compressed
    "account" : "account"         (string) DEPRECATED. The account associated with the address, "" is the default account
    "timestamp" : timestamp,        (number, optional) The creation time of the key if available in seconds since epoch (Jan 1 1970 GMT)
    "hdkeypath" : "keypath"       (string, optional) The HD keypath if the key is HD and available
    "hdmasterkeyid" : "<hash160>" (string, optional) The Hash160 of the HD master pubkey
  }
  
  Examples:
  > neurai-cli validateaddress "<address>"
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "validateaddress", "params": ["<address>"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  validateaddress: "validateaddress",
  /** verifychain ( checklevel nblocks )
  
  Verifies blockchain database.
  
  Arguments:
  1. checklevel   (numeric, optional, 0-4, default=3) How thorough the block verification is.
  2. nblocks      (numeric, optional, default=6, 0=all) The number of blocks to check.
  
  Result:
  true|false       (boolean) Verified or not
  
  Examples:
  > neurai-cli verifychain
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "verifychain", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  verifychain: "verifychain",
  /** verifydistribution {plan} [batches] ( {options} )
  
  Classifies the batches of a distribution plan from the operator's batch records (NIP-048): every signed
  version of each batch. Nothing is broadcast, rebuilt or spent.
    confirmed   a version that pays the batch has the required confirmations
    confirming  a version is in the active chain with fewer confirmations; its recipients stay reserved
    pending     a version is in the mempool, or is signed and all its inputs are unspent; rebroadcast it
    conflicting every version has an input spent by another transaction (needs -txindex to tell apart
                from a confirmed version whose outputs were all spent)
    unknown     no recorded version, or the node cannot tell; review before building anything
  
  Arguments:
  1. plan                         (object, required) The plan parameters
     {
       "asset_name": "name",              (string, required) as in getdistributionplan
       "snapshot_height": n,              (number, required)
       "distribution_asset_name": "name", (string, required)
       "amount": x.xxx,                   (numeric, required) gross_distribution_amount
       "exception_addresses": "a,b",      (string, optional)
       "remainder": "payer"|"largest",    (string, optional, default "payer")
       "allow_legacy_snapshot": bool,     (boolean, optional, default false)
       "announcement": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "qualifier": "#TAG",           (string, optional) as in getdistributionplan
       "weights": {"address": n, ...}, (object, optional) as in getdistributionplan
       "report": {"txid": "hex", "block_hash": "hex"} (object, optional) as in getdistributionplan
       "allocation": "holdings"|"equal", (string, optional, default "holdings") as in getdistributionplan
       "min_held": x.xxx,               (numeric, optional) as in getdistributionplan
     }
  2. batches                      (array, required) The operator's batch records
     [
       {
         "index": n,                (number, required) batch index
         "versions": [              (array, required) every signed version, as hex or as
           "hex" | { "hex": "hex", "block_hash": "hash" }, ...   an object with the block it was seen in
         ]
       }, ...
     ]
  3. options                      (object, optional)
     {
       "max_outputs": n,            (number, default 500) batch size used to build the batches
       "confirmations": n           (number, default 6) confirmations a batch needs to count as paid
     }
  
  Result:
  {
    "plan_hash": "hex",
    "complete": true|false,         (boolean) every batch is confirmed
    "paid": x.xxx,                  (numeric) amount in confirmed batches
    "reserved": x.xxx,              (numeric) amount in confirming and pending batches
    "unpaid": x.xxx,                (numeric) amount in conflicting and unknown batches
    "batches": [
      {
        "index": n,
        "batch_id": "hex",
        "state": "confirmed"|"confirming"|"pending"|"conflicting"|"unknown",
        "txid": "hex",              (string, optional) the version that decides the state
        "confirmations": n,         (number, optional)
        "amount": x.xxx,
        "issues": [ "text", ... ]
      }, ...
    ]
  }
  
  Examples:
  > neurai-cli verifydistribution '{"asset_name":"TRONCO","snapshot_height":12345,"distribution_asset_name":"XNA","amount":1000}' '[{"index":0,"versions":["0200..."]}]'
  **/
  verifydistribution: "verifydistribution",
  /** verifymessage "address" "signature" "message"
  
  Verify a signed message
  
  Arguments:
  1. "address"         (string, required) The neurai address to use for the signature.
  2. "signature"       (string, required) The signature provided by the signer in base 64 encoding (see signmessage).
  3. "message"         (string, required) The message that was signed.
  
  Result:
  true|false   (boolean) If the signature is verified or not.
  
  Examples:
  
  Unlock the wallet for 30 seconds
  > neurai-cli walletpassphrase "mypassphrase" 30
  
  Create the signature
  > neurai-cli signmessage "<address1>" "my message"
  
  Verify the signature
  > neurai-cli verifymessage "<address1>" "signature" "my message"
  
  As json rpc
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "verifymessage", "params": ["<address1>", "signature", "my message"] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  verifymessage: "verifymessage",
  /** verifyprivatepaymentproof txid height destination amount proof
  Verify a confirmed Seldon private output and its encrypted delivery on the active test chain.
  Amount is in integer base units. This does not identify a payer or prove the origin of funds.**/
  verifyprivatepaymentproof: "verifyprivatepaymentproof",
  /** verifytxoutproof "proof"
  
  Verifies that a proof points to a transaction in a block, returning the transaction it commits to
  and throwing an RPC error if the block is not in our best chain
  
  Arguments:
  1. "proof"    (string, required) The hex-encoded proof generated by gettxoutproof
  
  Result:
  ["txid"]      (array, strings) The txid(s) which the proof commits to, or empty array if the proof is invalid
  **/
  verifytxoutproof: "verifytxoutproof",
  /** viewallmessagechannels
  
  List channels the wallet subscribes to. A disabled -assetmessages index returns a status string.
  
  Result:[
  "Asset Name"                      (string) The asset channel name
  
  ]
  
  Examples:
  > neurai-cli viewallmessagechannels
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "viewallmessagechannels", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  viewallmessagechannels: "viewallmessagechannels",
  /** viewallmessages
  
  View all messages that the wallet contains
  
  Result:
  An array of objects with "Asset Name", "Message", "Time" (YYYY-MM-DD HH:MM:SS),
  "Block Height" and "Status". Expiring messages can include "Expire Time" or
  "Expire UTC Time" (Unix seconds). If -assetmessages is disabled, a status string is returned.
  
  Examples:
  > neurai-cli viewallmessages
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "viewallmessages", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  viewallmessages: "viewallmessages",
  /** viewmyrestrictedaddresses
  
  View all addresses this wallet owns that have been restricted
  
  Result:
  {
  "Address:"                        (string) The address that was restricted
  "Asset Name:"                     (string) The asset that the restriction applies to
  "[Restricted|Derestricted]:"      (Date) The UTC datetime of the restriction or derestriction in the format (YY-mm-dd HH:MM:SS))
                                           (Only the most recent restriction/derestriction event will be returned for each address)
  }...
  
  Examples:
  > neurai-cli viewmyrestrictedaddresses
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "viewmyrestrictedaddresses", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  viewmyrestrictedaddresses: "viewmyrestrictedaddresses",
  /** viewmytaggedaddresses
  
  View all addresses this wallet owns that have been tagged
  
  Result:
  {
  "Address:"                        (string) The address that was tagged
  "Tag Name:"                       (string) The asset name
  "[Assigned|Removed]:"             (Date) The UTC datetime of the assignment or removal of the tag in the format (YY-mm-dd HH:MM:SS)
                                           (Only the most recent tagging/untagging event will be returned for each address)
  }...
  
  Examples:
  > neurai-cli viewmytaggedaddresses
  > curl --user myusername --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "viewmytaggedaddresses", "params": [] }' -H 'content-type: text/plain;' http://127.0.0.1:19001/
  **/
  viewmytaggedaddresses: "viewmytaggedaddresses"
};

// depin.ts
var DEPIN_RPC_PROTOCOL = 6;
var DEPIN_RPC_PROTOCOL_PQ = 7;
var DEPIN_RPC_PROTOCOLS = Object.freeze([DEPIN_RPC_PROTOCOL, DEPIN_RPC_PROTOCOL_PQ]);
var DEPIN_REMOTE_METHODS = Object.freeze([
  "depingetmsginfo",
  "depinpoolstats",
  "depinmcpstatus",
  "depinchallenge",
  "depinreceivemsg",
  "depinreceiveseq",
  "depinlistsections",
  "depinclearmsg",
  "depinsubmitmsg",
  "depingetancestorrecipients",
  "depingetkemkeys"
  // protocol 7 only: the registered ML-KEM-768 keys of up to 50 addresses
]);
function isDepinRemoteMethod(method) {
  return DEPIN_REMOTE_METHODS.includes(method);
}
function protocolOf(value) {
  for (const protocol of DEPIN_RPC_PROTOCOLS) {
    if (value === protocol) return protocol;
    if (value?.isLosslessNumber === true && value.value === String(protocol) && typeof value.toString === "function" && value.toString() === String(protocol))
      return protocol;
  }
  return null;
}
function getDepinRequest(params) {
  const request = Array.isArray(params) && params.length === 1 ? params[0] : params && typeof params === "object" && Object.keys(params).length === 1 ? params.request : null;
  if (!request || typeof request !== "object" || Array.isArray(request) || protocolOf(request.protocol) === null) {
    throw Object.assign(new Error("DePIN protocol 6 or 7 requires one request object"), {
      code: -8,
      data: { depin_error: "unsupported_protocol", expected_protocol: DEPIN_RPC_PROTOCOL, accepted_protocols: [...DEPIN_RPC_PROTOCOLS] }
    });
  }
  return request;
}
function isDepinSealedRequest(request) {
  return !!request && typeof request === "object" && protocolOf(request.protocol) === 7 && "sealed" in request;
}
function targetKeys(request) {
  if (protocolOf(request.protocol) === DEPIN_RPC_PROTOCOL) return ["network", "pool_pubkey", "pool_root", "instance_id"];
  if (isDepinSealedRequest(request)) return ["network", "pool_address", "instance_id", "transport_key_id"];
  return ["network", "pool_address", "pool_root", "instance_id"];
}
function identityOf(reply) {
  if (typeof reply?.network !== "string" || typeof reply.pool_root !== "string" || typeof reply.instance_id !== "string") return null;
  const common = { network: reply.network, pool_root: reply.pool_root, instance_id: reply.instance_id };
  if (reply.protocol === DEPIN_RPC_PROTOCOL && typeof reply.pool_pubkey === "string")
    return { protocol: DEPIN_RPC_PROTOCOL, ...common, pool_pubkey: reply.pool_pubkey };
  if (reply.protocol === DEPIN_RPC_PROTOCOL_PQ && typeof reply.pool_address === "string" && typeof reply.transport_key_id === "string")
    return { protocol: DEPIN_RPC_PROTOCOL_PQ, ...common, pool_address: reply.pool_address, transport_key_id: reply.transport_key_id };
  return null;
}
function createDepinNodeRouter(healthyNodes, randomId) {
  const identities = /* @__PURE__ */ new WeakMap();
  const pending = /* @__PURE__ */ new WeakMap();
  const discoveredAt = /* @__PURE__ */ new WeakMap();
  const describe = (node, protocol) => node.rpc("depingetmsginfo", [{ protocol, request_id: randomId(), timestamp_ms: Date.now() }]);
  async function discover(node) {
    let promise = pending.get(node);
    if (!promise && Date.now() - (discoveredAt.get(node) ?? 0) < 1e3) return;
    if (!promise) {
      discoveredAt.set(node, Date.now());
      promise = (async () => {
        let reply;
        try {
          reply = await describe(node, DEPIN_RPC_PROTOCOL);
        } catch (e) {
          const data = e?.error?.data ?? e?.data;
          if (data?.depin_error !== "unsupported_protocol" || data?.expected_protocol !== DEPIN_RPC_PROTOCOL_PQ) throw e;
          reply = await describe(node, DEPIN_RPC_PROTOCOL_PQ);
        }
        const identity = identityOf(reply);
        if (!identity) throw new Error("Node has no RPC 6 or RPC 7 pool identity");
        identities.set(node, identity);
      })().finally(() => pending.delete(node));
      pending.set(node, promise);
    }
    await promise;
  }
  const discoverAll = (nodes) => Promise.all(nodes.map((node) => discover(node).catch(() => identities.delete(node))));
  return async function route(method, params) {
    const request = getDepinRequest(params);
    const protocol = protocolOf(request.protocol);
    const nodes = healthyNodes();
    if (!nodes.length) throw new Error("No healthy RPC node");
    if (method === "depingetmsginfo") {
      const serving = () => nodes.find((node) => identities.get(node)?.protocol === protocol);
      if (!serving()) await discoverAll(nodes);
      return serving() ?? nodes[0];
    }
    const keys = targetKeys(request);
    const matches = (node) => {
      const identity = identities.get(node);
      return !!identity && identity.protocol === protocol && keys.every((key) => identity[key] === request[key]);
    };
    let found = nodes.find(matches);
    if (found) return found;
    await discoverAll(nodes);
    found = nodes.find(matches);
    if (!found)
      throw Object.assign(new Error("DePIN service_mismatch: target pool or instance is unavailable; refresh bootstrap"), {
        code: -32600,
        data: { depin_error: "service_mismatch", expected_protocol: protocol }
      });
    return found;
  };
}

// json.ts
function assertNoDuplicateJsonKeys(text) {
  const stack = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      const start = i++;
      while (i < text.length && text[i] !== '"') {
        if (text[i] === "\\") i++;
        i++;
      }
      if (i >= text.length) throw new SyntaxError("Unterminated JSON string");
      const top = stack[stack.length - 1];
      if (top?.keys && top.expectKey) {
        const key = JSON.parse(text.slice(start, i + 1));
        if (top.keys.has(key)) throw new SyntaxError("Duplicate JSON key");
        top.keys.add(key);
        top.expectKey = false;
      }
    } else if (ch === "{" || ch === "[") {
      if (stack.length >= 128) throw new SyntaxError("JSON nesting limit exceeded");
      stack.push(ch === "{" ? { keys: /* @__PURE__ */ new Set(), expectKey: true, close: "}" } : { close: "]" });
    } else if (ch === "}" || ch === "]") {
      if (stack.pop()?.close !== ch) throw new SyntaxError("Invalid JSON nesting");
    } else if (ch === "," && stack[stack.length - 1]?.keys) stack[stack.length - 1].expectKey = true;
  }
}

// index.ts
var MAINNET_GENESIS_HASH = "00000044d33c0c0ba019be5c0249730424a69cb4c222153322f68c6104484806";
var TESTNET_GENESIS_HASH = "000000c710413a4265a996d30c86043aedef6a563900f1bc43fea61d5b2dc77d";
async function assertRpcGenesis(rpc, expectedGenesisHash) {
  const actual = await rpc("getblockhash", [0]);
  if (typeof actual !== "string" || actual.toLowerCase() !== expectedGenesisHash.toLowerCase()) {
    throw new Error(`Unexpected genesis block: expected ${expectedGenesisHash}, received ${String(actual)}`);
  }
}
function rpcNumber(value) {
  return new import_lossless_json.LosslessNumber(value);
}
function parseRpcJson(text) {
  return (0, import_lossless_json.parse)(text, void 0, (token) => {
    const value = Number(token);
    return (0, import_lossless_json.isSafeNumber)(token) && Math.abs(value) <= Number.MAX_SAFE_INTEGER && (Number.isInteger(value) || Math.abs(value) <= Number.MAX_SAFE_INTEGER / 1e8) ? value : token;
  });
}
function stringifyRpcJson(value) {
  const result = (0, import_lossless_json.stringify)(value, (_key, item) => {
    if (typeof item === "number" && (!Number.isFinite(item) || Number.isInteger(item) && !Number.isSafeInteger(item) || !Number.isInteger(item) && Math.abs(item) > Number.MAX_SAFE_INTEGER / 1e8)) {
      throw new Error("Unsafe RPC numeric parameter: use bigint or rpcNumber(decimalText)");
    }
    return item;
  });
  if (result === void 0) throw new Error("RPC payload is not serializable");
  return result;
}
function throwSyntaxError() {
  throw new Error("Syntax error, call getRPC with (username, password, URL)");
}
function getRPC(username, password, URL) {
  if (!username) {
    throwSyntaxError();
  }
  if (!password) {
    throwSyntaxError();
  }
  if (!URL) {
    throwSyntaxError();
  }
  return async function rpc(method, params) {
    const promise = new Promise((resolutionFunc, rejectionFunc) => {
      const data = {
        jsonrpc: "2.0",
        id: Math.random(),
        method,
        params
      };
      try {
        const rpcResponse = postData(URL, data, username, password);
        rpcResponse.then(async (response) => {
          if (response.ok) {
            const responseText = await response.text();
            if (isDepinRemoteMethod(method)) assertNoDuplicateJsonKeys(responseText);
            const obj = parseRpcJson(responseText);
            if (obj && obj.error) {
              rejectionFunc({
                error: obj.error,
                description: obj.error.message || "Unknown RPC error"
              });
            } else {
              resolutionFunc(obj.result);
            }
          } else if (response.status !== 200) {
            let obj = {
              error: null,
              description: null
            };
            try {
              const responseText = await response.text();
              if (isDepinRemoteMethod(method)) assertNoDuplicateJsonKeys(responseText);
              obj = parseRpcJson(responseText);
            } catch (e) {
            }
            const myError = {
              statusText: response.statusText,
              status: response.status,
              description: obj.description,
              error: obj.error
            };
            rejectionFunc(myError);
          }
        }).catch((e) => {
          rejectionFunc({
            originalError: e,
            type: "ServerUnreachable",
            error: "Could not communicate with Neurai core node",
            description: "Are you sure that the URL is correct? The URL is usually mainnet = http://127.0.0.1:19001 and testnet =  http://127.0.0.1:19101"
          });
        });
      } catch (e) {
        rejectionFunc(e);
      }
    });
    return promise;
  };
}
async function postData(url = "", data = {}, username, password) {
  let base64Credentials = "";
  if (typeof btoa === "function") {
    base64Credentials = btoa(`${username}:${password}`);
  } else if (Buffer) {
    base64Credentials = Buffer.from(`${username}:${password}`).toString("base64");
  }
  const response = await fetch(url, {
    method: "POST",
    // *GET, POST, PUT, DELETE, etc.
    mode: "cors",
    // no-cors, *cors, same-origin
    headers: {
      Authorization: "Basic " + base64Credentials,
      "Content-Type": "application/json"
      // 'Content-Type': 'application/x-www-form-urlencoded',
    },
    redirect: "follow",
    // manual, *follow, error
    referrerPolicy: "no-referrer",
    // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
    body: stringifyRpcJson(data)
    // body data type must match "Content-Type" header
  });
  return response;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEPIN_REMOTE_METHODS,
  DEPIN_RPC_PROTOCOL,
  DEPIN_RPC_PROTOCOLS,
  DEPIN_RPC_PROTOCOL_PQ,
  MAINNET_GENESIS_HASH,
  TESTNET_GENESIS_HASH,
  assertNoDuplicateJsonKeys,
  assertRpcGenesis,
  createDepinNodeRouter,
  getDepinRequest,
  getRPC,
  isDepinRemoteMethod,
  isDepinSealedRequest,
  methods,
  parseRpcJson,
  rpcNumber,
  stringifyRpcJson
});
