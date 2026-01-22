/**
 * Module: Cryptojs
 * Original ID: 20069
 * Exports: Cryptojs
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Cryptojs = void 0;
const o = {

    decode(e, t) {

        const o = CryptoJS.MD5("firecracker" + e),
        i = CryptoJS.MD5("adsk" + e);
        return CryptoJS.AES.decrypt(t, o, {

            iv: i
        }).toString(CryptoJS.enc.Utf8)
},
_docKey(e) {

    if (!e) throw new Error("Invalid dockey used for crypto");
    const t = o.generateDocKey(e),
    i = CryptoJS.MD5("gunpowder" + t).toString().substring(0, 16),
    n = CryptoJS.MD5("ezhome" + t).toString().substring(0, 16);
    return {

        key: CryptoJS.enc.Utf8.parse(i),
        iv: CryptoJS.enc.Utf8.parse(n)
    }
},
decodeDocument(e, t) {

    const i = o._docKey(e);
    return CryptoJS.AES.decrypt(t, i.key, {

        iv: i.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Iso10126
    }).toString(CryptoJS.enc.Utf8)
},
encodeDocument(e, t) {

    const i = o._docKey(e);
    return CryptoJS.AES.encrypt(t, i.key, {

        iv: i.iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Iso10126
    }).toString()
},
generateDocKey(e) {

    throw new Error("Dockey creator is not injected!")
}
};
t.Cryptojs = o
}
