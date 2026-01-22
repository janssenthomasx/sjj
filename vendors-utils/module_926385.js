/**
 * Module: module_926385
 * Original ID: 926385
 */

(A, g, I) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.Box2d = void 0;
var C = I(785404),
e = function() {

    function A() {

        this.min = new C.Point2D(1 / 0, 1 / 0),
        this.max = new C.Point2D(-1 / 0, -1 / 0)
    }
return A.prototype.union = function(A) {

    this.min.x > A.min.x  &&  (this.min.x = A.min.x),
    this.min.y > A.min.y  &&  (this.min.y = A.min.y),
    this.max.x < A.max.x  &&  (this.max.x = A.max.x),
    this.max.y < A.max.y  &&  (this.max.y = A.max.y)
},
A.prototype.update = function(A) {

    if (Array.isArray(A))
    for (var g = 0; g < A.length; ++g) this.min.x > A[g].x  &&  (this.min.x = A[g].x),
    this.min.y > A[g].y  &&  (this.min.y = A[g].y),
    this.max.x < A[g].x  &&  (this.max.x = A[g].x),
    this.max.y < A[g].y  &&  (this.max.y = A[g].y);
    else this.min.x > A.x  &&  (this.min.x = A.x),
    this.min.y > A.y  &&  (this.min.y = A.y),
    this.max.x < A.x  &&  (this.max.x = A.x),
    this.max.y < A.y  &&  (this.max.y = A.y)
},
A.prototype.toArray = function() {

    return [{

            x: this.min.x,
            y: this.min.y
        },
    {

        x: this.max.x,
        y: this.min.y
    },
{

    x: this.max.x,
    y: this.max.y
},
{

    x: this.min.x,
    y: this.max.y
}]
},
A
}();
g.Box2d = e
}
