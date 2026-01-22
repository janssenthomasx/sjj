/**
 * Module: module_4928
 * Original ID: 4928
 */

(e, t) => {

    /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
    t.read = function(e, t, i, n, s) {

        var o,
        r,
        a = 8 * s - n - 1,
        l = (1 << a) - 1,
        c = l >> 1,
        h = -7,
        d = i ? s - 1 : 0,
        u = i ? -1 : 1,
        p = e[t + d];
        for (d  +=  u, o = p & (1 << -h) - 1, p > >=  -h, h  +=  a; h > 0; o = 256 * o + e[t + d], d  +=  u, h  -=  8);
        for (r = o & (1 << -h) - 1, o > >=  -h, h  +=  n; h > 0; r = 256 * r + e[t + d], d  +=  u, h  -=  8);
        if (0   == =  o) o = 1 - c;
        else {

            if (o   == =  l) return r ? NaN : 1 / 0 * (p ? -1 : 1);
            r  +=  Math.pow(2, n),
            o  -=  c
        }
    return (p ? -1 : 1) * r * Math.pow(2, o - n)
},
t.write = function(e, t, i, n, s, o) {

    var r,
    a,
    l,
    c = 8 * o - s - 1,
    h = (1 << c) - 1,
    d = h >> 1,
    u = 23   == =  s ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
    p = n ? 0 : o - 1,
    g = n ? 1 : -1,
    m = t < 0  ||  0   == =  t  &&  1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t), isNaN(t)  ||  t   == =  1 / 0 ? (a = isNaN(t) ? 1 : 0, r = h) : (r = Math.floor(Math.log(t) / Math.LN2), t * (l = Math.pow(2, -r)) < 1  &&  (r--, l  *=  2), (t  +=  r + d  >=  1 ? u / l : u * Math.pow(2, 1 - d)) * l  >=  2  &&  (r++, l  /=  2), r + d  >=  h ? (a = 0, r = h) : r + d  >=  1 ? (a = (t * l - 1) * Math.pow(2, s), r  +=  d) : (a = t * Math.pow(2, d - 1) * Math.pow(2, s), r = 0)); s  >=  8; e[i + p] = 255 & a, p  +=  g, a  /=  256, s  -=  8);
    for (r = r << s | a, c  +=  s; c > 0; e[i + p] = 255 & r, p  +=  g, r  /=  256, c  -=  8);
    e[i + p - g] |= 128 * m
}
}
