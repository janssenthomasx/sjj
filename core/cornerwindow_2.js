/**
 * Module: CornerWindow
 * Original ID: 77889
 * Exports: CornerWindow_IO, CornerWindow
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CornerWindow_IO = t.CornerWindow = void 0;
const i = o(24567),
n = o(59145),
r = o(41464),
a = o(76233),
s = o(49234),
l = o(41861);
class c extends s.ParametricWindow_IO {

    postLoad(e, t) {

        super.postLoad(e, t);
        try {

            e.partsInfo  &&  0  ! ==   Object.values(e.partsInfo).length  ||  e.buildPartsInfo()
        } catch (t) {

        t instanceof Error  &&  log.error(`Floorplan throws '${
            t.stack
        }' when migrating ${
        e.tag
    }`, "HSCore.Load.Error")
}
}
}
t.CornerWindow_IO = c;
class d extends s.ParametricWindow {

    constructor() {

        super(...arguments),
        this.partsInfo = {
        }
}
static create(e) {

    const t = new d;
    return e  &&  (t.initByMeta(e), t.__parameters.showPocket = !1),
    t
}
buildPartsInfo(e, t) {

    const o = this._initPartsInfo(e),
    i = function (e) {

        return new THREE.Vector2(e.x, e.y)
    },
a = this.getHost();
let s,
l,
c;
const d = HSCore.Doc.getDocManager().geometryManager;
if (a instanceof r.Wall) {

    c = a;
    const e = d.getWallInfo(c),
    t = e  &&  e.next;
    t  &&  (s = this._getWallInfo(c), l = {

        innerFrom: s.innerTo,
        outerTo: s.outerFrom,
        direction: t.transDirection,
        width: t.width,
        length: t.length
    })
}
let h = new n.Vec2(0, 0),
u = new n.Vec2(-1, 0),
g = new n.Vec2(0, 1),
p = 0,
f = 0,
m = HSConstants.Constants.MAX_WALL_LENGTH,
y = HSConstants.Constants.MAX_WALL_LENGTH;
if (s  &&  l  &&  (h = new HSCore.Util.Math.Vec2(s.innerTo.x, s.innerTo.y), u = l.direction.clone().normalize(), g = s.direction.clone().normalize(), p = s.width, m = s.length, f = l.width, y = l.length, this.sideB > y  &&  (this.__parameters.sideB = y > 0 ? y : .1), this.sideC > m  &&  (this.__parameters.sideC = m > 0 ? m : .1)), o.A  &&  o.B  &&  o.C  &&  o.D  &&  o.Sill  &&  o.Ceiling) {

    const e = o.Sill.concretWidth,
    n = o.Sill.concretHeight,
    r = "wall"   == =  o.A.type,
    a = "wall"   == =  o.D.type,
    d = u.clone().invert().rotate(Math.PI / 2),
    _ = u.clone().invert(),
    C = g.clone().invert(),
    S = g.clone().rotate(Math.PI / 2),
    P = _.clone().rotate(Math.PI / 2),
    E = r ? o.A.width : o.A.frame.width,
    M = o.B.frame.width,
    v = o.C.frame.width,
    b = a ? o.D.width : o.D.frame.width;
    this.partsInfo = {
    };
const T = h.clone().add(u.clone().scale(this.sideB)),
x = h.clone().add(g.clone().invert().scale(this.sideC));
let I,
w;
{

    const e = i(h.clone().add(u.clone().scale(this.sideB + E)).add(d.clone().scale(f)));
    let t = i(T.clone().add(d.clone().scale(f)));
    const o = i(e.clone().add(d.clone().scale(this.sideA + M - f)));
    let n = i(t.clone().add(d.clone().scale(this.sideA - f)));
    I = n.clone(),
    r  &&  (n = i(t.clone().add(d.clone().scale(this.sideA + M - f))), t = T.clone()),
    this.partsInfo.A = this._constructSideData(e, o, t, n, E, r)
} {

const e = i(h.clone().add(g.clone().invert().scale(this.sideC + b)).add(S.clone().invert().scale(p)));
let t = i(x.clone().add(S.clone().invert().scale(p)));
const o = i(e.clone().add(S.clone().invert().scale(this.sideD + v - p)));
let n = i(t.clone().add(S.clone().invert().scale(this.sideD - p)));
w = n.clone(),
a  &&  (n = i(t.clone().add(S.clone().invert().scale(this.sideD + v - p))), t = x.clone()),
this.partsInfo.D = this._constructSideData(o, e, n, t, b, a)
}
const D = Math.max(this.sideA + this.sideB + this.sideC + this.sideD, m + y),
H = i(HSCore.Util.Math.lineSegmentIntersection(this.partsInfo.A.outerTo, this.partsInfo.A.outerTo.clone().add(_.clone().scale(D)), this.partsInfo.D.outerFrom, this.partsInfo.D.outerFrom.clone().add(C.clone().invert().scale(D)))),
O = i(HSCore.Util.Math.lineSegmentIntersection(I, I.clone().add(_.clone().scale(D)), w, w.clone().add(C.clone().invert().scale(D))));
this.partsInfo.B = r ? this._constructSideData(this.partsInfo.A.outerTo.clone().add(_.clone().scale(E)), H, I, O, M, !1) : this._constructSideData(this.partsInfo.A.outerTo, H, I, O, M, !1),
this.partsInfo.C = a ? this._constructSideData(H, this.partsInfo.D.outerFrom.clone().add(C.clone().invert().scale(b)), O, w, v, !1) : this._constructSideData(H, this.partsInfo.D.outerFrom, O, w, v, !1);
const L = T.clone(),
F = x.clone();
let R = [i(h),
    i(T.clone()),
    I,
    this.partsInfo.B.innerTo,
    w,
    i(x.clone()),
    i(h)].reverse(),
A = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
B = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS;
if (c  &&  this.showPocket  &&  (A = o.Pocket.profileData.profileSizeX, B = o.Pocket.profileData.profileSizeY), B > 0  ||  A > 0) {

    const e = L.clone().add(u.clone().scale(A)),
    t = e.clone().add(P.clone().invert().scale(B)),
    o = F.clone().add(g.clone().invert().scale(A)),
    n = o.clone().add(_.clone().invert().scale(B)),
    r = i(HSCore.Util.Math.lineLineIntersection(t, t.clone().add(u.clone().scale(D)), n, n.clone().add(g.clone().scale(D))));
    R = r ? [r,
        t,
        e,
        L,
        this.partsInfo.A.innerTo,
        this.partsInfo.B.innerTo,
        this.partsInfo.C.innerTo,
        F,
        o,
        n,
        r] : [t,
        e,
        L,
        this.partsInfo.A.innerTo,
        this.partsInfo.B.innerTo,
        this.partsInfo.C.innerTo,
        F,
        o,
        n]
}
this.partsInfo.Sill = {

    points: R,
    moldingIndices: [1,
        0,
        R.length - 2],
    elevation: this.elevation
};
const U = r ? this.partsInfo.A.outerFrom.clone() : this.partsInfo.A.outerFrom.clone().add(u.clone().scale(e)),
k = U.clone().add(d.clone().scale(this.sideA + M + e - f)),
W = a ? this.partsInfo.D.outerTo.clone() : this.partsInfo.D.outerTo.clone().add(C.clone().scale(e)),
j = W.clone().add(S.clone().invert().scale(this.sideD + v + e - p)),
z = i(HSCore.Util.Math.lineLineIntersection(k, k.clone().add(_.clone().invert().scale(D + e)), j, j.clone().add(C.clone().invert().scale(D + e)))),
N = s  &&  s.outerFrom ? s.outerFrom : h;
this.partsInfo.SillConcret = {

    points: [i(N),
        W,
        j,
        z,
        k,
        U,
        i(N)],
    elevation: this.elevation - n,
    height: n
};
const V = this.height + this.elevation,
G = new THREE.Vector3(L.x, L.y, this.elevation),
Y = new THREE.Vector3(L.x, L.y, V),
X = new THREE.Vector3(this.partsInfo.A.innerTo.x, this.partsInfo.A.innerTo.y, this.elevation),
q = new THREE.Vector3(this.partsInfo.A.innerTo.x, this.partsInfo.A.innerTo.y, V),
Z = new THREE.Vector3(this.partsInfo.B.innerTo.x, this.partsInfo.B.innerTo.y, this.elevation),
$ = new THREE.Vector3(this.partsInfo.B.innerTo.x, this.partsInfo.B.innerTo.y, V),
K = new THREE.Vector3(this.partsInfo.C.innerTo.x, this.partsInfo.C.innerTo.y, this.elevation),
J = new THREE.Vector3(this.partsInfo.C.innerTo.x, this.partsInfo.C.innerTo.y, V),
Q = new THREE.Vector3(F.x, F.y, this.elevation),
ee = new THREE.Vector3(F.x, F.y, V),
te = new THREE.Vector3(h.x, h.y, this.elevation),
oe = new THREE.Vector3(h.x, h.y, V),
ie = [G,
    Y,
    oe],
ne = [oe,
    ee,
    Q];
if (this.isShowSill()) this.elevation > 0  &&  (ie.unshift(te), ne.push(te));
else {

    const e = o.Sill.height;
    G.z  +=  e,
    X.z  +=  e,
    Z.z  +=  e,
    K.z  +=  e,
    Q.z  +=  e,
    te.z  +=  e
}
let re,
ae;
if (r) re = [X,
    q,
    Y,
    G];
else {

    const e = i(T.clone().add(d.clone().scale(p))),
    t = this.isShowSill() ? this.elevation : this.elevation + o.Sill.height;
    re = [new THREE.Vector3(e.x, e.y, V),
        Y,
        G,
        new THREE.Vector3(e.x, e.y, t)]
}
if (a) ae = [J,
    K,
    Q,
    ee];
else {

    const e = i(x.clone().add(S.clone().invert().scale(p))),
    t = this.isShowSill() ? this.elevation : this.elevation + o.Sill.height;
    ae = [ee,
        new THREE.Vector3(e.x, e.y, V),
        new THREE.Vector3(e.x, e.y, t),
        Q]
}
const se = [oe,
    Y,
    q,
    $,
    J,
    ee];
c  &&  this.showPocket  &&  (this.partsInfo.Pocket = {

    moldingPaths: [ie, ne],
    moldingPathsWithNeighbours: [ie, ne],
    insidePaths: [re, ae, se]
}),
this.partsInfo.Ceiling = {

    points: [i(N),
        i(this.partsInfo.A.outerFrom),
        k,
        z,
        j,
        i(this.partsInfo.D.outerTo),
        i(N)],
    replacePoints: [i(h),
        i(T),
        i(this.partsInfo.A.outerFrom),
        k,
        z,
        j,
        i(this.partsInfo.D.outerTo),
        i(x),
        i(h)],
    elevation: this.partsInfo.A.elevation + this.height + o.Ceiling.height
},
s  &&  l  &&  (this.partsInfo.openingB = {

    innerFrom: T.clone(),
    innerTo: h,
    outerFrom: T.clone().add(d.clone().scale(f)),
    outerTo: l.outerTo,
    topNeedFill: !1,
    fromSideNeedFill: !r,
    toSideNeedFill: !1,
    elevation: this.elevation,
    height: this.height
}, this.partsInfo.openingC = {

innerFrom: x.clone(),
innerTo: h,
outerFrom: x.clone().add(S.clone().invert().scale(p)),
outerTo: s.outerFrom,
topNeedFill: !1,
fromSideNeedFill: !a,
toSideNeedFill: !1,
elevation: this.elevation,
height: this.height
}),
r  &&  (this.partsInfo.A.outerTo = this.partsInfo.A.outerTo.clone().add(d.clone().scale(e)), this.partsInfo.A.innerTo = this.partsInfo.A.innerTo.clone().add(d.clone().scale(e)), this.partsInfo.A.to = this.partsInfo.A.outerTo.clone().add(this.partsInfo.A.innerTo).multiplyScalar(.5)),
a  &&  (this.partsInfo.D.outerFrom = this.partsInfo.D.outerFrom.clone().add(S.clone().invert().scale(e)), this.partsInfo.D.innerFrom = this.partsInfo.D.innerFrom.clone().add(S.clone().invert().scale(e)), this.partsInfo.D.from = this.partsInfo.D.outerFrom.clone().add(this.partsInfo.D.innerFrom).multiplyScalar(.5)),
this.partsInfo.boundings = {

    outline: [h,
        T.clone(),
        T.clone().add(d.clone().scale(f)),
        U,
        k,
        z,
        j,
        W,
        x.clone().add(S.clone().invert().scale(p)),
        x.clone(),
        h].reverse(),
    innerPoints: [T.clone().add(d.clone().scale(f)),
        this.partsInfo.B.innerFrom,
        this.partsInfo.C.innerFrom,
        w,
        x.clone().add(S.clone().invert().scale(p))],
    innerBound: [i(h),
        i(T.clone()),
        I,
        this.partsInfo.B.innerTo,
        w,
        i(x.clone()),
        i(h)].reverse(),
    outerPoints: [U,
        k,
        z,
        j,
        W]
},
(!t  ||  t  &&  !t.previewDirty)  &&  this.forEachChild((e => {

    const t = {
    };
Object.assign(t, e.parameters, this.partsInfo[e.parameters.partName]), e.parameters = t, e instanceof HSCore.Model.Parametrization.WindowCeiling  &&  (e.hideFaceKeys = [], s  &&  e.addHideFaceKey("extrudedface"))
}), this),
this._boundDirty = !0,
this.__ZLength = this.__parameters.height,
this.__XLength = this.bound.width,
this.__YLength = this.bound.height
}
}
isValidHost(e) {

    return a.WallUtil.isValidHostForCornerWindow(e)
}
getTopProjection() {

    const e = {
    };
if (!this.partsInfo  ||  !this.partsInfo.boundings) return e;
const t = this.partsInfo.boundings.innerPoints,
o = this.partsInfo.boundings.outerPoints;
if (e.outPath = this.partsInfo.boundings.outline, e.innerPath = this.partsInfo.boundings.innerBound, this.partsInfo.A.isWall  &&  this.partsInfo.D.isWall) {

    const i = HSCore.Util.Math.getDistance(o[1], o[0]),
    n = new HSCore.Util.Math.Vec2(o[1].x - o[0].x, o[1].y - o[0].y);
    n.normalize();
    const r = new HSCore.Util.Math.Vec2(t[0].x + n.x * i, t[0].y + n.y * i),
    a = HSCore.Util.Math.getDistance(o[3], o[4]),
    l = new HSCore.Util.Math.Vec2(o[3].x - o[4].x, o[3].y - o[4].y);
    l.normalize();
    const c = new HSCore.Util.Math.Vec2(t[4].x + l.x * a, t[4].y + l.y * a),
    d = [t[1],
        t[2],
        t[3]],
    h = [r,
        o[2],
        c],
    u = s.ParametricWindow._getMiddlePoints(d, h);
    e.middle1Path = u.point1,
    e.middle2Path = u.point2;
    const g = [t[0],
        r,
        o[1],
        o[0]];
    e.wallA = g;
    const p = [t[4],
        c,
        o[3],
        o[4]];
    e.wallD = p
} else if (this.partsInfo.A.isWall  ||  this.partsInfo.D.isWall) l.Logger.console.assert(!1, "not implemented");
else {

    const i = s.ParametricWindow._getMiddlePoints(t, o);
    e.middle1Path = i.point1,
    e.middle2Path = i.point2
}
return e
}
getSideRangeData() {

    const e = this.getHost();
    let t = 1 / 0,
    o = 1 / 0,
    i = 0,
    n = 0;
    if (e instanceof r.Wall) {

        const r = e,
        a = HSCore.Doc.getDocManager().geometryManager.getWallInfo(r),
        s = a  &&  a.next;
        r  &&  s  &&  (t = r.length, o = s.length, i = r.width, n = s.width)
    }
let a = i;
this.partsInfo.A.isWall  ||  (a  +=  .1, a  +=  2 * this.partsInfo.A.width);
let s = n;
return this.partsInfo.A.isWall  ||  (s  +=  .1, s  +=  2 * this.partsInfo.D.width),
{

    sideARange: {

        min: a,
        max: 2
    },
sideBRange: {

    min: .1,
    max: t
},
sideCRange: {

    min: .1,
    max: o
},
sideDRange: {

    min: s,
    max: 2
}
}
}
createChildModels(e) {

    return this._createChildModels(e, [{

            type: "windowHole",
            partName: "openingB"
        }, {

        type: "windowHole",
        partName: "openingC"
    }])
}
mirror(e) {

    super.mirror(e),
    this._updateHost(),
    this.buildPartsInfo(),
    this.dirty()
}
_updateHost() {

    const e = this.getHost();
    if (!(e instanceof HSCore.Model.Wall)) return;
    const t = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e),
    o = t  &&  t.prev;
    o  &&  (this._changeSide(), this.assignTo(o))
}
_changeSide() {

    [this.parameters.sideA,
        this.parameters.sideD] = [this.parameters.sideD,
        this.parameters.sideA],
    [this.parameters.sideB,
        this.parameters.sideC] = [this.parameters.sideC,
        this.parameters.sideB]
}
_isOutlineWithHostAbsolutePosition() {

    return !0
}
getIO() {

    return c.instance()
}
}
t.CornerWindow = d,
i.Entity.registerClass(HSConstants.ModelClass.NgCornerWindow, d)
}
