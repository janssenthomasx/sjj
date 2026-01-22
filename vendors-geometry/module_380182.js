/**
 * Module: module_380182
 * Original ID: 380182
 */

(e, t, n) => {

    const o = n(177620);
    var r = {

        subtract: function(e, t) {

            var n = o.fromT3DMeshNode(e),
            r = o.fromT3DMeshNode(t);
            return o.toT3DMeshNode(n.subtract(r))
        },
    union: function(e, t) {

        var n = o.fromT3DMeshNode(e),
        r = o.fromT3DMeshNode(t);
        return o.toT3DMeshNode(n.union(r))
    },
intersect: function(e, t) {

    var n = o.fromT3DMeshNode(e),
    r = o.fromT3DMeshNode(t);
    return o.toT3DMeshNode(n.intersect(r))
},
inverse: function(e) {

    var t = o.fromT3DMeshNode(e);
    return o.toT3DMeshNode(t)
},
subtrctByMeshes: function(e, t) {

    var n = o.fromT3DMeshNode(e);
    return t.forEach((e => {

        if (n.polygons.length > 0) {

            var t = o.fromT3DMeshNode(e);
            n = n.subtract(t)
        }
})),
o.toT3DMeshNode(n)
},
subtrctByCSGs: function(e, t) {

    var n = o.fromT3DMeshNode(e);
    return t.forEach((e => {

        n.polygons.length > 0  &&  (n = n.subtract(e))
    })),
o.toT3DMeshNode(n)
},
subtrctByPolygons: function(e, t) {

    var n = o.fromT3DMesh(e);
    if (n.polygons.length > 0) {

        var r = o.fromPolygonPoints(t);
        n = n.subtract(r)
    }
return o.toT3DMesh(n)
},
toCsg: function(e) {

    return o.fromT3DMeshNode(e)
}
};
e.exports = r
}
