/**
 * Module: module_739465
 * Original ID: 739465
 */

(e, t, n) => {

    var o = n(397938),
    r = n(382490),
    a = {

        toTHREEVector3: function(e) {

            var t = 0;
            return void 0  ! ==   e.z  &&  (t = e.z),
            new THREE.Vector3(e.x, e.y, t)
        },
    toTHREEVector3ByTwoPoints: function(e, t) {

        var n = a.toTHREEVector3(e),
        o = a.toTHREEVector3(t);
        return o.sub(n),
        o
    },
isPointEqual: function(e, t, n) {

    if (!e  ||  !t) return !1;
    var r = o.global.DISTANCE_SQ_TOLERENCE;
    return n  &&  (r = n * n),
    e.distanceToSquared(t) < r
},
isParallel: function(e, t, n) {

    var o = e.clone().normalize(),
    r = t.clone().normalize();
    return a.isNormalParallel(o, r, n)
},
isNormalParallel: function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    a = e.dot(t);
    return Math.abs(1 - Math.abs(a))  <=  r
},
isPerpendicular: function(e, t, n) {

    var o = e.clone().normalize(),
    r = t.clone().normalize();
    return a.isNormalPerpendicular(o, r, n)
},
isNormalPerpendicular: function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    a = e.dot(t);
    return Math.abs(a)  <=  r
},
isSameDirection: function(e, t, n) {

    var o = e.clone().normalize(),
    r = t.clone().normalize();
    return a.isNormalSameDirection(o, r, n)
},
isNormalSameDirection: function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    a = e.dot(t);
    return a  >=  0  &&  Math.abs(1 - a)  <=  r
},
isOpposite: function(e, t, n) {

    var o = e.clone().normalize(),
    r = t.clone().normalize();
    return a.isNormalOpposite(o, r, n)
},
adjustNormal: function(e, t) {

    var n = e.clone();
    return n.dot(t) < 0  &&  n.negate(),
    n
},
isNormalOpposite: function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE,
    a = e.dot(t);
    return Math.abs(1 + a)  <=  r
},
getPerpendicularVector: function(e, t) {

    var n = e.clone().normalize(),
    o = t;
    return o  ||  (o = a._createReferenceNormal(n)),
    (new THREE.Vector3).crossVectors(o, n)
},
isOnLeft: function(e, t, n) {

    var o = e.clone().normalize(),
    i = t.clone().normalize(),
    s = n;
    s  ||  (s = a._createReferenceNormal(i));
    var c = i.clone().cross(o),
    l = c.lengthSq();
    return !(!r.larger(l, 0)  ||  !a.isSameDirection(c, s))
},
isOnRight: function(e, t, n) {

    return !a.isOnLeft(e, t, n)  &&  !a.isParallel(e, t)
},
sortLeftToRight: function(e, t, n) {

    var o = t.clone().normalize(),
    i = n;
    i  ||  (i = a._createReferenceNormal(o));
    var s = e.map((function(e) {

        var t = e.clone().normalize();
        return t.source = e, t
    }));
return s.forEach((function(e) {

    var t = o.clone().cross(e),
    n = t.lengthSq(),
    s = o.dot(e);
    (!r.isZero(n)  &&  !a.isSameDirection(t, i)  ||  a.isNormalOpposite(e, o))  &&  (s = 2 - s), e.dot = s
})),
s.sort((function(e, t) {

    return e.dot < t.dot ? -1 : e.dot > t.dot ? 1 : 0
})),
s.map((function(e) {

    return e.source
}))
},
_createReferenceNormal: function(e) {

    var t = new THREE.Vector3(0, 0, 1);
    return a.isNormalParallel(e, t)  &&  (t = new THREE.Vector3(0, 1, 0)),
    t
},
angleTo: function(e, t, n) {

    var o = new THREE.Vector3;
    o.crossVectors(e, t);
    var r = e.angleTo(t);
    return o.dot(n) < 0  &&  (r = 2 * Math.PI - r),
    r
},
getUnitVector3: function(e) {

    switch (e) {

        case "z":
        return new THREE.Vector3(0, 0, 1);
        case "y":
        return new THREE.Vector3(0, 1, 0);
        case "x":
        return new THREE.Vector3(1, 0, 0);
        case "-x":
        return new THREE.Vector3(-1, 0, 0);
        case "-y":
        return new THREE.Vector3(0, -1, 0);
        case "-z":
        return new THREE.Vector3(0, 0, -1)
    }
},
angleToIn2PI: function(e, t, n) {

    var o = e.angleTo(t);
    if (!r.nearlyEqual(o, 0)  &&  !r.nearlyEqual(o, Math.PI)) {

        var i = e.clone().cross(t).normalize();
        n  ||  (n = new THREE.Vector3(0, 0, 1)),
        a.isNormalSameDirection(i, n)  ||  (o = 2 * Math.PI - o)
    }
return o
},
projection2DPoint: function(e, t) {

    var n = e.normal.clone().multiplyScalar(e.constant),
    o = e.xRay.clone().normalize(),
    r = e.normal.clone().normalize(),
    a = r.clone().cross(o).normalize();
    o = a.clone().cross(r).normalize();
    var i = new THREE.Vector3(0, 0, 0),
    s = new THREE.Ray(i, o),
    c = new THREE.Ray(i, a),
    l = new THREE.Ray(i, r),
    d = t.clone().add(n),
    u = s.directionDistance(d),
    h = c.directionDistance(d),
    f = l.directionDistance(d);
    return new THREE.Vector3(u, h, f)
},
modelPointToScreenPoint: function(e, t) {

    var n = e.clone();
    n.project(t);
    var o = (n.x + 1) / 2,
    r = (1 - n.y) / 2;
    return {

        x: o * window.innerWidth,
        y: r * window.innerHeight
    }
}
};
e.exports = a
}
