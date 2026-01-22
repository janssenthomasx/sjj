/**
 * Module: module_1893
 * Original ID: 1893
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return t.mode.CFB = function() {

            var r = t.lib.BlockCipherMode.extend();

            function e(t, r, e, n) {

                var i = this._iv;
                if (i) {

                    var o = i.slice(0);
                    this._iv = void 0
                } else o = this._prevBlock;
            n.encryptBlock(o, 0);
            for (var a = 0; a < e; a++) t[r + a] ^= o[a]
        }
    return r.Encryptor = r.extend({

        processBlock: function(t, r) {

            var n = this._cipher,
            i = n.blockSize;
            e.call(this, t, r, i, n), this._prevBlock = t.slice(r, r + i)
        }
}),
r.Decryptor = r.extend({

    processBlock: function(t, r) {

        var n = this._cipher,
        i = n.blockSize,
        o = t.slice(r, r + i);
        e.call(this, t, r, i, n), this._prevBlock = o
    }
}),
r
}(),
t.mode.CFB
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
