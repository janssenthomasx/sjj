/**
 * Module: module_423250
 * Original ID: 423250
 */

(e, t, n) => {

    var o = n(142443),
    r = function(e, t, n) {

        this.pos = new o(e),
        this.normal = new o(t),
        this.uv = new o(n)
    };
r.prototype = {

    clone: function() {

        return new r(this.pos.clone(), this.normal.clone(), this.uv.clone())
    },
flip: function() {

    this.normal = this.normal.negated()
},
interpolate: function(e, t) {

    return new r(this.pos.lerp(e.pos, t), this.normal.lerp(e.normal, t), this.uv.lerp(e.uv, t))
}
},
e.exports = r
}
