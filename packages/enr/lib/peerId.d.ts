import { KeyType, PeerId } from "@libp2p/interface";
export declare const ERR_TYPE_NOT_IMPLEMENTED = "Keypair type not implemented";
export declare function createPeerIdFromPublicKey(type: KeyType, publicKey: Uint8Array): Promise<PeerId>;
export declare function createPeerIdFromPrivateKey(type: KeyType, privateKey: Uint8Array): Promise<PeerId>;
export declare function createPublicKeyFromPeerId(peerId: PeerId): {
    type: KeyType;
    publicKey: Uint8Array;
};
export declare function createPrivateKeyFromPeerId(peerId: PeerId): {
    type: KeyType;
    privateKey: Uint8Array;
};
//# sourceMappingURL=peerId.d.ts.map