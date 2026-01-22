/**
 * Module: module_452033
 * Original ID: 452033
 */

(e, n) => {

    "use strict";
    n.byteLength = function(e) {

        var n = l(e),
        t = n[0],
        r = n[1];
        return 3 * (t + r) / 4 - r
    },
n.toByteArray = function(e) {

    var n,
    t,
    o = l(e),
    i = o[0],
    c = o[1],
    s = new a(function(e, n, t) {

        return 3 * (n + t) / 4 - t
    }(0, i, c)),
u = 0,
d = c > 0 ? i - 4 : i;
for (t = 0; t < d; t  +=  4) n = r[e.charCodeAt(t)] << 18 | r[e.charCodeAt(t + 1)] << 12 | r[e.charCodeAt(t + 2)] << 6 | r[e.charCodeAt(t + 3)],
s[u++] = n >> 16 & 255,
s[u++] = n >> 8 & 255,
s[u++] = 255 & n;
2   == =  c  &&  (n = r[e.charCodeAt(t)] << 2 | r[e.charCodeAt(t + 1)] >> 4, s[u++] = 255 & n);
1   == =  c  &&  (n = r[e.charCodeAt(t)] << 10 | r[e.charCodeAt(t + 1)] << 4 | r[e.charCodeAt(t + 2)] >> 2, s[u++] = n >> 8 & 255, s[u++] = 255 & n);
return s
},
n.fromByteArray = function(e) {

    for (var n, r = e.length, a = r % 3, o = [], i = 16383, l = 0, s = r - a; l < s; l  +=  i) o.push(c(e, l, l + i > s ? s : l + i));
    1   == =  a ? (n = e[r - 1], o.push(t[n >> 2] + t[n << 4 & 63] + " == ")) : 2   == =  a  &&  (n = (e[r - 2] << 8) + e[r - 1], o.push(t[n >> 10] + t[n >> 4 & 63] + t[n << 2 & 63] + "="));
    return o.join("")
};
for (var t = [], r = [], a = "undefined"  !=  typeof Uint8Array ? Uint8Array : Array, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", i = 0; i < 64; ++i) t[i] = o[i],
r[o.charCodeAt(i)] = i;

function l(e) {

    var n = e.length;
    if (n % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var t = e.indexOf("=");
    return -1   == =  t  &&  (t = n),
    [t,
        t   == =  n ? 0 : 4 - t % 4]
}

function c(e, n, r) {

    for (var a, o, i = [], l = n; l < r; l  +=  3) a = (e[l] << 16 & 16711680) + (e[l + 1] << 8 & 65280) + (255 & e[l + 2]),
    i.push(t[(o = a) >> 18 & 63] + t[o >> 12 & 63] + t[o >> 6 & 63] + t[63 & o]);
    return i.join("")
}
r["-".charCodeAt(0)] = 62,
r["_".charCodeAt(0)] = 63
}
