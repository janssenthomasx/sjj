/**
 * Module: module_class
 * Original ID: class
 */

function(A) {

    var t,
    e = "";
    for (t = 0; t < A.parts.length; t++) e  +=  A.parts[t] instanceof Array ? i(A.parts[t][0]) + "-" + i(A.parts[t][1]) : i(A.parts[t]);
    return "[" + (A.inverted ? "^" : "") + e + "]"
}
