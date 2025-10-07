import { peerIdFromKeys } from "@libp2p/peer-id";
import { keysPBM, supportedKeys } from "@libp2p/crypto/keys";
export const ERR_TYPE_NOT_IMPLEMENTED = "Keypair type not implemented";
/** Translate to KeyType from keysPBM enum */
var KeyTypeTranslator;
(function (KeyTypeTranslator) {
    KeyTypeTranslator["RSA"] = "RSA";
    KeyTypeTranslator["Ed25519"] = "Ed25519";
    KeyTypeTranslator["Secp256k1"] = "secp256k1";
})(KeyTypeTranslator || (KeyTypeTranslator = {}));
export async function createPeerIdFromPublicKey(type, publicKey) {
    switch (type) {
        case "secp256k1": {
            const pubKey = new supportedKeys.secp256k1.Secp256k1PublicKey(publicKey);
            return peerIdFromKeys(pubKey.bytes);
        }
        default:
            throw new Error(ERR_TYPE_NOT_IMPLEMENTED);
    }
}
export async function createPeerIdFromPrivateKey(type, privateKey) {
    switch (type) {
        case "secp256k1": {
            const privKey = new supportedKeys.secp256k1.Secp256k1PrivateKey(privateKey);
            return peerIdFromKeys(privKey.public.bytes, privKey.bytes);
        }
        default:
            throw new Error(ERR_TYPE_NOT_IMPLEMENTED);
    }
}
export function createPublicKeyFromPeerId(peerId) {
    // pub/privkey bytes from peer-id are encoded in protobuf format
    if (!peerId.publicKey) {
        throw new Error("Public key required");
    }
    const pub = keysPBM.PublicKey.decode(peerId.publicKey);
    return { type: KeyTypeTranslator[pub.Type], publicKey: pub.Data };
}
export function createPrivateKeyFromPeerId(peerId) {
    // pub/privkey bytes from peer-id are encoded in protobuf format
    if (!peerId.privateKey) {
        throw new Error("Private key required");
    }
    const priv = keysPBM.PrivateKey.decode(peerId.privateKey);
    return { type: KeyTypeTranslator[priv.Type], privateKey: priv.Data };
}
//# sourceMappingURL=peerId.js.map