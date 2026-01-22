/**
 * Module: module_844077
 * Original ID: 844077
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r,
i = (r = n(170957))  &&  r.__esModule ? r : {

    default: r
},
o = n(549629);
var a = null,
u = null,
s = 0;
t.default = function(e, t, n) {

    e = e  ||  {
    };
var r = t  &&  n  ||  0,
l = t  ||  new Uint8Array(16),
c = e.random  ||  (e.rng  ||  i.default)(),
f = void 0  ! ==   e.msecs ? e.msecs : Date.now(),
d = void 0  ! ==   e.seq ? e.seq : null,
p = u,
h = a;
return f > s  &&  void 0   == =  e.msecs  &&  (s = f, null  ! ==   d  &&  (p = null, h = null)),
null  ! ==   d  &&  (d > 2147483647  &&  (d = 2147483647), p = d >>> 19 & 4095, h = 524287 & d),
null  ! ==   p  &&  null  ! ==   h  ||  (p = (p = 127 & c[6]) << 8 | c[7], h = (h = (h = 63 & c[8]) << 8 | c[9]) << 5 | c[10] >>> 3),
f + 1e4 > s  &&  null   == =  d ? ++h > 524287  &&  (h = 0, ++p > 4095  &&  (p = 0, s++)) : s = f,
u = p,
a = h,
l[r++] = s / 1099511627776 & 255,
l[r++] = s / 4294967296 & 255,
l[r++] = s / 16777216 & 255,
l[r++] = s / 65536 & 255,
l[r++] = s / 256 & 255,
l[r++] = 255 & s,
l[r++] = p >>> 4 & 15 | 112,
l[r++] = 255 & p,
l[r++] = h >>> 13 & 63 | 128,
l[r++] = h >>> 5 & 255,
l[r++] = h << 3 & 255 | 7 & c[10],
l[r++] = c[11],
l[r++] = c[12],
l[r++] = c[13],
l[r++] = c[14],
l[r++] = c[15],
t  ||  (0, o.unsafeStringify)(l)
}
}
