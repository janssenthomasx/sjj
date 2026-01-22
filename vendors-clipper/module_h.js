/**
 * Module: module_h
 * Original ID: h
 */

function(A, t, e, r, n) {

    t = CA(t),
    -1   == =  n  &&  (n = 4294967295);
    var i = sA(e),
    o = function(A) {

        return A
    };
if (0   == =  r) {

    var a = 32 - 8 * e;
    o = function(A) {

        return A << a >>> a
    }
}
var g = -1  !=  t.indexOf("unsigned");
bA(A, {

    name: t,
    fromWireType: o,
    toWireType: function(A, e) {

        if ("number"  !=  typeof e  &&  "boolean"  !=  typeof e) throw new TypeError('Cannot convert "' + bt(e) + '" to ' + this.name);
        if (e < r  ||  e > n) throw new TypeError('Passing a number "' + bt(e) + '" from JS side to C/C++ side to an argument of type "' + t + '", which is outside the valid range [' + r + ", " + n + "]!");
        return g ? e >>> 0 : 0 | e
    },
argPackAdvance: 8,
readValueFromPointer: Nt(t, i, 0  ! ==   r),
destructorFunction: null
})
}
