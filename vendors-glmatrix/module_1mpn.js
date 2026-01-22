/**
 * Module: module_1MPn
 * Original ID: 1MPn
 */

function(A, t, e) {

    "use strict";
    var g = e("BsaC"),
    I = function(A, t) {

        this.x = +A  ||  0,
        this.y = +t  ||  0,
        this._p2t_edge_list = null
    };
I.prototype.toString = function() {

    return g.toStringBase(this)
},
I.prototype.toJSON = function() {

    return {

        x: this.x,
        y: this.y
    }
},
I.prototype.clone = function() {

    return new I(this.x, this.y)
},
I.prototype.set_zero = function() {

    return this.x = 0,
    this.y = 0,
    this
},
I.prototype.set = function(A, t) {

    return this.x = +A  ||  0,
    this.y = +t  ||  0,
    this
},
I.prototype.negate = function() {

    return this.x = -this.x,
    this.y = -this.y,
    this
},
I.prototype.add = function(A) {

    return this.x  +=  A.x,
    this.y  +=  A.y,
    this
},
I.prototype.sub = function(A) {

    return this.x  -=  A.x,
    this.y  -=  A.y,
    this
},
I.prototype.mul = function(A) {

    return this.x  *=  A,
    this.y  *=  A,
    this
},
I.prototype.length = function() {

    return Math.sqrt(this.x * this.x + this.y * this.y)
},
I.prototype.normalize = function() {

    var A = this.length();
    return this.x  /=  A,
    this.y  /=  A,
    A
},
I.prototype.equals = function(A) {

    return this.x   == =  A.x  &&  this.y   == =  A.y
},
I.negate = function(A) {

    return new I(-A.x, -A.y)
},
I.add = function(A, t) {

    return new I(A.x + t.x, A.y + t.y)
},
I.sub = function(A, t) {

    return new I(A.x - t.x, A.y - t.y)
},
I.mul = function(A, t) {

    return new I(A * t.x, A * t.y)
},
I.cross = function(A, t) {

    return "number"  ==  typeof A ? "number"  ==  typeof t ? A * t : new I(-A * t.y, A * t.x) : "number"  ==  typeof t ? new I(t * A.y, -t * A.x) : A.x * t.y - A.y * t.x
},
I.toString = g.toString,
I.compare = g.compare,
I.cmp = g.compare,
I.equals = g.equals,
I.dot = function(A, t) {

    return A.x * t.x + A.y * t.y
},
A.exports = I
}
