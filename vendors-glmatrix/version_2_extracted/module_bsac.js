/**
 * Module: module_BsaC
 * Original ID: BsaC
 */

function(A, t, e) {

    "use strict";

    function g(A) {

        return "(" + A.x + ";
        " + A.y + ")"
    }
A.exports = {

    toString: function(A) {

        var t = A.toString();
        return "[object Object]"   == =  t ? g(A) : t
    },
toStringBase: g,
compare: function(A, t) {

    return A.y   == =  t.y ? A.x - t.x : A.y - t.y
},
equals: function(A, t) {

    return A.x   == =  t.x  &&  A.y   == =  t.y
}
}
}
