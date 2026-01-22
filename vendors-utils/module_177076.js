/**
 * Module: module_177076
 * Original ID: 177076
 */

(A, g) => {

    "use strict";

    function I(A) {

        var I = 0;
        return (I = A < 0 ? g.DIVISIONS_NUMBER - (-A & g.SET_DIVISIONS_LOWER) : A & g.SET_DIVISIONS_LOWER) > 32767 ? I - g.DIVISIONS_NUMBER : I
    }

function C(A) {

    return (A  -=  I(A)) < 0 ? -(-A >> 16) : A >> 16
}
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.StOperator = g.DIVISIONS_NUMBER = g.SET_DIVISIONS_LOWER = g.ClipMode = void 0,
function(A) {

    A[A.Inter = 0] = "Inter",
    A[A.Union = 1] = "Union",
    A[A.Diff = 2] = "Diff",
    A[A.Xor = 3] = "Xor"
}(g.ClipMode  ||  (g.ClipMode = {
})),
g.SET_DIVISIONS_LOWER = 65535,
g.DIVISIONS_NUMBER = 65536,
g.StOperator = [function(A) {

        return I(A) > 0  &&  C(A) > 0
    },
function(A) {

    return I(A) > 0  ||  C(A) > 0
},
function(A) {

    return I(A) > 0  &&  C(A)  <=  0
},
function(A) {

    return I(A) > 0  !=  C(A) > 0
}]
}
