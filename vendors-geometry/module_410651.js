/**
 * Module: module_410651
 * Original ID: 410651
 */

(e, t, n) => {

    var o = n(739465),
    r = {

        worldToPlaneLocalMatrix: function(e) {

            var t = e.normal.clone().multiplyScalar(-e.constant),
            n = r._getPlaneAxes(e),
            o = n.xAxis,
            a = n.yAxis,
            i = n.zAxis;
            return r.worldToLocalMatrix(t, o, a, i)
        },
    getTranformMatrix: function(e, t) {

        function n(e) {

            let t = e[0],
            n = e[1],
            o = e[2] ? e[2] : new THREE.Vector3,
            r = (new THREE.Vector3).crossVectors(t, n),
            a = new THREE.Matrix4;
            return a.set(o.x, o.y, o.z, 1, t.x, t.y, t.z, 0, n.x, n.y, n.z, 0, r.x, r.y, r.z, 0),
            a.transpose(),
            a
        }
    let o = n(e),
    r = n(t);
    return (new THREE.Matrix4).multiplyMatrices(r, (new THREE.Matrix4).getInverse(o))
},
worldToLocalMatrix: function(e, t, n, o) {

    var a = r.alignCoordinateSystemMatrix(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), e, t, n, o);
    return (new THREE.Matrix4).getInverse(a)
},
localToWorldMatrix: function(e, t, n, o) {

    return r.alignCoordinateSystemMatrix(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), e, t, n, o)
},
alignCoordinateSystemMatrix: function(e, t, n, o, r, a, i, s) {

    var c = (new THREE.Matrix4).makeBasis(t, n, o),
    l = (new THREE.Matrix4).makeBasis(a, i, s),
    d = (new THREE.Matrix4).getInverse(c);
    l.multiply(d);
    var u = r.clone().sub(e),
    h = (new THREE.Matrix4).makeTranslation(u.x, u.y, u.x);
    return h.multiply(l),
    h
},
_getPlaneAxes: function(e) {

    var t,
    n,
    r = e.normal.clone();
    return e.xRay ? (t = e.xRay.clone().normalize(), n = r.clone().cross(t)) : (t = new THREE.Vector3(1, 0, 0), o.isNormalParallel(r, t)  &&  (t = new THREE.Vector3(0, 1, 0)), t = (n = r.clone().cross(t)).clone().cross(r)),
    {

        xAxis: t,
        yAxis: n,
        zAxis: r
    }
}
};
e.exports = r
}
