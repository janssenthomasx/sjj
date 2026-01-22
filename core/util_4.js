/**
 * Module: Util
 * Original ID: 67342
 * Exports: GridUtil, Util
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GridUtil = t.Util = void 0;
const i = o(96415),
n = o(34927),
r = o(43297),
a = o(45793),
s = o(23005),
l = o(23448),
c = o(59145),
d = o(1081),
h = o(41861),
u = .001;
t.Util = {

    getChildCurves(e) {

        const t = new Set;
        return e.traverse((e => {

            e instanceof HSCore.Model.Curve2d  &&  t.add(e)
        })),
    t
},
getChildPoint2d(e) {

    const t = new Set;
    return e.traverse((e => {

        e instanceof HSCore.Model.Point2d  &&  t.add(e)
    })),
t
},
getPaintData(e, o = !0) {

    const i = e => {

        if (!e) return;
        if (!o) return t.Util.getMaterialData(e);
        const i = t.Util.getMaterialDataForFGI(e);
        return i.offsetX  &&  (i.offsetX = -i.offsetX),
        i
    },
n = e => o ? e  &&  e.getPavingOptionForFGI() : e,
r = e => {

    if (e.length < 1) return;
    const t = new HSCore.Util.BrepBound;
    return e.forEach((e => {

        t.appendPoint(e)
    })),
t
},
a = e => {

    const t = e => {

        const t = e.pattern  &&  e.pattern.getChildByLocalId(e.localId);
        return {

            path: e.points,
            pavingOption: n(e.pavingOption),
            holes: e.holes,
            material: i(e.material),
            originalMaterial: i(e.originalMaterial),
            id: e.id,
            originPoints: e.originPoints,
            key: e.key,
            localId: e.localId,
            free: e.free ? e.free : void 0,
            matBound: r(e.points),
            seamColor: e.pattern ? e.pattern.seamColor : void 0,
            seamWidth: e.pattern ? e.pattern.seamWidth : void 0,
            seamMaterial: e.pattern ? i(e.pattern.seam.material) : void 0,
            totalRotation: 0,
            blockRotation: t ? t.Rotation : 0
        }
};
if (!e) return null;
const a = [],
s = [];
return e instanceof HSCore.Model.PatternGrid ? (o ? e.polygons : e.patternBlocks).forEach((e => {

    const o = t(e);
    a.push(o)
})) : e.polygons.forEach((t => {

const o = t.material.clone();
t.material.textureURIDefault  &&  (o.textureURI = t.material.textureURIDefault), a.push({

    path: t.points,
    pavingOption: n(t.pavingOption),
    holes: t.holes,
    material: i(t.material),
    id: t.ID,
    originPoints: t.originPoints,
    originalMaterial: i(o),
    seamColor: e.seamColor,
    seamWidth: .001 * e.seamWidth,
    seamMaterial: i(e.seamMaterial)
})
})),
e.freePatternBlocks  &&  e.freePatternBlocks.forEach((e => {

    if (e instanceof HSCore.Model.GussetBlock) return;
    const o = t(e),
    i = e.pattern,
    n = Object.values(i.children).find((t => t.localId   == =  e.localId));
    o.totalRotation = e.pavingOption.rotation + n.Rotation, s.push(o)
})),
{

    isPatternGrid: e instanceof HSCore.Model.PatternGrid,
    gridPolygons: a,
    freePolygons: s,
    tileSizeX: e.tileSizeX,
    tileSizeY: e.tileSizeY,
    materials: e.materials,
    seamColor: e.seamColor,
    seamWidth: e.seamWidth,
    seamMaterial: i(e.seamMaterial),
    type: e.type,
    id: e.id
}
},
s = {

    backgroundMaterial: void 0,
    paints: [],
    boundaries: [],
    background: void 0
};
s.background = e.getBackgroundOuter(),
s.backgroundMaterial = i(e.backgroundMaterial);
const l = e.faces;
if (l.length > 0) l.forEach((e => {

    if (!e.outerLoop  ||  !e.outerLoop.points) return;
    if (e.hasWaistline()) {

        const t = (e => {

            const t = [];
            return e.getAllRegions().forEach((e => {

                t.xPushCollection((e => {

                    const t = [],
                    o = e.geomPolygons;
                    if (o) {

                        const r = _.cloneDeep(o),
                        s = d.DiscretePolygon2d.getBound(r);
                        r.map((o => {

                            const r = c.BoundingBox2D.getBound(o.outer),
                            l = s.min.x - r.min.x,
                            d = s.min.y - r.min.y,
                            h = e.pavingOption.clone({

                                point: {

                                    x: e.pavingOption.point.x + l,
                                    y: e.pavingOption.point.y + d
                                }
                        });
                    t.push({

                        id: e.id,
                        path: o.outer,
                        innerPath: o.outer,
                        pavingOption: n(h),
                        holes: o.holes,
                        material: i(e.material),
                        grid: a(e.grid),
                        pattern: e.pattern ? e.pattern.id : void 0,
                        leftTop: {

                            x: r.min.x,
                            y: r.min.y
                        }
                })
        }))
}
return t
})(e))
})), t
})(e);
return void s.paints.xPushCollection(t)
}
let t = e.outerLoop.points.map((e => ({

    x: e.x,
    y: e.y
})));
e.outerLoop.isIncludeNonLinearCurve()  &&  (t = e.outerLoop.getDiscretePoints().map((e => ({

    x: e.x,
    y: e.y
}))));
const o = HSCore.Paint.MixPaint.getBoundingBox(t);
t = e.getInnerBoundaryPoints().map((e => ({

    x: e.x,
    y: e.y
})));
const r = [];
e.innerLoops.forEach((e => {

    if (e.isIncludeNonLinearCurve()) {

        const t = e.getDiscretePoints().map((e => ({

            x: e.x,
            y: e.y
        })));
    r.push(t)
} else {

const t = e.points.map((e => ({

    x: e.x,
    y: e.y
})));
r.push(t)
}
})), s.paints.push({

id: e.id,
path: t,
innerPath: e.toInnerPolygon(),
pavingOption: n(e.pavingOption),
holes: r,
material: i(e.material),
grid: a(e.grid),
pattern: e.pattern ? e.pattern.id : void 0,
leftTop: {

    x: o.minx,
    y: o.miny
}
});
const l = s.paints.length - 1;
e.boundaries.forEach((e => {

    if (!e) return;
    const t = ((e, t) => {

        const o = [],
        r = [];
        let a, s, l;
        if (e.wallPolygons.forEach((t => {

            o.push({

                path: t.points,
                pavingOption: n(t.pavingOption),
                holes: t.holes,
                material: i(t.material),
                originalMaterial: i(e.boundaryMaterial),
                id: t.id,
                originPoints: t.originPoints,
                pattern: t.pattern ? t.pattern.id : void 0
            })
    })), e.wallCorners.forEach((t => {

    r.push({

        path: t.points,
        pavingOption: n(t.pavingOption),
        holes: t.holes,
        material: i(t.material),
        originalMaterial: i(e.cornerMaterial),
        pattern: t.pattern ? t.pattern.id : void 0
    })
})), e.wallPattern) {

const {

    seam: t
} = e.wallPattern;
a = t.color, s = t.width, l = t.material
}
return {

    parent: t,
    cornerType: e.cornerType,
    boundaryType: e.boundaryType,
    seamColor: a,
    seamWidth: s,
    seamMaterial: i(l),
    width: e.width,
    wallPolygons: o,
    wallCorners: r,
    seekId: e.seekId,
    isBoundaryBrick: e.isBoundaryBrick,
    id: e.id
}
})(e, l);
t  &&  t.wallPolygons  &&  t.wallPolygons.length  &&  s.boundaries.push(t)
}))
}));
else {

    const t = _.cloneDeep(s.background);
    s.paints.push({

        id: void 0,
        path: t,
        innerPath: t,
        pavingOption: void 0,
        holes: [],
        material: i(e.backgroundMaterial),
        grid: void 0,
        pattern: void 0,
        leftTop: {

            x: 0,
            y: 0
        }
})
}
return s
},
replacePoint(e, t, o) {

    if (e   == =  t) return !1;
    const i = Object.values(e.parents),
    r = i.slice(),
    a = !!(2   == =  r.length  &&  r[0] instanceof HSCore.Model.CircleArc2d  &&  r[1] instanceof HSCore.Model.CircleArc2d  &&  l.Curve2dUtil.can2CircleArcsFormACompleteCircle(r[0], r[1], e));
    for (const r of i)
    if (r.from   == =  e ? r.from = t : r.to   == =  e  &&  (r.to = t), r.from   == =  r.to) {

        if (r instanceof n.CircleArc2d  &&  a) {

            const e = {

                curveType: "Circle2d",
                center: r.center,
                radius: r.radius
            };
        o  &&  o.push(e)
    }
r.remove()
}
return !0
},
splitCurveByPoints(e, t) {

    const o = t.sort((function (e, t) {

        return e.lerp - t.lerp
    }));
o.push({

    point: e.to,
    lerp: 1
});
const i = [];
for (let t = 0; t < o.length - 1; t++) {

    const n = o[t].point,
    r = o[t + 1].point;
    if (n   == =  r) continue;
    const a = e.createSubCurve(n, r);
    a  &&  i.push(a)
}
const n = o[0].point;
return e.to = n,
i
},
splitCricleByPoints(e, t) {

    const o = t.sort((function (e, t) {

        return e.lerp - t.lerp
    })),
i = [];
if (2  ==  o.length) {

    const t = o[0].point,
    n = o[1].point;
    if (t   == =  n) return;
    const r = e.createSubCurve(t, n, !1);
    r  &&  i.push(r);
    const a = e.createSubCurve(t, n, !0);
    a  &&  i.push(a),
    e.remove()
} else if (o.length < 2) log.warning("splitCricleByPoints() only support pointlerps with lenght > 2!", "HSCore.Util");
else {

    o.push(o[0]);
    for (let t = 0; t < o.length - 1; t++) {

        const n = o[t].point,
        r = o[t + 1].point;
        if (n   == =  r) continue;
        const a = e.createSubCurve(n, r, !1);
        a  &&  i.push(a)
    }
e.remove()
}
return i
},
getSplitPoints(e, o, i) {

    const n = GeLib.VectorUtils.toTHREEVector3(e),
    r = GeLib.VectorUtils.toTHREEVector3(o),
    a = new THREE.Line3(n, r);
    return t.Util.getThreeCurveSplitPoints(a, i)
},
getThreeCurveSplitPoints(e, t) {

    const o = [];
    for (const i of t) {

        const t = i.toTHREECurve(),
        n = GeLib.CurveUtils.getIntersectionInfo(e, t),
        r = n ? n.intersects.length : 0;
        for (let e = 0; e < r; e++) {

            const t = n.thisParams[e],
            i = n.thatParams[e],
            r = n.intersects[e];
            t > 0  &&  t < 1  &&  i > -.001  &&  i < 1.001  &&  (o.some((e => HSCore.Util.Math.isSamePoint(e.point, r)))  ||  o.push({

                point: r,
                lerp: t
            }))
    }
}
return o.sort(((e, t) => e.lerp - t.lerp)).map((e => e.point))
},
getSplitPointsFromCircle(e, t, o) {

    const a = new THREE.ArcCurve(e.center.x, e.center.y, e.radius, 0, 2 * Math.PI, !1, 0),
    l = o.getAllCurves(),
    c = [];
    for (const e of l) {

        const t = e.toTHREECurve(),
        o = GeLib.CurveUtils.getIntersectionInfo(a, t),
        l = o ? o.intersects.length : 0;
        for (let t = 0; t < l; t++) {

            const a = o.thisParams[t],
            l = o.thatParams[t],
            d = o.intersects[t];
            if (a  >=  0  &&  a  <=  1  &&  l > -.001  &&  l < 1.001  &&  !c.some((e => HSCore.Util.Math.isSamePoint(e.point, d)))) {

                let t;
                e instanceof r.Line2d ? t = {

                    point: d,
                    lerp: a,
                    point2dType: s.Point2dTypeEnum.LineArcIntersect
                } : e instanceof n.CircleArc2d  ||  e instanceof i.Circle2d ? t = {

                point: d,
                lerp: a,
                point2dType: s.Point2dTypeEnum.ArcArcIntersect
            } : log.warning("toTHREECurve do not support other types!", "HSCore.Util"),
        c.push(t)
    }
}
}
return c.sort(((e, t) => e.lerp - t.lerp))
},
splitPath(e, o) {

    const i = [];
    let n;
    for (let r = 0; r < e.length - 1; r++) {

        const a = e[r],
        s = e[r + 1];
        n = t.Util.getSplitPoints(a, s, o),
        i.xPushCollection([a, ...n])
    }
return i.push(e[e.length - 1]),
e.close  &&  (n = t.Util.getSplitPoints(e[e.length - 1], e[0], o), i.xPushCollection(n), i.close = !0),
i
},
splitCirclePath: (e, o, i) => t.Util.getSplitPointsFromCircle(e, o, i),
addPaths(e, o, i) {

    const n = new Set(i.getAllCurves()),
    r = e.map((e => t.Util.splitPath(e, n)));
    let a = !1;
    const s = [];
    for (const e of r) {

        const i = e.map((e => {

            let i = t.Util.findPoint(e, o);
            return i  ||  (i = HSCore.Model.Point2d.create(e.x, e.y), o.add(i)), i
        }));
    e.close  &&  i.push(i[0]);
    for (let e = 0; e < i.length - 1; e++) {

        const o = i[e],
        r = i[e + 1];
        let l = t.Util.findLine(o, r, n);
        const c = t.Util.isSegmentIncluded(o, r, n);
        l  ||  c  ||  (l = HSCore.Model.Line2d.create(o, r), s.push(l), n.add(l), a = !0)
    }
}
a  &&  t.Util.splitCrossedCurves(s, n, o);
const l = [];
for (const t of e)
for (const e of t) l.push(e);
const c = [];
for (const e of r)
for (const t of e) c.push(t);
return !HSCore.Util.Object.isSameArray(l, c, !0, HSCore.Util.Math.isSamePoint)
},
isSegmentIncluded(e, t, o) {

    for (const i of o)
    if (i instanceof HSCore.Model.Line2d  &&  HSCore.Util.Math.isSegmentsIncluded(e, t, i.from, i.to, u)) return !0;
    return !1
},
addCurves(e, o, i) {

    for (const t of e)
    if (t.type   == =  HSConstants.ModelClass.Line2d) t.threeCurve = GeLib.LineUtils.toTHREELine3(t.from, t.to);
    else if (t.type   == =  HSConstants.ModelClass.CircleArc2d) {

        const e = GeLib.VectorUtils.toTHREEVector3(t.center),
        o = GeLib.VectorUtils.toTHREEVector3(t.from),
        i = GeLib.VectorUtils.toTHREEVector3(t.to);
        t.threeCurve = GeLib.ArcUtils.createArcFromPoints(o, i, e, t.radius, t.clockwise)
    } else t.type   == =  HSConstants.ModelClass.Circle2d  &&  (t.threeCurve = new THREE.ArcCurve(t.center.x, t.center.y, t.radius, 0, 2 * Math.PI, t.clockwise, 0));
const n = e => {

    let i = t.Util.findPoint(e, o);
    return i  ||  (i = HSCore.Model.Point2d.create(e.x, e.y), o.add(i)),
    i
},
r = new Set(i.getAllCurves()),
a = [];

function s(e, o) {

    for (let i = 0; i < e.length - 1; i++) {

        const n = e[i],
        s = e[i + 1];
        let l = t.Util.findCurveEntity(n, s, o, r),
        c = !1;
        o.type   == =  HSConstants.ModelClass.Line2d  &&  (c = t.Util.isSegmentIncluded(n, s, r)),
        l  ||  c  ||  (l = t.Util.createSubCurveEntity(n, s, o), a.push(l), r.add(l))
    }
}
for (const o of e) {

    const e = t.Util.getThreeCurveSplitPoints(o.threeCurve, r);
    let i;
    if (o.from  &&  o.to) i = [o.from,
        ...e,
        o.to].map(n),
    s(i, o);
    else if (e.length > 1) {

        const t = e.map(n);
        t.push(t[0]),
        s(t, o)
    } else t.Util.createSubCurveEntity(void 0, void 0, o)
}
return !!a.length  &&  (t.Util.splitCrossedCurves(a, r, o), !0)
},
createSubCurveEntity: (e, t, o) => e  &&  t  &&  (o.type   == =  HSConstants.ModelClass.Circle2d  ||  o.type   == =  HSConstants.ModelClass.CircleArc2d) ? n.CircleArc2d.create(e, t, o.center, o.radius, o.clockwise) : !e  ||  !t  &&  o.type   == =  HSConstants.ModelClass.Circle2d ? i.Circle2d.create(o.center, o.radius) : e  &&  t  &&  o.type   == =  HSConstants.ModelClass.Line2d ? r.Line2d.create(e, t) : void 0,
addCirclePath(e, o, i) {

    const r = new Set(i.getAllCurves()),
    a = t.Util.splitCirclePath(e, r, i);
    if (0   == =  a.length) return !1;
    const s = GeLib.VectorUtils.toTHREEVector3(e.center);
    let l = !1;
    const c = [],
    d = a.map((e => {

        const i = e.point,
        n = e.point2dType;
        let r = t.Util.findPoint(i, o);
        return r  ||  (r = HSCore.Model.Point2d.create(i.x, i.y, n), o.add(r)), r
    }));
d.push(d[0]);
for (let o = 0; o < d.length - 1; o++) {

    const i = d[o],
    a = d[o + 1],
    h = t.Util.buildCirclePathKey(i, a, e);
    if (!t.Util.findCurve(h, r)) {

        const t = n.CircleArc2d.create(i, a, s, e.radius, !1);
        if (c.push(t), r.add(t), 3   == =  d.length) {

            const t = n.CircleArc2d.create(i, a, s, e.radius, !0);
            c.push(t),
            r.add(t)
        }
    l = !0
}
}
return l  &&  t.Util.splitCrossedCurves(c, r, o),
!0
},
splitCrossedCurves(e, o, a) {

    function s(e) {

        for (const t of a)
        if (HSCore.Util.Math.isSamePoint(e, t, u)) return t;
        const t = HSCore.Model.Point2d.create(e.x, e.y);
        return a.add(t),
        t
    }
const l = new Map,
c = (e, t) => {

    if (e.from   == =  t.point) return;
    if (e.to   == =  t.point) return;
    l.has(e)  ||  l.set(e, []);
    const o = l.get(e);
    o.map((e => e.point)).includes(t.point)  ||  o.push(t)
};
for (const t of e) {

    const e = t.toTHREECurve();
    for (const n of o) {

        if (([t.from, t.to].includes(n.from)  ||  [t.from, t.to].includes(n.to))  &&  !(t instanceof i.Circle2d  &&  n instanceof i.Circle2d)) continue;
        const o = n.toTHREECurve(),
        r = GeLib.CurveUtils.getIntersectionInfo(e, o),
        a = r ? r.intersects.length : 0;
        for (let e = 0; e < a; e++) {

            const o = r.thisParams[e],
            i = r.thatParams[e],
            a = r.intersects[e];
            o > 0  &&  o < 1  &&  i > -.001  &&  i < 1.001  &&  c(t, {

                point: s(a),
                lerp: o
            }),
        i > 0  &&  i < 1  &&  o > -.001  &&  o < 1.001  &&  c(n, {

            point: s(a),
            lerp: i
        })
}
}
}
if (0   == =  l.size) return !1;
for (const [e, o] of l) e instanceof r.Line2d  ||  e instanceof n.CircleArc2d ? t.Util.splitCurveByPoints(e, o) : e instanceof i.Circle2d  &&  t.Util.splitCricleByPoints(e, o);
return !0
},
removeDuplicateCurves(e) {

    const t = {
    };
for (const o of e) {

    const e = o.key;
    t[e] ? t[e].id > o.id ? (t[e].remove(), t[e] = o) : (o.from = void 0, o.to = void 0, o.remove()) : t[e] = o
}
return Object.values(t)
},
removeDuplicateCircleCurves(e) {

    const t = {
    };
for (const o of e) {

    let e;
    if (o.key) e = o.key;
    else {

        const t = o.center.x.toFixed(2).toString() + "-" + o.center.y.toFixed(2).toString(),
        i = o.radius.toFixed(2).toString();
        e = o.curveType + "-" + t + "-" + i
    }
t[e]  ||  (t[e] = o)
}
return Object.values(t)
},
getCurveLoops(e) {

    const t = [],
    o = [];
    for (const a of Object.keys(e)) {

        const s = e[a];
        if (s instanceof i.Circle2d) {

            const e = s.discretePoints.slice(),
            t = {

                edgeID: a,
                partner: void 0,
                reversed: !1,
                discretePts: e
            },
        i = {

            edgeID: a,
            partner: void 0,
            reversed: !0,
            discretePts: e.slice().reverse()
        };
    t.partner = i,
    i.partner = t,
    o.push({

        halfEdge1: t,
        halfEdge2: i,
        curve: s
    })
} else {

const e = s.start,
o = s.end,
i = s.getTangent(0),
l = s.getTangent(1),
c = s.direction,
d = {

    from: e,
    to: o,
    edgeID: a,
    directionF: i,
    directionT: l,
    direction: c,
    reversed: !1,
    partner: void 0,
    discretePts: void 0
},
h = {

    from: o,
    to: e,
    edgeID: a,
    directionF: l.clone().negate(),
    directionT: i.clone().negate(),
    direction: c.clone().negate(),
    reversed: !0,
    partner: void 0,
    discretePts: void 0
};
if (s instanceof n.CircleArc2d) {

    const e = s.discretePoints.slice();
    e.length > 2  &&  (e.splice(0, 1), e.splice(-1, 1)),
    d.discretePts = e.slice(),
    h.discretePts = e.reverse().slice()
} else s instanceof r.Line2d  &&  (d.discretePts = [], h.discretePts = []);
d.partner = h,
h.partner = d,
t.push({

    halfEdge1: d,
    halfEdge2: h,
    curve: s
})
}
}
return new HSCore.Util.Loop.LoopFinder(t, o)
},
mapLoopWire(e, t) {

    const o = new Map,
    i = new Set(e),
    n = new Set(t),
    r = (e, t) => {

        const o = e.boundEdgeIds,
        i = t.curves.map((e => e.id));
        return HSCore.Util.Object.isSameArray(o, i, !1)
    };
for (const e of n)
for (const t of i)
if (r(e, t)) {

    o.set(e, t),
    i.delete(t);
    break
}
return o
},
getLargestLoop(e) {

    let t,
    o;
    for (const i of e) {

        const e = GeLib.PolygonUtils.getArea(i.loopPoints);
        (!t  ||  o < e)  &&  (t = i, o = e)
    }
return t
},
mapLoopPolygon(e, o, i, n, r) {

    const a = new Map,
    s = Array.from(e.keys()),
    l = new Set(o);
    if (0   == =  s.length) return a;
    const c = [];
    for (let e = 0; e < s.length; e++) c.push(s[e].outerLoop);
    const d = t.Util.mapLoopWire(c, l);
    for (const [e, t] of d) {

        const o = t.getUniqueParent();
        o  &&  (a.set(e, o), s.xRemove(o), l.delete(e))
    }
if (r) {

    const e = [];
    for (const t of l) {

        const o = t.loopPoints;
        HSCore.Util.Math.isSamePolygon(o, r, u)  &&  e.push(t)
    }
for (const t of e) l.delete(t)
}
const h = {

    operation: HSCore.Util.Collision.ClipType.inter,
    subject_fillType: HSCore.Util.Collision.PolyFillType.positive,
    clip_fillType: HSCore.Util.Collision.PolyFillType.positive
};
for (const e of s) {

    let t,
    o;
    const n = i.get(e)  ||  {

        outer: [],
        holes: []
    };
for (const e of l) {

    const i = {

        outer: e.loopDiscretePoints,
        holes: Array.from(e.children).map((e => e.loopDiscretePoints))
    },
r = HSCore.Util.Collision.ClipFaces([i], [n], h);
let a = 0;
r  &&  r.length > 0  &&  (a = Math.abs(GeLib.PolygonUtils.getArea(r[0].outer))),
a > 0  &&  (!t  ||  o < a)  &&  (t = e, o = a)
}
t  &&  (a.set(t, e), l.delete(t))
}
return a
},
getDiscreteLoopFaceFromHalfEdgeLoop(e, t) {

    if (e.halfEdges.length < 1) return [];
    const o = [],
    i = e.halfEdges.slice();
    i.push(i[0]);
    for (let e = 0; e < i.length - 1; e++) {

        const a = i[e],
        s = i[e + 1],
        l = t[a.edgeID],
        c = t[s.edgeID],
        d = l.from   == =  c.from  ||  l.from   == =  c.to ? l.from : l.to;
        if (d  &&  (l instanceof r.Line2d  &&  o.push({

            x: d.x,
            y: d.y
        }), l instanceof n.CircleArc2d)) {

        const e = l.discretePoints.slice();
        HSCore.Util.Math.isSamePoint(e[0], d)  &&  e.reverse(),
        e.splice(0, 1),
        o.xPushCollection(e)
    }
}
return this.removeDuplicatePointsInArrayBeginEnd(o),
o
},
removeDuplicatePointsInArrayBeginEnd(e) {

    HSCore.Util.Math.isSamePoint(e[0], e[e.length - 1])  &&  e.splice(0, 1)
},
getPolygonInfoMap(e) {

    const o = new Map;
    for (const i of e.polygons) {

        const e = t.Util.getPolygonClipFace(i);
        e  &&  o.set(i, e)
    }
return o
},
getDiscretePolygonInfoMap(e) {

    const o = new Map;
    for (const i of e.polygons) {

        const e = t.Util.getDiscretePolygonClipFace(i);
        e  &&  o.set(i, e)
    }
return o
},
getPolygonClipFace(e) {

    const t = {

        outer: void 0,
        holes: void 0
    };
if (e.outerLoop  &&  e.outerLoop.points  &&  (t.outer = e.outerLoop.points.map((e => ({

    x: e.x,
    y: e.y
})))), e.innerLoops  &&  (t.holes = e.innerLoops.map((e => e.points.map((e => ({

x: e.x,
y: e.y
})))))), t.outer  &&  t.holes) return t
},
getDiscretePolygonClipFace(e) {

    const t = {

        outer: void 0,
        holes: void 0
    };
if (e.outerLoop  &&  (t.outer = e.outerLoop.getDiscretePoints()), e.innerLoops  &&  (t.holes = e.innerLoops.map((e => e.getDiscretePoints()))), t.outer  &&  t.holes) return t
},
getMixBlockClipFace(e) {

    const t = {

        outer: void 0,
        holes: void 0
    };
return t.outer = e.points.slice(),
t.holes = e.holes  ||  [],
t
},
updatePolygonsByNoCrossCurves(e, o, i, n) {

    const r = {
    };
for (const t of e) r[t.id] = t;
const a = e => {

    const t = e.boundEdgeIds.map((e => r[e])).filter((e => !!e)),
    o = HSCore.Model.Wire.create(t);
    return e.halfEdges.forEach((e => {

        o.setReverse(r[e.edgeID], e.reversed)
    })),
o
},
s = (e, t) => {

    const o = e.boundEdgeIds.map((e => r[e])).filter((e => !!e));
    t.setCurves(o),
    e.halfEdges.forEach((e => {

        t.setReverse(r[e.edgeID], e.reversed)
    }))
},
l = (e, o) => {

    o.outerLoop ? s(e, o.outerLoop) : o.setOuterLoop(a(e));
    const i = Array.from(e.children),
    n = t.Util.mapLoopWire(o.innerLoops, i),
    r = [],
    l = Array.from(n.keys());
    for (const e of i) {

        if (l.includes(e)) continue;
        const t = a(e);
        r.push(t)
    }
for (const [e, t] of n) s(e, t),
r.push(t);
o.innerLoops = r
},
c = e => {

    const t = new HSCore.Model.Polygon;
    t.setOuterLoop(a(e));
    const o = [];
    for (const t of e.children) o.push(a(t));
    return t.setInnerLoops(o),
    t
},
d = this.getCurveLoops(r).getCCWLoops(),
h = t.Util.mapLoopPolygon(o, d, i, r, n),
u = [],
g = Array.from(h.keys());
for (const e of d) {

    if (g.includes(e)) continue;
    const t = c(e);
    u.push(t)
}
for (const [e, t] of h) l(e, t),
u.push(t);
return u
},
tryMergeReduntPoint(e, t) {

    const o = Object.values(e.parents);
    if (2  ! ==   o.length) return !1;
    o.sort(((e, t) => t.length - e.length));
    const i = o[0],
    n = o[1];
    return !!this.canMergeCurve(i, n)  &&  (n.from   == =  e ? this.replacePoint(n.from, n.to, t) : n.to   == =  e  &&  this.replacePoint(n.to, n.from, t))
},
isSameCurve(e, o) {

    const i = this.toTHREECurve(e),
    n = this.toTHREECurve(o);
    return t.Util.isSameThreeCurve(i, n)
},
isSameThreeCurve(e, t) {

    if (e instanceof THREE.Line3  &&  t instanceof THREE.ArcCurve  ||  e instanceof THREE.ArcCurve  &&  t instanceof THREE.Line3) return !1;
    if (e instanceof THREE.Line3) return GeLib.LineUtils.isSameLines(e, t, u);
    {

        const o = .001;
        return GeLib.MathUtils.nearlyEqual(e.aX, t.aX, o)  &&  GeLib.MathUtils.nearlyEqual(e.aY, t.aY, o)  &&  GeLib.MathUtils.nearlyEqual(e.xRadius, t.xRadius, o)
    }
},
toTHREECurve: e => e.toTHREECurve(),
canMergeCurve(e, t) {

    return (e.from   == =  t.to  ||  e.to   == =  t.from  ||  e.from   == =  t.from  ||  e.to   == =  t.to)  &&  !!this.isSameCurve(e, t)
},
validateCurves(e) {

    const t = new Set;
    for (const o of e) o.from  &&  o.to  &&  o.from  ! ==   o.to  &&  t.add(o);
    return t
},
getCurvesWithSameWires(e) {

    const t = e.getOuterWires(),
    o = e => e.map((e => e.id)).sort().join("-"),
    i = {
    },
n = o(t);
for (const e of t)
for (const t of e.curves) o(t.getOuterWires())   == =  n  &&  (i[t.id] = t);
return Object.values(i)
},
getCurvesPoints(e) {

    const t = new Set;
    for (const o of e) o instanceof i.Circle2d  ||  (t.add(o.from), t.add(o.to));
    return t
},
getPointsCurves(e) {

    const t = new Set;
    for (const o of e)
    for (const e of Object.values(o.parents)) e instanceof a.GuideLine2d  ||  t.add(e);
    return t
},
isCircleInsideWire(e, t) {

    if (0  ==  HSCore.Util.Math.isPointInPolygon(e.center, t.getDiscretePoints())) return !1;
    for (const o of t.curves) {

        if (o instanceof i.Circle2d) break;
        const t = new THREE.Vector3(e.center.x, e.center.y, 0),
        n = new THREE.Vector3(o.from.x, o.from.y, 0),
        r = new THREE.Vector3(o.to.x, o.to.y, 0),
        a = new THREE.Line3(n, r);
        if (HSCore.Util.Math.getDistToLine(t, a)  <=  e.radius) return !1
    }
for (const o of t.getDiscretePoints())
if (HSCore.Util.Math.Vec2.distance(o, e.center)  <=  e.radius) return !1;
return !0
},
isCircleInsideOrIntersectWire(e, t) {

    if (0  ==  HSCore.Util.Math.isPointInPolygon(e.center, t.getDiscretePoints())) return !1;
    for (const o of t.curves) {

        if ((o instanceof i.Circle2d  ||  o instanceof n.CircleArc2d)  &&  HSCore.Util.Math.isSamePoint(e.center, o.center)) return !0;
        const t = new THREE.Vector3(e.center.x, e.center.y, 0),
        r = new THREE.Vector3(o.from.x, o.from.y, 0),
        a = new THREE.Vector3(o.to.x, o.to.y, 0),
        s = new THREE.Line3(r, a),
        l = HSCore.Util.Math.getDistToLine(t, s);
        if (GeLib.MathUtils.smaller(l, e.radius)) return !1
    }
for (const o of t.getDiscretePoints()) {

    const t = HSCore.Util.Math.Vec2.distance(o, e.center);
    if (GeLib.MathUtils.smaller(t, e.radius)) return !1
}
return !0
},
isCircleInsidePolygonAndNotIntersectWithInnerloops(e, t) {

    if (!1   == =  HSCore.Util.Math.isPointInPolygon(e.center, t.outerLoop.getDiscretePoints())) return !1;
    if (!1   == =  this.isCircleInsideWire(e, t.outerLoop)) return !1;
    let o = !1;
    for (const i of t.innerLoops)
    if (!0   == =  this.isCircleInsideWire(e, i)) {

        o = !0;
        break
    }
return !0  ! ==   o
},
findPoint(e, t) {

    for (const o of t)
    if (o  ! ==   e  &&  HSCore.Util.Math.isSamePoint(e, o, u)) return o
},
findLine(e, t, o) {

    const i = "Line2d-" + [e.id,
        t.id].sort().join("-");
    for (const e of o)
    if (i   == =  e.key) return e
},
findCurveEntity(e, o, i, n) {

    for (const r of n) {

        const n = r.toTHREECurve();
        if (t.Util.isSameThreeCurve(i.threeCurve, n)  &&  (!e  ||  !r.from  ||  HSCore.Util.Math.isSamePoint(e, r.from))  &&  (!o  ||  !r.to  ||  HSCore.Util.Math.isSamePoint(o, r.to))) return r
    }
},
findCurve(e, t) {

    for (const o of t)
    if (e   == =  o.key) return o
},
buildCirclePathKey(e, t, o) {

    const i = o.center.x.toFixed(2).toString() + "-" + o.center.y.toFixed(2).toString(),
    n = o.radius.toFixed(2).toString();
    return "CircleArc2d-" + [e.id,
        t.id].sort().join("-") + "-" + i + "-" + n
},
mergeSamePoints(e, t) {

    const o = [];
    for (const i of e) {

        const e = this.findPoint(i, t);
        e  &&  this.replacePoint(i, e)  &&  o.push(i)
    }
for (const e of o) t.delete(e)
},
tryMergeReduntPoints(e, o) {

    const i = new Set;
    for (const n of e) t.Util.tryMergeReduntPoint(n, o)  &&  i.add(n);
    for (const t of i) e.delete(t)
},
clearOrphanedEntities(e) {

    for (const [, t] of Object.entries(e)) t.isRoot()  ||  0  ! ==   Object.keys(t.parents).length  ||  t.removeAllChildren(!0, !0)
},
getMaterialDataForFGI: e => e instanceof HSCore.Material.Material ? e.getMaterialDataForFGI() : e instanceof HSCore.Material.MaterialData ? e.toJson() : (HSCore.Material.Util.isUseBlendOfMaterial(e)  &&  (e.color = e.blendColor), e),
getMaterialData: e => e instanceof HSCore.Material.Material ? e.getMaterialData().clone() : e instanceof HSCore.Material.MaterialData ? e.clone() : e
},
t.GridUtil = {

    randomChangePolygonsInGrid: (e, t, o) => {

        if (0   == =  e.length) return;
        if (0   == =  t.length) return;
        let i,
        n;
        if (o) {

            const t = e.length;
            i = o.map((e => parseInt((t * e).toString(), 10)));
            const r = i.reduce(((e, t) => e + t), 0);
            n = t - r
        } else {

        const o = parseInt((e.length / t.length).toString(), 10);
        i = Array.from({

            length: t.length
        }, (() => o)),
    n = e.length % t.length
}
for (let e = 0; e < n; e++) i[e % i.length]++;
const r = Array.from({

    length: e.length
}, ((e, t) => t)),
a = Array.from({

    length: i.length
}, (() => []));
var s,
l;
s = r,
l = a,
i.forEach(((e, t) => {

    for (; l[t].length < e;) {

        const e = parseInt((Math.random() * s.length).toString(), 10);
        l[t].includes(s[e])  ||  (l[t].push(s[e]), s.splice(e, 1))
    }
})),
a.forEach(((o, i) => {

    o.forEach((o => {

        const n = e[o];
        if (h.Logger.console.assert(n, "undefined polygon"), !n) return;
        const r = n.material.clone();
        Object.assign(r, t[i]), n.setMaterial(r)
    }))
}))
},
calculateGridShapeInfos: (e, t, o, i, n, r) => {

    const a = e.toInnerPolygon(),
    s = [],
    l = e.getInnerBoundaryPoints();
    if (!l.length) return s;
    const d = HSCore.Paint.MixPaint.getBoundingBox(l),
    h = new HSCore.Util.Math.Vec2(d.width, d.length).magnitude(),
    u = Math.ceil(h / t) + 1,
    g = Math.ceil(h / o) + 1,
    p = [],
    f = [],
    m = i - Math.floor(i / t) * t,
    y = n - Math.floor(n / o) * o,
    _ = {

        operation: HSCore.Util.Collision.ClipType.inter,
        closed: !0
    },
C = new HSCore.Util.Math.Vec2(.5 * t, .5 * o),
S = (t, o, i = 0) => {

    t.forEach((e => {

        const t = c.BoundingBox2D.getBound(e),
        o = t.center.clone();
        o.x  -=  t.min.x, o.y  -=  t.min.y;
        const n = {

            path: e,
            pavingOption: {

                point: o,
                rotation: i,
                defaultOffsetX: -C.x,
                defaultOffsetY: -C.y
            }
    };
s.push(n)
}));
const n = [e.getInnerBoundaryPoints()];
o.forEach((e => {

    const t = [];
    e.forEach((e => {

        t.push(new HSCore.Util.Math.Vec2(e.x, e.y))
    }));
const o = c.BoundingBox2D.getBound(t),
r = HSCore.Util.Collision.ClipPolygon([e], n, _);
for (let e = 0; e < r.length; e++) {

    const t = [];
    r[e].forEach((e => {

        t.push(new HSCore.Util.Math.Vec2(e.x, e.y))
    }));
const n = c.BoundingBox2D.getBound(t),
a = o.center.clone();
a.x  -=  n.min.x, a.y  -=  n.min.y;
const l = {

    path: r[e],
    pavingOption: {

        point: a,
        rotation: i,
        defaultOffsetX: -C.x,
        defaultOffsetY: -C.y
    }
};
s.push(l)
}
}))
};
return HSCore.Util.Math.isZero(r) ? (() => {

    for (let e = 0; e < g; e++)
    for (let i = 0; i < u; i++) {

        const n = [new HSCore.Util.Math.Vec2(m - t + d.minx + i * t, y - o + d.miny + e * o), new HSCore.Util.Math.Vec2(m - t + d.minx + (i + 1) * t, y - o + d.miny + e * o), new HSCore.Util.Math.Vec2(m - t + d.minx + (i + 1) * t, y - o + d.miny + (e + 1) * o), new HSCore.Util.Math.Vec2(m - t + d.minx + i * t, y - o + d.miny + (e + 1) * o)];
        HSCore.Util.Math.isPolygonOnPolygon(n, a) ? p.push(n) : HSCore.Util.Math.isPolygonOverlapped(n, a)  &&  f.push(n)
    }
S(p, f)
})() : ((e, i, n, r, s) => {

const l = 4 * (g + 2),
c = 4 * (u + 2);
for (let n = 0; n < l; n++)
for (let l = 0; l < c; l++) {

    const c = [{

            x: m - t + r + d.minx + l * t,
            y: y - o + s + d.miny + n * o
        }, {

        x: m - t + r + d.minx + (l + 1) * t,
        y: y - o + s + d.miny + n * o
    }, {

    x: m - t + r + d.minx + (l + 1) * t,
    y: y - o + s + d.miny + (n + 1) * o
}, {

x: m - t + r + d.minx + l * t,
y: y - o + s + d.miny + (n + 1) * o
}],
h = [];
c.forEach((t => {

    h.push(HSCore.Util.Math.rotatePointCW(e, t, -i))
})), HSCore.Util.Math.isPolygonOnPolygon(h, a) ? p.push(h) : HSCore.Util.Math.isPolygonOverlapped(h, a)  &&  f.push(h)
}
S(p, f, n)
})({

x: i + d.minx,
y: n + d.miny
}, HSCore.Paint.MixPaint.gridRotation(r), r, -t * u, -o * g),
s
},
reshapeGrid(e, o, i, n, r, a, s) {

    const l = e => {

        e.materials = e.materials.map((e => ({

            seekId: e.seekId,
            polygons: [],
            percent: e.percent
        }))),
    e.polygons.forEach((t => {

        const o = e.materials.find((e => e.seekId   == =  t.material.seekId));
        o ? o.polygons.push(t.id) : h.Logger.console.assert(!1, "grid polygon invalid")
    })),
e.materials = e.materials.filter((e => 0  ! ==   e.polygons.length))
},
c = e.grid.tileSizeX,
d = e.grid.tileSizeY,
u = e.grid;
for (const e of u.materials)
if (e.polygons.length > 0  &&  !u.polygons.find((t => t.id   == =  e.polygons[0]))) {

    l(u);
    break
}
const g = u.materials,
p = t.GridUtil.calculateGridShapeInfos(e, c, d, r, a, s),
f = [],
m = u.polygons;
let y;
if (!y  &&  m  &&  m.length > 0  &&  (y = m[0].material), !y  &&  g  &&  g.length > 0  &&  (y = g[0]), !y  &&  u.materials  &&  u.materials.length > 0  &&  (y = u.materials[0]), !y) return;
const _ = u.materials.map((e => e.percent));
for (const e of p) {

    const t = HSCore.Model.MixBlock.create(e.path, []);
    t.setMaterial(y.clone()),
    t.setOriginPoints(e.path),
    t.parentgrid = u,
    t.setPavingOptionArgs(Object.assign(Object.assign({
    }, t.pavingOption), e.pavingOption)),
f.push(t)
}
const C = [];
for (const e of g) e.polygons.length > 0  &&  C.push(u.polygons.find((t => t.id   == =  e.polygons[0])).material);
t.GridUtil.randomChangePolygonsInGrid(f, C, _),
u.polygons = f,
l(u)
}
}
}
