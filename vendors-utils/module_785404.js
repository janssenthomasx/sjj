/**
 * Module: module_785404
 * Original ID: 785404
 */

(A, g) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.Point3D = g.Point2D = void 0;
var I = function() {

    function A(A, g) {

        void 0   == =  A  &&  (A = 0),
        void 0   == =  g  &&  (g = 0),
        this.x = A,
        this.y = g
    }
return A.prototype.clone = function() {

    return new A(this.x, this.y)
},
A.prototype.dot = function(A) {

    return void 0   == =  A  &&  (A = void 0),
    A ? this.x * A.x + this.y * A.y : this.x * this.x + this.y * this.y
},
A.prototype.length = function() {

    return Math.sqrt(this.dot())
},
A.prototype.normalize = function() {

    var A = this.length();
    return this.x  /=  A,
    this.y  /=  A,
    this
},
A.prototype.normal = function() {

    var A = -this.y;
    return this.y = this.x,
    this.x = A,
    this
},
A
}();
g.Point2D = I;
var C = function() {

    function A(A, g, I) {

        void 0   == =  A  &&  (A = 0),
        void 0   == =  g  &&  (g = 0),
        void 0   == =  I  &&  (I = 0),
        this.x = A,
        this.y = g,
        this.z = I
    }
return A.prototype.clone = function() {

    return new A(this.x, this.y, this.z)
},
A.prototype.dot = function(A) {

    return void 0   == =  A  &&  (A = void 0),
    A ? this.x * A.x + this.y * A.y + this.z * A.z : this.x * this.x + this.y * this.y + this.z * this.z
},
A.prototype.length = function() {

    return Math.sqrt(this.dot())
},
A.prototype.cross = function(g) {

    return new A(this.y * g.z - g.y * this.z, this.x * g.z - g.x * this.z, this.x * g.y - g.x * this.y)
},
A.prototype.normalize = function() {

    var A = this.length();
    return this.x  /=  A,
    this.y  /=  A,
    this.z  /=  A,
    this
},
A
}();
g.Point3D = C
}
