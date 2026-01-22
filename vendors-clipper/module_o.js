/**
 * Module: module_o
 * Original ID: o
 */

function(A, t, e) {

    var r = sA(e);
    bA(A, {

        name: t = CA(t),
        fromWireType: function(A) {

            return A
        },
    toWireType: function(A, t) {

        if ("number"  !=  typeof t  &&  "boolean"  !=  typeof t) throw new TypeError('Cannot convert "' + bt(t) + '" to ' + this.name);
        return t
    },
argPackAdvance: 8,
readValueFromPointer: kt(t, r),
destructorFunction: null
})
}
