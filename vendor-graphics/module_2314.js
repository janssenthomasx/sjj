/**
 * Module: module_2314
 * Original ID: 2314
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r;
        return t.mode.ECB = ((r = t.lib.BlockCipherMode.extend()).Encryptor = r.extend({

            processBlock: function(t, r) {

                this._cipher.encryptBlock(t, r)
            }
    }), r.Decryptor = r.extend({

    processBlock: function(t, r) {

        this._cipher.decryptBlock(t, r)
    }
}), r),
t.mode.ECB
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
