/**
 * Module: module_8938
 * Original ID: 8938
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return function() {

            var r = t,
            e = r.lib.StreamCipher,
            n = r.algo,
            i = n.RC4 = e.extend({

                _doReset: function() {

                    for (var t = this._key, r = t.words, e = t.sigBytes, n = this._S = [], i = 0; i < 256; i++) n[i] = i;
                    i = 0;
                    for (var o = 0; i < 256; i++) {

                        var a = i % e,
                        s = r[a >>> 2] >>> 24 - a % 4 * 8 & 255;
                        o = (o + n[i] + s) % 256;
                        var u = n[i];
                        n[i] = n[o], n[o] = u
                    }
                this._i = this._j = 0
            },
        _doProcessBlock: function(t, r) {

            t[r] ^= o.call(this)
        },
    keySize: 8,
    ivSize: 0
});

function o() {

    for (var t = this._S, r = this._i, e = this._j, n = 0, i = 0; i < 4; i++) {

        e = (e + t[r = (r + 1) % 256]) % 256;
        var o = t[r];
        t[r] = t[e],
        t[e] = o,
        n |= t[(t[r] + t[e]) % 256] << 24 - 8 * i
    }
return this._i = r,
this._j = e,
n
}
r.RC4 = e._createHelper(i);
var a = n.RC4Drop = i.extend({

    cfg: i.cfg.extend({

        drop: 192
    }),
_doReset: function() {

    i._doReset.call(this);
    for (var t = this.cfg.drop; t > 0; t--) o.call(this)
}
});
r.RC4Drop = e._createHelper(a)
}(),
t.RC4
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(1750), e(4778), e(9739), e(47)) : (i = [e(7697), e(1750), e(4778), e(9739), e(47)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
