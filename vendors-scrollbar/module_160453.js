/**
 * Module: module_160453
 * Original ID: 160453
 */

e => {

    "use strict";
    let t = !0;
    try {

        String.fromCharCode.apply(null, new Uint8Array(1))
    } catch (e) {

    t = !1
}
const n = new Uint8Array(256);
for (let e = 0; e < 256; e++) n[e] = e  >=  252 ? 6 : e  >=  248 ? 5 : e  >=  240 ? 4 : e  >=  224 ? 3 : e  >=  192 ? 2 : 1;
n[254] = n[254] = 1,
e.exports.string2buf = e => {

    if ("function"  ==  typeof TextEncoder  &&  TextEncoder.prototype.encode) return (new TextEncoder).encode(e);
    let t,
    n,
    r,
    a,
    i,
    s = e.length,
    o = 0;
    for (a = 0; a < s; a++) n = e.charCodeAt(a),
    55296  ==  (64512 & n)  &&  a + 1 < s  &&  (r = e.charCodeAt(a + 1), 56320  ==  (64512 & r)  &&  (n = 65536 + (n - 55296 << 10) + (r - 56320), a++)),
    o  +=  n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
    for (t = new Uint8Array(o), i = 0, a = 0; i < o; a++) n = e.charCodeAt(a),
    55296  ==  (64512 & n)  &&  a + 1 < s  &&  (r = e.charCodeAt(a + 1), 56320  ==  (64512 & r)  &&  (n = 65536 + (n - 55296 << 10) + (r - 56320), a++)),
    n < 128 ? t[i++] = n : n < 2048 ? (t[i++] = 192 | n >>> 6, t[i++] = 128 | 63 & n) : n < 65536 ? (t[i++] = 224 | n >>> 12, t[i++] = 128 | n >>> 6 & 63, t[i++] = 128 | 63 & n) : (t[i++] = 240 | n >>> 18, t[i++] = 128 | n >>> 12 & 63, t[i++] = 128 | n >>> 6 & 63, t[i++] = 128 | 63 & n);
    return t
};
e.exports.buf2string = (e, r) => {

    const a = r  ||  e.length;
    if ("function"  ==  typeof TextDecoder  &&  TextDecoder.prototype.decode) return (new TextDecoder).decode(e.subarray(0, r));
    let i,
    s;
    const o = new Array(2 * a);
    for (s = 0, i = 0; i < a;) {

        let t = e[i++];
        if (t < 128) {

            o[s++] = t;
            continue
        }
    let r = n[t];
    if (r > 4) o[s++] = 65533,
    i  +=  r - 1;
    else {

        for (t &= 2   == =  r ? 31 : 3   == =  r ? 15 : 7; r > 1  &&  i < a;) t = t << 6 | 63 & e[i++],
        r--;
        r > 1 ? o[s++] = 65533 : t < 65536 ? o[s++] = t : (t  -=  65536, o[s++] = 55296 | t >> 10 & 1023, o[s++] = 56320 | 1023 & t)
    }
}
return ((e, n) => {

    if (n < 65534  &&  e.subarray  &&  t) return String.fromCharCode.apply(null, e.length   == =  n ? e : e.subarray(0, n));
    let r = "";
    for (let t = 0; t < n; t++) r  +=  String.fromCharCode(e[t]);
    return r
})(o, s)
},
e.exports.utf8border = (e, t) => {

    (t = t  ||  e.length) > e.length  &&  (t = e.length);
    let r = t - 1;
    for (; r  >=  0  &&  128  ==  (192 & e[r]);) r--;
    return r < 0  ||  0   == =  r ? t : r + n[e[r]] > t ? r : t
}
}
