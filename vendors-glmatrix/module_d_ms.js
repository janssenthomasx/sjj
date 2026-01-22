/**
 * Module: module_D_ms
 * Original ID: D/ms
 */

function(A, t, e) {

    "use strict";
    var g = e("BsaC"),
    I = function(A, t) {

        this.name = "PointError",
        this.points = t = t  ||  [],
        this.message = A  ||  "Invalid Points!";
        for (var e = 0; e < t.length; e++) this.message  +=  " " + g.toString(t[e])
    };
(I.prototype = new Error).constructor = I,
A.exports = I
}
