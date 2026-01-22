/**
 * Module: CornerFlatWindow
 * Original ID: 64498
 * Exports: CornerFlatWindow
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CornerFlatWindow = void 0;
const i = o(24567),
n = o(41464),
r = o(49234),
a = o(77889),
s = o(76233),
l = o(41861);
class c extends a.CornerWindow {

    constructor(e = "", t) {

        super(e, t),
        this.partsInfo = {
        }
}
static create(e) {

    const t = new c;
    return e  &&  (t.initByMeta(e), t.__parameters.showPocket = !1),
    t
}
buildPartsInfo(e, t) {

    const o = this._initPartsInfo(e),
    i = function (e) {

        return new THREE.Vector2(e.x, e.y)
    },
r = HSCore.Doc.getDocManager().geometryManager,
a = this.getHost();
let s,
l,
c;
if (a instanceof n.Wall) {

    c = a;
    const e = r.getWallInfo(c);
    if (c  &&  e  &&  e.next) {

        const t = e.next;
        s = this._getWallInfo(c),
        l = {

            innerFrom: s.innerTo,
            outerTo: s.outerFrom,
            direction: t.transDirection,
            width: t.width,
            length: t.length
        }
}
}
let d = new HSCore.Util.Math.Vec2(0, 0),
h = new HSCore.Util.Math.Vec2(-1, 0),
u = new HSCore.Util.Math.Vec2(0, 1),
g = .24,
p = .24,
f = HSConstants.Constants.MAX_WALL_LENGTH,
m = HSConstants.Constants.MAX_WALL_LENGTH;
if (s  &&  l  &&  (d = new HSCore.Util.Math.Vec2(s.innerTo.x, s.innerTo.y), h = l.direction.clone().normalize(), u = s.direction.clone().normalize(), g = s.width, f = s.length, p = l.width, m = l.length, this.sideB > m  &&  (this.__parameters.sideB = m), this.sideC > f  &&  (this.__parameters.sideC = f)), GeLib.MathUtils.largerOrEqual(.1, this.sideB)  &&  (this.__parameters.sideB = .1), GeLib.MathUtils.largerOrEqual(.1, this.sideC)  &&  (this.__parameters.sideC = .1), o.B  &&  o.C  &&  o.Sill  &&  o.Ceiling) {

    const e = h.clone().invert(),
    n = u.clone().invert(),
    r = o.B.frame.width,
    a = o.C.frame.width,
    y = e.clone().rotate(Math.PI / 2);
    this.partsInfo = {
    };
const _ = h.clone().invert().rotate(Math.PI / 2),
C = i(d.clone().add(h.clone().scale(this.sideB)).add(_.clone().scale(p))),
S = i(d.clone().add(h.clone().scale(this.sideB)).add(_.clone().scale(p - r))),
P = u.clone().rotate(Math.PI / 2),
E = i(d.clone().add(u.clone().invert().scale(this.sideC)).add(P.clone().invert().scale(g))),
M = i(d.clone().add(u.clone().invert().scale(this.sideC)).add(P.clone().invert().scale(g - a))),
v = Math.max(this.sideB + this.sideC, f + m),
b = i(HSCore.Util.Math.lineSegmentIntersection(C, C.clone().add(e.clone().scale(v)), E, E.clone().add(n.clone().invert().scale(v)))),
T = i(HSCore.Util.Math.lineSegmentIntersection(S, S.clone().add(e.clone().scale(v)), M, M.clone().add(n.clone().invert().scale(v))));
this.partsInfo.B = this._constructSideData(C, b, S, T, r, !1),
this.partsInfo.C = this._constructSideData(b, E, T, M, a, !1),
this.partsInfo.B.elevation = this.partsInfo.C.elevation = this.elevation;
const x = d.clone().add(h.clone().scale(this.sideB)),
I = d.clone().add(u.clone().invert().scale(this.sideC));
let w = [i(d),
    d.clone().add(h.clone().scale(this.sideB)),
    S,
    T,
    M,
    d.clone().add(u.clone().invert().scale(this.sideC)),
    i(d)].reverse(),
D = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
H = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS;
if (c  &&  this.showPocket  &&  (D = o.Pocket.profileData.profileSizeX, H = o.Pocket.profileData.profileSizeY), H > 0  ||  D > 0) {

    const t = x.clone().add(h.clone().scale(D)),
    o = t.clone().add(y.clone().invert().scale(H)),
    n = I.clone().add(u.clone().invert().scale(D)),
    r = n.clone().add(e.clone().invert().scale(H)),
    a = i(HSCore.Util.Math.lineSegmentIntersection(o, o.clone().add(h.clone().scale(v)), r, r.clone().add(u.clone().scale(v))));
    w = [a,
        o,
        t,
        x,
        S,
        T,
        M,
        I,
        n,
        r,
        a]
}
this.partsInfo.Sill = {

    points: w,
    moldingIndices: [1,
        0,
        w.length - 2],
    elevation: this.elevation
},
s  &&  l  &&  (this.partsInfo.openingB = {

    innerFrom: d.clone().add(h.clone().scale(this.sideB)),
    innerTo: d,
    outerFrom: C,
    outerTo: l.outerTo,
    elevation: this.elevation,
    height: this.height
}, this.partsInfo.openingC = {

innerFrom: d.clone().add(u.clone().invert().scale(this.sideC)),
innerTo: d,
outerFrom: E,
outerTo: s.outerFrom,
elevation: this.elevation,
height: this.height
});
const O = this.height + this.elevation,
L = new THREE.Vector3(d.clone().add(h.clone().scale(this.sideB)).x, d.clone().add(h.clone().scale(this.sideB)).y, this.elevation),
F = new THREE.Vector3(d.clone().add(h.clone().scale(this.sideB)).x, d.clone().add(h.clone().scale(this.sideB)).y, O),
R = new THREE.Vector3(S.x, S.y, this.elevation),
A = new THREE.Vector3(S.x, S.y, O),
B = new THREE.Vector3(T.x, T.y, this.elevation),
U = new THREE.Vector3(T.x, T.y, O),
k = new THREE.Vector3(M.x, M.y, this.elevation),
W = new THREE.Vector3(M.x, M.y, O),
j = new THREE.Vector3(d.clone().add(u.clone().invert().scale(this.sideC)).x, d.clone().add(u.clone().invert().scale(this.sideC)).y, this.elevation),
z = new THREE.Vector3(d.clone().add(u.clone().invert().scale(this.sideC)).x, d.clone().add(u.clone().invert().scale(this.sideC)).y, O),
N = new THREE.Vector3(d.x, d.y, this.elevation),
V = new THREE.Vector3(d.x, d.y, O),
G = [L,
    F,
    V],
Y = [V,
    z,
    j];
if (this.isShowSill()) this.elevation > 0  &&  (G.unshift(N), Y.push(N));
else {

    const e = o.Sill.height;
    L.z  +=  e,
    R.z  +=  e,
    B.z  +=  e,
    k.z  +=  e,
    j.z  +=  e,
    N.z  +=  e
}
const X = [L,
    F,
    A,
    R].reverse(),
q = [k,
    W,
    z,
    j].reverse(),
Z = [F,
    A,
    U,
    W,
    z,
    V];
c  &&  this.showPocket  &&  (this.partsInfo.Pocket = {

    moldingPaths: [G, Y],
    moldingPathsWithNeighbours: [G, Y],
    insidePaths: [X, q, Z]
});
const $ = [i(d),
    d.clone().add(h.clone().scale(this.sideB)),
    C,
    b,
    E,
    d.clone().add(u.clone().invert().scale(this.sideC)),
    i(d)].reverse();
this.partsInfo.boundings = {

    outline: $,
    innerPoints: [$[1],
        $[0],
        $[5]],
    outerPoints: [$[2],
        $[3],
        $[4]]
},
(!t  ||  t  &&  !t.previewDirty)  &&  this.forEachChild((e => {

    const t = {
    };
Object.assign(t, e.parameters, this.partsInfo[e.parameters.partName]), e.parameters = t
}), this),
this._boundDirty = !0,
this.__ZLength = this.__parameters.height,
this.__XLength = this.bound.width,
this.__YLength = this.bound.height
}
}
isValidHost(e) {

    return s.WallUtil.isValidHostForCornerWindow(e)
}
getTopProjection() {

    const e = {
    };
if (e.outPath = this.partsInfo.boundings.outline, e.innerPath = this.partsInfo.boundings.outline, this.partsInfo.B  &&  this.partsInfo.C) {

    const t = this.partsInfo.boundings.innerPoints,
    o = this.partsInfo.boundings.outerPoints,
    i = r.ParametricWindow._getMiddlePoints(t, o);
    e.middle1Path = i.point1,
    e.middle2Path = i.point2
} else l.Logger.console.assert(!1, "not implemented");
return e
}
getSideRangeData() {

    const e = this.getHost();
    let t = 1 / 0,
    o = 1 / 0;
    if (e instanceof n.Wall) {

        const i = e,
        n = HSCore.Doc.getDocManager().geometryManager.getWallInfo(i);
        if (i  &&  n  &&  n.next) {

            const e = n.next;
            t = i.length,
            o = e.length
        }
}
return {

    sideBRange: {

        min: .1,
        max: o
    },
sideCRange: {

    min: .1,
    max: t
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
_changeSide() {

    [this.parameters.sideB,
        this.parameters.sideC] = [this.parameters.sideC,
        this.parameters.sideB]
}
_isOutlineWithHostAbsolutePosition() {

    return !0
}
}
t.CornerFlatWindow = c,
i.Entity.registerClass(HSConstants.ModelClass.NgCornerFlatWindow, c)
}
