/**
 * Module: Sketch2dBuilder
 * Original ID: 81346
 * Exports: Sketch2dBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch2dBuilder = void 0;
const i = o(482),
n = o(46088),
r = o(85409),
a = o(23005),
s = o(23448);
t.Sketch2dBuilder = class {

    constructor(e) {

        this.tol = HSConstants.Constants.SKETCH2D_LENGTH_TOL,
        this._loopClipFace = new WeakMap,
        this._faceLoopOverlapArea = new WeakMap,
        this._copyFacePropsPairs = [],
        this.currentCurves = [],
        this.currentPoints = [],
        this.oldFace2dInfoMap = new Map,
        this.entityMap = {
        },
    this._splitCurvesMap = new Map,
    this.sketch2d = e,
    this.background = e.background
}
_getLoopClipFace(e) {

    if (this._loopClipFace.has(e)) return this._loopClipFace.get(e);
    const t = r.Util.getLoopClipFace(e);
    return this._loopClipFace.set(e, t),
    t
}
_getFaceLoopOverlapArea(e, t) {

    let o = this._faceLoopOverlapArea.get(e);
    if (o  ||  (o = new WeakMap, this._faceLoopOverlapArea.set(e, o)), o.has(t)) return o.get(t);
    const i = this.oldFace2dInfoMap.get(e),
    n = this._getLoopClipFace(t);
    if (i  &&  n) {

        const e = r.Util.getClipFaceOverlapArea(i, n);
        return o.set(t, e),
        e
    }
return 0
}
isCurveOnBackground(e) {

    let t;
    const o = e;
    return t = o instanceof HSCore.Model.Line2d ? [o.from,
        o.middle,
        o.to] : o.discretePoints,
    t.every((e => this.isPointOnBackground(e)))
}
isPointOnBackground(e) {

    return this.background.isPointOnOutline(e)
}
isSamePoint(e, t) {

    return HSCore.Util.Math.isSamePoint(e, t, .001)
}
preBuild() {

    this._backgroundInfo = s.CurveInfoUtil.getBackgroundInfo(this.background),
    this.currentCurves = this.sketch2d.getAllCurves(),
    this.currentPoints = this.sketch2d.getAllPoints(),
    this.oldFace2dInfoMap = r.Util.getFaceInfoMap(this.sketch2d);
    const e = {
    };
this.sketch2d.traverse((t => {

    e[t.id] = t
})),
this.entityMap = e
}
postBuild() {

    this.clearOrphanedEntities(),
    this.updateBackgroundFlag(),
    this.sketch2d.verify();
    const e = this._copyFacePropsPairs;
    this.sketch2d.dispatchBuildCompleteSignal(e)
}
updateBackgroundFlag() {

    const e = this.sketch2d,
    t = r.Util.getChildPoint2d(e),
    o = r.Util.getChildCurves(e);
    for (const e of t) e.isbackground = this.isPointOnBackground(e);
    for (const e of o) e.isbackground = this.isCurveOnBackground(e)
}
updateFlagByBackground(e) {

    const t = this.sketch2d,
    o = r.Util.getChildPoint2d(t),
    i = r.Util.getChildCurves(t);
    for (const t of o) t.isbackground = e.isPointOnOutline(t);
    for (const t of i) {

        let o;
        o = t instanceof HSCore.Model.Line2d ? [t.from,
            t.middle,
            t.to] : t.discretePoints,
        t.isbackground = o.every((t => e.isPointOnOutline(t)))
    }
}
_deleteCurves(e) {

    for (const t of e) {

        const e = t;
        e.remove(),
        e.from  &&  (e.from = void 0),
        e.to  &&  (e.to = void 0),
        this.currentCurves.xRemove(e)
    }
}
_addEntity(e) {

    this.entityMap[e.id] = e,
    e instanceof a.Point2d  &&  this.currentPoints.push(e),
    e instanceof n.Curve2d  &&  this.currentCurves.push(e)
}
clearOrphanedEntities() {

    Object.values(this.entityMap).forEach((e => {

        e.isRoot()  ||  0  ! ==   Object.keys(e.parents).length  ||  e.removeAllChildren(!0, !0)
    }))
}
createFace(e, t) {

    const o = new i.Face2d;
    return o.init(e, t),
    this._addEntity(o),
    o
}
createPoint(e, t) {

    const o = HSCore.Model.Point2d.create(e, t);
    return this._addEntity(o),
    o
}
createCircle(e, t) {

    const o = HSCore.Model.Circle2d.create(e, t);
    return this._addEntity(o),
    o
}
createCircleArc(e, t, o, i, n) {

    const r = HSCore.Model.CircleArc2d.create(e, t, o, i, n);
    return this._addEntity(r),
    r
}
createLine(e, t) {

    const o = HSCore.Model.Line2d.create(e, t);
    return this._addEntity(o),
    o
}
createCurveEntity(e) {

    if (e.type   == =  HSConstants.ModelClass.CircleArc2d) {

        const t = this.getOrCreatePoint2d(e.from),
        o = this.getOrCreatePoint2d(e.to);
        if (t   == =  o) return null;
        const {

            center: i,
            radius: n,
            clockwise: r
        } = e;
    return this.createCircleArc(t, o, i, n, r)
}
if (e.type   == =  HSConstants.ModelClass.Circle2d) {

    const {

        center: t,
        radius: o
    } = e;
return this.createCircle(t, o)
}
if (e.type   == =  HSConstants.ModelClass.Line2d) {

    const t = this.getOrCreatePoint2d(e.from),
    o = this.getOrCreatePoint2d(e.to);
    if (t   == =  o) return null;
    const i = Object.values(t.parents),
    n = Object.values(o.parents);
    return i.filter((e => n.indexOf(e) > -1)).filter((e => e instanceof HSCore.Model.Line2d)).length > 0 ? null : this.createLine(t, o)
}
return null
}
createWire(e) {

    const t = HSCore.Model.Wire.create(e);
    return this._addEntity(t),
    t
}
createWireByLoop(e) {

    const t = this.entityMap,
    o = e.boundEdgeIds.map((e => t[e])).filter((e => !!e)),
    i = this.createWire(o);
    return e.halfEdges.forEach((e => {

        i.setReverse(t[e.edgeID], e.reversed)
    })),
i
}
updateWireByLoop(e, t) {

    const o = this.entityMap,
    i = e.boundEdgeIds.map((e => o[e])).filter((e => !!e));
    t.setCurves(i),
    e.halfEdges.forEach((e => {

        t.setReverse(o[e.edgeID], e.reversed)
    }))
}
updateFaceByLoop(e, t) {

    t.outerLoop ? this.updateWireByLoop(e, t.outerLoop) : t.setOuterLoop(this.createWireByLoop(e));
    const o = Array.from(e.children),
    i = r.Util.mapLoopWire(t.innerLoops, o),
    n = [];
    for (const t of e.children)
    if (i.has(t)) {

        const e = i.get(t);
        this.updateWireByLoop(t, e),
        n.push(e)
    } else {

    const e = this.createWireByLoop(t);
    n.push(e)
}
t.setInnerLoops(n)
}
createFaceByLoop(e, t) {

    const o = this.createWireByLoop(e),
    i = [];
    for (const t of e.children) i.push(this.createWireByLoop(t));
    const n = this.createFace(o, i);
    return t  &&  this.copyFaceProps(t, n),
    n
}
copyFaceProps(e, t) {

    const o = e.id,
    i = t.id;
    this._copyFacePropsPairs.push({

        srcId: o,
        destId: i
    })
}
mapLoopToFace2d(e) {

    const t = new Map,
    o = new Set(this.oldFace2dInfoMap.keys()),
    i = new Set(e);
    for (const e of Array.from(o))
    for (const n of i) r.Util.isLoopMatchWire(n, e.outerLoop)  &&  (t.set(n, e), i.delete(n), o.delete(e));
    for (const e of o) {

        let o,
        n;
        for (const t of i) {

            const i = this._getFaceLoopOverlapArea(e, t);
            i > 0  &&  (!o  ||  n < i)  &&  (o = t, n = i)
        }
    o  &&  (t.set(o, e), i.delete(o))
}
return t
}
updateFacesFromNoCrossCurves(e, t = !0) {

    const o = this.currentCurves,
    i = this.getBackgroundInfo().clipFaces,
    n = r.Util.getCurveLoops(o).getCCWLoops(),
    a = this.oldFace2dInfoMap,
    s = e => {

        for (const [t, o] of a)
        if (r.Util.isPointInSideClipFaces(e, [o])) return t;
        return null
    },
l = [],
c = [];
n.forEach((o => {

    const n = this._getLoopClipFace(o),
    a = HSCore.Util.Math.getPointInPolygonWithHoles(n.outer, n.holes);
    if (a) return i  &&  r.Util.isPointInSideClipFaces(a, i) ? e  &&  r.Util.isPointInSideClipFaces(a, e) ? (c.push(o), void l.push(o)) : void ((t  ||  s(a))  &&  l.push(o)) : void 0
}));
const d = l.filter((e => !c.includes(e))),
h = this.mapLoopToFace2d(d),
u = l.filter((e => !h.has(e)));
let g = l.filter((e => h.has(e)));
const p = [];
return u.forEach((e => {

    const t = this._getLoopClipFace(e),
    o = HSCore.Util.Math.getPointInPolygonWithHoles(t.outer, t.holes),
    i = o  &&  s(o),
    n = this.createFaceByLoop(e, i);
    n  &&  p.push(n)
}), this),
g = (e => {

    const t = this.entityMap,
    o = [],
    i = [];
    for (let n = 0; n < e.length; n++) {

        const r = h.get(e[n]);
        if (r.outerLoop) {

            const o = e[n].boundEdgeIds.map((e => t[e])).filter((e => !!e));
            if (r.outerLoop.curves.some((e => !o.includes(e)))) {

                i.push(e[n]);
                continue
            }
    }
o.push(e[n])
}
return o.xPushCollection(i), o
})(g),
g.forEach((e => {

    const t = h.get(e);
    this.updateFaceByLoop(e, t), p.push(t)
}), this),
p
}
getPathsInfo(e) {

    let t = [],
    o = [];
    for (let i of e) {

        if (i.length > 1  &&  this.isSamePoint(i[0], i[i.length - 1])  &&  (i = i.slice(0, -1), i.close = !0), i.length < 2) continue;
        const e = s.CurveInfoUtil.getPathInfo(i, i.close);
        t = t.concat(e.curveInfos),
        o = o.concat(e.clipFaces)
    }
return {

    clipFaces: o,
    curveInfos: t
}
}
clipLinePathsByBackground(e) {

    const t = this.getBackgroundInfo(),
    o = this.getPathsInfo(e);
    return r.Util.intersection(o, t, this.tol)
}
_removeOutsideCurves() {

    const {

        clipFaces: e
    } = this.getBackgroundInfo(),
t = this.currentCurves.filter((t => {

    const o = s.Curve2dUtil.getCurveEntityInfo(t);
    return !r.Util.isPointInSideClipFaces(o.middle, e, !0, this.tol)
}));
this._deleteCurves(t)
}
addBackground(e = {
}) {

this.preBuild();
const {

    curveInfos: t,
    clipFaces: o
} = this.getBackgroundInfo();
this.addCurvesFromInfos(t),
this.removeDuplicateCurves(),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(o, e.hasBackground),
this.postBuild()
}
addPaths(e, t = {
}) {

this.preBuild();
const {

    curveInfos: o,
    clipFaces: i
} = this.clipLinePathsByBackground(e);
this.addCurvesFromInfos(o),
this.removeDuplicateCurves(),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(i, t.hasBackground),
this.postBuild()
}
addCirclePath(e, t = {
}) {

this.preBuild();
const {

    curveInfos: o,
    clipFaces: i
} = this.clipCirclePathByBackground(e);
this.addCurvesFromInfos(o),
this.removeDuplicateCurves(),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(i, t.hasBackground),
this.postBuild()
}
addCurvePath(e, t = {
}) {

this.preBuild();
const o = [s.CurveInfoUtil.getCurvePathClipFace(e)];
this.addCurvesFromInfos(e),
this.removeDuplicateCurves(),
this.clipWithBackground(o),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(o, t.hasBackground),
this.postBuild()
}
updateAfterChanges(e, t, o, i, n = {
}) {

this.preBuild(),
this.mergeSamePoints(t),
this.splitCurrentCurves(e);
const {

    curveInfos: r
} = this.getBackgroundInfo();
if (this.addCurvesFromInfos(r), this._removeOutsideCurves(), this.removeDuplicateCurves(), this.tryMergeReduntPoints(), this.sketch2d.faces = this.updateFacesFromNoCrossCurves(void 0, n.hasBackground), o  &&  i) {

    const e = Array.isArray(o),
    t = Array.isArray(i);
    e  &&  t  &&  o.length   == =  i.length ? i.forEach(((e, t) => this.copyFaceProps(o[t], i[t]))) : e  ||  t  ||  this.copyFaceProps(o, i)
}
n  &&  n.disablePost  ||  this.postBuild()
}
removeCurves(e, t, o = {
}) {

this.preBuild(),
t  &&  this.oldFace2dInfoMap.delete(t);
const i = new Set(e);
this._deleteCurves(i),
this.tryMergeReduntPoints();
const {

    curveInfos: n
} = this.getBackgroundInfo();
this.addCurvesFromInfos(n),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(void 0, o.hasBackground),
this.postBuild()
}
removeFace(e) {

    this.preBuild();
    const t = r.Util.getChildPoint2d(e);
    this.tryMergeReduntPoints(t),
    this.postBuild()
}
_getLargestBackgroundFace() {

    const e = this.sketch2d.faces.filter((e => e.hasBackgroundCurve()));
    let t,
    o = null;
    for (const i of e) {

        const e = r.Util.getOuterArea(i);
        (!o  ||  t < e)  &&  (o = i, t = e)
    }
return o
}
_removeNoBackgroundCurve(e) {

    const t = [];
    for (const o of e) o.isBackground()  &&  (this._splitCurvesMap.get(o)  ||  [o]).forEach((e => {

        this.isCurveOnBackground(e)  ||  t.push(e)
    }));
this._deleteCurves(t)
}
changeBackground(e, t = {
}) {

if (this.background.isSameBackground(e, this.tol)) return !1;
this.background = e,
this.sketch2d.background = e;
const o = this._getLargestBackgroundFace(),
i = o ? o.getAllCurves() : [];
this.preBuild();
const {

    curveInfos: n
} = this.getBackgroundInfo();
return this.addCurvesFromInfos(n),
t  &&  t.keepBackgroundCurve  ||  this._removeNoBackgroundCurve(i),
this._removeOutsideCurves(),
this.tryMergeReduntPoints(),
this.sketch2d.faces = this.updateFacesFromNoCrossCurves(void 0, t.hasBackground),
this.postBuild(),
!0
}
getBackgroundInfo() {

    return this._backgroundInfo
}
getCirclePathInfo(e) {

    const {

        center: t,
        radius: o
    } = e;
return s.CurveInfoUtil.getCircleInfo(t, o)
}
clipCirclePathByBackground(e) {

    const t = this.getBackgroundInfo(),
    o = this.getCirclePathInfo(e);
    return r.Util.intersection(o, t)
}
addCurvesFromInfos(e, t = !0) {

    s.CurveInfoUtil.paddingCurveInfos(e);
    const o = this.currentCurves.map((e => s.Curve2dUtil.getCurveEntityInfo(e))),
    {

        splitedCurves: i
    } = s.CurveInfoUtil.splitCurveInfos(e, o),
n = [],
r = this.currentCurves.slice();
for (const e of i) {

    if (t  &&  this._isCurveOverlapped(e, r)) continue;
    const o = this.createCurveEntity(e);
    o  &&  n.push(o)
}
n.length > 0  &&  this.splitCurrentCurves()
}
_isCurveOverlapped(e, t) {

    const o = this.tol;
    for (const i of t) {

        const t = i;
        if (t instanceof HSCore.Model.Line2d  &&  e.type   == =  HSConstants.ModelClass.Line2d  &&  HSCore.Util.Math.isSegmentsIncluded(e.from, e.to, t.from, t.to, .001)) return t;
        if (t instanceof HSCore.Model.Circle2d  &&  e.type   == =  HSConstants.ModelClass.Circle2d  &&  this.isSamePoint(t.center, e.center)  &&  HSCore.Util.Math.nearlyEquals(t.radius, e.radius, o)) return t;
        if (t instanceof HSCore.Model.CircleArc2d  &&  e.type   == =  HSConstants.ModelClass.CircleArc2d) {

            const i = t.toTHREECurve(),
            n = GeLib.VectorUtils.toTHREEVector3(e.from),
            r = GeLib.VectorUtils.toTHREEVector3(e.to),
            a = GeLib.VectorUtils.toTHREEVector3(e.middle);
            if (this.isSamePoint(t.center, e.center)  &&  HSCore.Util.Math.nearlyEquals(t.radius, e.radius, o)  &&  GeLib.ArcUtils.isPointOnArc(i, n, o)  &&  GeLib.ArcUtils.isPointOnArc(i, r, o)  &&  GeLib.ArcUtils.isPointOnArc(i, a, o)) return t
        }
}
return !1
}
getOrCreatePoint2d(e, t = HSConstants.Constants.SKETCH2D_LENGTH_TOL) {

    for (const t of this.currentPoints) {

        if (e   == =  t) return t;
        if (this.isSamePoint(e, t)) return t
    }
return this.createPoint(e.x, e.y)
}
removeDuplicateCurves() {

    const e = [],
    t = {
    };
for (const o of this.currentCurves) {

    const i = o.key;
    i  &&  (t[i] ? t[i].id > o.id ? (e.push(t[i]), t[i] = o) : e.push(o) : t[i] = o)
}
this._deleteCurves(e)
}
findOverlapPoint(e) {

    for (const t of this.currentPoints)
    if (t  ! ==   e  &&  this.isSamePoint(e, t)) return t;
    return null
}
mergeSamePoints(e) {

    e  &&  e.length  ||  (e = this.currentPoints);
    for (const t of e) {

        const e = this.findOverlapPoint(t);
        e  &&  this._replacePoint(t, e)  &&  this.currentPoints.xRemove(t)
    }
}
_replacePoint(e, t) {

    if (e   == =  t) return;
    const o = Object.values(e.parents),
    i = o.slice(),
    n = !!(2   == =  i.length  &&  i[0] instanceof HSCore.Model.CircleArc2d  &&  i[1] instanceof HSCore.Model.CircleArc2d  &&  s.Curve2dUtil.can2CircleArcsFormACompleteCircle(i[0], i[1], e));
    for (const i of o) {

        const o = i;
        if (o.from   == =  e ? o.from = t : o.to   == =  e  &&  (o.to = t), o.from   == =  o.to) {

            if (o instanceof HSCore.Model.CircleArc2d  &&  n) {

                let e = s.Curve2dUtil.findCircle2d(o.center, o.radius, this.currentCurves);
                e  ||  (e = this.createCircle(o.center, o.radius))
            }
        this._deleteCurves([o])
    }
}
}
_tryMergeReduntPoint(e) {

    const t = Object.values(e.parents);
    if (2  ! ==   t.length) return;
    t.sort(((e, t) => t.length - e.length));
    const o = t[0],
    i = t[1];
    return s.Curve2dUtil.canMergeCurve(o, i) ? i.from   == =  e ? this._replacePoint(i.from, i.to) : i.to   == =  e ? this._replacePoint(i.to, i.from) : void 0 : void 0
}
tryMergeReduntPoints(e) {

    e = e  ||  this.currentPoints.slice();
    for (const t of e) this._tryMergeReduntPoint(t)
}
splitCurrentCurves(e) {

    const t = new Map,
    o = this.currentCurves.map((e => {

        const o = s.CurveInfoUtil.curveInfoToTHREECurve(e);
        return t.set(o, e), o.id = e.id, o
    })),
i = new Map;
for (let e = 0; e < o.length - 1; e++) {

    const t = o[e],
    n = o.slice(e + 1);
    s.ThreeUtil.getIntersectionInfo(t, n, i, this.tol)
}
for (const [e, o] of i) {

    const i = t.get(e);
    i  &&  o  &&  (i instanceof HSCore.Model.Circle2d ? 1  ! ==   o.length  &&  this.splitClosedCurveByPoints(i, o) : this.splitCurveByPoints(i, o, this.tol))
}
}
clipWithBackground(e) {

    const {

        curveInfos: t,
        clipFaces: o
    } = this.getBackgroundInfo(),
i = t.map((e => e.threeCurve)),
n = o,
a = new Map,
l = this.currentCurves.map((e => {

    const t = s.CurveInfoUtil.curveInfoToTHREECurve(e);
    return a.set(t, e), t
})),
c = new Map;
for (const e of l) s.ThreeUtil.getIntersectionInfo(e, i, c);
for (const [e, t] of c) {

    const o = a.get(e);
    o  &&  t  &&  (o instanceof HSCore.Model.Circle2d ? this.splitClosedCurveByPoints(o, t) : this.splitCurveByPoints(o, t))
}
const d = this.currentCurves.filter((e => {

    const t = s.Curve2dUtil.getCurveEntityInfo(e);
    return !r.Util.isPointInSideClipFaces(t.middle, n, !0)
})),
h = Array.from(this.oldFace2dInfoMap.values()).concat(e  ||  []);
let u = s.CurveInfoUtil.splitCurveInfosByIntersectionMap(t, c);
u = u.filter((e => r.Util.isPointInSideClipFaces(e.middle, h))),
u.forEach((e => this.createCurveEntity(e))),
this._deleteCurves(d)
}
splitCurveByPoints(e, t, o = HSConstants.Constants.SKETCH2D_LENGTH_TOL) {

    if (o = o  ||  this.tol, !t) return;
    const i = e,
    n = t.filter((e => {

        const t = e.point;
        return !(i.from  &&  this.isSamePoint(i.from, t)  ||  i.to  &&  this.isSamePoint(i.to, t))
    }));
if (n.length < 1) return;
n.sort(((e, t) => e.lerp - t.lerp)).map((e => {

    e.point = this.getOrCreatePoint2d(e.point, o)
}), this),
n.push({

    point: i.to,
    lerp: 1
});
const r = [];
for (let e = 0; e < n.length - 1; e++) {

    const t = n[e].point,
    o = n[e + 1].point;
    if (t   == =  o) continue;
    const a = i.createSubCurve(t, o);
    a  &&  (this._addEntity(a), r.push(a))
}
const a = [i,
    ...r];
this._splitCurvesMap.set(i, a);
const l = n[0].point;
i.to = l,
s.Curve2dUtil.replaceCurve(i, a)
}
splitClosedCurveByPoints(e, t) {

    const o = t.slice();
    o.sort(((e, t) => e.lerp - t.lerp)).map((e => {

        e.point = this.getOrCreatePoint2d(e.point)
    }), this),
o.push(o[0]);
const i = [];
for (let t = 0; t < o.length - 1; t++) {

    const n = o[t].point,
    r = o[t + 1].point;
    if (n   == =  r) continue;
    const a = e.createSubCurve(n, r);
    a  &&  (this._addEntity(a), i.push(a))
}
this._splitCurvesMap.set(e, i),
this._deleteCurves([e]),
s.Curve2dUtil.replaceCurve(e, i)
}
}
}
