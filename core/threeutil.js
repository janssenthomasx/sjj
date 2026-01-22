/**
 * Module: ThreeUtil
 * Original ID: 23448
 * Exports: Curve2dUtil, CurveInfoUtil, ThreeUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Curve2dUtil = t.CurveInfoUtil = t.ThreeUtil = void 0;
const i = o(42768),
n = o(16728),
r = o(99876);

function a(e, t, o, i) {

    return i ? e  >=  t  &&  e  <=  o : e > t  &&  e < o
}
t.ThreeUtil = {

    getCurveLength: e => e instanceof THREE.Line3 ? e.distance() : e instanceof THREE.Curve ? e.getLength() : void 0,
    getIntersectionInfo(e, o, i, n = 99e-5) {

        function r(e, t, o) {

            e.start  &&  HSCore.Util.Math.isSamePoint(e.start, t, n)  ||  e.end  &&  HSCore.Util.Math.isSamePoint(e.end, t, n)  ||  (i.has(e)  ||  i.set(e, []), function (e, t, o) {

                e.some((e => HSCore.Util.Math.isSamePoint(e.point, t, n)))  ||  e.push({

                    point: t,
                    lerp: o
                })
        }(i.get(e), t, o))
}
i = i  ||  new Map;
const s = t.ThreeUtil.getCurveLength(e);
for (const i of o) {

    if (e   == =  i) continue;
    const o = t.ThreeUtil.getCurveLength(i),
    l = GeLib.CurveUtils.getIntersectionInfo(e, i),
    c = l ? l.intersects.length : 0;
    for (let t = 0; t < c; t++) {

        const c = l.thisParams[t],
        d = l.thatParams[t],
        h = l.intersects[t];
        a(c, 0, 1, e.isClosed)  &&  null  !=  o  &&  a(d * o, -n, o + n)  &&  r(e, h, c),
        a(d, 0, 1, i.isClosed)  &&  null  !=  s  &&  a(c * s, -n, s + n)  &&  r(i, h, d)
    }
}
return (i.get(e)  ||  []).sort(((e, t) => e.lerp - t.lerp))
},
getInteresctPoints(e, o, i = 99e-5) {

    const n = t.ThreeUtil.getIntersectionInfo(e, o, i);
    return n ? n.map((e => e.point)) : []
},
isSameCurve(e, t, o = 99e-5) {

    if (e instanceof THREE.Line3  &&  t instanceof THREE.ArcCurve  ||  e instanceof THREE.ArcCurve  &&  t instanceof THREE.Line3) return !1;
    if (e instanceof THREE.Line3) return GeLib.LineUtils.isSameLines(e, t, o);
    {

        const i = o;
        return GeLib.MathUtils.nearlyEqual(e.aX, t.aX, i)  &&  GeLib.MathUtils.nearlyEqual(e.aY, t.aY, i)  &&  GeLib.MathUtils.nearlyEqual(e.xRadius, t.xRadius, i)
    }
},
splitPath(e, o) {

    const i = [];
    let n,
    r;
    for (let a = 0; a < e.length - 1; a++) {

        const s = e[a],
        l = e[a + 1];
        r = GeLib.LineUtils.toTHREELine3(s, l),
        n = t.ThreeUtil.getInteresctPoints(r, o),
        i.xPushCollection([s, ...n])
    }
return i.push(e[e.length - 1]),
e.close  &&  (r = GeLib.LineUtils.toTHREELine3(e[e.length - 1], e[0]), n = t.ThreeUtil.getInteresctPoints(r, o), i.xPushCollection(n), i.close = !0),
i
},
discreetPoints(e, t = {
}) {

if (e instanceof THREE.Line3) return [e.start,
    e.end];
if (e instanceof THREE.ArcCurve) {

    const o = e => {

        const t = Math.floor(24 * e.getLength() / (2 * e.xRadius * Math.PI));
        return Math.max(4, t)
    },
i = (t  ||  {
}).segments  ||  o(e);
let n = e.getPoints(i);
return HSCore.Util.Math.isSamePoint(n[0], n[n.length - 1])  &&  (n = n.slice(0, -1)),
n
}
return []
},
middlePoint: e => e instanceof THREE.Line3 ? e.getCenter() : e instanceof THREE.ArcCurve ? e.getPoint(.5) : void 0,
getOverlapInfo(e, t, o, i = 99e-5) {

    if (e instanceof THREE.Line3)
    for (let n = 0; n < t.length; ++n)
    if (t[n] instanceof THREE.Line3  &&  GeLib.LineUtils.isSegmentsOverlapped(e, t[n], i)) {

        const r = GeLib.LineUtils.getOverlappedSegment(e, t[n]);
        if (!r) continue;
        const a = [],
        s = [];
        if (GeLib.LineUtils.isPointInsideLineSegment(r.start, e, i)) {

            const t = HSCore.Util.Math.getLerpNumber(e.start, e.end, r.start);
            a.push({

                point: r.start,
                lerp: t
            })
    }
if (GeLib.LineUtils.isPointInsideLineSegment(r.end, e, i)) {

    const t = HSCore.Util.Math.getLerpNumber(e.start, e.end, r.end);
    a.push({

        point: r.end,
        lerp: t
    })
}
if (GeLib.LineUtils.isPointInsideLineSegment(r.start, t[n], i)) {

    const e = HSCore.Util.Math.getLerpNumber(t[n].start, t[n].end, r.start);
    s.push({

        point: r.start,
        lerp: e
    })
}
if (GeLib.LineUtils.isPointInsideLineSegment(r.end, t[n], i)) {

    const e = HSCore.Util.Math.getLerpNumber(t[n].start, t[n].end, r.end);
    s.push({

        point: r.end,
        lerp: e
    })
}
a.length > 0  &&  o.set(e, a),
s.length > 0  &&  o.set(t[n], s)
}
}
},
t.CurveInfoUtil = {

    getPathInfo(e, o) {

        const i = [],
        n = [],
        r = e.map((e => ({

            x: e.x,
            y: e.y
        })));
    o  &&  r.length > 0  &&  r.push(r[0]);
    for (let e = 0; e < r.length - 1; ++e) n.push({

        from: r[e],
        to: r[e + 1],
        type: HSConstants.ModelClass.Line2d
    });
return o  &&  e.length > 2  &&  i.push({

    outer: e,
    holes: []
}),
t.CurveInfoUtil.paddingCurveInfos(n),
{

    clipFaces: i,
    curveInfos: n
}
},
getBackgroundInfo(e) {

    const o = [],
    n = [];
    for (const t of e.regions) {

        const e = [];
        for (const o of [t.outer, ...t.holes]) e.xPushCollection(o.curves);
        for (const t of e)
        if (t.getType()   == =  i.GeometryObjectType.LineSegment2d) {

            const {

                start: e,
                end: o
            } = t;
        n.push({

            from: e,
            to: o,
            type: HSConstants.ModelClass.Line2d
        })
} else if (t.getType()   == =  i.GeometryObjectType.Circle2d) {

const {

    center: e,
    radius: o
} = t;
n.push({

    center: e,
    radius: o,
    type: HSConstants.ModelClass.Circle2d,
    clockwise: !1
})
} else if (t.getType()   == =  i.GeometryObjectType.Arc2d) {

const {

    center: e,
    radius: o,
    clockwise: i,
    start: r,
    end: a
} = t;
n.push({

    center: e,
    radius: o,
    type: HSConstants.ModelClass.CircleArc2d,
    from: r,
    to: a,
    clockwise: i
})
}
o.push(t instanceof r.Polygon2d ? t.toDiscretePolygon() : t)
}
return t.CurveInfoUtil.paddingCurveInfos(n),
{

    clipFaces: o,
    curveInfos: n
}
},
getCircleInfo(e, o) {

    const i = {

        type: HSConstants.ModelClass.Circle2d,
        center: e,
        radius: o,
        clockwise: !1
    },
n = t.CurveInfoUtil.curveInfoToTHREECurve(i),
r = [{

        outer: t.ThreeUtil.discreetPoints(n),
        holes: []
    }];
return t.CurveInfoUtil.paddingCurveInfos([i]),
{

    curveInfos: [i],
    clipFaces: r
}
},
getCurvePathClipFace(e) {

    let o = [];
    for (const i of e) {

        const e = t.ThreeUtil.discreetPoints(this.curveInfoToTHREECurve(i));
        o = o.concat(e.slice(1))
    }
return {

    outer: o,
    holes: []
}
},
curveInfoToTHREECurve(e) {

    const t = e.type  ||  e.Class;
    if (t   == =  HSConstants.ModelClass.Line2d) return GeLib.LineUtils.toTHREELine3(e.from, e.to);
    if (t   == =  HSConstants.ModelClass.CircleArc2d) {

        const t = GeLib.VectorUtils.toTHREEVector3(e.center),
        o = GeLib.VectorUtils.toTHREEVector3(e.from),
        i = GeLib.VectorUtils.toTHREEVector3(e.to);
        return GeLib.ArcUtils.createArcFromPoints(o, i, t, e.radius, e.clockwise)
    }
if (t   == =  HSConstants.ModelClass.Circle2d) {

    const t = new THREE.ArcCurve(e.center.x, e.center.y, e.radius, 0, 2 * Math.PI, e.clockwise);
    return t.isClosed = !0,
    t
}
},
paddingCurveInfos(e) {

    for (const o of e) o.threeCurve  ||  (o.threeCurve = t.CurveInfoUtil.curveInfoToTHREECurve(o)),
    o.middle  ||  (o.middle = t.ThreeUtil.middlePoint(o.threeCurve)),
    o.discretePoints  ||  (o.discreetPoints = t.ThreeUtil.discreetPoints(o.threeCurve))
},
splitCurveInfosByIntersectionMap(e, o) {

    let i = [];
    for (const n of e) {

        const e = o.get(n.threeCurve),
        r = t.CurveInfoUtil.splitCurveInfoByPoints(n, e);
        i = i.concat(r)
    }
return i
},
splitCurveInfos(e, o) {

    const i = o.map((e => e.threeCurve)),
    n = new Map;
    for (const o of e) t.ThreeUtil.getIntersectionInfo(o.threeCurve, i, n);
    return {

        splitedCurves: this.splitCurveInfosByIntersectionMap(e, n),
        otherSplitedCurves: this.splitCurveInfosByIntersectionMap(o, n)
    }
},
createSubCurveInfo(e, o, i) {

    let n;
    return e  &&  o  &&  (i.type   == =  HSConstants.ModelClass.Circle2d  ||  i.type   == =  HSConstants.ModelClass.CircleArc2d)  &&  (n = Object.assign({
    }, i), n.type = HSConstants.ModelClass.CircleArc2d, n.from = e, n.to = o, n.middle = void 0, n.threeCurve = void 0),
e  &&  o  &&  i.type   == =  HSConstants.ModelClass.Line2d  &&  (n = Object.assign({
}, i), n.from = e, n.to = o, n.middle = void 0, n.threeCurve = void 0),
n  &&  t.CurveInfoUtil.paddingCurveInfos([n]),
n
},
splitCurveInfoByPoints(e, o, i = 99e-5) {

    if (!o) return [e];
    if ((o = o.filter((t => {

        const o = t.point;
        return !(e.from  &&  HSCore.Util.Math.isSamePoint(e.from, o, i)  ||  e.to  &&  HSCore.Util.Math.isSamePoint(e.to, o, i))
    }))).length < 1) return [e];
o.sort(((e, t) => e.lerp - t.lerp));
const n = e.type   == =  HSConstants.ModelClass.Circle2d;
if (n  &&  o.length < 2) return [e];
let r;
r = n ? [...o,
    o[0]] : [{

        point: e.from,
        lerp: 0
    },
...o,
{

    point: e.to,
    lerp: 1
}];
const a = [];
for (let o = 0; o < r.length - 1; o++) {

    const i = r[o].point,
    n = r[o + 1].point;
    if (i   == =  n) continue;
    const s = t.CurveInfoUtil.createSubCurveInfo(i, n, e);
    s  &&  a.push(s)
}
return a
},
clearDuplicateCurves(e) {

    const o = [];
    for (const i of e) o.some((e => t.CurveInfoUtil.isSameCurveInfo(e, i)))  ||  o.push(i);
    return o
},
isSameCurveInfo(e, t, o = 99e-5) {

    return e.type   == =  t.type  &&  (e.type   == =  HSConstants.ModelClass.Line2d ? this.isSameLine2d(e, t, o) : e.type   == =  HSConstants.ModelClass.Circle2d ? this.isSameCircle(e, t, o) : e.type   == =  HSConstants.ModelClass.CircleArc2d  &&  this.isSameCircleArc(e, t, o))
},
isSameLine2d(e, t, o = 99e-5) {

    const {

        from: i,
        to: n
    } = e;
return !(!HSCore.Util.Math.isSamePoint(i, t.from, o)  ||  !HSCore.Util.Math.isSamePoint(n, t.to, o))  ||  !(!HSCore.Util.Math.isSamePoint(i, t.to, o)  ||  !HSCore.Util.Math.isSamePoint(n, t.from, o))
},
isSameCircleArc(e, t, o = 99e-5) {

    const {

        from: i,
        to: n,
        center: r,
        radius: a,
        clockwise: s
    } = e;
if (!HSCore.Util.Math.isSamePoint(r, t.center, o)) return !1;
if (!HSCore.Util.Math.nearlyEquals(a, t.radius, o)) return !1;
if (s  ==  t.clockwise) {

    if (!HSCore.Util.Math.isSamePoint(i, t.from, o)  ||  !HSCore.Util.Math.isSamePoint(n, t.to, o)) return !1
} else if (HSCore.Util.Math.isSamePoint(i, t.to, o)  ||  HSCore.Util.Math.isSamePoint(n, t.from, o)) return !1;
return !0
},
isSameCircle(e, t, o = 99e-5) {

    const {

        center: i,
        radius: n
    } = e;
return !!HSCore.Util.Math.isSamePoint(i, t.center, o)  &&  !!HSCore.Util.Math.nearlyEquals(n, t.radius, o)
}
},
t.Curve2dUtil = {

    getCurveDiscretePoints(e, o, i) {

        const n = t.Curve2dUtil.getCurveEntityInfo(e),
        r = t.ThreeUtil.discreetPoints(n.threeCurve, i);
        return o  &&  r.reverse(),
        r
    },
isSameCurve(e, o) {

    const i = e.toTHREECurve(),
    n = o.toTHREECurve();
    return t.ThreeUtil.isSameCurve(i, n)
},
canMergeCurve(e, t) {

    return (e.from   == =  t.to  ||  e.to   == =  t.from  ||  e.from   == =  t.from  ||  e.to   == =  t.to)  &&  !!this.isSameCurve(e, t)
},
getCurveEntityInfo(e, o) {

    let i;
    if (e instanceof HSCore.Model.Line2d) {

        let {

            from: t,
            to: n
        } = e;
    o  &&  ([t, n] = [n, t]),
    i = {

        type: HSConstants.ModelClass.Line2d,
        from: t,
        to: n
    }
}
if (e instanceof HSCore.Model.Circle2d) {

    let {

        center: t,
        radius: n,
        clockwise: r
    } = e;
o  &&  (r = !r);
const {

    topPoint: a,
    bottomPoint: s,
    leftPoint: l,
    rightPoint: c
} = e;
i = {

    type: HSConstants.ModelClass.Circle2d,
    center: t,
    radius: n,
    clockwise: r,
    topPoint: a,
    bottomPoint: s,
    leftPoint: l,
    rightPoint: c
}
}
if (e instanceof HSCore.Model.CircleArc2d) {

    let {

        from: t,
        to: n,
        center: r,
        radius: a,
        clockwise: s
    } = e;
o  &&  ([t, n] = [n, t], s = !s);
const {

    topPoint: l,
    bottomPoint: c,
    leftPoint: d,
    rightPoint: h
} = e;
i = {

    type: HSConstants.ModelClass.CircleArc2d,
    center: r,
    radius: a,
    clockwise: s,
    from: t,
    to: n,
    topPoint: l,
    bottomPoint: c,
    leftPoint: d,
    rightPoint: h
}
}
return t.CurveInfoUtil.paddingCurveInfos([i]),
i
},
isSameLine2d: (e, t, o) => e   == =  o.start  &&  t   == =  o.end  ||  e   == =  o.end  &&  t   == =  o.start,
isSameCircleArc(e, t, o, i, n, r, a = 99e-5) {

    if (!HSCore.Util.Math.isSamePoint(o, r.center, a)) return !1;
    if (!HSCore.Util.Math.nearlyEquals(i, r.radius, a)) return !1;
    if (n  ==  r.clockwise) {

        if (e  ! ==   r.start  ||  t  ! ==   r.end) return !1
    } else if (e  ! ==   r.end  ||  t  ! ==   r.start) return !1;
return !0
},
isSameCircle: (e, t, o, i = 99e-5) => !!HSCore.Util.Math.isSamePoint(e, o.center, i)  &&  !!HSCore.Util.Math.nearlyEquals(t, o.radius, i),
findLine2d(e, t, o) {

    for (const i of o)
    if (i instanceof HSCore.Model.Line2d  &&  this.isSameLine2d(e, t, i)) return i
},
findCircleCurve(e, t, o, i, n, r) {

    for (const a of r)
    if (a instanceof HSCore.Model.CircleArc2d  &&  this.isSameCircleArc(e, t, o, i, n, a)) return a
},
findCircle2d(e, t, o) {

    for (const i of o)
    if (i instanceof HSCore.Model.Circle2d  &&  this.isSameCircle(e, t, i)) return i
},
replaceCurve(e, t) {

    for (const o of Object.values(e.parents)) o instanceof n.Wire  &&  o.replaceCurveByCurves(e, t)
},
can2CircleArcsFormACompleteCircle(e, t, o) {

    const i = HSCore.Util.Math.isSamePoint(e.from, o) ? e.to : e.from,
    n = HSCore.Util.Math.isSamePoint(t.from, o) ? t.to : t.from;
    return HSCore.Util.Math.isSamePoint(i, n)
},
isPointInsideCurvePolygon(e, t, o, i = !0) {

    const n = GeLib.LineUtils.toTHREELine3(e, {

        x: e.x + 1,
        y: e.y
    });
let r = !1;
for (const e of [t, ...o])
for (const t of e) {

    const e = GeLib.CurveUtils.getIntersectionInfo(n, t.threeCurve),
    o = e ? e.intersects.length : 0;
    for (let t = 0; t < o; t++) {

        const o = e.thisParams[t],
        n = !0   == =  i ? o > 0 : o  >=  0;
        a(e.thatParams[t], 0, 1)  &&  n  &&  (r = !r)
    }
}
return r
},
isPointInsideFace2d(e, o) {

    const i = o.outerLoop.curves.map(t.Curve2dUtil.getCurveEntityInfo),
    n = o.innerLoops.map((e => e.curves.map(t.Curve2dUtil.getCurveEntityInfo)));
    return this.isPointInsideCurvePolygon({

        x: e.x,
        y: e.y
    }, i, n)
},
getPointsDimenionsInSidePolygon(e, t, o) {

    const i = GeLib.LineUtils.toTHREELine3(e, {

        x: e.x + 1,
        y: e.y
    }),
n = GeLib.LineUtils.toTHREELine3(e, {

    x: e.x,
    y: e.y + 1
}),
r = [],
s = [],
l = [],
c = [];
for (const e of [t, ...o])
for (const t of e) {

    let e = GeLib.CurveUtils.getIntersectionInfo(i, t.threeCurve),
    o = e ? e.intersects.length : 0;
    for (let t = 0; t < o; t++) {

        const o = e.thisParams[t];
        a(e.thatParams[t], 0, 1, !0)  &&  (o > 0  &&  r.push(o), o < 0  &&  s.push(o))
    }
e = GeLib.CurveUtils.getIntersectionInfo(n, t.threeCurve),
o = e ? e.intersects.length : 0;
for (let t = 0; t < o; t++) {

    const o = e.thisParams[t];
    a(e.thatParams[t], 0, 1, !0)  &&  (o > 0  &&  l.push(o), o < 0  &&  c.push(o))
}
}
const d = (e, t) => e - t;
let h,
u,
g,
p;
return r.sort(d),
s.sort(d),
l.sort(d),
c.sort(d),
s.length > 0  &&  (h = {

    x: e.x + s[s.length - 1],
    y: e.y
}),
r.length > 0  &&  (u = {

    x: e.x + r[0],
    y: e.y
}),
c.length > 0  &&  (p = {

    x: e.x,
    y: e.y + c[c.length - 1]
}),
l.length > 0  &&  (g = {

    x: e.x,
    y: e.y + l[0]
}),
{

    left: h,
    right: u,
    top: g,
    bottom: p
}
}
}
}
