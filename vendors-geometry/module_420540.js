/**
 * Module: module_420540
 * Original ID: 420540
 */

(e, t, n) => {

    n(397938);
    var o = n(178202),
    r = n(382490),
    a = n(739465),
    i = (n(942674), {
    });
i.PositionType = o;
var s = function(e) {

    if (r.nearlyEqual(e, 2 * Math.PI)) return e;
    var t = Math.floor(Math.abs(e) / (2 * Math.PI));
    return r.largerOrEqual(e, 0) ? e - 2 * t * Math.PI : e + 2 * (t = Math.abs(t) + 1) * Math.PI
},
c = function(e, t) {

    var n = new THREE.Vector3(e.aX, e.aY, 0),
    o = e.xRadius,
    a = t.closestPointToPoint(n),
    i = n.distanceToSquared(a),
    s = o * o;
    if (r.larger(i, s)) return [];
    if (r.nearlyEqual(i, s)) return [a];
    var c = t.end.clone().sub(t.start).normalize(),
    l = Math.sqrt(Math.abs(s - i)),
    d = c.clone().multiplyScalar(l);
    return [a.clone().add(d),
        a.clone().sub(d)]
},
l = function(e, t) {

    var n = e.xRadius,
    o = t.xRadius,
    i = new THREE.Vector3(e.aX, e.aY, 0),
    s = new THREE.Vector3(t.aX, t.aY, 0),
    c = i.distanceTo(s);
    if (r.larger(c, n + o)  ||  r.smaller(c, Math.abs(n - o))  ||  r.isZero(c)) return [];
    var l = s.clone().sub(i).normalize(),
    d = (n * n - o * o + c * c) / (2 * c),
    u = l.multiplyScalar(d),
    h = i.clone().add(u),
    f = Math.sqrt(Math.abs(n * n - d * d));
    if (r.isZero(f)) return [h];
    var g = a.getPerpendicularVector(l).clone().multiplyScalar(f);
    return [h.clone().add(g),
        h.clone().sub(g)]
},
d = function(e) {

    if (e.intersects.length  <=  1) return e.intersects;
    var t = e.params;
    return r.smallerOrEqual(t[0], t[1]) ? e.intersects : e.intersects.reverse()
},
u = function(e, t, n) {

    var o = t.angleTo(e);
    if (!r.nearlyEqual(o, 0)  &&  !r.nearlyEqual(o, Math.PI)) {

        var i = t.clone().cross(e).normalize();
        n  ||  (n = new THREE.Vector3(0, 0, 1)),
        a.isNormalSameDirection(i, n)  ||  (o = 2 * Math.PI - o)
    }
return o
};
i.createArcFromPoints = function(e, t, n, o, r) {

    var a = e.clone().sub(n).normalize(),
    i = t.clone().sub(n).normalize(),
    s = new THREE.Vector3(1, 0, 0),
    c = new THREE.Vector3(0, 0, 1),
    l = u(a, s, c),
    d = u(i, s, c);
    return new THREE.ArcCurve(n.x, n.y, o, l, d, r)
},
i.getSagitta = function(e, t, n, o, i) {

    var s = t.clone().sub(e).multiplyScalar(.5),
    c = e.clone().add(s),
    l = n.clone().sub(c),
    d = l.lengthSq();
    if (r.isZero(d, 0)) return o;
    var u = new THREE.Vector3(0, 0, 1),
    h = s.clone().cross(l).normalize(),
    f = l.length();
    return a.isNormalSameDirection(h, u) ? i ? o + f : o - f : i ? o - f : o + f
},
i.getCenterRadiusBySagitta = function(e, t, n) {

    if (!r.smallerOrEqual(n, 0)) {

        var o = t.clone().sub(e).multiplyScalar(.5),
        i = e.clone().add(o),
        s = (o.lengthSq() / n + n) / 2,
        c = a.getPerpendicularVector(o).clone().multiplyScalar(s - n);
        return {

            center: i.add(c),
            radius: s
        }
}
},
i.getArcAngle = function(e) {

    var t = e.aStartAngle,
    n = e.aEndAngle;
    if (r.nearlyEqual(t, n)) return 0;
    t = s(t),
    n = s(n);
    var o = 0;
    e.aClockwise ? o = r.larger(t, n) ? t - n : t + 2 * Math.PI - n : o = r.larger(n, t) ? n - t : n + 2 * Math.PI - t;
    return o
},
i.getParameter = function(e, t, n) {

    var o = new THREE.Vector3(e.aX, e.aY, 0),
    a = e.aStartAngle,
    i = e.aEndAngle;
    if (r.nearlyEqual(a, i)) return 0;
    var c = t.clone().sub(o).normalize(),
    l = new THREE.Vector3(1, 0, 0),
    d = u(c, l, new THREE.Vector3(0, 0, 1));
    a = s(a),
    i = s(i);
    var h = 0,
    f = 0;
    if (e.aClockwise)
    if (r.larger(a, i)) r.larger(d, a)  &&  (d  -=  2 * Math.PI),
    h = a - i,
    f = a - d;
    else {

        var g = a + 2 * Math.PI,
        p = d;
        r.smallerOrEqual(d, a)  &&  (p  +=  2 * Math.PI),
        h = g - i,
        f = g - p
    }
else if (r.larger(i, a)) r.smaller(d, a)  &&  (d  +=  2 * Math.PI),
h = i - a,
f = d - a;
else {

    var y = i + 2 * Math.PI;
    r.smallerOrEqual(d, i)  &&  (d  +=  2 * Math.PI),
    r.smaller(d, a)  &&  (d  +=  2 * Math.PI),
    h = y - a,
    f = d - a
}
var m = (2 * Math.PI - h) / 2;
return r.nearlyEqual(f, h + m) ? n ? (f - 2 * Math.PI) / h : f / h : r.smaller(f, h + m) ? f / h : (f - 2 * Math.PI) / h
},
i.isPointOnCircle = function(e, t, n) {

    var o = e.xRadius,
    a = new THREE.Vector3(e.aX, e.aY, 0).distanceTo(t);
    return !!r.nearlyEqual(o, a, n)
},
i.isPointOnArc = function(e, t, n) {

    if (!i.isPointOnCircle(e, t, n)) return !1;
    var o = i.getParameter(e, t);
    return r.isInRange(o, 0, 1, !1, !1)
},
i.getCircleLineIntersection = function(e, t) {

    var n = i.getCircleLineIntersectionInfo(e, t);
    return d(n)
},
i.getCircleLineIntersectionInfo = function(e, t) {

    var n = c(e, t),
    o = n.map((function(t) {

        return i.getParameter(e, t)
    }));
return {

    intersects: n,
    params: o
}
},
i.getArcLineIntersectionInfo = function(e, t, n) {

    new THREE.ArcCurve(e.aX, e.aY, e.xRadius, 0, 2 * Math.PI, e.aClockwise);
    var o = c(e, t),
    r = o.map((function(t) {

        return i.getParameter(e, t, n)
    })),
a = o.map((function(e) {

    return t.closestPointToPointParameter(e)
}));
return {

    intersects: o,
    arcParams: r,
    lineParams: a
}
},
i.getArcLineIntersection = function(e, t, n, o) {

    for (var a = i.getArcLineIntersectionInfo(e, t), s = {

        intersects: [],
        arcParams: [],
        lineParams: []
    }, c = 0, l = a.intersects.length; c < l; c++) {

    var u = a.arcParams[c];
    if (!n  ||  !r.larger(u, 1)  &&  !r.smaller(u, 0)) {

        var h = a.lineParams[c];
        o  &&  (r.larger(h, 1)  ||  r.smaller(h, 0))  ||  (s.intersects.push(a.intersects[c]), s.arcParams.push(u), s.lineParams.push(h))
    }
}
return s.params = s.arcParams,
d(s)
},
i.getCircleCircleIntersectionInfo = function(e, t) {

    var n = l(e, t),
    o = n.map((function(t) {

        return i.getParameter(e, t)
    }));
return {

    intersects: n,
    params: o
}
},
i.getCircleCircleIntersection = function(e, t) {

    var n = i.getCircleCircleIntersectionInfo(e, t);
    return d(n)
},
i.getArcArcIntersectionInfo = function(e, t, n, o) {

    var r = new THREE.ArcCurve(e.aX, e.aY, e.xRadius, 0, 2 * Math.PI, e.aClockwise),
    a = new THREE.ArcCurve(t.aX, t.aY, t.xRadius, 0, 2 * Math.PI, t.aClockwise),
    s = l(r, a),
    c = s.map((function(t) {

        return i.getParameter(e, t, n)
    })),
d = s.map((function(e) {

    return i.getParameter(t, e, o)
}));
return {

    intersects: s,
    arc1Params: c,
    arc2Params: d
}
},
i.getArcArcIntersection = function(e, t, n, o) {

    for (var a = i.getArcArcIntersectionInfo(e, t), s = {

        intersects: [],
        arc1Params: [],
        arc2Params: []
    }, c = 0, l = a.intersects.length; c < l; c++) {

    var u = a.arc1Params[c];
    if (!n  ||  !r.larger(u, 1)  &&  !r.smaller(u, 0)) {

        var h = a.arc2Params[c];
        o  &&  (r.larger(h, 1)  ||  r.smaller(h, 0))  ||  (s.intersects.push(a.intersects[c]), s.arc1Params.push(u), s.arc2Params.push(h))
    }
}
return s.params = s.arc1Params,
d(s)
},
i.getClosestPointToPoint = function(e, t) {

    var n = new THREE.Vector3(t.aX, t.aY, 0);
    if (a.isPointEqual(e, n)) return i.getArcStartEndPoints(t)[0];
    var o = e.clone().sub(n).normalize();
    return o.multiplyScalar(t.xRadius),
    e = n.clone().add(o)
},
i.getArcStartEndPoints = function(e) {

    var t = new THREE.Vector3(e.aX, e.aY, 0),
    n = new THREE.Vector3(1, 0, 0).multiplyScalar(e.xRadius),
    o = t.clone().add(n),
    r = new THREE.Vector3(0, 0, 1);
    return [o.clone().applyAxisAngle(r, e.aStartAngle),
        o.clone().applyAxisAngle(r, e.aEndAngle)]
},
i.isSameArc = function(e, t) {

    var n = s(e.aStartAngle),
    o = s(e.aEndAngle),
    i = new THREE.Vector3(e.aX, e.aY, 0),
    c = e.xRadius,
    l = s(t.aStartAngle),
    d = s(t.aEndAngle),
    u = new THREE.Vector3(t.aX, t.aY, 0),
    h = t.xRadius;
    if (!a.isPointEqual(i, u)) return !1;
    if (!r.nearlyEqual(c, h)) return !1;
    if (e.aClockwise   == =  t.aClockwise) {

        if (!r.nearlyEqual(n, l)  ||  !r.nearlyEqual(o, d)) return !1
    } else if (!r.nearlyEqual(n, d)  ||  !r.nearlyEqual(o, l)) return !1;
return !0
},
e.exports = i
}
