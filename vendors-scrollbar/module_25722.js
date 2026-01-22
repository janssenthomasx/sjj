/**
 * Module: module_25722
 * Original ID: 25722
 */

e => {

    "use strict";
    const t = 16209;
    e.exports = function(e, n) {

        let r,
        a,
        i,
        s,
        o,
        d,
        l,
        u,
        _,
        c,
        m,
        h,
        f,
        p,
        y,
        M,
        L,
        g,
        Y,
        v,
        b,
        w,
        k,
        D;
        const T = e.state;
        r = e.next_in,
        k = e.input,
        a = r + (e.avail_in - 5),
        i = e.next_out,
        D = e.output,
        s = i - (n - e.avail_out),
        o = i + (e.avail_out - 257),
        d = T.dmax,
        l = T.wsize,
        u = T.whave,
        _ = T.wnext,
        c = T.window,
        m = T.hold,
        h = T.bits,
        f = T.lencode,
        p = T.distcode,
        y = (1 << T.lenbits) - 1,
        M = (1 << T.distbits) - 1;
        e: do {

            h < 15  &&  (m  +=  k[r++] << h, h  +=  8, m  +=  k[r++] << h, h  +=  8),
            L = f[m & y];
            t: for (;;) {

                if (g = L >>> 24, m >> >=  g, h  -=  g, g = L >>> 16 & 255, 0   == =  g) D[i++] = 65535 & L;
                else {

                    if (!(16 & g)) {

                        if (0  ==  (64 & g)) {

                            L = f[(65535 & L) + (m & (1 << g) - 1)];
                            continue t
                        }
                    if (32 & g) {

                        T.mode = 16191;
                        break e
                    }
                e.msg = "invalid literal/length code",
                T.mode = t;
                break e
            }
        Y = 65535 & L,
        g &= 15,
        g  &&  (h < g  &&  (m  +=  k[r++] << h, h  +=  8), Y  +=  m & (1 << g) - 1, m >> >=  g, h  -=  g),
        h < 15  &&  (m  +=  k[r++] << h, h  +=  8, m  +=  k[r++] << h, h  +=  8),
        L = p[m & M];
        n: for (;;) {

            if (g = L >>> 24, m >> >=  g, h  -=  g, g = L >>> 16 & 255, !(16 & g)) {

                if (0  ==  (64 & g)) {

                    L = p[(65535 & L) + (m & (1 << g) - 1)];
                    continue n
                }
            e.msg = "invalid distance code",
            T.mode = t;
            break e
        }
    if (v = 65535 & L, g &= 15, h < g  &&  (m  +=  k[r++] << h, h  +=  8, h < g  &&  (m  +=  k[r++] << h, h  +=  8)), v  +=  m & (1 << g) - 1, v > d) {

        e.msg = "invalid distance too far back",
        T.mode = t;
        break e
    }
if (m >> >=  g, h  -=  g, g = i - s, v > g) {

    if (g = v - g, g > u  &&  T.sane) {

        e.msg = "invalid distance too far back",
        T.mode = t;
        break e
    }
if (b = 0, w = c, 0   == =  _) {

    if (b  +=  l - g, g < Y) {

        Y  -=  g;
        do {

            D[i++] = c[b++]
        } while (--g);
    b = i - v,
    w = D
}
} else if (_ < g) {

if (b  +=  l + _ - g, g  -=  _, g < Y) {

    Y  -=  g;
    do {

        D[i++] = c[b++]
    } while (--g);
if (b = 0, _ < Y) {

    g = _,
    Y  -=  g;
    do {

        D[i++] = c[b++]
    } while (--g);
b = i - v,
w = D
}
}
} else if (b  +=  _ - g, g < Y) {

Y  -=  g;
do {

    D[i++] = c[b++]
} while (--g);
b = i - v,
w = D
}
for (; Y > 2;) D[i++] = w[b++],
D[i++] = w[b++],
D[i++] = w[b++],
Y  -=  3;
Y  &&  (D[i++] = w[b++], Y > 1  &&  (D[i++] = w[b++]))
} else {

b = i - v;
do {

    D[i++] = D[b++],
    D[i++] = D[b++],
    D[i++] = D[b++],
    Y  -=  3
} while (Y > 2);
Y  &&  (D[i++] = D[b++], Y > 1  &&  (D[i++] = D[b++]))
}
break
}
}
break
}
} while (r < a  &&  i < o);
Y = h >> 3,
r  -=  Y,
h  -=  Y << 3,
m &= (1 << h) - 1,
e.next_in = r,
e.next_out = i,
e.avail_in = r < a ? a - r + 5 : 5 - (r - a),
e.avail_out = i < o ? o - i + 257 : 257 - (i - o),
T.hold = m,
T.bits = h
}
}
