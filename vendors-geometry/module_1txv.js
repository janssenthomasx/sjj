/**
 * Module: module_1TxV
 * Original ID: 1TxV
 */

function(e, t) {

    t.read = function(e, t, n, o, r) {

        var a,
        i,
        s = 8 * r - o - 1,
        c = (1 << s) - 1,
        l = c >> 1,
        d = -7,
        u = n ? r - 1 : 0,
        h = n ? -1 : 1,
        f = e[t + u];
        for (u  +=  h, a = f & (1 << -d) - 1, f > >=  -d, d  +=  s; d > 0; a = 256 * a + e[t + u], u  +=  h, d  -=  8);
        for (i = a & (1 << -d) - 1, a > >=  -d, d  +=  o; d > 0; i = 256 * i + e[t + u], u  +=  h, d  -=  8);
        if (0   == =  a) a = 1 - l;
        else {

            if (a   == =  c) return i ? NaN : 1 / 0 * (f ? -1 : 1);
            i  +=  Math.pow(2, o),
            a  -=  l
        }
    return (f ? -1 : 1) * i * Math.pow(2, a - o)
},
t.write = function(e, t, n, o, r, a) {

    var i,
    s,
    c,
    l = 8 * a - r - 1,
    d = (1 << l) - 1,
    u = d >> 1,
    h = 23   == =  r ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
    f = o ? 0 : a - 1,
    g = o ? 1 : -1,
    p = t < 0  ||  0   == =  t  &&  1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t), isNaN(t)  ||  t   == =  1 / 0 ? (s = isNaN(t) ? 1 : 0, i = d) : (i = Math.floor(Math.log(t) / Math.LN2), t * (c = Math.pow(2, -i)) < 1  &&  (i--, c  *=  2), (t  +=  i + u  >=  1 ? h / c : h * Math.pow(2, 1 - u)) * c  >=  2  &&  (i++, c  /=  2), i + u  >=  d ? (s = 0, i = d) : i + u  >=  1 ? (s = (t * c - 1) * Math.pow(2, r), i  +=  u) : (s = t * Math.pow(2, u - 1) * Math.pow(2, r), i = 0)); r  >=  8; e[n + f] = 255 & s, f  +=  g, s  /=  256, r  -=  8);
    for (i = i << r | s, l  +=  r; l > 0; e[n + f] = 255 & i, f  +=  g, i  /=  256, l  -=  8);
    e[n + f - g] |= 128 * p
}
}
