/**
 * Module: module_6365
 * Original ID: 6365
 */

(e, t) => {

    "use strict";
    t.byteLength = function(e) {

        var t = a(e),
        i = t[0],
        n = t[1];
        return 3 * (i + n) / 4 - n
    },
t.toByteArray = function(e) {

    var t,
    i,
    o = a(e),
    r = o[0],
    l = o[1],
    c = new s(function(e, t, i) {

        return 3 * (t + i) / 4 - i
    }(0, r, l)),
h = 0,
d = l > 0 ? r - 4 : r;
for (i = 0; i < d; i  +=  4) t = n[e.charCodeAt(i)] << 18 | n[e.charCodeAt(i + 1)] << 12 | n[e.charCodeAt(i + 2)] << 6 | n[e.charCodeAt(i + 3)],
c[h++] = t >> 16 & 255,
c[h++] = t >> 8 & 255,
c[h++] = 255 & t;
return 2   == =  l  &&  (t = n[e.charCodeAt(i)] << 2 | n[e.charCodeAt(i + 1)] >> 4, c[h++] = 255 & t),
1   == =  l  &&  (t = n[e.charCodeAt(i)] << 10 | n[e.charCodeAt(i + 1)] << 4 | n[e.charCodeAt(i + 2)] >> 2, c[h++] = t >> 8 & 255, c[h++] = 255 & t),
c
},
t.fromByteArray = function(e) {

    for (var t, n = e.length, s = n % 3, o = [], r = 16383, a = 0, c = n - s; a < c; a  +=  r) o.push(l(e, a, a + r > c ? c : a + r));
    return 1   == =  s ? (t = e[n - 1], o.push(i[t >> 2] + i[t << 4 & 63] + " == ")) : 2   == =  s  &&  (t = (e[n - 2] << 8) + e[n - 1], o.push(i[t >> 10] + i[t >> 4 & 63] + i[t << 2 & 63] + "=")),
    o.join("")
};
for (var i = [], n = [], s = "undefined"  !=  typeof Uint8Array ? Uint8Array : Array, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", r = 0; r < 64; ++r) i[r] = o[r],
n[o.charCodeAt(r)] = r;

function a(e) {

    var t = e.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var i = e.indexOf("=");
    return -1   == =  i  &&  (i = t),
    [i,
        i   == =  t ? 0 : 4 - i % 4]
}

function l(e, t, n) {

    for (var s, o, r = [], a = t; a < n; a  +=  3) s = (e[a] << 16 & 16711680) + (e[a + 1] << 8 & 65280) + (255 & e[a + 2]),
    r.push(i[(o = s) >> 18 & 63] + i[o >> 12 & 63] + i[o >> 6 & 63] + i[63 & o]);
    return r.join("")
}
n["-".charCodeAt(0)] = 62,
n["_".charCodeAt(0)] = 63
}
