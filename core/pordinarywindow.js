/**
 * Module: PordinaryWindow
 * Original ID: 79872
 * Exports: PordinaryWindow_IO, PordinaryWindow
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PordinaryWindow_IO = t.PordinaryWindow = void 0;
const n = o(97842),
r = o(24567),
a = o(49234),
s = o(41464),
l = o(77889),
c = o(56599),
d = o(9742),
h = o(41861);
class u extends a.ParametricWindow_IO {

    postLoad(e, t) {

        if (super.postLoad(e, t), HSCore.Util.Version.isEarlierThan(t.version, "0.24")) {

            const t = e.getHost();
            t instanceof s.Wall  &&  (e.parameters.thickness = t.width, e.parameters.indent = t.width - e.getFrameThickness(), e.buildPartsInfo())
        }
}
}
t.PordinaryWindow_IO = u;
class g extends l.CornerWindow {

    constructor(e = "", t) {

        super(e, t),
        this.__parameters = {
        },
    this.partsInfo = {
    }
}
static create(e) {

    const t = new g;
    return e  &&  (t.initByMeta(e), t.__parameters.showSill = t.__parameters.elevation > 0, t.__parameters.showPocket = !1),
    t
}
get showSill() {

    return this.__parameters.showSill
}
getFrameThickness() {

    const e = this.getWindowFrames()[0];
    return e ? e.parameters.frame.thickness : 0
}
getWindowSillSide() {

    const e = this.getWindowSills();
    DEBUG  &&  h.Logger.console.assert(e.length < 2, "wrong window sill numbers");
    const t = e.length > 0 ? e[0] : null;
    return t ? t.side : c.WindowSillSideType.INNER
}
getWindowPocketSide() {

    const e = this.getWindowPockets();
    DEBUG  &&  h.Logger.console.assert(e.length < 2, "wrong window sill numbers");
    const t = e.length > 0 ? e[0] : null;
    return t ? t.side : d.PocketSideType.Inner
}
buildPartsInfo(e, t) {

    const o = this._initPartsInfo(e),
    i = function (e) {

        return new THREE.Vector2(e.x, e.y)
    },
n = this.getHost();
let r;
n instanceof s.Wall  &&  (r = n);
const a = new HSCore.Util.Math.Vec2(0, 0);
let l = new HSCore.Util.Math.Vec2(-1, 0),
h = .24,
u = HSConstants.Constants.MAX_WALL_LENGTH;
if (r ? (l = r.getTransDirection(this).clone().normalize(), h = r.width, u = r.length, this.sideB > u  &&  (this.__parameters.sideB = u > 0 ? u : .1)) : this.partsInfo  &&  this.partsInfo.B  &&  (l = new HSCore.Util.Math.Vec2(this.partsInfo.B.from.x - this.partsInfo.B.to.x, this.partsInfo.B.from.y - this.partsInfo.B.to.y).normalize()), o.B  &&  o.Sill  &&  o.Ceiling) {

    const e = l.clone().invert().clone().rotate(Math.PI / 2),
    n = o.B.frame.width,
    s = o.B.frame.thickness;
    this.partsInfo = {
    };
const u = this.indent,
g = u + s,
p = i(a.clone().add(l.clone().scale(this.sideB / 2)).add(e.clone().scale(u))),
f = i(a.clone().add(l.clone().scale(this.sideB / 2)).add(e.clone().scale(h))),
m = i(a.clone().add(l.clone().scale(this.sideB / 2)).add(e.clone().scale(g))),
y = i(a.clone().add(l.clone().invert().scale(this.sideB / 2)).add(e.clone().scale(u))),
_ = i(a.clone().add(l.clone().invert().scale(this.sideB / 2)).add(e.clone().scale(h))),
C = i(a.clone().add(l.clone().invert().scale(this.sideB / 2)).add(e.clone().scale(g)));
this.partsInfo.B = this._constructSideData(m, C, p, y, n, !1, 0);
const S = i(a.clone().add(l.clone().scale(this.sideB / 2))),
P = i(a.clone().add(l.clone().invert().scale(this.sideB / 2)));
let E = [S,
    P,
    y,
    p,
    S],
M = [_,
    f,
    m,
    C,
    _],
v = [S,
    P,
    _,
    f,
    S],
b = [2,
    3],
T = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
x = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
I = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS,
w = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS;
if (r  &&  this.showPocket) {

    const {

        profileSizeX: e,
        profileSizeY: t
    } = o.Pocket.profileData;
switch (this.getWindowPocketSide()) {

    case d.PocketSideType.Inner:
    T = e,
    I = t;
    break;
    case d.PocketSideType.Outer:
    x = e,
    w = t;
    break;
    case d.PocketSideType.Both:
    T = e,
    I = t,
    x = e,
    w = t
}
}
const {

    innerExtend: D,
    outerExtend: H
} = this.getWindowSills()[0];
if (I  +=  D, w  +=  H, I > 0  ||  T > 0  ||  w > 0  ||  x > 0) {

    const t = S.clone().add(l.clone().scale(T)),
    o = P.clone().add(l.clone().invert().scale(T)),
    i = t.clone().add(e.clone().invert().scale(I)),
    n = o.clone().add(e.clone().invert().scale(I));
    E = [i,
        n,
        o,
        P,
        y,
        p,
        S,
        t,
        i];
    const r = f.clone().add(l.clone().scale(x)),
    a = _.clone().add(l.clone().invert().scale(x)),
    s = r.clone().add(e.clone().scale(w)),
    c = a.clone().add(e.clone().scale(w));
    M = [c,
        s,
        r,
        f,
        m,
        C,
        _,
        a,
        c],
    v = [i,
        n,
        o,
        P,
        _,
        a,
        c,
        s,
        r,
        f,
        S,
        t,
        i],
    b = [6,
        7]
}
let O = E;
const L = [0,
    1];
let F = [];
switch (this.getWindowSillSide()) {

    case c.WindowSillSideType.OUTER:
    O = M;
    break;
    case c.WindowSillSideType.DOUBLE:
    O = v,
    F = b
}
if (this.partsInfo.Sill = {

    points: O,
    innerSillPoints: E,
    outerSillPoints: M,
    doubleSillPoints: v,
    elevation: 0,
    moldingIndices: L,
    secondMoldingIndices: F,
    outerMoldingIndices: b,
    moldingFlip: !1
}, r  &&  this.showPocket) {

const e = this.showSill ? o.Sill.height : 0,
t = new THREE.Vector3(S.x, S.y, e),
i = new THREE.Vector3(S.x, S.y, this.height),
n = new THREE.Vector3(P.x, P.y, e),
r = new THREE.Vector3(P.x, P.y, this.height),
a = new THREE.Vector3(p.x, p.y, e),
s = new THREE.Vector3(p.x, p.y, this.height),
l = new THREE.Vector3(y.x, y.y, e),
c = new THREE.Vector3(y.x, y.y, this.height),
h = new THREE.Vector3(f.x, f.y, e),
u = new THREE.Vector3(f.x, f.y, this.height),
g = new THREE.Vector3(_.x, _.y, e),
E = new THREE.Vector3(_.x, _.y, this.height),
M = new THREE.Vector3(m.x, m.y, e),
v = new THREE.Vector3(m.x, m.y, this.height),
b = new THREE.Vector3(C.x, C.y, e),
T = new THREE.Vector3(C.x, C.y, this.height),
x = [t,
    i,
    r,
    n],
I = [g,
    E,
    u,
    h];
!this.showSill  &&  this.elevation > 0  &&  (x.push(t), I.push(g));
const w = [
    [a,
        s,
        i,
        t],
    [c,
        l,
        n,
        r],
    [s,
        c,
        r,
        i]
],
D = [
    [v,
        M,
        h,
        u],
    [b,
        T,
        E,
        g],
    [T,
        v,
        u,
        E]
];
let H = [x],
O = w;
switch (this.getWindowPocketSide()) {

    case d.PocketSideType.Outer:
    H = [I],
    O = D;
    break;
    case d.PocketSideType.Both:
    H = [x,
        I],
    O = [...w,
        ...D]
}
this.partsInfo.Pocket = {

    moldingPaths: H,
    innerMoldingPaths: [x],
    outerMoldingPaths: [I],
    moldingPathsWithNeighbours: H,
    insidePaths: O,
    innerBodyPaths: w,
    outerBodyPaths: D
}
}
r  &&  (this.partsInfo.openingB = {

    innerFrom: S.clone(),
    innerTo: P.clone(),
    outerFrom: f.clone(),
    outerTo: _.clone(),
    toSideNeedFill: !0,
    x: this.x,
    y: this.y,
    z: this.z,
    elevation: 0,
    height: this.height
}),
this.partsInfo.boundings = {

    outline: [S.clone(),
        f.clone(),
        _.clone(),
        P.clone(),
        S.clone()],
    innerBound: [S.clone(),
        P.clone(),
        y.clone(),
        p.clone(),
        S.clone()],
    innerPoints: [S.clone(),
        P.clone()],
    outerPoints: [f.clone(),
        _.clone()]
},
(!t  ||  t  &&  !t.previewDirty)  &&  (this.forEachChild((e => {

    const t = {
    };
Object.assign(t, e.parameters, this.partsInfo[e.parameters.partName]), e.parameters = t
}), this), this.getWindowSills().forEach((e => {

this.showSill ? e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden) : e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden)
})), this.getWindowPockets().forEach((e => {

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
    e  &&  (this.forEachChild((function (t) {

        "openingB"  ==  t.parameters.partName  &&  t.assignTo(e)
    }), this), e.dirtyGeometry())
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
e  &&  e.forEachFace((e => {

    e.dirtyGeometry()
}), this)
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
e.outPath = this.partsInfo.boundings.outline;
const i = a.ParametricWindow._getMiddlePoints(t, o);
return e.middle1Path = i.point1,
e.middle2Path = i.point2,
e
}
getSideRangeData() {

    const e = this.getHost();
    let t = 1 / 0;
    return e instanceof s.Wall  &&  e  &&  (t = e.length),
    {

        sideBRange: {

            min: .4,
            max: t
        }
}
}
createChildModels(e) {

    return this._createChildModels(e, [{

            type: "windowHole",
            partName: "openingB"
        }])
}
verify() {

    return HSCore.Util.Math.isZero(this.sideB) ? (log.error(`${
        this.tag
    }: invalid sideB`, "HSCore.Verify.Error"), !1) : super.verify()
}
_isOutlineWithHostAbsolutePosition() {

    return !1
}
getIO() {

    return u.instance()
}
}
i([(0, n.EntityField)()], g.prototype, "parameters", void 0),
i([(0, n.EntityField)({

        get() {

            return this.__parameters.thickness  ||  .1
        },
    partialSet(e) {

        this.__parameters.thickness = e;
        const t = this.getFrameThickness();
        this.__parameters.indent = (this.__parameters.thickness - t) / 2
    },
postSet(e, t) {

    this.buildPartsInfo(), this.dirtyGeometry()
}
})], g.prototype, "thickness", void 0),
t.PordinaryWindow = g,
r.Entity.registerClass(HSConstants.ModelClass.NgPOrdinaryWindow, g)
}
