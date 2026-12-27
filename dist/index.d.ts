import { LosslessNumber } from 'lossless-json';

interface IMethods {
    abandontransaction: string;
    abortrescan: string;
    addmultisigaddress: string;
    addnode: string;
    addtagtoaddress: string;
    addwitnessaddress: string;
    backupwallet: string;
    cancelsnapshotrequest: string;
    checkaddressrestriction: string;
    checkaddresstag: string;
    checkdepinvalidity: string;
    checkglobalrestriction: string;
    clearbanned: string;
    clearmempool: string;
    clearmessages: string;
    closedepin: string;
    combinerawtransaction: string;
    createdistributionbatch: string;
    createmultisig: string;
    createrawtransaction: string;
    decodeblock: string;
    decoderawtransaction: string;
    decodescript: string;
    decodesilentpaymentcode: string;
    depinchallenge: string;
    depinclearmsg: string;
    depindecrypt: string;
    depingetancestorrecipients: string;
    depingetkemkeys: string;
    depingetmsg: string;
    depingetmsginfo: string;
    depinkeminfo: string;
    depinlistsections: string;
    depinmcpstatus: string;
    depinopenmsg: string;
    depinpoolpkey: string;
    depinpoolstats: string;
    depinpublishkemkey: string;
    depinreceivemsg: string;
    depinreceiveseq: string;
    depinsendmsg: string;
    depinsignrpc: string;
    depinsubmitmsg: string;
    disconnectnode: string;
    distributereward: string;
    dumpextkeypq: string;
    dumpprivkey: string;
    dumpwallet: string;
    encryptwallet: string;
    estimatefee: string;
    estimatesmartfee: string;
    exportprivateauditkey: string;
    exportprivateauditreport: string;
    exportprivateviewkey: string;
    exportsilentpaymentviewkey: string;
    exportxpqpub: string;
    forgetprivateviewkey: string;
    freezeaddress: string;
    freezedepin: string;
    freezerestrictedasset: string;
    fundrawtransaction: string;
    generate: string;
    generatetoaddress: string;
    getaccount: string;
    getaccountaddress: string;
    getaddednodeinfo: string;
    getaddressbalance: string;
    getaddressdeltas: string;
    getaddressesbyaccount: string;
    getaddressmempool: string;
    getaddresstxids: string;
    getaddressutxos: string;
    getassetdata: string;
    getbalance: string;
    getbestblockhash: string;
    getblock: string;
    getblockchaininfo: string;
    getblockcount: string;
    getblockdeltas: string;
    getblockhash: string;
    getblockhashes: string;
    getblockheader: string;
    getblocktemplate: string;
    getcacheinfo: string;
    getchaintips: string;
    getchaintxstats: string;
    getchannelmessages: string;
    getconnectioncount: string;
    getdifficulty: string;
    getdistributestatus: string;
    getdistributionbatches: string;
    getdistributionplan: string;
    getdistributionproof: string;
    getgenerate: string;
    getibdstatus: string;
    getinfo: string;
    getkawpowhash: string;
    getmasterkeyinfo: string;
    getmemoryinfo: string;
    getmempoolancestors: string;
    getmempooldescendants: string;
    getmempoolentry: string;
    getmempoolinfo: string;
    getmininginfo: string;
    getmywords: string;
    getnettotals: string;
    getnetworkhashps: string;
    getnetworkinfo: string;
    getnewaddress: string;
    getnewprivateaddress: string;
    getpeerinfo: string;
    getprivatebalance: string;
    getprivatepayment: string;
    getprivatepaymentproof: string;
    getpubkey: string;
    getrawchangeaddress: string;
    getrawmempool: string;
    getrawtransaction: string;
    getreceivedbyaccount: string;
    getreceivedbyaddress: string;
    getrpcinfo: string;
    getseldonstate: string;
    getseldonupdates: string;
    getsilentpaymentcode: string;
    getsilentpaymentindexinfo: string;
    getsilentpaymentinfo: string;
    getsilentpaymenttweaks: string;
    getsilentpaymenttweaksrange: string;
    getsnapshot: string;
    getsnapshotannouncement: string;
    getsnapshotrecipients: string;
    getsnapshotrequest: string;
    getspentinfo: string;
    gettransaction: string;
    gettxout: string;
    gettxoutproof: string;
    gettxoutsetinfo: string;
    getunconfirmedbalance: string;
    getverifierstring: string;
    getwalletinfo: string;
    help: string;
    importaddress: string;
    importmulti: string;
    importprivateviewkey: string;
    importprivkey: string;
    importprunedfunds: string;
    importpubkey: string;
    importsilentpaymentviewkey: string;
    importwallet: string;
    issue: string;
    issuequalifierasset: string;
    issuerestrictedasset: string;
    issueunique: string;
    isvalidverifierstring: string;
    keypoolrefill: string;
    listaccounts: string;
    listaddressesbyasset: string;
    listaddressesfortag: string;
    listaddressgroupings: string;
    listaddressrestrictions: string;
    listassetbalancesbyaddress: string;
    listassets: string;
    listbanned: string;
    listdepinaddresses: string;
    listdepinholders: string;
    listglobalrestrictions: string;
    listlockunspent: string;
    listmyassets: string;
    listpqaddresses: string;
    listprivatetransactions: string;
    listreceivedbyaccount: string;
    listreceivedbyaddress: string;
    listsilentpayments: string;
    listsinceblock: string;
    listsnapshotrequests: string;
    listtagsforaddress: string;
    listtransactions: string;
    listunspent: string;
    listwallets: string;
    lockunspent: string;
    move: string;
    opendepin: string;
    ping: string;
    pprpcsb: string;
    preciousblock: string;
    prepareprivatedeposit: string;
    prioritisetransaction: string;
    privatedeposit: string;
    privatesend: string;
    privatewithdraw: string;
    pruneblockchain: string;
    purgesnapshot: string;
    reissue: string;
    reissuerestrictedasset: string;
    removeprunedfunds: string;
    removetagfromaddress: string;
    repairsilentpaymentidentity: string;
    replaysnapshot: string;
    requestsnapshot: string;
    rescanblockchain: string;
    rescanprivatewallet: string;
    rescansilentpayments: string;
    restoreprivateaccounts: string;
    retryprivatepayment: string;
    savemempool: string;
    scanprivateaudit: string;
    sealdepin: string;
    selfrevokedepin: string;
    sendfrom: string;
    sendfromaddress: string;
    sendmany: string;
    sendmessage: string;
    sendrawtransaction: string;
    sendsilentpayments: string;
    sendtoaddress: string;
    setaccount: string;
    setban: string;
    setgenerate: string;
    setnetworkactive: string;
    settxfee: string;
    signmessage: string;
    signmessagewithprivkey: string;
    signrawtransaction: string;
    stop: string;
    submitblock: string;
    subscribetochannel: string;
    testmempoolaccept: string;
    transfer: string;
    transferfromaddress: string;
    transferfromaddresses: string;
    transferqualifier: string;
    unfreezeaddress: string;
    unfreezedepin: string;
    unfreezerestrictedasset: string;
    unsubscribefromchannel: string;
    uptime: string;
    validateaddress: string;
    verifychain: string;
    verifydistribution: string;
    verifymessage: string;
    verifyprivatepaymentproof: string;
    verifytxoutproof: string;
    viewallmessagechannels: string;
    viewallmessages: string;
    viewmyrestrictedaddresses: string;
    viewmytaggedaddresses: string;
}
declare const methods: IMethods;

/** Transport types only. Build and verify signatures with neurai-depin-msg.
 *
 * A pool serves one of two protocols: 6 (classic mode, secp256k1 envelopes) or
 * 7 (PQ mode, ML-KEM-768; Neurai doc/depin-pq-mode.md). In protocol 7, public
 * requests travel in clear and authenticated ones travel sealed to the pool
 * transport key: the outer object shows only the pool, its instance and its key.
 */
declare const DEPIN_RPC_PROTOCOL: 6;
declare const DEPIN_RPC_PROTOCOL_PQ: 7;
declare const DEPIN_RPC_PROTOCOLS: readonly [6, 7];
type DepinRpcProtocol = (typeof DEPIN_RPC_PROTOCOLS)[number];
type DepinMode = 'classic' | 'pq';
declare const DEPIN_REMOTE_METHODS: readonly ["depingetmsginfo", "depinpoolstats", "depinmcpstatus", "depinchallenge", "depinreceivemsg", "depinreceiveseq", "depinlistsections", "depinclearmsg", "depinsubmitmsg", "depingetancestorrecipients", "depingetkemkeys"];
type DepinRemoteMethod = (typeof DEPIN_REMOTE_METHODS)[number];
interface DepinBootstrapRequest {
    protocol: DepinRpcProtocol;
    request_id: string;
    timestamp_ms: number | bigint;
}
interface DepinSequenceCursor {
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
interface DepinRpcRequest extends DepinRequestCommon {
    protocol: 6;
    pool_pubkey: string;
}
/** Protocol 7: a public request in clear, or the inner object of a sealed one. */
interface DepinRpcRequestPQ extends DepinRequestCommon {
    protocol: 7;
    pool_address: string;
    outer_hash: string;
}
/** Protocol 7 authenticated request, sealed to the pool transport key. */
interface DepinSealedRequest {
    protocol: 7;
    network: string;
    pool_address: string;
    instance_id: string;
    transport_key_id: string;
    kem_ct: string;
    sealed: string;
}
type DepinAnyRequest = DepinBootstrapRequest | DepinRpcRequest | DepinRpcRequestPQ | DepinSealedRequest;
type DepinRpcParams = [DepinAnyRequest] | {
    request: DepinAnyRequest;
};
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
interface DepinRpcResponse extends DepinResponseCommon {
    protocol: 6;
    pool_pubkey: string;
}
interface DepinRpcResponsePQ extends DepinResponseCommon {
    protocol: 7;
    pool_address: string;
    transport_key_id: string;
    outer_hash: string;
}
declare function isDepinRemoteMethod(method: string): method is DepinRemoteMethod;
/** Keep every signed byte intact. The node performs canonical validation. */
declare function getDepinRequest(params: unknown): DepinAnyRequest;
/** Whether a request is the outer object of a sealed protocol 7 request. */
declare function isDepinSealedRequest(request: unknown): request is DepinSealedRequest;
/** Pool identity of a discovered node, as its descriptor gives it. */
interface DepinPoolIdentity {
    protocol: DepinRpcProtocol;
    network: string;
    pool_root: string;
    instance_id: string;
    pool_pubkey?: string;
    pool_address?: string;
    transport_key_id?: string;
}
type RpcNode = {
    rpc: (method: string, params: any) => Promise<any>;
};
/** Route signed requests to their exact pool/instance, with no request rewriting.
 * Discovery is advisory routing metadata; the client verifies the final reply.
 * A node is discovered with protocol 6 and, if it answers that it serves 7,
 * with protocol 7, so classic and PQ pools can sit behind the same proxy.
 * No private request is broadcast and no write is retried by this router.
 */
declare function createDepinNodeRouter<T extends RpcNode>(healthyNodes: () => T[], randomId: () => string): (method: string, params: unknown) => Promise<T>;

/** Detect duplicate JSON property names, including equal values and escaped names.
 * Syntax and numeric decoding are delegated to the JSON parser afterwards.
 */
declare function assertNoDuplicateJsonKeys(text: string): void;

declare const MAINNET_GENESIS_HASH = "00000044d33c0c0ba019be5c0249730424a69cb4c222153322f68c6104484806";
declare const TESTNET_GENESIS_HASH = "000000c710413a4265a996d30c86043aedef6a563900f1bc43fea61d5b2dc77d";
/** Reject an RPC endpoint that serves a different chain with the same network label. */
declare function assertRpcGenesis(rpc: (method: string, params: any[]) => Promise<unknown>, expectedGenesisHash: string): Promise<void>;
/** Exact decimal parameter, emitted as a JSON number rather than a quoted string. */
declare function rpcNumber(value: string): LosslessNumber;
/** Preserve unsafe JSON numeric tokens as strings; retain safe number compatibility. */
declare function parseRpcJson(text: string): any;
declare function stringifyRpcJson(value: unknown): string;
declare function getRPC(username: string, password: string, URL: string): (method: string, params: any[] | Record<string, unknown>) => Promise<unknown>;

export { DEPIN_REMOTE_METHODS, DEPIN_RPC_PROTOCOL, DEPIN_RPC_PROTOCOLS, DEPIN_RPC_PROTOCOL_PQ, type DepinAnyRequest, type DepinBootstrapRequest, type DepinMode, type DepinPoolIdentity, type DepinRemoteMethod, type DepinRpcParams, type DepinRpcProtocol, type DepinRpcRequest, type DepinRpcRequestPQ, type DepinRpcResponse, type DepinRpcResponsePQ, type DepinSealedRequest, type DepinSequenceCursor, MAINNET_GENESIS_HASH, TESTNET_GENESIS_HASH, assertNoDuplicateJsonKeys, assertRpcGenesis, createDepinNodeRouter, getDepinRequest, getRPC, isDepinRemoteMethod, isDepinSealedRequest, methods, parseRpcJson, rpcNumber, stringifyRpcJson };
