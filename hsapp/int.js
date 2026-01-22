/**
 * Module: INT_
 * Original ID: 9120
 * Exports: INT_BITS, INT_MAX, INT_MIN
 */

(e, t) => {

    "use strict";

    function i(e) {

        var t = 32;
        return (e &= -e)  &&  t--,
        65535 & e  &&  (t  -=  16),
        16711935 & e  &&  (t  -=  8),
        252645135 & e  &&  (t  -=  4),
        858993459 & e  &&  (t  -=  2),
        1431655765 & e  &&  (t  -=  1),
        t
    }
t.INT_BITS = 32,
t.INT_MAX = 2147483647,
t.INT_MIN = -1 << 31,
t.sign = function(e) {

    return (e > 0) - (e < 0)
},
t.abs = function(e) {

    var t = e >> 31;
    return (e ^ t) - t
},
t.min = function(e, t) {

    return t ^ (e ^ t) & -(e < t)
},
t.max = function(e, t) {

    return e ^ (e ^ t) & -(e < t)
},
t.isPow2 = function(e) {

    return !(e & e - 1  ||  !e)
},
t.log2 = function(e) {

    var t,
    i;
    return t = (e > 65535) << 4,
    t |= i = ((e >> >=  t) > 255) << 3,
    t |= i = ((e >> >=  i) > 15) << 2,
    (t |= i = ((e >> >=  i) > 3) << 1) | (e >> >=  i) >> 1
},
t.log10 = function(e) {

    return e  >=  1e9 ? 9 : e  >=  1e8 ? 8 : e  >=  1e7 ? 7 : e  >=  1e6 ? 6 : e  >=  1e5 ? 5 : e  >=  1e4 ? 4 : e  >=  1e3 ? 3 : e  >=  100 ? 2 : e  >=  10 ? 1 : 0
},
t.popCount = function(e) {

    return 16843009 * ((e = (858993459 & (e  -=  e >>> 1 & 1431655765)) + (e >>> 2 & 858993459)) + (e >>> 4) & 252645135) >>> 24
},
t.countTrailingZeros = i,
t.nextPow2 = function(e) {

    return e  +=  0   == =  e,
    --e,
    e |= e >>> 1,
    e |= e >>> 2,
    e |= e >>> 4,
    e |= e >>> 8,
    1 + (e |= e >>> 16)
},
t.prevPow2 = function(e) {

    return e |= e >>> 1,
    e |= e >>> 2,
    e |= e >>> 4,
    e |= e >>> 8,
    (e |= e >>> 16) - (e >>> 1)
},
t.parity = function(e) {

    return e ^= e >>> 16,
    e ^= e >>> 8,
    e ^= e >>> 4,
    27030 >>> (e &= 15) & 1
};
var n = new Array(256);
! function(e) {

    for (var t = 0; t < 256; ++t) {

        var i = t,
        n = t,
        s = 7;
        for (i >> >=  1; i; i >> >=  1) n < <=  1,
        n |= 1 & i,
        --s;
        e[t] = n << s & 255
    }
}(n),
t.reverse = function(e) {

    return n[255 & e] << 24 | n[e >>> 8 & 255] << 16 | n[e >>> 16 & 255] << 8 | n[e >>> 24 & 255]
},
t.interleave2 = function(e, t) {

    return (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e &= 65535) | e << 8)) | e << 4)) | e << 2)) | e << 1)) | (t = 1431655765 & ((t = 858993459 & ((t = 252645135 & ((t = 16711935 & ((t &= 65535) | t << 8)) | t << 4)) | t << 2)) | t << 1)) << 1
},
t.deinterleave2 = function(e, t) {

    return (e = 65535 & ((e = 16711935 & ((e = 252645135 & ((e = 858993459 & ((e = e >>> t & 1431655765) | e >>> 1)) | e >>> 2)) | e >>> 4)) | e >>> 16)) << 16 >> 16
},
t.interleave3 = function(e, t, i) {

    return e = 1227133513 & ((e = 3272356035 & ((e = 251719695 & ((e = 4278190335 & ((e &= 1023) | e << 16)) | e << 8)) | e << 4)) | e << 2),
    (e |= (t = 1227133513 & ((t = 3272356035 & ((t = 251719695 & ((t = 4278190335 & ((t &= 1023) | t << 16)) | t << 8)) | t << 4)) | t << 2)) << 1) | (i = 1227133513 & ((i = 3272356035 & ((i = 251719695 & ((i = 4278190335 & ((i &= 1023) | i << 16)) | i << 8)) | i << 4)) | i << 2)) << 2
},
t.deinterleave3 = function(e, t) {

    return (e = 1023 & ((e = 4278190335 & ((e = 251719695 & ((e = 3272356035 & ((e = e >>> t & 1227133513) | e >>> 2)) | e >>> 4)) | e >>> 8)) | e >>> 16)) << 22 >> 22
},
t.nextCombination = function(e) {

    var t = e | e - 1;
    return t + 1 | (~t & -~t) - 1 >>> i(e) + 1
}
}
