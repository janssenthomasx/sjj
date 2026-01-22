/**
 * Module: module_623593
 * Original ID: 623593
 */

(e, t, n) => {

    "use strict";
    var r = n(54500),
    i = n(221288),
    o = n(429273).hp;
    n.g.__TYPEDARRAY_POOL  ||  (n.g.__TYPEDARRAY_POOL = {

        UINT8: i([32, 0]),
        UINT16: i([32, 0]),
        UINT32: i([32, 0]),
        BIGUINT64: i([32, 0]),
        INT8: i([32, 0]),
        INT16: i([32, 0]),
        INT32: i([32, 0]),
        BIGINT64: i([32, 0]),
        FLOAT: i([32, 0]),
        DOUBLE: i([32, 0]),
        DATA: i([32, 0]),
        UINT8C: i([32, 0]),
        BUFFER: i([32, 0])
    });
var a = "undefined"  !=  typeof Uint8ClampedArray,
u = "undefined"  !=  typeof BigUint64Array,
s = "undefined"  !=  typeof BigInt64Array,
l = n.g.__TYPEDARRAY_POOL;
l.UINT8C  ||  (l.UINT8C = i([32, 0])),
l.BIGUINT64  ||  (l.BIGUINT64 = i([32, 0])),
l.BIGINT64  ||  (l.BIGINT64 = i([32, 0])),
l.BUFFER  ||  (l.BUFFER = i([32, 0]));
var c = l.DATA,
f = l.BUFFER;

function d(e) {

    if (e) {

        var t = e.length  ||  e.byteLength,
        n = r.log2(t);
        c[n].push(e)
    }
}

function p(e) {

    e = r.nextPow2(e);
    var t = r.log2(e),
    n = c[t];
    return n.length > 0 ? n.pop() : new ArrayBuffer(e)
}

function h(e) {

    return new Uint8Array(p(e), 0, e)
}

function v(e) {

    return new Uint16Array(p(2 * e), 0, e)
}

function m(e) {

    return new Uint32Array(p(4 * e), 0, e)
}

function g(e) {

    return new Int8Array(p(e), 0, e)
}

function b(e) {

    return new Int16Array(p(2 * e), 0, e)
}

function y(e) {

    return new Int32Array(p(4 * e), 0, e)
}

function A(e) {

    return new Float32Array(p(4 * e), 0, e)
}

function _(e) {

    return new Float64Array(p(8 * e), 0, e)
}

function w(e) {

    return a ? new Uint8ClampedArray(p(e), 0, e) : h(e)
}

function x(e) {

    return u ? new BigUint64Array(p(8 * e), 0, e) : null
}

function E(e) {

    return s ? new BigInt64Array(p(8 * e), 0, e) : null
}

function S(e) {

    return new DataView(p(e), 0, e)
}

function O(e) {

    e = r.nextPow2(e);
    var t = r.log2(e),
    n = f[t];
    return n.length > 0 ? n.pop() : new o(e)
}
t.free = function(e) {

    if (o.isBuffer(e)) f[r.log2(e.length)].push(e);
    else {

        if ("[object ArrayBuffer]"  ! ==   Object.prototype.toString.call(e)  &&  (e = e.buffer), !e) return;
        var t = e.length  ||  e.byteLength,
        n = 0 | r.log2(t);
        c[n].push(e)
    }
},
t.freeUint8 = t.freeUint16 = t.freeUint32 = t.freeBigUint64 = t.freeInt8 = t.freeInt16 = t.freeInt32 = t.freeBigInt64 = t.freeFloat32 = t.freeFloat = t.freeFloat64 = t.freeDouble = t.freeUint8Clamped = t.freeDataView = function(e) {

    d(e.buffer)
},
t.freeArrayBuffer = d,
t.freeBuffer = function(e) {

    f[r.log2(e.length)].push(e)
},
t.malloc = function(e, t) {

    if (void 0   == =  t  ||  "arraybuffer"   == =  t) return p(e);
    switch (t) {

        case "uint8":
        return h(e);
        case "uint16":
        return v(e);
        case "uint32":
        return m(e);
        case "int8":
        return g(e);
        case "int16":
        return b(e);
        case "int32":
        return y(e);
        case "float":
        case "float32":
        return A(e);
        case "double":
        case "float64":
        return _(e);
        case "uint8_clamped":
        return w(e);
        case "bigint64":
        return E(e);
        case "biguint64":
        return x(e);
        case "buffer":
        return O(e);
        case "data":
        case "dataview":
        return S(e);
        default:
        return null
    }
return null
},
t.mallocArrayBuffer = p,
t.mallocUint8 = h,
t.mallocUint16 = v,
t.mallocUint32 = m,
t.mallocInt8 = g,
t.mallocInt16 = b,
t.mallocInt32 = y,
t.mallocFloat32 = t.mallocFloat = A,
t.mallocFloat64 = t.mallocDouble = _,
t.mallocUint8Clamped = w,
t.mallocBigUint64 = x,
t.mallocBigInt64 = E,
t.mallocDataView = S,
t.mallocBuffer = O,
t.clearCache = function() {

    for (var e = 0; e < 32; ++e) l.UINT8[e].length = 0,
    l.UINT16[e].length = 0,
    l.UINT32[e].length = 0,
    l.INT8[e].length = 0,
    l.INT16[e].length = 0,
    l.INT32[e].length = 0,
    l.FLOAT[e].length = 0,
    l.DOUBLE[e].length = 0,
    l.BIGUINT64[e].length = 0,
    l.BIGINT64[e].length = 0,
    l.UINT8C[e].length = 0,
    c[e].length = 0,
    f[e].length = 0
}
}
