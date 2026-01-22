/**
 * Module: module_430
 * Original ID: 430
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        /** @preserve
        * Counter block mode compatible with Dr Brian Gladman fileenc.c
        * derived from CryptoJS.mode.CTR
        * Jan Hruby jhruby.web@gmail.com
        */
        return t.mode.CTRGladman = function() {

            var r = t.lib.BlockCipherMode.extend();

            function e(t) {

                if (255  ==  (t >> 24 & 255)) {

                    var r = t >> 16 & 255,
                    e = t >> 8 & 255,
                    n = 255 & t;
                    255   == =  r ? (r = 0, 255   == =  e ? (e = 0, 255   == =  n ? n = 0 : ++n) : ++e) : ++r,
                    t = 0,
                    t  +=  r << 16,
                    t  +=  e << 8,
                    t  +=  n
                } else t  +=  1 << 24;
            return t
        }
    var n = r.Encryptor = r.extend({

        processBlock: function(t, r) {

            var n = this._cipher,
            i = n.blockSize,
            o = this._iv,
            a = this._counter;
            o  &&  (a = this._counter = o.slice(0), this._iv = void 0),
            function(t) {

                0   == =  (t[0] = e(t[0]))  &&  (t[1] = e(t[1]))
            }(a);
        var s = a.slice(0);
        n.encryptBlock(s, 0);
        for (var u = 0; u < i; u++) t[r + u] ^= s[u]
    }
});
return r.Decryptor = n,
r
}(),
t.mode.CTRGladman
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(47)) : (i = [e(7697), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
