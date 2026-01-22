/**
 * Module: module_dEMF
 * Original ID: dEMF
 */

function(e, t, n) {

    "use strict";
    t.byteLength = function(e) {

        var t = c(e),
        n = t[0],
        o = t[1];
        return 3 * (n + o) / 4 - o
    },
t.toByteArray = function(e) {

    var t,
    n,
    o = c(e),
    i = o[0],
    s = o[1],
    l = new a(function(e, t, n) {

        return 3 * (t + n) / 4 - n
    }(0, i, s)),
d = 0,
u = s > 0 ? i - 4 : i;
for (n = 0; n < u; n  +=  4) t = r[e.charCodeAt(n)] << 18 | r[e.charCodeAt(n + 1)] << 12 | r[e.charCodeAt(n + 2)] << 6 | r[e.charCodeAt(n + 3)],
l[d++] = t >> 16 & 255,
l[d++] = t >> 8 & 255,
l[d++] = 255 & t;
return 2   == =  s  &&  (t = r[e.charCodeAt(n)] << 2 | r[e.charCodeAt(n + 1)] >> 4, l[d++] = 255 & t),
1   == =  s  &&  (t = r[e.charCodeAt(n)] << 10 | r[e.charCodeAt(n + 1)] << 4 | r[e.charCodeAt(n + 2)] >> 2, l[d++] = t >> 8 & 255, l[d++] = 255 & t),
l
},
t.fromByteArray = function(e) {

    for (var t, n = e.length, r = n % 3, a = [], i = 16383, s = 0, c = n - r; s < c; s  +=  i) a.push(d(e, s, s + i > c ? c : s + i));
    return 1   == =  r ? (t = e[n - 1], a.push(o[t >> 2] + o[t << 4 & 63] + " == ")) : 2   == =  r  &&  (t = (e[n - 2] << 8) + e[n - 1], a.push(o[t >> 10] + o[t >> 4 & 63] + o[t << 2 & 63] + "=")),
    a.join("")
};
for (var o = [], r = [], a = "undefined"  !=  typeof Uint8Array ? Uint8Array : Array, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0; s < 64; ++s) o[s] = i[s],
r[i.charCodeAt(s)] = s;

function c(e) {

    var t = e.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var n = e.indexOf("=");
    return -1   == =  n  &&  (n = t),
    [n,
        n   == =  t ? 0 : 4 - n % 4]
}

function l(e) {

    return o[e >> 18 & 63] + o[e >> 12 & 63] + o[e >> 6 & 63] + o[63 & e]
}

function d(e, t, n) {

    for (var o, r = [], a = t; a < n; a  +=  3) o = (e[a] << 16 & 16711680) + (e[a + 1] << 8 & 65280) + (255 & e[a + 2]),
    r.push(l(o));
    return r.join("")
}
r["-".charCodeAt(0)] = 62,
r["_".charCodeAt(0)] = 63
}
