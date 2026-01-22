/**
 * Module: module_9870
 * Original ID: 9870
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e;
        return t.mode.OFB = (e = (r = t.lib.BlockCipherMode.extend()).Encryptor = r.extend({

            processBlock: function(t, r) {

                var e = this._cipher,
                n = e.blockSize,
                i = this._iv,
                o = this._keystream;
                i  &&  (o = this._keystream = i.slice(0), this._iv = void 0), e.encryptBlock(o, 0);
                for (var a = 0; a < n; a++) t[r + a] ^= o[a]
            }
    }), r.Decryptor = e, r),
t.mode.OFB
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
