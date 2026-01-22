/**
 * Module: module_192558
 * Original ID: 192558
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i,
o,
a = r(n(65482)),
u = r(n(88246)),
s = 0,
l = 0;
t.default = function(e, t, n) {

    var r = t  &&  n  ||  0,
    c = t  ||  new Array(16),
    f = (e = e  ||  {
    }).node  ||  i,
d = void 0  ! ==   e.clockseq ? e.clockseq : o;
if (null  ==  f  ||  null  ==  d) {

    var p = e.random  ||  (e.rng  ||  a.default)();
    null  ==  f  &&  (f = i = [1 | p[0], p[1], p[2], p[3], p[4], p[5]]),
    null  ==  d  &&  (d = o = 16383 & (p[6] << 8 | p[7]))
}
var h = void 0  ! ==   e.msecs ? e.msecs : Date.now(),
v = void 0  ! ==   e.nsecs ? e.nsecs : l + 1,
m = h - s + (v - l) / 1e4;
if (m < 0  &&  void 0   == =  e.clockseq  &&  (d = d + 1 & 16383), (m < 0  ||  h > s)  &&  void 0   == =  e.nsecs  &&  (v = 0), v  >=  1e4) throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
s = h,
l = v,
o = d;
var g = (1e4 * (268435455 & (h  +=  122192928e5)) + v) % 4294967296;
c[r++] = g >>> 24 & 255,
c[r++] = g >>> 16 & 255,
c[r++] = g >>> 8 & 255,
c[r++] = 255 & g;
var b = h / 4294967296 * 1e4 & 268435455;
c[r++] = b >>> 8 & 255,
c[r++] = 255 & b,
c[r++] = b >>> 24 & 15 | 16,
c[r++] = b >>> 16 & 255,
c[r++] = d >>> 8 | 128,
c[r++] = 255 & d;
for (var y = 0; y < 6; ++y) c[r + y] = f[y];
return t  ||  (0, u.default)(c)
}
}
