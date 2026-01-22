/**
 * Module: module_629064
 * Original ID: 629064
 */

e => {

    "use strict";
    const t = new Uint32Array((() => {

        let e, t = [];
        for (var n = 0; n < 256; n++) {

            e = n;
            for (var r = 0; r < 8; r++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
            t[n] = e
        }
    return t
})());
e.exports = (e, n, r, a) => {

    const i = t,
    s = a + r;
    e ^= -1;
    for (let t = a; t < s; t++) e = e >>> 8 ^ i[255 & (e ^ n[t])];
    return -1 ^ e
}
}
