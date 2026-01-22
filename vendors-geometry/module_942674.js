/**
 * Module: module_942674
 * Original ID: 942674
 */

(e, t, n) => {

    var o = n(397938),
    r = n(382490),
    a = n(739465),
    i = n(118926),
    s = n(178202),
    c = {
    };
c.PositionType = s,
c.getIntersectionPoint = function(e, t, n) {

    if (void 0   == =  n  &&  (n = !0), n) {

        var o = i.getPolygonNormal([e.start, e.end, t.start]),
        r = i.getPolygonNormal([e.start, e.end, t.end]);
        if (o  &&  r  &&  !a.isNormalParallel(o, r)) return
    }
var s = e.end.clone().sub(e.start).normalize(),
c = t.end.clone().sub(t.start).normalize();
if (!a.isNormalParallel(s, c)) {

    var l = s.clone().cross(c).clone().cross(s),
    d = new THREE.Plane;
    d.setFromNormalAndCoplanarPoint(l, e.start);
    var u = new THREE.Ray(t.start, c),
    h = new THREE.Ray(t.start, c.clone().negate()),
    f = u.intersectPlane(d)  ||  h.intersectPlane(d);
    if (f) return f
}
},
c.toTHREELine3 = function(e, t) {

    var n = a.toTHREEVector3(e),
    o = a.toTHREEVector3(t);
    return new THREE.Line3(n, o)
},
c.getIntersection = function(e, t, n, o, r) {

    var a = c.getIntersectionInfo(e, t, r);
    if (a) {

        var i = a.positionType1,
        s = a.positionType2;
        if (!(i   == =  c.PositionType.NONE  ||  s   == =  c.PositionType.NONE  ||  i   == =  c.PositionType.EXTEND  &&  n  ||  s   == =  c.PositionType.EXTEND  &&  o)) return a.intersect
    }
},
c.getIntersectionInfo = function(e, t, n) {

    var o = c.getIntersectionPoint(e, t, n);
    if (o) return {

        intersect: o,
        positionType1: c._getPositionTypeSimple(o, e),
        positionType2: c._getPositionTypeSimple(o, t)
    }
},
c.getIntersectionInfo2 = function(e, t, n) {

    var o = c.getIntersectionPoint(e, t, n);
    if (o) return {

        intersect: o,
        param1: e.closestPointToPointParameter(o),
        param2: t.closestPointToPointParameter(o)
    }
},
c.isLeft2D = function(e, t, n) {

    return (t.x - e.x) * (n.y - e.y) - (n.x - e.x) * (t.y - e.y)
},
c.isPositionTypeOnLineSegment = function(e) {

    return e   == =  c.PositionType.START  ||  e   == =  c.PositionType.END  ||  e   == =  c.PositionType.BETWEEN
},
c.isPointOnLine = function(e, t, n) {

    var a = t.closestPointToPoint(e);
    if (!a) return !1;
    var i = e.distanceToSquared(a),
    s = o.global.DISTANCE_SQ_TOLERENCE;
    return n  &&  (s = n * n),
    r.smallerOrEqual(i, s)
},
c.isPointOnLineSegment = function(e, t, n) {

    if (!c.isPointOnLine(e, t, n)) return !1;
    var o = t.closestPointToPointParameter(e);
    return r.isInRange(o, 0, 1, !1, !1, n)
},
c.isPointInsideLineSegment = function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE;
    return c.getPositionType(e, t, r)   == =  c.PositionType.BETWEEN
},
c.getPositionType = function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE;
    return c.isPointOnLine(e, t, r) ? c._getPositionTypeSimple(e, t, r) : c.PositionType.NONE
},
c._getPositionTypeSimple = function(e, t, n) {

    var r = n  ||  o.global.VECTOR_EQUAL_TOLERANCE;
    if (a.isPointEqual(e, t.start)) return c.PositionType.START;
    if (a.isPointEqual(e, t.end)) return c.PositionType.END;
    var i = e.clone().sub(t.start).normalize(),
    s = t.end.clone().sub(e).normalize();
    return a.isNormalSameDirection(i, s, r) ? c.PositionType.BETWEEN : a.isNormalParallel(i, s, r) ? c.PositionType.EXTEND : c.PositionType.NONE
},
c.isSameLineSegments = function(e, t, n) {

    return a.isPointEqual(e.start, t.start, n)  &&  a.isPointEqual(e.end, t.end, n)  ||  a.isPointEqual(e.start, t.end, n)  &&  a.isPointEqual(e.end, t.start, n)
},
c.isSameLines = function(e, t, n) {

    return c.isPointOnLine(e.start, t, n)  &&  c.isPointOnLine(e.end, t, n)
},
c.isSegmentsOverlapped = function(e, t, n) {

    function o(e, t) {

        var o = [t.start,
            t.end];
        return (o = o.filter((function(t) {

            return !a.isPointEqual(t, e.start, n)  &&  !a.isPointEqual(t, e.end, n)
        }))).some((function(t) {

        var n = e.closestPointToPointParameter(t);
        return !!r.isInRange(n, 0, 1, !0, !0)
    }))
}
return !!c.isSameLineSegments(e, t, n)  ||  !!c.isSameLines(e, t, n)  &&  !(!o(e, t)  &&  !o(t, e))
},
c.getOverlappedSegment = function(e, t) {

    var n = e.start.clone();
    n.param = 0;
    var o = e.end.clone();
    o.param = 1;
    var a = t.start.clone();
    a.param = e.closestPointToPointParameter(t.start);
    var i = t.end.clone();
    if (i.param = e.closestPointToPointParameter(t.end), !(r.largerOrEqual(a.param, 1)  &&  r.largerOrEqual(i.param, 1)  ||  r.smallerOrEqual(a.param, 0)  &&  r.smallerOrEqual(i.param, 0))) {

        var s = [n,
            o,
            a,
            i];
        s.sort((function(e, t) {

            return r.smallerOrEqual(e.param, t.param) ? -1 : 1
        }));
    var c = s[1],
    l = s[2];
    return new THREE.Line3(c, l)
}
},
c.getClosestPointOfSegment = function(e, t) {

    var n = e.closestPointToPoint(t),
    o = e.closestPointToPointParameter(n);
    return r.larger(o, 1) ? e.end : r.smaller(o, 0) ? e.start : n
},
c.distanceToLine = function(e, t) {

    var n = t.closestPointToPoint(e);
    return e.distanceTo(n)
},
e.exports = c
}
