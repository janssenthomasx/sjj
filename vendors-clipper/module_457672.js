/**
 * Module: module_457672
 * Original ID: 457672
 */

(A, t, e) => {

    var r = e(954882),
    n = e(113904),
    i = e(207700),
    o = e(801509),
    a = e(697912);
    A.exports = function(A, t, e) {

        var g = A.constructor;
        switch (t) {

            case "[object ArrayBuffer]":
            return r(A);
            case "[object Boolean]":
            case "[object Date]":
            return new g(+A);
            case "[object DataView]":
            return n(A, e);
            case "[object Float32Array]":
            case "[object Float64Array]":
            case "[object Int8Array]":
            case "[object Int16Array]":
            case "[object Int32Array]":
            case "[object Uint8Array]":
            case "[object Uint8ClampedArray]":
            case "[object Uint16Array]":
            case "[object Uint32Array]":
            return a(A, e);
            case "[object Map]":
            case "[object Set]":
            return new g;
            case "[object Number]":
            case "[object String]":
            return new g(A);
            case "[object RegExp]":
            return i(A);
            case "[object Symbol]":
            return o(A)
        }
}
}
