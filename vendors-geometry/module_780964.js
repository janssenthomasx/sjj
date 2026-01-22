/**
 * Module: module_780964
 * Original ID: 780964
 */

e => {

    var t = function(e) {

        this.plane = null,
        this.front = null,
        this.back = null,
        this.polygons = [],
        e  &&  this.build(e)
    };
t.prototype = {

    clone: function() {

        var e = new t;
        return e.plane = this.plane  &&  this.plane.clone(),
        e.front = this.front  &&  this.front.clone(),
        e.back = this.back  &&  this.back.clone(),
        e.polygons = this.polygons.map((function(e) {

            return e.clone()
        })),
    e
},
invert: function() {

    for (var e = 0; e < this.polygons.length; e++) this.polygons[e].flip();
    this.plane.flip(),
    this.front  &&  this.front.invert(),
    this.back  &&  this.back.invert();
    var t = this.front;
    this.front = this.back,
    this.back = t
},
clipPolygons: function(e) {

    if (!this.plane) return e.slice();
    for (var t = [], n = [], o = 0; o < e.length; o++) this.plane.splitPolygon(e[o], t, n, t, n);
    return this.front  &&  (t = this.front.clipPolygons(t)),
    n = this.back ? this.back.clipPolygons(n) : [],
    t.concat(n)
},
clipTo: function(e) {

    this.polygons = e.clipPolygons(this.polygons),
    this.front  &&  this.front.clipTo(e),
    this.back  &&  this.back.clipTo(e)
},
allPolygons: function() {

    var e = this.polygons.slice();
    return this.front  &&  (e = e.concat(this.front.allPolygons())),
    this.back  &&  (e = e.concat(this.back.allPolygons())),
    e
},
build: function(e) {

    if (e.length) {

        this.plane  ||  (this.plane = e[0].plane.clone());
        for (var n = [], o = [], r = 0; r < e.length; r++) this.plane.splitPolygon(e[r], this.polygons, this.polygons, n, o);
        n.length  &&  (this.front  ||  (this.front = new t), this.front.build(n)),
        o.length  &&  (this.back  ||  (this.back = new t), this.back.build(o))
    }
}
},
e.exports = t
}
