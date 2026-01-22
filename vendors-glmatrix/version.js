/**
 * Module: VERSION
 * Original ID: Kbyk
 * Exports: VERSION, PointError, Point, Triangle, SweepContext
 */

function(A, t, e) {

    "use strict";
    (function(A) {

        var g = A.poly2tri;
        t.noConflict = function() {

            return A.poly2tri = g, t
        }, t.VERSION = e("CV/o").version, t.PointError = e("D/ms"), t.Point = e("1MPn"), t.Triangle = e("nQ3c"), t.SweepContext = e("K2r1");
    var I = e("yhVm");
    t.triangulate = I.triangulate, t.sweep = {

        Triangulate: I.triangulate
    }
}).call(this, e("fRV1"))
}
