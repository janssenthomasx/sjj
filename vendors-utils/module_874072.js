/**
 * Module: module_874072
 * Original ID: 874072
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
g.Ellipse = void 0;
var B = I(748175),
t = I(785404),
i = I(815362),
Q = function(A) {

    function g(g, I, C, e, B, i, Q, E) {

        void 0   == =  E  &&  (E = -1);
        var o = A.call(this, g, I, E)  ||  this;
        return o.a = C,
        o.b = e,
        o.center = new t.Point2D(i.x, i.y),
        o.rotate = B,
        o.beta = Q,
        o
    }
return e(g, A),
Object.defineProperty(g.prototype, "type", {

    get: function() {

        return B.Curve2dType.ellipse
    },
enumerable: !1,
configurable: !0
}),
g.prototype.rev = function() {

    var A = this.end;
    return this.end = this.start,
    this.start = A,
    this.beta = -this.beta,
    this
},
g.prototype.toRev = function() {

    return new g(this.end.clone(), this.start.clone(), this.a, this.b, this.rotate, this.center.clone(), -this.beta, this.id)
},
g.toMathCurve = function(A) {

    var g = new i.Coordinate2(A.center, {

        x: Math.cos(A.beta),
        y: Math.sin(A.beta)
    }),
I = Math.atan2(A.start.y - A.center.y, A.end.x - A.center.x);
return new i.Arc2d(g, A.a, A.b, A.beta  >=  0, [I, I + A.beta])
},
g.prototype.toMathCurve = function() {

    var A = new i.Coordinate2(this.center, {

        x: Math.cos(this.beta),
        y: Math.sin(this.beta)
    }),
g = Math.atan2(this.start.y - this.center.y, this.end.x - this.center.x);
return new i.Arc2d(A, this.a, this.b, this.beta  >=  0, [g, g + this.beta])
},
g.prototype.toBuffer = function(A, g, I, C, e) {

    var B = this._toBuffer(this.type, A, g, I, C, e);
    g[B++] = this.a,
    g[B++] = this.b,
    g[B++] = this.rotate,
    g[B++] = this.center.x,
    g[B++] = this.center.y,
    g[B++] = this.beta
},
g.prototype.updateBox2d = function(A) {
},
g
}(B.Curve2d);
g.Ellipse = Q
}
