/**
 * Module: module_748175
 * Original ID: 748175
 */

(A, g, I) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.Curve2d = g.Curve2dType = void 0;
var C = I(785404);
! function(A) {

    A[A.line = 0] = "line",
    A[A.arc = 1] = "arc",
    A[A.ellipse = 2] = "ellipse",
    A[A.bezier2d3 = 3] = "bezier2d3",
    A[A.hyperbola = 4] = "hyperbola",
    A[A.any = 5] = "any"
}(g.Curve2dType  ||  (g.Curve2dType = {
}));
var e = function() {

    function A(A, g, I) {

        void 0   == =  I  &&  (I = -1),
        this.start = A ? new C.Point2D(A.x, A.y) : new C.Point2D,
        this.end = g ? new C.Point2D(g.x, g.y) : new C.Point2D,
        this.id = I
    }
return A.prototype._toBuffer = function(A, g, I, C, e, B) {

    g[B * C] = A,
    g[B * C + 1] = this.id;
    var t = B * e + 1;
    return I[t++] = this.start.x,
    I[t++] = this.start.y,
    I[t++] = this.end.x,
    I[t++] = this.end.y,
    t
},
A.curveSizeWasm = 0,
A
}();
g.Curve2d = e
}
