/**
 * Module: module_413848
 * Original ID: 413848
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
g.Line2d = void 0;
var B = I(748175),
t = I(815362),
i = function(A) {

    function g(g, I, C) {

        return void 0   == =  C  &&  (C = -1),
        A.call(this, g, I, C)  ||  this
    }
return e(g, A),
Object.defineProperty(g.prototype, "type", {

    get: function() {

        return B.Curve2dType.line
    },
enumerable: !1,
configurable: !0
}),
g.prototype.toRev = function() {

    return new g(this.end.clone(), this.start.clone(), this.id)
},
g.toMathCurve = function(A) {

    return new t.Line2d(A.start, A.end)
},
g.prototype.toMathCurve = function() {

    return new t.Line2d(this.start, this.end)
},
g.prototype.rev = function() {

    var A = this.end;
    return this.end = this.start,
    this.start = A,
    this
},
g.prototype.toBuffer = function(A, g, I, C, e) {

    this._toBuffer(this.type, A, g, I, C, e)
},
g.prototype.updateBox2d = function(A) {

    A.min.x > this.start.x  &&  (A.min.x = this.start.x),
    A.min.x > this.end.x  &&  (A.min.x = this.end.x),
    A.max.x < this.start.x  &&  (A.max.x = this.start.x),
    A.max.x < this.end.x  &&  (A.max.x = this.end.x),
    A.min.y > this.start.y  &&  (A.min.y = this.start.y),
    A.min.y > this.end.y  &&  (A.min.y = this.end.y),
    A.max.y < this.start.y  &&  (A.max.y = this.start.y),
    A.max.y < this.end.y  &&  (A.max.y = this.end.y)
},
g
}(B.Curve2d);
g.Line2d = i
}
