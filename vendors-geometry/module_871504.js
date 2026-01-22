/**
 * Module: module_871504
 * Original ID: 871504
 */

(e, t, n) => {

    var o = n(553516),
    r = {

        distance3dSqaure: function(e, t) {

            var n = e.x - t.x,
            o = e.y - t.y,
            r = e.z - t.z;
            return n * n + o * o + r * r
        },
    distance3d: function(e, t) {

        var n = e.x - t.x,
        o = e.y - t.y,
        r = e.z - t.z;
        return Math.sqrt(n * n + o * o + r * r)
    },
distance2dSqaure: function(e, t) {

    var n = e.x - t.x,
    o = e.y - t.y;
    return n * n + o * o
},
distance2d: function(e, t) {

    var n = e.x - t.x,
    o = e.y - t.y;
    return Math.sqrt(n * n + o * o)
},
createFor3dVertices: function(e, t) {

    return t = t  ||  r.distance3d,
    new o(e, t, ["x", "y", "z"])
},
createFor2dVertices: function(e, t) {

    return t = t  ||  r.distance2d,
    new o(e, t, ["x", "y"])
}
};
e.exports = r
}
