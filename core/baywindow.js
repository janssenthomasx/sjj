/**
 * Module: BayWindow
 * Original ID: 88874
 * Exports: BayWindow
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BayWindow = void 0;
const i = o(24567),
n = o(49234),
r = o(41464),
a = o(77889),
s = o(41861);
class l extends a.CornerWindow {

    constructor(e = "", t) {

        super(e, t),
        this.partsInfo = {
        }
}
static create(e) {

    const t = new l;
    return e  &&  (t.initByMeta(e), t.__parameters.showPocket = !1),
    t
}
buildPartsInfo(e, t) {

    const o = this._initPartsInfo(e),
    i = function (e) {

        return new THREE.Vector2(e.x, e.y)
    },
n = this.getHost();
let a;
n instanceof r.Wall  &&  (a = n);
const s = new HSCore.Util.Math.Vec2(0, 0);
let l = new HSCore.Util.Math.Vec2(-1, 0),
c = 0,
d = HSConstants.Constants.MAX_WALL_LENGTH;
if (a ? (l = a.getTransDirection(this).clone().normalize(), c = a.width, d = a.length, this.sideB > d  &&  (this.__parameters.sideB = d)) : this.partsInfo  &&  this.partsInfo.B  &&  (l = new HSCore.Util.Math.Vec2(this.partsInfo.B.from.x - this.partsInfo.B.to.x, this.partsInfo.B.from.y - this.partsInfo.B.to.y).normalize()), o.A  &&  o.B  &&  o.C  &&  o.Sill  &&  o.Ceiling) {

    const e = o.Sill.concretWidth,
    n = o.Sill.concretHeight,
    r = "wall"   == =  o.A.type,
    d = "wall"   == =  o.C.type,
    h = l.clone().invert().rotate(Math.PI / 2),
    u = l.clone().invert(),
    g = u.clone().rotate(Math.PI / 2),
    p = r ? o.A.width : o.A.frame.width,
    f = o.B.frame.width,
    m = d ? o.C.width : o.C.frame.width;
    this.partsInfo = {
    };
const y = s.clone().add(l.clone().scale(this.sideB / 2)),
_ = s.clone().add(l.clone().invert().scale(this.sideB / 2));
let C,
S;
{

    const t = i(s.clone().add(l.clone().scale(this.sideB / 2 + p)).add(h.clone().scale(c)));
    let o = i(y.clone().add(h.clone().scale(c))),
    n = i(t.clone().add(h.clone().scale(this.sideA + f - c))),
    a = i(o.clone().add(h.clone().scale(this.sideA - c)));
    C = a.clone(),
    r  &&  (n = n.clone().add(h.clone().scale(e)), o = y.clone(), a = o.clone().add(h.clone().scale(this.sideA + f + e))),
    this.partsInfo.A = this._constructSideData(t, n, o, a, p, r, 0)
} {

const t = i(s.clone().add(l.clone().invert().scale(this.sideB / 2 + m)).add(h.clone().scale(c)));
let o = i(_.clone().add(h.clone().scale(c))),
n = i(t.clone().add(h.clone().scale(this.sideC + f - c))),
r = i(o.clone().add(h.clone().scale(this.sideC - c)));
S = r.clone(),
d  &&  (r = o.clone().add(h.clone().scale(this.sideC + f - c + e)), n = n.clone().add(h.clone().scale(e)), o = _.clone()),
this.partsInfo.C = this._constructSideData(n, t, r, o, m, d, 0)
}
const P = r ? this.partsInfo.A.outerTo.clone().add(u.clone().scale(p)) : this.partsInfo.A.outerTo.clone(),
E = r ? this.partsInfo.C.outerFrom.clone().add(u.clone().invert().scale(m)) : this.partsInfo.C.outerFrom.clone(),
M = C,
v = S;
this.partsInfo.B = this._constructSideData(P, E, M, v, f, !1, 0);
const b = y.clone(),
T = _.clone();
let x = [i(y.clone()),
    C,
    this.partsInfo.B.innerTo,
    i(_.clone()),
    i(y.clone())].reverse(),
I = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
w = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS;
if (a  &&  this.showPocket  &&  (I = o.Pocket.profileData.profileSizeX, w = o.Pocket.profileData.profileSizeY), w > 0  ||  I > 0) {

    const e = b.clone().add(l.clone().scale(I)),
    t = T.clone().add(l.clone().invert().scale(I));
    x = [e.clone().add(g.clone().invert().scale(w)),
        t.clone().add(g.clone().invert().scale(w)),
        t,
        T,
        v,
        M,
        b,
        e,
        e.clone().add(g.clone().invert().scale(w))]
}
this.partsInfo.Sill = {

    points: x,
    elevation: 0,
    moldingIndices: [0,
        1],
    moldingFlip: !1
};
const D = r ? this.partsInfo.A.outerFrom.clone() : this.partsInfo.A.outerFrom.clone().add(l.clone().scale(e)),
H = D.clone().add(h.clone().scale(this.sideA + f + e - c)),
O = H.clone().add(u.clone().scale(r ? this.sideB + p + m : this.sideB + p + m + 2 * e)),
L = d ? this.partsInfo.C.outerTo.clone() : this.partsInfo.C.outerTo.clone().add(l.clone().invert().scale(e));
this.partsInfo.SillConcret = {

    points: [L,
        O,
        H,
        D,
        L],
    elevation: -n,
    height: n
};
const F = i(s.clone().add(l.clone().scale(this.sideB / 2 + p))),
R = r ? F.clone() : F.clone().add(l.clone().scale(e)),
A = i(s.clone().add(l.clone().invert().scale(this.sideB / 2 + m))),
B = d ? A.clone() : A.clone().add(l.clone().invert().scale(e));
this.partsInfo.Ceiling = {

    points: [i(this.partsInfo.A.outerFrom),
        H,
        O,
        i(this.partsInfo.C.outerTo),
        i(this.partsInfo.A.outerFrom)],
    replacePoints: [B,
        R,
        H,
        O,
        B],
    elevation: this.partsInfo.A.elevation + this.height + o.Ceiling.height
};
const U = new THREE.Vector3(b.x, b.y, 0),
k = new THREE.Vector3(b.x, b.y, this.height),
W = new THREE.Vector3(M.x, M.y, 0),
j = new THREE.Vector3(M.x, M.y, this.height),
z = new THREE.Vector3(v.x, v.y, 0),
N = new THREE.Vector3(v.x, v.y, this.height),
V = new THREE.Vector3(T.x, T.y, 0),
G = new THREE.Vector3(T.x, T.y, this.height),
Y = [U,
    k,
    G,
    V];
let X,
q;
if (this.isShowSill() ? this.elevation > 0  &&  Y.push(U) : (U.z  +=  o.Sill.height, W.z  +=  o.Sill.height, z.z  +=  o.Sill.height, V.z  +=  o.Sill.height), r) X = [W,
    j,
    k,
    U];
else {

    const e = i(y.clone().add(h.clone().scale(c))),
    t = this.isShowSill() ? 0 : o.Sill.height;
    X = [k,
        U,
        new THREE.Vector3(e.x, e.y, t),
        new THREE.Vector3(e.x, e.y, this.height)]
}
if (d) q = [G,
    N,
    z,
    V];
else {

    const e = i(_.clone().add(h.clone().scale(c))),
    t = this.isShowSill() ? 0 : o.Sill.height;
    q = [V,
        G,
        new THREE.Vector3(e.x, e.y, this.height),
        new THREE.Vector3(e.x, e.y, t)]
}
const Z = [k,
    j,
    N,
    G];
a  &&  this.showPocket  &&  (this.partsInfo.Pocket = {

    moldingPaths: [Y],
    moldingPathsWithNeighbours: [Y],
    insidePaths: [X, q, Z]
}),
a  &&  (this.partsInfo.openingB = {

    innerFrom: y.clone(),
    innerTo: _.clone(),
    outerFrom: y.clone().add(h.clone().scale(c)),
    outerTo: _.clone().add(h.clone().scale(c)),
    topNeedFill: !1,
    fromSideNeedFill: !r,
    toSideNeedFill: !d,
    x: this.x,
    y: this.y,
    z: this.z,
    elevation: 0,
    height: this.height
}),
this.partsInfo.boundings = {

    outline: [y.clone(),
        y.clone().add(h.clone().scale(c)),
        D,
        H,
        O,
        L,
        _.clone().add(h.clone().scale(c)),
        _.clone(),
        y].reverse(),
    innerPoints: [y.clone().add(h.clone().scale(c)),
        this.partsInfo.B.innerFrom,
        S,
        _.clone().add(h.clone().scale(c))],
    innerBound: [i(y.clone()),
        C,
        this.partsInfo.B.innerTo,
        i(_.clone()),
        i(y.clone())].reverse(),
    outerPoints: [D,
        H,
        O,
        L]
},
(!t  ||  t  &&  !t.previewDirty)  &&  (this.forEachChild((e => {

    const t = {
    };
Object.assign(t, e.parameters, this.partsInfo[e.parameters.partName]), e.parameters = t, e instanceof HSCore.Model.Parametrization.WindowCeiling  &&  (e.hideFaceKeys = [], a  &&  e.addHideFaceKey("extrudedface"))
}), this), this.getWindowPockets().forEach((e => {

this.showPocket ? e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden) : e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden)
}))),
this._boundDirty = !0,
this.__ZLength = this.__parameters.height,
this.__XLength = this.bound.width,
this.__YLength = this.bound.height,
(!t  ||  t  &&  !t.previewDirty)  &&  this.dirtyGeometry()
}
}
_adjustAttachedContents(e, t) {

    let o = new HSCore.Util.Math.Vec2(-1, 0),
    i = new HSCore.Util.Math.Vec2(-1, 0);
    e  &&  e.B  &&  (o = new HSCore.Util.Math.Vec2(e.B.from.x - e.B.to.x, e.B.from.y - e.B.to.y).normalize()),
    t  &&  t.B  &&  (i = new HSCore.Util.Math.Vec2(t.B.from.x - t.B.to.x, t.B.from.y - t.B.to.y).normalize());
    const n = 180 - HSCore.Util.Math.getAngleHorizontaleCCW({

        x: 0,
        y: 0
    }, o),
r = 180 - HSCore.Util.Math.getAngleHorizontaleCCW({

    x: 0,
    y: 0
}, i);
this.rotateAttachedContents(r - n)
}
isValidHost(e) {

    return HSCore.Util.Wall.isValidHostForBayWindow(e)
}
addOpenings() {

    const e = this.getHost();
    e  &&  this.forEachChild((function (t) {

        "openingB"  ==  t.parameters.partName  &&  t.assignTo(e)
    }))
}
onFieldChanged(e, t, o) {

    if ("x"   == =  e  ||  "y"   == =  e  ||  "z"   == =  e) {

        this.partsInfo  &&  this.partsInfo.openingB  &&  this.getHost()  &&  (this.partsInfo.openingB.x = this.x, this.partsInfo.openingB.y = this.y, this.partsInfo.openingB.z = this.z, this.forEachChild((e => {

            if ("openingB"   == =  e.parameters.partName) {

                const t = {
                };
            Object.assign(t, e.parameters, this.partsInfo.openingB), e.parameters = t
        }
}), this)),
this.dirtyPosition();
const e = this.getHost();
e  &&  e.dirtyGeometry()
}
if ("ZRotation"   == =  e) {

    const e = Object.assign({
    }, this.partsInfo);
this.buildPartsInfo(),
this.__ZRotation = 0,
this._adjustAttachedContents(e, this.partsInfo)
}
super.onFieldChanged(e, t, o)
}
getTopProjection() {

    const e = {
    };
if (!this.partsInfo  ||  !this.partsInfo.boundings) return e;
const t = this.partsInfo.boundings.innerPoints,
o = this.partsInfo.boundings.outerPoints;
if (e.outPath = this.partsInfo.boundings.outline, e.innerPath = this.partsInfo.boundings.innerBound, this.partsInfo.A.isWall  &&  this.partsInfo.C.isWall) {

    const i = HSCore.Util.Math.getDistance(o[1], o[0]),
    r = new HSCore.Util.Math.Vec2(o[1].x - o[0].x, o[1].y - o[0].y);
    r.normalize();
    const a = new HSCore.Util.Math.Vec2(t[0].x + r.x * i, t[0].y + r.y * i),
    s = HSCore.Util.Math.getDistance(o[2], o[3]),
    l = new HSCore.Util.Math.Vec2(o[2].x - o[3].x, o[2].y - o[3].y);
    l.normalize();
    const c = new HSCore.Util.Math.Vec2(t[3].x + l.x * s, t[3].y + l.y * s),
    d = [t[1],
        t[2]],
    h = [a,
        c],
    u = n.ParametricWindow._getMiddlePoints(d, h);
    e.middle1Path = u.point1,
    e.middle2Path = u.point2;
    const g = [t[0],
        a,
        o[1],
        o[0]];
    e.wallA = g;
    const p = [t[3],
        c,
        o[2],
        o[3]];
    e.wallD = p
} else if (this.partsInfo.A.isWall  ||  this.partsInfo.C.isWall) s.Logger.console.assert(!1, "unexpected data!");
else {

    const i = n.ParametricWindow._getMiddlePoints(t, o);
    e.middle1Path = i.point1,
    e.middle2Path = i.point2
}
return e
}
getSideRangeData() {

    const e = this.getHost();
    let t = 1 / 0,
    o = 0;
    e instanceof r.Wall  &&  (t = e.length, o = e.width);
    let i = o;
    return this.partsInfo.A.isWall  ||  (i  +=  .1, i  +=  2 * this.partsInfo.A.width),
    {

        sideARange: {

            min: i,
            max: 2
        },
    sideBRange: {

        min: .1,
        max: t
    },
sideCRange: {

    min: i,
    max: 2
}
}
}
createChildModels(e) {

    return this._createChildModels(e, [{

            type: "windowHole",
            partName: "openingB"
        }])
}
_updateHost() {

}
_isOutlineWithHostAbsolutePosition() {

    return !1
}
}
t.BayWindow = l,
i.Entity.registerClass(HSConstants.ModelClass.NgBayWindow, l)
}
