/**
 * Module: EPSILON
 * Original ID: UvYV
 * Exports: EPSILON, Orientation
 */

function(A, t, e) {

    "use strict";
    var g = 1e-12;
    t.EPSILON = g;
    var I = {

        CW: 1,
        CCW: -1,
        COLLINEAR: 0
    };
t.Orientation = I,
t.orient2d = function(A, t, e) {

    var i = (A.x - e.x) * (t.y - e.y) - (A.y - e.y) * (t.x - e.x);
    return i > -g  &&  i < g ? I.COLLINEAR : i > 0 ? I.CCW : I.CW
},
t.inScanArea = function(A, t, e, I) {

    return !((A.x - t.x) * (I.y - t.y) - (I.x - t.x) * (A.y - t.y)  >=  -g)  &&  !((A.x - e.x) * (I.y - e.y) - (I.x - e.x) * (A.y - e.y)  <=  g)
},
t.isAngleObtuse = function(A, t, e) {

    var g = t.x - A.x,
    I = t.y - A.y;
    return g * (e.x - A.x) + I * (e.y - A.y) < 0
}
}
