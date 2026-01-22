/**
 * Module: module_u
 * Original ID: u
 */

function(e, t, r) {

    r = J(r),
    he(e, {

        name: t = ee(t),
        fromWireType: function(e) {

            return e
        },
    toWireType: function(e, t) {

        if ("number"  !=  typeof t  &&  "boolean"  !=  typeof t) throw new TypeError('Cannot convert "' + ct(t) + '" to ' + this.name);
        return t
    },
argPackAdvance: 8,
readValueFromPointer: function(e, t) {

    switch (t) {

        case 2:
        return function(e) {

            return this.fromWireType(A[e >> 2])
        };
    case 3:
    return function(e) {

        return this.fromWireType(D[e >> 3])
    };
default:
throw new TypeError("Unknown float type: " + e)
}
}(t, r),
destructorFunction: null
})
}
