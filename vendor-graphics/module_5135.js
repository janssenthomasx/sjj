/**
 * Module: module_5135
 * Original ID: 5135
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        /** @preserve
        (c) 2012 by Cédric Mesnil. All rights reserved.
        Redistribution and use in source and binary forms,
        with or without modification,
        are permitted provided that the following conditions are met:
        - Redistributions of source code must retain the above copyright notice,
        this list of conditions and the following disclaimer.
        - Redistributions in binary form must reproduce the above copyright notice,
        this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
        THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES,
        INCLUDING,
        BUT NOT LIMITED TO,
        THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT,
        INDIRECT,
        INCIDENTAL,
        SPECIAL,
        EXEMPLARY,
        OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
        WHETHER IN CONTRACT,
        STRICT LIABILITY,
        OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
        EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
        */
        return function(r) {

            var e = t,
            n = e.lib,
            i = n.WordArray,
            o = n.Hasher,
            a = e.algo,
            s = i.create([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13]),
            u = i.create([5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11]),
            l = i.create([11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6]),
            c = i.create([8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11]),
            h = i.create([0, 1518500249, 1859775393, 2400959708, 2840853838]),
            d = i.create([1352829926, 1548603684, 1836072691, 2053994217, 0]),
            v = a.RIPEMD160 = o.extend({

                _doReset: function() {

                    this._hash = i.create([1732584193, 4023233417, 2562383102, 271733878, 3285377520])
                },
            _doProcessBlock: function(t, r) {

                for (var e = 0; e < 16; e++) {

                    var n = r + e,
                    i = t[n];
                    t[n] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8)
                }
            var o, a, v, w, b, _, E, T, S, A, C, M = this._hash.words,
            D = h.words,
            k = d.words,
            P = s.words,
            I = u.words,
            R = l.words,
            O = c.words;
            for (_ = o = M[0], E = a = M[1], T = v = M[2], S = w = M[3], A = b = M[4], e = 0; e < 80; e  +=  1) C = o + t[r + P[e]] | 0, C  +=  e < 16 ? p(a, v, w) + D[0] : e < 32 ? f(a, v, w) + D[1] : e < 48 ? m(a, v, w) + D[2] : e < 64 ? g(a, v, w) + D[3] : x(a, v, w) + D[4], C = (C = y(C |= 0, R[e])) + b | 0, o = b, b = w, w = y(v, 10), v = a, a = C, C = _ + t[r + I[e]] | 0, C  +=  e < 16 ? x(E, T, S) + k[0] : e < 32 ? g(E, T, S) + k[1] : e < 48 ? m(E, T, S) + k[2] : e < 64 ? f(E, T, S) + k[3] : p(E, T, S) + k[4], C = (C = y(C |= 0, O[e])) + A | 0, _ = A, A = S, S = y(T, 10), T = E, E = C;
            C = M[1] + v + S | 0, M[1] = M[2] + w + A | 0, M[2] = M[3] + b + _ | 0, M[3] = M[4] + o + E | 0, M[4] = M[0] + a + T | 0, M[0] = C
        },
    _doFinalize: function() {

        var t = this._data,
        r = t.words,
        e = 8 * this._nDataBytes,
        n = 8 * t.sigBytes;
        r[n >>> 5] |= 128 << 24 - n % 32, r[14 + (n + 64 >>> 9 << 4)] = 16711935 & (e << 8 | e >>> 24) | 4278255360 & (e << 24 | e >>> 8), t.sigBytes = 4 * (r.length + 1), this._process();
        for (var i = this._hash, o = i.words, a = 0; a < 5; a++) {

            var s = o[a];
            o[a] = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8)
        }
    return i
},
clone: function() {

    var t = o.clone.call(this);
    return t._hash = this._hash.clone(), t
}
});

function p(t, r, e) {

    return t ^ r ^ e
}

function f(t, r, e) {

    return t & r | ~t & e
}

function m(t, r, e) {

    return (t | ~r) ^ e
}

function g(t, r, e) {

    return t & e | r & ~e
}

function x(t, r, e) {

    return t ^ (r | ~e)
}

function y(t, r) {

    return t << r | t >>> 32 - r
}
e.RIPEMD160 = o._createHelper(v),
e.HmacRIPEMD160 = o._createHmacHelper(v)
}(Math),
t.RIPEMD160
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697)) : (i = [e(7697)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
