/**
 * Module: OpeningHelper
 * Original ID: 12239
 * Exports: OpeningHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.openingNotChildOfLayer = t.OpeningHelper = void 0;
const i = o(55256),
n = o(41464),
r = o(93611),
a = o(56161),
s = o(20198),
l = o(94828),
c = o(59145),
d = o(85492),
h = o(64144),
u = o(77181),
g = o(71077),
p = o(74386),
f = o(93932),
m = o(41861),
y = i.DiscreteParameter.HIGH.clone({

    maxSegmentCount: 70
});
class _ {

    constructor(e) {

        this._opening = e
    }
get fp() {

    return HSCore.Doc.getDocManager().activeDocument
}
static getCurvesBySvg(e) {

    if (e) {

        const t = HSCore.Util.ProfileParser.parse(e, !1);
        return s.ServiceManager.getMathService().isClockWise(t)  &&  t.reverse(),
        s.ServiceManager.getMathService().getLinesFromVectors(t)
    }
return []
}
static getSvgByCurves(e, t) {

    const o = s.ServiceManager.getMathService().getVectorsFromCurves(e, y);
    return t ? `M${
        o.map((e => `${
            (0, c.toPersistentPrecision)(e.x)
        },
    ${
        (0, c.toPersistentPrecision)(e.y)
    }`)).join(" L")
}Z` : `M${
o.map((e => `${
    e.x
},
${
    e.y
}`)).join(" L")
}Z`
}
static getFixMetaProfile(e) {

    if (e) {

        const t = _.getCurvesBySvg(e),
        o = d.TgWallUtil.PTInstance().simplfy([t]);
        if (o[0]  &&  o[0][0]  &&  o[0][0].length) return _.getSvgByCurves(o[0][0])
    }
}
validRotation() {

    const {

        id: e,
        rotation: t,
        x: o,
        y: r
    } = this._opening,
a = this._opening.getHost();
if (a instanceof n.Wall) {

    const n = new i.Vector2(o, r),
    s = i.Vector2.X().vecRotate(i.MathUtil.degreeToRadius(-t));
    if (a.isArcWall()) {

        const t = a.curve.getCenter().subtracted(n).normalized().vecRotated(i.CONST.PI_2);
        if (!s.isParallel(t)) return m.Logger.console.log(`openingId: ${
            e
        } 的rotation有问题，在弧形墙上和pos的切线不平行`),
    !1
} else if (!s.isParallel(a.direction)) return m.Logger.console.log(`openingId: ${
e
} 的rotation有问题，在直墙上和墙的方向不平行`),
!1
}
return !0
}
validPosition() {

    const {

        id: e,
        thickness: t
    } = this._opening,
{

    x: o,
    y: r
} = this.getOpeningXY(this._opening.x, this._opening.y),
a = this._opening.getHost();
if (null   == =  o  ||  null   == =  r  ||  null   == =  t) return m.Logger.console.log(`opening Id：${
    e
} 的pos有问题，数据为空`),
!1;
if (a instanceof n.Wall) {

    const n = new i.Vector2(o, r);
    if (h.ContentUtil.isWallNiche(this._opening)) {

        if (!a.leftPaths.concat(a.rightPaths).find((e => i.MathUtil.isNearlySmallerOrEqual(e.getProjectedPtBy(n).distanceTo(n), t / 2)))) return m.Logger.console.log(`墙龛Id：${
            e
        } 的pos有问题，找不到合适的吸附面`),
    !1
} else {

const t = a.curve.getProjectedPtBy(n).distanceTo(n);
if (i.MathUtil.isNearlyEqual(t, 0)  ||  m.Logger.console.log(`门洞Id: ${
    e
} 的pos有问题，不在墙中线或者延长线上`), !a.curve.containsPoint(n)) return !1
}
}
return !0
}
getBottomProfile(e) {

    let t = [];
    const o = e  ||  this._opening.getHost();
    if (!(o instanceof n.Wall)) return t;
    if (!this.validPosition()) return t;
    if (!this.validRotation()) return t;
    if (o.curve.isArc2d()) t = this._getBottomProfileByArcWall(o);
    else {

        const {

            XSize: e,
            rotation: o
        } = this._opening,
    {

        x: n,
        y: r
    } = this.getOpeningXY(this._opening.x, this._opening.y);
let {

    YSize: a
} = this._opening;
this._opening instanceof g.DOpening  &&  (a = this._opening.thickness);
const l = new i.Vector2(n, r),
c = i.Vector2.X().vecRotate(i.MathUtil.degreeToRadius(-o)).multiply(e / 2),
d = i.Vector2.Y().vecRotate(i.MathUtil.degreeToRadius(-o)).multiply(a / 2),
h = l.subtracted(c),
u = l.added(c);
t = s.ServiceManager.getMathService().getLinesFromVectors([h.added(d), u.added(d), u.subtracted(d), h.subtracted(d)])
}
return s.ServiceManager.getMathService().isClockWise(t)  &&  t.reverse().forEach((e => e.reverse())),
t
}
getRealFrontProfile(e) {

    const {

        XScale: t,
        YScale: o,
        ZScale: n,
        x: r,
        y: a,
        swing: s,
        rotation: l
    } = this._opening,
c = e.map((e => e.clone())),
d = new Map;
c.forEach(((e, t) => d.set(e, t)));
const u = new i.Matrix3;
if (h.ContentUtil.isWallOpening(this._opening)) i.MathUtil.isNearlyEqual(t, 1)  &&  i.MathUtil.isNearlyEqual(n, 1)  ||  u.applyScale(i.Vector2.O(), {

    x: t,
    y: n
}),
this._needChangeFrontProfileId(s)  &&  (u.applyScale(i.Vector2.O(), {

    x: -1,
    y: 1
}), c.reverse().forEach((e => e.reverse())));
else if (h.ContentUtil.isSlabOpening(this._opening)) {

    const e = new i.Box2;
    c.forEach((t => e.union(t.getBoundingBox())));
    const n = e.getCenter();
    i.MathUtil.isNearlyEqual(t, 1)  &&  i.MathUtil.isNearlyEqual(o, 1)  ||  u.applyScale(n, {

        x: t,
        y: o
    }),
u.applyRotate(n, THREE.Math.degToRad(-l)),
u.applyTranslate({

    x: r - n.x,
    y: a - n.y
})
}
return c.forEach((e => e.transform(u))),
{

    outer: c.map((e => ({

        curve: e,
        id: d.get(e)
    }))),
holes: []
}
}
getFinalFrontProfile(e) {

    const t = this.getRealFrontProfile(e);
    if (!h.ContentUtil.isSlabOpening(this._opening)) return t;
    const o = this._opening.host;
    if (!(o instanceof l.Slab  &&  o.path)) return {

        outer: [],
        holes: []
    };
const n = this._opening.getUniqueParent();
if (!(n instanceof r.Layer)) return {

    outer: [],
    holes: []
};
const a = [];
if (n   == =  n.doc.scene.outdoorLayer) a.push(o.path);
else {

    const e = Object.values(n.floorSlabs).length > 1 ? n.slabBuilder.roomRegions.filter((e => f.TgUtil.isPathPathOverlap(e.path, o.path))) : n.slabBuilder.roomRegions;
    if (e.length) {

        const t = this._getRoomRegion(e);
        t ? a.push(t.path) : e.forEach((e => a.push(e.path)))
    }
}
if (!a.length) return {

    outer: [],
    holes: []
};
const c = {

    outer: t.outer.map((e => e.curve)),
    holes: t.holes.map((e => e.map((e => e.curve))))
},
d = s.ServiceManager.getClipperService().clip([c], a, s.ClipMode.Inter);
if (!d.length) return {

    outer: [],
    holes: []
};
let u;
if (1   == =  d.length) u = d[0];
else {

    const e = d.map((e => new i.Polygon(new i.Loop(e.outer)))),
    t = new i.Vector2(this._opening);
    let o = e.find((e => i.MathAlg.PositionJudge.ptToPolygon(t, e)));
    o  ||  (e.sort(((e, t) => t.calcArea() - e.calcArea())), o = e[0]);
    const n = o.getLoops();
    u = {

        outer: n[0].getAllCurves(),
        holes: n.slice(1).map((e => e.getAllCurves()))
    }
}
const g = new Map;
let m = u.outer.slice();
t.outer.forEach((e => {

    const t = m.filter((t => [i.MathAlg.CurveCuvePositonType.OVERLAP, i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(i.MathAlg.PositionJudge.curveCurveOverlap(e.curve, t))));
    t.length  &&  (m = m.filter((e => !t.includes(e))), 1   == =  t.length ? g.set(t[0], {

        id: e.id
    }) : (t.sort(((t, o) => e.curve.getParamAt(t.getStartPt()) - e.curve.getParamAt(o.getStartPt()))), t.forEach(((t, o) => g.set(t, {

    id: e.id,
    extraId: o
})))))
}));
let y = -1;
return {

    outer: u.outer.map((e => {

        const t = g.get(e);
        return t ? {

            curve: e,
            id: t.id,
            extraId: t.extraId
        } : (y++, {

        curve: e,
        id: p.HoleTopoFace.StrangeSourceIndex,
        extraId: y
    })
})),
holes: (u.holes  ||  []).map((e => e.map((e => (y++, {

    curve: e,
    id: p.HoleTopoFace.StrangeSourceIndex,
    extraId: y
})))))
}
}
_getRoomRegion(e) {

    if (this._opening.getUniqueParent() instanceof r.Layer) {

        const t = new i.Vector2(this._opening);
        return e.find((e => {

            const o = new i.Polygon([e.path.outer].concat(e.path.holes).map((e => new i.Loop(e))));
            return i.MathAlg.PositionJudge.ptToPolygon(t, o)  ! ==   i.MathAlg.PtLoopPositonType.OUT
        }))
}
}
getFrontProfile(e) {

    var t;
    const o = _.getCurvesBySvg(e);
    if (o.length) return o;
    const {

        archHeight: i
    } = this._opening;
let {

    XLength: n,
    ZLength: r
} = this._opening;
if (this._opening instanceof g.DOpening) {

    const e = null   == =  (t = this._opening.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getOpeningValue(this._opening);
    e  &&  (n  -=  e.hDeduct, r  -=  e.vDeduct)
}
return (0, a.getArchHoleProfile)({

    width: n,
    height: r - i,
    archHeight: i
})
}
getShellParams() {

    var e;
    const t = this._opening.getHost(),
    {

        z: o,
        thickness: r,
        ZSize: s,
        id: c,
        frontProfile: d,
        archHeight: p,
        swing: f
    } = this._opening;
let {

    x: m,
    y
} = this._opening;
const _ = this.getFinalFrontProfile(d);
if (!_.outer.length) return [];
if (t instanceof l.Slab) return [{

        id: `${
            c
        }_0`,
    surface: i.Plane.XOY(),
    start: -r,
    end: 0,
    path: _
}];
const C = t;
if (!(C instanceof n.Wall)) return [];
const S = this.getFrontFace(C);
if (!S) return [];
if (this._opening instanceof g.DOpening) {

    const t = null   == =  (e = this._opening.getProxyObject())  ||  void 0   == =  e ? void 0 : e.getOpeningValue(this._opening);
    t  &&  (y  -=  t.dwzo, m  +=  t.hOffset)
}
const P = new i.Vector2(m, y),
E = C.curve,
M = u.OpeningUtil.getFaceCurve(S);
if (!M) return [];
if (E instanceof i.Line2d) {

    const e = M.getProjectedPtBy(P),
    t = S.surfaceObj.surface.clone(),
    n = S.surfaceObj.sameDirWithSurface;
    t.getCoord().setOrigin(new i.Vector3(e.x, e.y, o));
    const a = h.ContentUtil.isWallNiche(this._opening) ? e.distanceTo(P) + r / 2 : r;
    let s = 0,
    l = a;
    return n  &&  (s = -a, l = 0),
    [{

            id: `${
                c
            }_0`,
        surface: t,
        start: s,
        end: l,
        path: {

            outer: _.outer,
            holes: []
        }
}]
}
if (!(E instanceof i.Arc2d)) return [];
const v = this._opening.bottomProfile;
if (!v.length) return [];
const b = E.getCenter(),
T = E.getRadius(),
x = b.subtracted(P).normalized(),
{

    path: I,
    width: w,
    height: D
} = this._getExpandBottomProfileByArc(v, P, r, x),
H = i.MathUtil.isNearlySmaller(M.getRadius(), T);
H  ||  x.reverse();
const O = x.vecRotated(i.CONST.PI_2),
L = new i.Vector3(O.x, O.y, 0),
F = new i.Vector3(x.x, x.y, 0).cross(L),
R = [I[1],
    I[3]];
R.sort(((e, t) => e.getMidPt().distanceTo(b) - t.getMidPt().distanceTo(b)));
const A = (H ? R[0] : R[1]).getProjectedPtBy(P),
B = new i.Plane(new i.Vector3(A.x, A.y, o), L, F);
let U;
if (this._opening.supportPM()) {

    const e = (0, a.getArchHoleProfile)({

        width: w,
        height: s - p,
        archHeight: p
    }),
t = new Map;
if (e.forEach(((e, o) => t.set(e, o))), this._needChangeFrontProfileId(f)) {

    const t = new i.Matrix3;
    t.applyScale(i.Vector2.O(), {

        x: -1,
        y: 1
    }),
e.reverse().forEach((e => e.reverse())),
e.forEach((e => e.transform(t)))
}
U = e.map((e => ({

    curve: e,
    id: t.get(e)
})))
} else U = _.outer;
return [{

        id: `${
            c
        }_0`,
    surface: B,
    start: -D - .1,
    end: .1,
    path: {

        outer: U,
        holes: []
    }
},
{

    id: `${
        c
    }_1`,
surface: new i.Plane(i.Vector3.O(), i.Vector3.X(), i.Vector3.Y()),
start: o - .1,
end: o + s + .1,
path: {

    outer: v.map(((e, t) => ({

        curve: e,
        id: t
    }))),
holes: []
}
}]
}
getShellInfos(e) {

    const t = this._opening.getUniqueParent().holeBuilder,
    o = this.getShellParams(),
    i = [];
    return 1   == =  o.length ? i.push(t.getShell(o[0])) : o.length > 1  &&  i.push(t.getInterShell(o)),
    t.updateBottomByShellInfos(i, e),
    i
}
getFrontFace(e) {

    const {

        thickness: t,
        XSize: o,
        rotation: r
    } = this._opening,
{

    x: a,
    y: s
} = this.getOpeningXY(this._opening.x, this._opening.y);
let l = Object.values(e.leftFaces).concat(Object.values(e.rightFaces));
const c = e.auxFaces;
l = l.concat(Object.values(c[n.WallFaceType.left])).concat(Object.values(c[n.WallFaceType.right]));
const d = new i.Vector2(a, s);
if (h.ContentUtil.isWallNiche(this._opening)) {

    for (let e = 0; e < l.length; e++) {

        const o = u.OpeningUtil.getFaceCurve(l[e]);
        if (o) {

            const n = o.getProjectedPtBy(d).distanceTo(d);
            if (i.MathUtil.isNearlySmallerOrEqual(n, t / 2)) return l[e]
        }
}
return
}
const g = d.added(i.Vector2.Y(-t / 2)).added(i.Vector2.X(-o / 2)),
p = d.added(i.Vector2.Y(-t / 2)).added(i.Vector2.X(o / 2)),
f = new i.Line2d(g, p).clone().rotate(-i.MathUtil.degreeToRadius(r), d),
m = e.curve;
if (m instanceof i.Arc2d) {

    const e = f.getMidPt().distanceTo(m.getCenter());
    for (let t = 0; t < l.length; t++) {

        const o = u.OpeningUtil.getFaceCurve(l[t]);
        if (o instanceof i.Arc2d  &&  i.MathUtil.isNearlyEqual(o.getRadius(), e)) return l[t]
    }
} else if (m instanceof i.Line2d) {

const e = f.getStartPt();
for (let t = 0; t < l.length; t++) {

    const o = u.OpeningUtil.getFaceCurve(l[t]);
    if (o instanceof i.Line2d) {

        const n = o.getProjectedPtBy(e);
        if (i.MathUtil.isNearlyEqual(n.distanceTo(e), 0, 3e-6)) return l[t]
    }
}
}
}
_getExpandBottomProfileByArc(e, t, o, i) {

    const n = t.added(i.multiplied(o / 2)),
    r = t.subtracted(i.multiplied(o / 2));
    return this._getDirectionBBox([...e.map((e => e.getStartPt())), n, r], i)
}
_getDirectionBBox(e, t) {

    const o = e[0],
    n = new i.Line2d(o, t, [0, 1]),
    r = n.clone().rotate(-i.CONST.PI_2, o),
    a = n.getDirection().normalized(),
    l = r.getDirection().normalized(),
    c = e.map((e => n.getParamAt(e))).sort(((e, t) => e - t)),
    d = e.map((e => r.getParamAt(e))).sort(((e, t) => e - t)),
    h = c[0],
    u = c[c.length - 1],
    g = d[0],
    p = d[d.length - 1],
    f = o.added(a.multiplied(u)),
    m = o.added(a.multiplied(h)),
    y = f.added(l.multiplied(g)),
    _ = m.added(l.multiplied(g)),
    C = m.added(l.multiplied(p)),
    S = f.added(l.multiplied(p));
    return {

        path: s.ServiceManager.getMathService().getLinesFromVectors([y, _, C, S]),
        height: u - h,
        width: p - g
    }
}
_getBottomProfileByArcWall(e) {

    const t = e  ||  this._opening.getHost();
    if (!(t instanceof n.Wall)) return [];
    const {

        x: o,
        y: r,
        XSize: a,
        YSize: s,
        rotation: l
    } = this._opening,
c = t.curve,
{

    path: d
} = t,
h = new i.Vector2(o, r),
u = c.getCenter(),
g = a / 2,
p = s / 2,
f = u.subtracted(h).normalize(),
y = d.find((e => e.isArc2d()  &&  e.getRadius() < c.getRadius()  &&  e.getCenter().equals(c.getCenter(), .001))),
_ = d.find((e => e.isArc2d()  &&  e.getRadius() > c.getRadius()  &&  e.getCenter().equals(c.getCenter(), .001)));
let C,
S,
P,
E,
M,
v;
if (this._opening.supportPM()) {

    const e = u.distanceTo(h),
    t = g / e,
    o = u.subtracted(f.multiplied(e).vecRotated(t)),
    i = u.subtracted(f.multiplied(e).vecRotated(-t)),
    n = u.subtracted(o).normalized().multiplied(p),
    r = u.subtracted(i).normalized().multiplied(p);
    E = o.subtracted(n),
    M = i.subtracted(r),
    v = h.subtracted(f.multiplied(p)),
    C = i.added(r),
    S = o.added(n),
    P = h.added(f.multiplied(p))
} else {

if (i.MathUtil.isNearlyBigger(g, y.getRadius())) return [];
const e = i.Vector2.X().vecRotate(i.MathUtil.degreeToRadius(-l)).multiplied(g),
t = h.subtracted(e),
o = h.added(e),
n = y.getRadius() - Math.sqrt(Math.pow(y.getRadius(), 2) - Math.pow(g, 2));
C = o.added(f.multiplied(p + n)),
S = t.added(f.multiplied(p + n)),
P = h.added(f.multiplied(p));
const r = _.getRadius() - Math.sqrt(Math.pow(_.getRadius(), 2) - Math.pow(g, 2));
E = t.subtracted(f.multiplied(p - r)),
M = o.subtracted(f.multiplied(p - r)),
v = h.subtracted(f.multiplied(p))
}
const b = i.Arc2d.makeArcByThreePoints(C, P, S),
T = i.Arc2d.makeArcByThreePoints(E, v, M);
return b  &&  T ? (HSCore.Util.Content.isWallNiche(this._opening)  ||  i.MathUtil.isNearlyEqual(b.getRadius(), y.getRadius(), 1e-6)  &&  b.getCenter().equals(y.getCenter(), 1e-6))  &&  (HSCore.Util.Content.isWallNiche(this._opening)  ||  i.MathUtil.isNearlyEqual(T.getRadius(), _.getRadius(), 1e-6)  &&  T.getCenter().equals(_.getCenter(), 1e-6)) ? [b,
    new i.Line2d(b.getEndPt(), T.getStartPt()),
    T,
    new i.Line2d(T.getEndPt(), b.getStartPt())] : (m.Logger.console.error("出现误差 @山高"), []) : []
}
_needChangeFrontProfileId(e) {

    return [2,
        3].includes(e)
}
getOpeningXY(e, t) {

    var o;
    if (this._opening instanceof g.DOpening) {

        const i = null   == =  (o = this._opening.getProxyObject())  ||  void 0   == =  o ? void 0 : o.getOpeningValue(this._opening);
        i  &&  (t  -=  i.dwzo, e  +=  i.hOffset)
    }
return {

    x: e,
    y: t
}
}
}
t.OpeningHelper = _,
t.openingNotChildOfLayer = function (e, t) {

    return e  &&  t ? !e.getUniqueParent()  ||  e.getUniqueParent()  ! ==   t : (m.Logger.console.error("notCurrentLayerOpening: invalid opening or layer"), !0)
}
}
