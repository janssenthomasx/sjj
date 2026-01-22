/**
 * Module: module_304731
 * Original ID: 304731
 */

(e, t) => {

    "use strict";

    function n(e, t, n, r) {

        switch (e) {

            case 0:
            return t & n ^ ~t & r;
            case 1:
            case 3:
            return t ^ n ^ r;
            case 2:
            return t & n ^ t & r ^ n & r
        }
}

function r(e, t) {

    return e << t | e >>> 32 - t
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.default = void 0;
t.default = function(e) {

    var t = [1518500249,
        1859775393,
        2400959708,
        3395469782],
    i = [1732584193,
        4023233417,
        2562383102,
        271733878,
        3285377520];
    if ("string"  ==  typeof e) {

        var o = unescape(encodeURIComponent(e));
        e = [];
        for (var a = 0; a < o.length; ++a) e.push(o.charCodeAt(a))
    } else Array.isArray(e)  ||  (e = Array.prototype.slice.call(e));
e.push(128);
for (var u = e.length / 4 + 2, s = Math.ceil(u / 16), l = new Array(s), c = 0; c < s; ++c) {

    for (var f = new Uint32Array(16), d = 0; d < 16; ++d) f[d] = e[64 * c + 4 * d] << 24 | e[64 * c + 4 * d + 1] << 16 | e[64 * c + 4 * d + 2] << 8 | e[64 * c + 4 * d + 3];
    l[c] = f
}
l[s - 1][14] = 8 * (e.length - 1) / Math.pow(2, 32),
l[s - 1][14] = Math.floor(l[s - 1][14]),
l[s - 1][15] = 8 * (e.length - 1) & 4294967295;
for (var p = 0; p < s; ++p) {

    for (var h = new Uint32Array(80), v = 0; v < 16; ++v) h[v] = l[p][v];
    for (var m = 16; m < 80; ++m) h[m] = r(h[m - 3] ^ h[m - 8] ^ h[m - 14] ^ h[m - 16], 1);
    for (var g = i[0], b = i[1], y = i[2], A = i[3], _ = i[4], w = 0; w < 80; ++w) {

        var x = Math.floor(w / 20),
        E = r(g, 5) + n(x, b, y, A) + _ + t[x] + h[w] >>> 0;
        _ = A,
        A = y,
        y = r(b, 30) >>> 0,
        b = g,
        g = E
    }
i[0] = i[0] + g >>> 0,
i[1] = i[1] + b >>> 0,
i[2] = i[2] + y >>> 0,
i[3] = i[3] + A >>> 0,
i[4] = i[4] + _ >>> 0
}
return [i[0] >> 24 & 255,
    i[0] >> 16 & 255,
    i[0] >> 8 & 255,
    255 & i[0],
    i[1] >> 24 & 255,
    i[1] >> 16 & 255,
    i[1] >> 8 & 255,
    255 & i[1],
    i[2] >> 24 & 255,
    i[2] >> 16 & 255,
    i[2] >> 8 & 255,
    255 & i[2],
    i[3] >> 24 & 255,
    i[3] >> 16 & 255,
    i[3] >> 8 & 255,
    255 & i[3],
    i[4] >> 24 & 255,
    i[4] >> 16 & 255,
    i[4] >> 8 & 255,
    255 & i[4]]
}
}
