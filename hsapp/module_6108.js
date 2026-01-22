/**
 * Module: module_6108
 * Original ID: 6108
 */

(e, t, i) => {

    var n = i(9350),
    s = i(4996),
    o = i(1560),
    r = i(5593),
    a = i(6796);
    e.exports = function(e, t, i) {

        var l = e.constructor;
        switch (t) {

            case "[object ArrayBuffer]":
            return n(e);
            case "[object Boolean]":
            case "[object Date]":
            return new l(+e);
            case "[object DataView]":
            return s(e, i);
            case "[object Float32Array]":
            case "[object Float64Array]":
            case "[object Int8Array]":
            case "[object Int16Array]":
            case "[object Int32Array]":
            case "[object Uint8Array]":
            case "[object Uint8ClampedArray]":
            case "[object Uint16Array]":
            case "[object Uint32Array]":
            return a(e, i);
            case "[object Map]":
            case "[object Set]":
            return new l;
            case "[object Number]":
            case "[object String]":
            return new l(e);
            case "[object RegExp]":
            return o(e);
            case "[object Symbol]":
            return r(e)
        }
}
}
