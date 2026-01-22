/**
 * Module: module_j
 * Original ID: j
 */

function(A, t, e, r) {

    var n = sA(e);

    function i() {
    }
t = CA(t),
i.values = {
},
bA(A, {

    name: t,
    constructor: i,
    fromWireType: function(A) {

        return this.constructor.values[A]
    },
toWireType: function(A, t) {

    return t.value
},
argPackAdvance: 8,
readValueFromPointer: Dt(t, n, r),
destructorFunction: null
}),
OA(t, i)
}
