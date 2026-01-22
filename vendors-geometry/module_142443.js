/**
 * Module: module_142443
 * Original ID: 142443
 */

e => {

    var t = function(e, t, n) {

        3  ==  arguments.length ? (this.x = e, this.y = t, this.z = n) : "x" in e ? (this.x = e.x, this.y = e.y, this.z = e.z) : (this.x = e[0], this.y = e[1], this.z = e[2])
    };
t.prototype = {

    clone: function() {

        return new t(this.x, this.y, this.z)
    },
negated: function() {

    return new t(-this.x, -this.y, -this.z)
},
plus: function(e) {

    return new t(this.x + e.x, this.y + e.y, this.z + e.z)
},
minus: function(e) {

    return new t(this.x - e.x, this.y - e.y, this.z - e.z)
},
times: function(e) {

    return new t(this.x * e, this.y * e, this.z * e)
},
dividedBy: function(e) {

    return new t(this.x / e, this.y / e, this.z / e)
},
dot: function(e) {

    return this.x * e.x + this.y * e.y + this.z * e.z
},
lerp: function(e, t) {

    return this.plus(e.minus(this).times(t))
},
length: function() {

    return Math.sqrt(this.dot(this))
},
unit: function() {

    return this.dividedBy(this.length())
},
cross: function(e) {

    return new t(this.y * e.z - this.z * e.y, this.z * e.x - this.x * e.z, this.x * e.y - this.y * e.x)
}
},
e.exports = t
}
