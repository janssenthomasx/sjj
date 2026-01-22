/**
 * Module: module_241352
 * Original ID: 241352
 */

function(A, g, I) {

    "use strict";
    var C,
    e = this  &&  this.__extends  ||  (C = function(A, g) {

        return C = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(A, g) {

        A.__proto__ = g
    }  ||  function(A, g) {

    for (var I in g) g.hasOwnProperty(I)  &&  (A[I] = g[I])
}, C(A, g)
}, function(A, g) {

function I() {

    this.constructor = A
}
C(A, g), A.prototype = null   == =  g ? Object.create(g) : (I.prototype = g.prototype, new I)
});
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.Bezier2d3 = void 0;
var B = I(748175),
t = I(785404),
i = I(815362),
Q = function(A) {

    function g(g, I, C, e) {

        void 0   == =  e  &&  (e = -1);
        var B = A.call(this, g, I, e)  ||  this;
        return B.p = new t.Point2D(C.x, C.y),
        B
    }
return e(g, A),
Object.defineProperty(g.prototype, "type", {

    get: function() {

        return B.Curve2dType.bezier2d3
    },
enumerable: !1,
configurable: !0
}),
g.prototype.rev = function() {

    var A = this.end;
    return this.end = this.start,
    this.start = A,
    this
},
g.prototype.toRev = function() {

    return new g(this.end.clone(), this.start.clone(), this.p.clone(), this.id)
},
g.toMathCurve = function(A) {

    return i.NurbsCurve2d.makeBezier([A.p])
},
g.prototype.toMathCurve = function() {

    return i.NurbsCurve2d.makeBezier([this.p])
},
g.prototype.toBuffer = function(A, g, I, C, e) {

    var B = this._toBuffer(this.type, A, g, I, C, e);
    g[B++] = this.p.x,
    g[B++] = this.p.y
},
g.prototype.updateBox2d = function(A) {

    A.min.x = Math.min(A.min.x, this.start.x, this.end.x, this.p.x),
    A.min.y = Math.min(A.min.y, this.start.y, this.end.y, this.p.y),
    A.max.x = Math.max(A.max.x, this.start.x, this.end.x, this.p.x),
    A.max.y = Math.max(A.max.y, this.start.y, this.end.y, this.p.y)
},
g
}(B.Curve2d);
g.Bezier2d3 = Q
}
