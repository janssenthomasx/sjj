/**
 * Module: IL
 * Original ID: 9173
 * Exports: IL
 */

(e, t, i) => {

    "use strict";
    i(9120);
    var n = i(1636);
    i(2205).hp,
    i.g.__TYPEDARRAY_POOL  ||  (i.g.__TYPEDARRAY_POOL = {

        UINT8: n([32, 0]),
        UINT16: n([32, 0]),
        UINT32: n([32, 0]),
        BIGUINT64: n([32, 0]),
        INT8: n([32, 0]),
        INT16: n([32, 0]),
        INT32: n([32, 0]),
        BIGINT64: n([32, 0]),
        FLOAT: n([32, 0]),
        DOUBLE: n([32, 0]),
        DATA: n([32, 0]),
        UINT8C: n([32, 0]),
        BUFFER: n([32, 0])
    });
var s = i.g.__TYPEDARRAY_POOL;
s.UINT8C  ||  (s.UINT8C = n([32, 0])),
s.BIGUINT64  ||  (s.BIGUINT64 = n([32, 0])),
s.BIGINT64  ||  (s.BIGINT64 = n([32, 0])),
s.BUFFER  ||  (s.BUFFER = n([32, 0]));
var o = s.DATA,
r = s.BUFFER;
t.IL = function() {

    for (var e = 0; e < 32; ++e) s.UINT8[e].length = 0,
    s.UINT16[e].length = 0,
    s.UINT32[e].length = 0,
    s.INT8[e].length = 0,
    s.INT16[e].length = 0,
    s.INT32[e].length = 0,
    s.FLOAT[e].length = 0,
    s.DOUBLE[e].length = 0,
    s.BIGUINT64[e].length = 0,
    s.BIGINT64[e].length = 0,
    s.UINT8C[e].length = 0,
    o[e].length = 0,
    r[e].length = 0
}
}
