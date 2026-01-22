/**
 * Module: EPSILON
 * Original ID: 416516
 * Exports: EPSILON
 */

e => {

    var t = function(e, t) {

        this.normal = e,
        this.w = t
    };
t.EPSILON = 1e-5,
t.fromPoints = function(e, n, o) {

    var r = n.minus(e).cross(o.minus(e)).unit();
    return new t(r, r.dot(e))
},
t.prototype = {

    clone: function() {

        return new t(this.normal.clone(), this.w)
    },
flip: function() {

    this.normal = this.normal.negated(),
    this.w = -this.w
},
splitPolygon: function(e, o, r, a, i) {

    for (var s = 0, c = [], l = 0; l < e.vertices.length; l++) {

        var d = (b = this.normal.dot(e.vertices[l].pos) - this.w) < -t.EPSILON ? 2 : b > t.EPSILON ? 1 : 0;
        s |= d,
        c.push(d)
    }
switch (s) {

    case 0:
    (this.normal.dot(e.plane.normal) > 0 ? o : r).push(e);
    break;
    case 1:
    a.push(e);
    break;
    case 2:
    i.push(e);
    break;
    case 3:
    var u = [],
    h = [];
    for (l = 0; l < e.vertices.length; l++) {

        var f = (l + 1) % e.vertices.length,
        g = c[l],
        p = c[f],
        y = e.vertices[l],
        m = e.vertices[f];
        if (2  !=  g  &&  u.push(y), 1  !=  g  &&  h.push(2  !=  g ? y.clone() : y), 3  ==  (g | p)) {

            var b = (this.w - this.normal.dot(y.pos)) / this.normal.dot(m.pos.minus(y.pos)),
            v = y.interpolate(m, b);
            u.push(v),
            h.push(v.clone())
        }
}
u.length  >=  3  &&  a.push(new n(u, e.shared, e.material)),
h.length  >=  3  &&  i.push(new n(h, e.shared, e.material))
}
}
};
var n = function(e, n, o) {

    this.vertices = e,
    this.shared = n,
    this.plane = t.fromPoints(e[0].pos, e[1].pos, e[2].pos),
    this.tag = THREE.Math.generateUUID(),
    this.material = o
};
n.prototype = {

    clone: function() {

        var e = this.vertices.map((function(e) {

            return e.clone()
        }));
    return new n(e, this.shared, this.material)
},
flip: function() {

    this.vertices.reverse().map((function(e) {

        e.flip()
    })),
this.plane.flip()
}
},
e.exports = n
}
