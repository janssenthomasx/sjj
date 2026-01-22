/**
 * Module: OpeningSnapHelper
 * Original ID: 12137
 * Exports: OpeningSnapHelper, ZRotation
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningSnapHelper = void 0;
const i = o(55256),
n = o(62266),
r = o(14908);
t.OpeningSnapHelper = class {

    constructor(e, t, o = !1, i = !1) {

        this._opening = e,
        this._layer = t  ||  HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
        this._refreshMultiWallSnapInfo(),
        this._isDisableLeftRightSnap = o,
        this._isMigration = i
    }
_refreshMultiWallSnapInfo() {

    if (this._opening instanceof n.ParametricOpening) {

        const e = this._opening.getWallType();
        e.length > 1  &&  !this._opening.contentType.isTypeOf(/inner bay window/)  &&  (this.multiSnapInfos = this.getMultiWallSnapInfo(e))
    }
}
snapToWall(e) {

    var t;
    e  &&  e  ! ==   this._layer  &&  (this._layer = e, this._opening.replaceParent(e), this._refreshMultiWallSnapInfo());
    let o = .3,
    r = !1;
    const a = null   == =  (t = this._opening.host)  ||  void 0   == =  t ? void 0 : t.id;
    if (this.multiSnapInfos) {

        const e = this.multiSnapInfos.map((e => {

            let t, o;
            return e.snapPos instanceof i.Curve2d ? (t = i.MathAlg.Distance.pointToCurve2d(this._opening, e.snapPos), o = e.hostWall.jointCurve.getMidPt()) : (o = e.snapPos, t = o.distanceTo(this._opening)), {

                point: o,
                dis: t,
                snapInfo: e
            }
    }));
if (e.sort(((e, t) => e.dis - t.dis)), e.length > 0) {

    const {

        dis: t,
        point: o,
        snapInfo: i
    } = e[0];
return t < 1  &&  (this.placeOpening(i.hostWall, this._opening, o, i.direction.reversed()), this._opening.setEdgeList(i.edgeList), !0)
}
} else if (this._opening instanceof n.Opening  &&  this._opening.contentType.isTypeOf(/slab*/)) {

const e = new i.Vector2(this._opening.x - this._opening.XSize / 2, this._opening.y + this._opening.YSize / 2),
t = new i.Vector2(this._opening.x + this._opening.XSize / 2, this._opening.y + this._opening.YSize / 2),
o = new i.Vector2(this._opening.x - this._opening.XSize / 2, this._opening.y - this._opening.YSize / 2),
n = new i.Vector2(this._opening.x - this._opening.XSize / 2, this._opening.y - this._opening.YSize / 2),
a = [];
if (this._layer.forEachWall((r => {

    const s = r.jointCurve.getProjectedPtBy(this._opening),
    l = new i.Vector2(1, 0),
    c = s.subtract(this._opening),
    d = l.angleTo(c);
    let h = new i.Vector2;
    d  >=  0  &&  d  <=  Math.PI / 2 ? h = t : d > Math.PI / 2  &&  d  <=  Math.PI ? h = e : d > Math.PI  &&  d  <=  3 * Math.PI / 2 ? h = o : d > 3 * Math.PI / 2  &&  d  <=  2 * Math.PI  &&  (h = n);
    const u = i.MathAlg.Distance.pointToCurve2d(h, r.jointCurve);
    if (u < .3) {

        const e = r.jointCurve.getProjectedPtBy(h).subtract(h).normalize().multiply(u).subtract(c.normalize().multiply(r.width / 2));
        a.push({

            dis: u,
            offset: e
        })
}
return !1
})), r = a.length > 0, a.sort(((e, t) => e.dis - t.dis)), a.length > 0) {

const e = a[0].offset;
this._opening.x = this._opening.x + e.x,
this._opening.y = this._opening.y + e.y
}
if (a.length > 1) {

    const e = a[0].offset,
    t = a[1].offset;
    let o;
    o = e.cross(t) > 0 ? e.vecRotate(Math.PI / 2).normalize() : e.vecRotate(-Math.PI / 2).normalize(),
    o.multiply(t.dot(o)),
    this._opening.x = this._opening.x + o.x,
    this._opening.y = this._opening.y + o.y
}
const s = new i.Vector2(this._opening),
l = Object.values(this._layer.floorSlabs).find((e => {

    const t = HSCore.Util.TgSlab.getSlabMaxPath(e),
    o = new i.Loop(t.outer),
    n = t.holes.map((e => new i.Loop(e))),
    r = new i.Polygon([o, ...n]);
    return 0  ! ==   i.MathAlg.PositionJudge.ptToPolygon(s, r)
}));
l  ! ==   this._opening.getHost()  &&  (l  &&  HSCore.Util.Slab.autoFitToSlab(l, this._opening), this._opening.host = l)
} else if (this._opening instanceof n.ParametricOpening  &&  this._opening.contentType.isTypeOf(/inner bay window/)) {

const e = Object.values(this._layer.walls).map((e => {

    let t = Number.MAX_VALUE;
    return t = i.MathAlg.Distance.pointToCurve2d(this._opening, e.jointCurve), {

        dis: t,
        wall: e
    }
})).sort(((e, t) => e.dis - t.dis));
if (e.length > 0) {

    const {

        wall: t
    } = e[0];
r = this._snapInnerBayWindow(new i.Vector2(this._opening), t)
}
} else {

const e = this._opening.getUniqueParent()  ||  this._layer,
t = Object.values(e.walls).map((e => ({

    dis: this.canSnapToWall(this._opening, e) ? i.MathAlg.Distance.pointToCurve2d(this._opening, e.jointCurve) : Number.MAX_VALUE,
    wall: e
}))).sort(((e, t) => e.dis - t.dis));
if (t.length > 0) {

    const {

        dis: e,
        wall: s
    } = t[0];
s.id   == =  a  &&  (o = .1);
let l = this._opening.XSize;
if (this._opening instanceof n.ParametricOpening  &&  (l = this._opening.XLength), e < 1) {

    const e = this.getSingleWallSnapInfo(s, l),
    t = s.jointCurve,
    a = HSCore.Util.Content.isParametricOpening(this._opening.metadata) ? this._opening.getCenterPoint() : this._opening,
    c = t.getProjectedPtBy(a),
    d = t.getParamAt(c);
    let h = t.getProjectedPtBy(this._opening),
    u = t.getParamAt(h);
    const g = t.getLength() / t.getRange().getLength(),
    p = l / 2 / g,
    f = o / g,
    m = e.find((e => {

        if (e.range.containsPoint(d, f)  ||  e.range.containsPoint(d - p, f)  ||  e.range.containsPoint(d + p, f)) {

            let t = 0;
            return Math.abs(d - p - e.range.min) < f ? t = d - p - e.range.min : Math.abs(d + p - e.range.max) < f  &&  (t = d + p - e.range.max), this._isDisableLeftRightSnap  ||  (u  -=  t), !0
        }
    return !1
})),
y = t.getTangentAt(u);
if (h = t.getPtAt(u), this._opening instanceof n.ParametricOpening) {

    let e = null  ==  m ? void 0 : m.rightFace;
    if (t instanceof i.Arc2d) {

        if (s.roomInfos.length > 0) {

            const o = Object.values(s.leftFaces).some((e => e.roomInfos.length > 0)),
            i = Object.values(s.rightFaces).some((e => e.roomInfos.length > 0));
            o  &&  !i ? t.isCCW()  ||  (y.reverse(), e = null  ==  m ? void 0 : m.leftFace) : !o  &&  i  &&  t.isCCW()  &&  (y.reverse(), e = null  ==  m ? void 0 : m.leftFace)
        }
    t.isCCW()  &&  (y.reverse(), e = null  ==  m ? void 0 : m.leftFace)
} else m  &&  m.leftFace.roomInfos.length > 0  &&  (y.reverse(), e = null  ==  m ? void 0 : m.leftFace);
this._opening.setHostFace(e)
} else i.Arc2d,
m  &&  m.rightFace.roomInfos.length > 0  &&  0   == =  m.leftFace.roomInfos.length  &&  y.reverse();
if (this.placeOpening(s, this._opening, h, y), this._opening instanceof n.ParametricOpening) {

    const e = {

        width: s.width,
        length: s.length,
        wall: s
    };
s.jointCurve instanceof i.Arc2d  &&  (e.chordHeight = this._getArcWallChordHeight(s), e.length = t.getStartPt().distanceTo(t.getEndPt())),
this._opening.setEdgeList([e])
}
r = !0
}
}
}
return this._opening.contentType.isTypeOf(/slab*/)  ||  r  ||  this._opening.assignTo(null),
r  ||  this._opening instanceof n.ParametricOpening  &&  this._opening.setEdgeList([]),
r
}
placeOpening(e, t, o, r) {

    const a = i.Vector2.make({

        x: 1,
        y: 0
    });
if (t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AdjustableArchWallNiche)  ||  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WallNiche)  ||  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RoundWallNiche)) {

    const n = new i.Vector2(t.x - o.x, t.y - o.y),
    s = r.clone(),
    l = r.cross(n) > 0,
    c = l ? r.vecRotate(Math.PI / 2) : r.vecRotate(-Math.PI / 2),
    d = t.getHost(),
    h = c.normalize().multiplied((e.width - t.thickness) / 2);
    o.add(h),
    t.x = o.x,
    t.y = o.y;
    let u = 180 * s.angleTo(a) / Math.PI;
    u = l ? 180 + u : u,
    t.ZRotation = u > 180 ? u - 360 : u,
    e  ! ==   d  &&  (t.thickness = e.width / 2)
} else {

t.x = o.x,
t.y = o.y;
const i = 180 * r.angleTo(a) / Math.PI;
t.ZRotation = i  >=  180 ? i - 360 : i,
(t instanceof n.Opening  ||  t instanceof n.DOpening)  &&  (t.thickness = e.width)
}
t.assignTo(e)
}
getSingleWallSnapInfo(e, t) {

    const o = [],
    n = [],
    r = e.jointCurve;
    Object.values(e.faces.left).forEach((e => {

        var t;
        let n = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
        if (n) {

            n = this.getFaceSameCurve(r, n);
            let t = n.getRange();
            if (!(n instanceof i.Arc2d)) {

                const e = r.getParamAt(n.getStartPt()),
                o = r.getParamAt(n.getEndPt());
                t = new i.Interval(e, o, !0)
            }
        o.push({

            face: e,
            range: t
        })
}
})),
Object.values(e.faces.right).forEach((e => {

    var t;
    let o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
    if (o) {

        o = this.getFaceSameCurve(r, o);
        let t = o.getRange();
        if (!(o instanceof i.Arc2d)) {

            const e = r.getParamAt(o.getStartPt()),
            n = r.getParamAt(o.getEndPt());
            t = new i.Interval(e, n, !0)
        }
    n.push({

        face: e,
        range: t
    })
}
})),
o.sort(((e, t) => e.range.min - t.range.min)),
n.sort(((e, t) => e.range.min - t.range.min));
const a = [];
for (let e = 0; e < o.length; e++) {

    const t = o[e];
    for (let e = 0; e < n.length; e++) {

        const o = n[e],
        i = t.range.intersected(o.range);
        i.length > 0  &&  i.forEach((e => {

            a.push({

                leftFace: t.face,
                rightFace: o.face,
                range: e
            })
    }))
}
}
return a
}
getMultiWallSnapInfo(e) {

    const t = [];
    return Object.values(this._layer.floorSlabs).forEach((o => {

        var i;
        null   == =  (i = o.slabInfo)  ||  void 0   == =  i  ||  i.faces.forEach((o => {

            const i = this.getValuableInfo(o, e);
            i  &&  t.push(i)
        }))
})),
t
}
getValuableInfo(e, t) {

    const o = e.getMaster(),
    n = o.getFaceType(e);
    if ("left"  ! ==   n  &&  "right"  ! ==   n) return null;
    const r = t.length,
    a = [],
    s = [],
    l = Math.floor((r - 1) / 2),
    c = Math.ceil((r - 1) / 2),
    d = c;
    let h = e,
    u = !1;
    const g = t.charAt(d);
    if (!this._isSameWallType(o, g)) return null;
    let p = 0;
    for (; !u  &&  p++ < l;) {

        const e = this.getRelevantCornerFaceInfo(h, t.charAt(d + p), !0);
        null  ! ==   e ? (h = e.nextOuterFace, a.push(e)) : u = !0
    }
for (p = 0, h = e; !u  &&  p++ < c;) {

    const e = this.getRelevantCornerFaceInfo(h, t.charAt(d - p));
    null  ! ==   e ? (h = e.nextOuterFace, s.push(e)) : u = !0
}
if (u) return null;
const f = s[0].curWall,
m = this._getWallJoinPoint(s[0], !0);
if (!m) return null;
const y = "right"   == =  s[0].curWall.getFaceType(s[0].curInnerFace) ? s[0].curWall.jointCurve.getEndPt() : s[0].curWall.jointCurve.getStartPt(),
_ = m.subtracted(y).normalize(),
C = r % 2 ? f.jointCurve : m,
S = [];
return a.forEach(((e, t) => {

    const o = this._getWallJoinPoint(e, !1);
    if (!o) return;
    const n = "left"   == =  e.curWall.getFaceType(e.curInnerFace),
    r = "right"   == =  e.nextWall.getFaceType(e.nextInnerFace),
    s = n ? e.curWall.jointCurve.getEndPt() : e.curWall.jointCurve.getStartPt(),
    l = e.nextInnerFace.faceInfo.curve,
    c = e.nextOuterFace.faceInfo.curve;
    let d = e.nextWall.jointCurve.clone();
    d = r ? d : d.reverse(), t   == =  a.length - 1  &&  (d = this._clipWallWithFace(d, c, l));
    const h = s.subtracted(o).normalize(),
    u = d.getEndPt().subtracted(o).normalize(),
    g = {

        angle: h.angleTo(u),
        length: d.getLength(),
        width: e.nextWall.width,
        wall: e.nextWall
    };
d instanceof i.Arc2d  &&  (g.chordHeight = this._getArcWallChordHeight(g.wall), g.length = d.getStartPt().distanceTo(d.getEndPt())), S.push(g)
})),
S.reverse(),
s.forEach(((e, t) => {

    const o = this._getWallJoinPoint(e, !0);
    if (!o) return;
    const n = "right"   == =  e.curWall.getFaceType(e.curInnerFace),
    r = "left"   == =  e.nextWall.getFaceType(e.nextInnerFace),
    l = e.curInnerFace.faceInfo.curve,
    c = e.curOuterFace.faceInfo.curve,
    d = e.nextInnerFace.faceInfo.curve,
    h = e.nextOuterFace.faceInfo.curve;
    let u = e.curWall.jointCurve.clone();
    u = n ? u : u.reverse(), 1   == =  s.length  &&  0   == =  a.length  &&  (u = this._clipWallWithFace(u, c, l));
    let g = e.nextWall.jointCurve.clone();
    t   == =  s.length - 1  &&  (g = r ? g : g.reverse(), g = this._clipWallWithFace(g, h, d));
    const p = u.getEndPt().subtracted(o).normalize(),
    f = {

        angle: g.getEndPt().subtracted(o).normalize().angleTo(p),
        length: u.getLength(),
        width: e.curWall.width,
        wall: e.curWall
    };
if (u instanceof i.Arc2d  &&  (f.chordHeight = this._getArcWallChordHeight(f.wall), f.length = u.getStartPt().distanceTo(u.getEndPt())), S.push(f), t   == =  s.length - 1) {

    const t = {

        width: e.nextWall.width,
        length: e.nextWall.jointCurve.getLength(),
        wall: e.nextWall
    };
g instanceof i.Arc2d  &&  (t.chordHeight = this._getArcWallChordHeight(t.wall), t.length = g.getStartPt().distanceTo(g.getEndPt())), S.push(t)
}
})),
{

    leftInfo: a,
    rightInfo: s,
    hostWall: f,
    direction: _,
    snapPos: C,
    edgeList: S
}
}
canSnapToWall(e, t) {

    if (e instanceof n.ParametricOpening) {

        const o = e.getWallType(),
        i = t.isArcWall() ? "A" : "L";
        return this._isMigration ? "L"   == =  o  ||  "A"   == =  i : o   == =  i
    }
return !0
}
getRelevantCornerFaceInfo(e, t, o = !1) {

    const n = e.getMaster(),
    r = n.getFaceType(e);
    if ("left"  ! ==   r  &&  "right"  ! ==   r) return null;
    let a = o ? e.faceInfo.prev : e.faceInfo.next,
    s = a.getMaster();
    if (!this._isSameWallType(s, t)) return null;
    let l = s.getFaceType(a);
    "left"  ! ==   l  &&  "right"  ! ==   l  &&  (a = o ? a.faceInfo.prev : a.faceInfo.next, s = a.getMaster(), l = s.getFaceType(a));
    const c = "left"   == =  r ? n.rightFaces : n.leftFaces;
    let d;
    c  &&  (d = Object.values(c));
    const h = "left"   == =  l ? s.rightFaces : s.leftFaces;
    let u,
    g;
    if (h  &&  (u = Object.values(h)), o  &&  d  &&  d.length > 1  ||  !d  ||  !u) return null;
    const p = d.find((e => {

        let t = o ? e.faceInfo.prev : e.faceInfo.next;
        if (!t) return !1;
        const n = t.getMaster().getFaceType(t);
        return "left"  ! ==   n  &&  "right"  ! ==   n  &&  (t = o ? t.faceInfo.prev : t.faceInfo.next), g = u.find((e => {

            if (t  &&  e   == =  t) {

                const e = s.jointCurve,
                o = t.faceInfo.curve,
                n = a.faceInfo.curve,
                r = e.getRange(),
                l = r.clone(),
                c = r.clone();
                if (o  &&  e instanceof i.Arc2d) {

                    const t = e.isCCW()   == =  o.isCCW() ? o : null  ==  o ? void 0 : o.reversed(),
                    i = e.isCCW()   == =  n.isCCW() ? n : null  ==  n ? void 0 : n.reversed();
                    l.set(e.getParamAt(t.getStartPt()), e.getParamAt(t.getEndPt())), c.set(e.getParamAt(i.getStartPt()), e.getParamAt(i.getEndPt()))
                } else {

                const t = e.getParamAt(null  ==  o ? void 0 : o.getStartPt()),
                i = e.getParamAt(null  ==  o ? void 0 : o.getEndPt());
                l.set(Math.min(t, i), Math.max(t, i));
                const r = e.getParamAt(n.getStartPt()),
                a = e.getParamAt(n.getEndPt());
                c.set(Math.min(r, a), Math.max(r, a))
            }
        return c.intersected(l).length > 0
    }
return !1
})), g
}));
return p  &&  g ? {

    curWall: n,
    curInnerFace: p,
    curOuterFace: e,
    nextWall: s,
    nextInnerFace: g,
    nextOuterFace: a
} : null
}
_clipWallWithFace(e, t, o) {

    let n,
    r;
    e instanceof i.Arc2d ? (n = o.isCCW()   == =  e.isCCW() ? o.getEndPt() : o.getStartPt(), r = t.isCCW()   == =  e.isCCW() ? t.getEndPt() : t.getStartPt()) : (n = HSCore.Util.Math.isSamePoint(o.getDirection(), e.getDirection()) ? o.getEndPt() : o.getStartPt(), r = HSCore.Util.Math.isSamePoint(t.getDirection(), e.getDirection()) ? t.getEndPt() : t.getStartPt());
    const a = e.getRange(),
    s = a.clamp(e.getParamAt(n)),
    l = a.clamp(e.getParamAt(r));
    return a.max = Math.min(s, l),
    e
}
_getArcWallChordHeight(e) {

    const t = e.jointCurve,
    o = t,
    n = new i.Line2d(o.getStartPt(), o.getEndPt()),
    r = o.getMidPt();
    if (e.roomInfos.length > 0) {

        const o = Object.values(e.leftFaces).some((e => e.roomInfos.length > 0)),
        a = Object.values(e.rightFaces).some((e => e.roomInfos.length > 0));
        if (o  &&  !a) return t.isCCW() ? i.MathAlg.Distance.pointToCurve2d(r, n) : -i.MathAlg.Distance.pointToCurve2d(r, n);
        if (!o  &&  a) return t.isCCW() ? -i.MathAlg.Distance.pointToCurve2d(r, n) : i.MathAlg.Distance.pointToCurve2d(r, n)
    }
return i.MathAlg.Distance.pointToCurve2d(r, n)
}
_getWallJoinPoint(e, t) {

    const o = t ? "right" : "left",
    i = t ? "left" : "right",
    r = {

        curve: e.curWall.getFaceType(e.curInnerFace)   == =  o ? e.curWall.jointCurve : e.curWall.jointCurve.reversed(),
        width: e.curWall.width
    },
a = {

    curve: e.nextWall.getFaceType(e.nextInnerFace)   == =  i ? e.nextWall.jointCurve : e.nextWall.jointCurve.reversed(),
    width: e.nextWall.width
};
return n.DDBuilder.genJointPoint(r, a, !0, !0)
}
_snapInnerBayWindow(e, t) {

    var o,
    i,
    n,
    a;
    if (!PolygontoolLibWrapper) return assert(!1, "The collision detection expected PolygontoolLibWrapper library.", "HSCore.Util"),
    !1;
    const s = t.jointCurve,
    l = t.jointCurve.getProjectedPtBy(e),
    c = s.getTangentAt(s.getParamAt(l)).cross(e.subtracted(l)) > 0,
    d = Object.values(t.leftFaces).find((t => {

        var o, i, n;
        return (null   == =  (i = null   == =  (o = t.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve)  ||  void 0   == =  i ? void 0 : i.containsProjectedPt(e))  &&  (null   == =  (n = null  ==  t ? void 0 : t.roomInfos)  ||  void 0   == =  n ? void 0 : n.length) > 0
    })),
h = Object.values(t.rightFaces).find((t => {

    var o, i, n;
    return (null   == =  (i = null   == =  (o = t.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve)  ||  void 0   == =  i ? void 0 : i.containsProjectedPt(e))  &&  (null   == =  (n = null  ==  t ? void 0 : t.roomInfos)  ||  void 0   == =  n ? void 0 : n.length) > 0
}));
let u,
g;
if (c  &&  d ? (u = d, g = h) : u = h, u) {

    const e = null   == =  (o = u.faceInfo)  ||  void 0   == =  o ? void 0 : o.prev,
    t = null   == =  (i = u.faceInfo)  ||  void 0   == =  i ? void 0 : i.next;
    if (!e  ||  !t) return !1;
    const s = this._faceAngleInfo(e, u),
    l = this._faceAngleInfo(u, t);
    if (s  &&  l  &&  (s.angle - Math.PI) * (l.angle - Math.PI) > 0  &&  !r.Util.Math.isZero(s.linerAngle - Math.PI, .174)  &&  !r.Util.Math.isZero(l.linerAngle - Math.PI, .174)) {

        const o = [];
        o.push({

            wall: e.getMaster(),
            rate: e.getMaster().width / 2,
            linerAngle: s.linerAngle,
            curve: s.curve1
        }),
    o.push({

        wall: u.getMaster(),
        rate: u.getMaster().width / 2,
        linerAngle: l.linerAngle,
        curve: s.curve2
    }),
o.push({

    wall: t.getMaster(),
    rate: t.getMaster().width / 2,
    linerAngle: void 0,
    curve: l.curve2
});
const i = PolygontoolLibWrapper.configurableOffset([o], 1, PolygonToolWasm.JointType.jtMiter, PolygonToolWasm.JointType.jtMiter, void 0, void 0),
n = i[0][0][1];
return this.placeOpening(u.getMaster(), this._opening, n.getMidPt(), n.getMidTangent().reverse()),
this._opening.setEdgeList(this.getWallEdgeInfo(i[0][0], o)),
!0
}
if (g) {

    const e = null   == =  (n = g.faceInfo)  ||  void 0   == =  n ? void 0 : n.prev,
    t = null   == =  (a = g.faceInfo)  ||  void 0   == =  a ? void 0 : a.next;
    if (!e  ||  !t) return !1;
    const o = this._faceAngleInfo(e, g),
    i = this._faceAngleInfo(g, t);
    if (o  &&  i  &&  (o.angle - Math.PI) * (i.angle - Math.PI) > 0  &&  !r.Util.Math.isZero(o.linerAngle - Math.PI, .174)  &&  !r.Util.Math.isZero(i.linerAngle - Math.PI, .174)) {

        const n = [];
        n.push({

            wall: e.getMaster(),
            linerAngle: o.linerAngle,
            rate: e.getMaster().width / 2,
            curve: this._getRoomCurveFromFaceCurve(o.curve1, g.roomInfos[0].path)
        }),
    n.push({

        wall: g.getMaster(),
        linerAngle: o.linerAngle,
        rate: g.getMaster().width / 2,
        curve: o.curve2
    }),
n.push({

    wall: t.getMaster(),
    linerAngle: void 0,
    rate: t.getMaster().width / 2,
    curve: this._getRoomCurveFromFaceCurve(i.curve2, g.roomInfos[0].path)
});
const r = PolygontoolLibWrapper.configurableOffset([n], 1, PolygonToolWasm.JointType.jtMiter, PolygonToolWasm.JointType.jtMiter, void 0, void 0),
a = r[0][0][1];
return this.placeOpening(g.getMaster(), this._opening, a.getMidPt(), a.getMidTangent().reverse()),
this._opening.setEdgeList(this.getWallEdgeInfo(r[0][0], n)),
!0
}
}
}
return !1
}
_getRoomCurveFromFaceCurve(e, t) {

    return e instanceof i.Line2d  &&  t.outer.find((t => t instanceof i.Line2d  &&  !!t.isParallelTo(e)  &&  i.MathAlg.CalculateOverlap.curve2ds(t, e).length > 0))  ||  e
}
getWallEdgeInfo(e, t) {

    return e.map(((e, o) => {

        const n = t[o],
        r = {

            length: e.getLength(),
            width: n.wall.width,
            wall: n.wall
        };
    return void 0  ! ==   n.linerAngle  &&  (r.angle = n.linerAngle), e instanceof i.Arc2d  &&  (r.chordHeight = this._getArcWallChordHeight(r.wall), r.length = e.getStartPt().distanceTo(e.getEndPt())), r
}))
}
_faceAngleInfo(e, t) {

    var o,
    n;
    let r = null   == =  (o = e.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve,
    a = null   == =  (n = t.faceInfo)  ||  void 0   == =  n ? void 0 : n.curve;
    if (!r  ||  !a) return;
    const s = i.MathAlg.Intersect.curve2ds(r, a);
    if (!s[0]  ||  !s[0].point) return;
    const l = s[0].point;
    r = r.isStartPt(l) ? r.reversed() : r;
    const c = r.getEndTangent();
    a = a.isStartPt(l) ? a : a.reversed();
    const d = a.getStartTangent();
    return {

        angle: c.angleTo(d),
        linerAngle: a.getEndPt().subtracted(a.getStartPt()).angleTo(r.getStartPt().subtracted(r.getEndPt())),
        curve1: r,
        curve2: a
    }
}
_isSameWallType(e, t) {

    return e.isArcWall() ? "A"   == =  t : "L"   == =  t
}
getFaceSameCurve(e, t) {

    return e.getTangentAt(e.getParamAt(t.getStartPt())).dot(t.getStartTangent()) < 0 ? t.reversed() : t
}
}
}
