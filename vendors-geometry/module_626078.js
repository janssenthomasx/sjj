/**
 * Module: module_626078
 * Original ID: 626078
 */

(e, t, n) => {

    var o = n(397938),
    r = n(739465),
    a = n(942674),
    i = {

        isTheSamePlane: function(e, t) {

            if (!r.isNormalSameDirection(e.normal, t.normal)) return !1;
            var n = e.normal.clone().multiplyScalar(-e.constant),
            o = t.normal.clone().multiplyScalar(-t.constant);
            return !!r.isPointEqual(n, o)
        },
    planeContainsLine: function(e, t, n) {

        var r = e.distanceToPoint(t),
        a = e.distanceToPoint(n);
        return r  <=  o.global.DISTANCE_TOLERENCE  &&  a  <=  o.global.DISTANCE_TOLERENCE
    },
lineSegmentIntersectPlane: function(e, t, n) {

    var o = t.clone().sub(e).normalize(),
    r = new THREE.Ray(e, o).intersectPlane(n);
    if (r  &&  a.isPointOnLineSegment(r, new THREE.Line3(e, t))) return r
},
lineIntersectPlane: function(e, t, n) {

    var o = t.clone().sub(e).normalize(),
    r = new THREE.Ray(e, o),
    a = r.intersectPlane(n);
    return a  ||  (o.negate(), a = (r = new THREE.Ray(e, o)).intersectPlane(n)),
    a
},
getProjected2DPath: function(e, t) {

    var n = [];
    if (!e  ||  !t  ||  !e.xRay) return n;
    var o = e.normal.clone().multiplyScalar(e.constant),
    r = e.xRay.clone().normalize(),
    a = e.normal.clone().normalize(),
    i = a.clone().cross(r).normalize();
    r = i.clone().cross(a).normalize();
    for (var s = new THREE.Vector3(0, 0, 0), c = new THREE.Ray(s, r), l = new THREE.Ray(s, i), d = new THREE.Ray(s, a), u = 0; u < t.length; u++) {

        var h = t[u].clone().add(o),
        f = c.directionDistance(h),
        g = l.directionDistance(h),
        p = d.directionDistance(h);
        h = new THREE.Vector3(f, g, p);
        n.push(h)
    }
return n
}
};
e.exports = i
}
