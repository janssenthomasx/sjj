/**
 * Module: DocCrypto
 * Original ID: 56022
 * Exports: DocCrypto
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DocCrypto = void 0;
const i = o(14672),
n = o(41861),
r = o(20069),
a = {

    toDecodeContent: (e, t) => {

        let o;
        try {

            if (o = "string"  ==  typeof e ? JSON.parse(e) : e, !o  ||  ![i.FloorplanMeta.magic, "61cd47b78148"].includes(o.meta.magic)) throw new Error("invalid document");
            return o
        } catch (e) {

        log.error(e, "HSCore.ToDecodeContent")
    }
n.Logger.console.log("Try to decrypt document"),
o = void 0;
try {

    if (t) {

        const i = r.Cryptojs.decodeDocument(t, e);
        o = JSON.parse(i)
    }
} catch (e) {

log.error(e, "HSCore.ToDecodeContent")
}
return o
}
};
t.DocCrypto = a
}
