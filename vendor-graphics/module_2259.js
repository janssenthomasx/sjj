/**
 * Module: module_2259
 * Original ID: 2259
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        return function(r) {

            var e = t,
            n = e.lib,
            i = n.WordArray,
            o = n.Hasher,
            a = e.x64.Word,
            s = e.algo,
            u = [],
            l = [],
            c = [];
            ! function() {

                for (var t = 1, r = 0, e = 0; e < 24; e++) {

                    u[t + 5 * r] = (e + 1) * (e + 2) / 2 % 64;
                    var n = (2 * t + 3 * r) % 5;
                    t = r % 5,
                    r = n
                }
            for (t = 0; t < 5; t++)
            for (r = 0; r < 5; r++) l[t + 5 * r] = r + (2 * t + 3 * r) % 5 * 5;
            for (var i = 1, o = 0; o < 24; o++) {

                for (var s = 0, h = 0, d = 0; d < 7; d++) {

                    if (1 & i) {

                        var v = (1 << d) - 1;
                        v < 32 ? h ^= 1 << v : s ^= 1 << v - 32
                    }
                128 & i ? i = i << 1 ^ 113 : i < <=  1
            }
        c[o] = a.create(s, h)
    }
}();
var h = [];
! function() {

    for (var t = 0; t < 25; t++) h[t] = a.create()
}();
var d = s.SHA3 = o.extend({

    cfg: o.cfg.extend({

        outputLength: 512
    }),
_doReset: function() {

    for (var t = this._state = [], r = 0; r < 25; r++) t[r] = new a.init;
    this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32
},
_doProcessBlock: function(t, r) {

    for (var e = this._state, n = this.blockSize / 2, i = 0; i < n; i++) {

        var o = t[r + 2 * i],
        a = t[r + 2 * i + 1];
        o = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), a = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8), (M = e[i]).high ^= a, M.low ^= o
    }
for (var s = 0; s < 24; s++) {

    for (var d = 0; d < 5; d++) {

        for (var v = 0, p = 0, f = 0; f < 5; f++) v ^= (M = e[d + 5 * f]).high, p ^= M.low;
        var m = h[d];
        m.high = v, m.low = p
    }
for (d = 0; d < 5; d++) {

    var g = h[(d + 4) % 5],
    x = h[(d + 1) % 5],
    y = x.high,
    w = x.low;
    for (v = g.high ^ (y << 1 | w >>> 31), p = g.low ^ (w << 1 | y >>> 31), f = 0; f < 5; f++)(M = e[d + 5 * f]).high ^= v, M.low ^= p
}
for (var b = 1; b < 25; b++) {

    var _ = (M = e[b]).high,
    E = M.low,
    T = u[b];
    T < 32 ? (v = _ << T | E >>> 32 - T, p = E << T | _ >>> 32 - T) : (v = E << T - 32 | _ >>> 64 - T, p = _ << T - 32 | E >>> 64 - T);
    var S = h[l[b]];
    S.high = v, S.low = p
}
var A = h[0],
C = e[0];
for (A.high = C.high, A.low = C.low, d = 0; d < 5; d++)
for (f = 0; f < 5; f++) {

    var M = e[b = d + 5 * f],
    D = h[b],
    k = h[(d + 1) % 5 + 5 * f],
    P = h[(d + 2) % 5 + 5 * f];
    M.high = D.high ^ ~k.high & P.high, M.low = D.low ^ ~k.low & P.low
}
M = e[0];
var I = c[s];
M.high ^= I.high, M.low ^= I.low
}
},
_doFinalize: function() {

    var t = this._data,
    e = t.words,
    n = (this._nDataBytes, 8 * t.sigBytes),
    o = 32 * this.blockSize;
    e[n >>> 5] |= 1 << 24 - n % 32, e[(r.ceil((n + 1) / o) * o >>> 5) - 1] |= 128, t.sigBytes = 4 * e.length, this._process();
    for (var a = this._state, s = this.cfg.outputLength / 8, u = s / 8, l = [], c = 0; c < u; c++) {

        var h = a[c],
        d = h.high,
        v = h.low;
        d = 16711935 & (d << 8 | d >>> 24) | 4278255360 & (d << 24 | d >>> 8), v = 16711935 & (v << 8 | v >>> 24) | 4278255360 & (v << 24 | v >>> 8), l.push(v), l.push(d)
    }
return new i.init(l, s)
},
clone: function() {

    for (var t = o.clone.call(this), r = t._state = this._state.slice(0), e = 0; e < 25; e++) r[e] = r[e].clone();
    return t
}
});
e.SHA3 = o._createHelper(d),
e.HmacSHA3 = o._createHmacHelper(d)
}(Math),
t.SHA3
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(582)) : (i = [e(7697), e(582)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
