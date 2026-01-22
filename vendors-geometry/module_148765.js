/**
 * Module: module_148765
 * Original ID: 148765
 */

(e, t, n) => {

    const o = n(177620);
    var r = {

        subtract: function(e, t) {

            var n = o.fromMesh(e),
            r = o.fromMesh(t);
            return o.toMesh(n.subtract(r))
        },
    union: function(e, t) {

        var n = o.fromMesh(e),
        r = o.fromMesh(t);
        return o.toMesh(n.union(r))
    },
intersect: function(e, t) {

    var n = o.fromMesh(e),
    r = o.fromMesh(t);
    return o.toMesh(n.intersect(r))
},
inverse: function(e) {

    var t = o.fromMesh(e);
    return o.toMesh(t)
},
subtrctByMeshes: function(e, t) {

    var n = o.fromMesh(e);
    return t.forEach((e => {

        if (n.polygons.length > 0) {

            var t = o.fromMesh(e);
            n = n.subtract(t)
        }
})),
o.toMesh(n)
},
subtrctByCSGs: function(e, t) {

    var n = o.fromMesh(e);
    return t.forEach((e => {

        n.polygons.length > 0  &&  (n = n.subtract(e))
    })),
o.toMesh(n)
},
subtrctByPolygons: function(e, t) {

    var n = o.fromGeometry(e);
    if (n.polygons.length > 0) {

        var r = o.fromPolygonPoints(t);
        n = n.subtract(r)
    }
return o.toGeometry(n)
},
toCsg: function(e) {

    return o.fromMesh(e)
},
InitCSGFromMeshData: function(e) {

    return o.setFromMeshData(e)
}
};
e.exports = r
}
