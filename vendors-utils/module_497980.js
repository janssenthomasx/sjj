/**
 * Module: module_497980
 * Original ID: 497980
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
g.Arc2d = void 0;
var B = I(748175),
t = I(785404),
i = I(815362),
Q = function(A) {

    function g(g, I, C, e, B, i) {

        void 0   == =  i  &&  (i = -1);
        var Q = A.call(this, g, I, i)  ||  this;
        return Q.r = C,
        Q.center = new t.Point2D(B.x, B.y),
        Q.beta = e,
        Q
    }
return e(g, A),
Object.defineProperty(g.prototype, "type", {

    get: function() {

        return B.Curve2dType.arc
    },
enumerable: !1,
configurable: !0
}),
g.toMathCurve = function(A) {

    var g = Math.atan2(A.start.y - A.center.y, A.start.x - A.center.x);
    return i.Arc2d.makeArcByStartEndAngles(A.center, A.r, g, g + A.beta, A.beta > 0)
},
g.prototype.toMathCurve = function() {

    var A = Math.atan2(this.start.y - this.center.y, this.start.x - this.center.x);
    return i.Arc2d.makeArcByStartEndAngles(this.center, this.r, A, A + this.beta, this.beta > 0)
},
g.prototype.rev = function() {

    var A = this.end;
    return this.end = this.start,
    this.start = A,
    this.beta = -this.beta,
    this
},
g.prototype.toRev = function() {

    return new g(this.end.clone(), this.start.clone(), this.r, -this.beta, this.center.clone(), this.id)
},
g.prototype.toBuffer = function(A, g, I, C, e) {

    var B = this._toBuffer(this.type, A, g, I, C, e);
    g[B++] = this.r,
    g[B++] = this.center.x,
    g[B++] = this.center.y,
    g[B++] = this.beta
},
g.prototype.inside = function(A) {

    var g = this.start.x - this.center.x,
    I = this.start.y - this.center.y,
    C = A.x - this.center.x,
    e = A.y - this.center.y,
    B = Math.atan2(g * e - C * I, g * C + I * e);
    return B < 0 ? this.beta < 0 ? B > this.beta : B < this.beta - 2 * Math.PI : this.beta > 0 ? B < this.beta : B > this.beta + 2 * Math.PI
},
g.prototype.updateBox2d = function(A) {

    for (var g = [this.start, this.end, {

            x: this.center.x - this.r,
            y: this.center.y
        }, {

        x: this.center.x + this.r,
        y: this.center.y
    }, {

    x: this.center.x,
    y: this.center.y + this.r
}, {

x: this.center.x,
y: this.center.y - this.r
}], I = 0; I < g.length; ++I) I > 1  &&  !this.inside(g[I])  ||  (A.min.x = Math.min(g[I].x, A.min.x), A.min.y = Math.min(g[I].y, A.min.y), A.max.x = Math.max(g[I].x, A.max.x), A.max.y = Math.max(g[I].y, A.max.y))
},
g
}(B.Curve2d);
g.Arc2d = Q
}
