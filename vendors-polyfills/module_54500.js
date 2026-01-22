/**
 * Module: module_54500
 * Original ID: 54500
 */

(e, n) => {

    "use strict";

    function t(e) {

        var n = 32;
        return (e &= -e)  &&  n--,
        65535 & e  &&  (n  -=  16),
        16711935 & e  &&  (n  -=  8),
        252645135 & e  &&  (n  -=  4),
        858993459 & e  &&  (n  -=  2),
        1431655765 & e  &&  (n  -=  1),
        n
    }
n.INT_BITS = 32,
n.INT_MAX = 2147483647,
n.INT_MIN = -1 << 31,
n.sign = function(e) {

    return (e > 0) - (e < 0)
},
n.abs = function(e) {

    var n = e >> 31;
    return (e ^ n) - n
},
n.min = function(e, n) {

    return n ^ (e ^ n) & -(e < n)
},
n.max = function(e, n) {

    return e ^ (e ^ n) & -(e < n)
},
n.isPow2 = function(e) {

    return !(e & e - 1  ||  !e)
},
n.log2 = function(e) {

    var n,
    t;
    return n = (e > 65535) << 4,
    n |= t = ((e >> >=  n) > 255) << 3,
    n |= t = ((e >> >=  t) > 15) << 2,
    (n |= t = ((e >> >=  t) > 3) << 1) | (e >> >=  t) >> 1
},
n.log10 = function(e) {

    return e  >=  1e9 ? 9 : e  >=  1e8 ? 8 : e  >=  1e7 ? 7 : e  >=  1e6 ? 6 : e  >=  1e5 ? 5 : e  >=  1e4 ? 4 : e  >=  1e3 ? 3 : e  >=  100 ? 2 : e  >=  10 ? 1 : 0
},
n.popCount = function(e) {

    return 16843009 * ((e = (858993459 & (e  -=  e >>> 1 & 1431655765)) + (e >>> 2 & 858993459)) + (e >>> 4) & 252645135) >>> 24
},
n.countTrailingZeros = t,
n.nextPow2 = function(e) {

    return e  +=  0   == =  e,
    --e,
    e |= e >>> 1,
    e |= e >>> 2,
    e |= e >>> 4,
    e |= e >>> 8,
    (e |= e >>> 16) + 1
},
n.prevPow2 = function(e) {

    return e |= e >>> 1,
    e |= e >>> 2,
    e |= e >>> 4,
    e |= e >>> 8,
    (e |= e >>> 16) - (e >>> 1)
},
n.parity = function(e) {

    return e ^= e >>> 16,
    e ^= e >>> 8,
    e ^= e >>> 4,
    27030 >>> (e &= 15) & 1
};
var r = new Array(256);
! function(e) {

    for (var n = 0; n < 256; ++n) {

        var t = n,
        r = n,
        a = 7;
        for (t >> >=  1; t; t >> >=  1) r < <=  1,
        r |= 1 & t,
        --a;
        e[n] = r << a & 255
    }
}(r),
n.reverse = function(e) {

    return r[255 & e] << 24 | r[e >>> 8 & 255] << 16 | r[e >>> 16 & 255] << 8 | r[e >>> 24 & 255]
},
n.interleave2 = function(e, n) {

    return (e = 1431655765 & ((e = 858993459 & ((e = 252645135 & ((e = 16711935 & ((e &= 65535) | e << 8)) | e << 4)) | e << 2)) | e << 1)) | (n = 1431655765 & ((n = 858993459 & ((n = 252645135 & ((n = 16711935 & ((n &= 65535) | n << 8)) | n << 4)) | n << 2)) | n << 1)) << 1
},
n.deinterleave2 = function(e, n) {

    return (e = 65535 & ((e = 16711935 & ((e = 252645135 & ((e = 858993459 & ((e = e >>> n & 1431655765) | e >>> 1)) | e >>> 2)) | e >>> 4)) | e >>> 16)) << 16 >> 16
},
n.interleave3 = function(e, n, t) {

    return e = 1227133513 & ((e = 3272356035 & ((e = 251719695 & ((e = 4278190335 & ((e &= 1023) | e << 16)) | e << 8)) | e << 4)) | e << 2),
    (e |= (n = 1227133513 & ((n = 3272356035 & ((n = 251719695 & ((n = 4278190335 & ((n &= 1023) | n << 16)) | n << 8)) | n << 4)) | n << 2)) << 1) | (t = 1227133513 & ((t = 3272356035 & ((t = 251719695 & ((t = 4278190335 & ((t &= 1023) | t << 16)) | t << 8)) | t << 4)) | t << 2)) << 2
},
n.deinterleave3 = function(e, n) {

    return (e = 1023 & ((e = 4278190335 & ((e = 251719695 & ((e = 3272356035 & ((e = e >>> n & 1227133513) | e >>> 2)) | e >>> 4)) | e >>> 8)) | e >>> 16)) << 22 >> 22
},
n.nextCombination = function(e) {

    var n = e | e - 1;
    return n + 1 | (~n & -~n) - 1 >>> t(e) + 1
}
}
