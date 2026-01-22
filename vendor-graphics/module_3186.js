/**
 * Module: module_3186
 * Original ID: 3186
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e;
        return t.mode.CTR = (e = (r = t.lib.BlockCipherMode.extend()).Encryptor = r.extend({

            processBlock: function(t, r) {

                var e = this._cipher,
                n = e.blockSize,
                i = this._iv,
                o = this._counter;
                i  &&  (o = this._counter = i.slice(0), this._iv = void 0);
                var a = o.slice(0);
                e.encryptBlock(a, 0), o[n - 1] = o[n - 1] + 1 | 0;
                for (var s = 0; s < n; s++) t[r + s] ^= a[s]
            }
    }), r.Decryptor = e, r),
t.mode.CTR
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
