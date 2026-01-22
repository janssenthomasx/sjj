/**
 * Module: Window
 * Original ID: 45312
 * Exports: Window_IO, Window
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Window_IO = t.Window = void 0;
const i = o(86866),
n = o(24567),
r = o(28020),
a = o(56599),
s = o(41464),
l = o(48961),
c = o(9742),
d = o(41861),
h = o(1966);
class u extends i.Opening_IO {

    load(e, t, o) {

        const i = e;
        super.load(i, t, o),
        i.__indent  ||  (i.__indent = i.__thickness / 2)
    }
}
t.Window_IO = u;
class g extends i.Opening {

    constructor(e = "", t) {

        super(e, t),
        this.topView = HSConstants.Resources  &&  HSConstants.Resources.svgs.default_window_symbol,
        this.z = HSConstants.Constants.DEFAULT_WINDOW_ELEVATION
    }
getWindowSills() {

    const e = [];
    return this.forEachChild((function (t) {

        t instanceof a.WindowSill  &&  e.push(t)
    }), this),
e
}
getWindowSill() {

    const e = this.getWindowSills();
    return DEBUG  &&  d.Logger.console.assert(e.length < 2, "wrong window sill numbers"),
    e.length > 0 ? e[0] : null
}
addSill() {

    if (this.isShowSill()) return;
    let e = this.getWindowSill();
    e  ||  (e = this.createWindowSill(), e  &&  this.addChild(e)),
    e ? (e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.buildPartsInfo()) : d.Logger.console.assert(!1, "error get or create windowSill")
}
removeSill() {

    this.getWindowSills().forEach((e => {

        this.removeChild(e)
    })),
this.isShowPocket()  &&  this.getPocket().dirtyGeometry()
}
canAddSill() {

    return !this.contentType  ||  !this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)
}
isShowSill() {

    const e = this.getWindowSill();
    return !!e  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
}
getSillHeight() {

    const e = this.getWindowSill();
    return e  &&  e.parameters  &&  e.parameters.height  ||  0
}
createWindowSill() {

    const e = this.metadata,
    t = e  &&  e.userFreeData,
    o = t  &&  t.models;
    let i = HSConstants.Constants.DEFAULT_WINDOWSILL_MODEL_META;
    if (o  &&  o.length > 0)
    for (const e of o)
    if ("windowSill"   == =  e.type) {

        i = e;
        break
    }
return r.Manager.instance().createParametricModel(i)
}
getIndentVector() {

    return this.getIndentDirection().setLength(this.indent - this.thickness / 2)
}
getIndentVector3() {

    return this.getIndentDirection3().multiply(this.indent - this.thickness / 2)
}
_setThickness(e) {

    this.__thickness  !=  e  &&  (this.__indent = e / 2),
    super._setThickness(e)
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    "XScale"  ! ==   e  &&  "YScale"  !=  e  &&  "ZScale"  !=  e  ||  this.buildPartsInfo(),
    this._boundDirty = !0
}
onPocketAdded() {

    super.onPocketAdded(),
    this.buildPartsInfo()
}
onPocketRemoved() {

    super.onPocketRemoved(),
    this.buildPartsInfo()
}
onPocketSizeChanged() {

    super.onPocketSizeChanged(),
    this.buildPartsInfo()
}
onHostChanged() {

    super.onHostChanged(),
    this.buildPartsInfo()
}
getWindowSillSide() {

    const e = this.getWindowSills();
    DEBUG  &&  d.Logger.console.assert(e.length < 2, "wrong window sill numbers");
    const t = e.length > 0 ? e[0] : null;
    return t ? t.side : a.WindowSillSideType.INNER
}
buildPartsInfo(e, t) {

    var o;
    const i = {
    };
if (e ? e.forEach((function (e) {

    i[e.partName] = e
})) : Object.values(this.children).forEach((function (e) {

e instanceof l.ParametricModel  &&  (i[e.parameters.partName] = e.parameters)
})), !i.Sill) return;
const n = function (e) {

    return new THREE.Vector2(e.x, e.y)
},
r = this.getHost();
if (!(r instanceof s.Wall  ||  r instanceof h.NCustomizedParametricRoof)) return;
let d = 0;
r instanceof s.Wall ? d = r ? r.width : HSConstants.Constants.MAX_WALL_THICKNESS : r instanceof h.NCustomizedParametricRoof  &&  (d = (null  ! ==   (o = r.getThickness(this.getHostRoofFaceId()))  &&  void 0  ! ==   o ? o : 0) / 1e3);
const u = new HSCore.Util.Math.Vec2(1, 0),
g = u.clone().invert().clone().rotate(Math.PI / 2),
p = (new HSCore.Util.Math.Vec2).add(g.clone().scale(-this.indent)),
f = this.XSize,
m = d - this.indent,
y = n(p.clone().add(u.clone().scale(f / 2)).add(g.clone().scale(d - m))),
_ = n(p.clone().add(u.clone().scale(f / 2)).add(g.clone().scale(d))),
C = n(p.clone().add(u.clone().invert().scale(f / 2)).add(g.clone().scale(d - m))),
S = n(p.clone().add(u.clone().invert().scale(f / 2)).add(g.clone().scale(d))),
P = n(p.clone().add(u.clone().scale(f / 2))),
E = n(p.clone().add(u.clone().invert().scale(f / 2))),
M = P.clone().add(g.clone().scale(d)),
v = E.clone().add(g.clone().scale(d));
let b = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
T = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
x = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS,
I = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS;
if (r  &&  this.isShowPocket()) {

    const e = this.getPocket();
    switch (e.side) {

        case c.PocketSideType.Inner:
        b = e.XSize,
        x = e.YSize;
        break;
        case c.PocketSideType.Outer:
        T = e.XSize,
        I = e.YSize;
        break;
        case c.PocketSideType.Both:
        b = e.XSize,
        x = e.YSize,
        T = e.XSize,
        I = e.YSize
    }
}
let w = [P,
    E,
    C,
    y,
    P],
D = [v,
    M,
    _,
    S,
    v],
H = [P,
    E,
    v,
    M,
    P],
O = [2,
    3];
const {

    innerExtend: L,
    outerExtend: F
} = this.getWindowSill();
if (x  +=  L, I  +=  F, x > 0  ||  I > 0  ||  b > 0) {

    const e = P.clone().add(u.clone().scale(b)),
    t = E.clone().add(u.clone().invert().scale(b)),
    o = M.clone().add(u.clone().scale(T)),
    i = v.clone().add(u.clone().invert().scale(T));
    w = [e.clone().add(g.clone().invert().scale(x)),
        t.clone().add(g.clone().invert().scale(x)),
        t,
        E,
        C,
        y,
        P,
        e,
        e.clone().add(g.clone().invert().scale(x))],
    D = [i.clone().add(g.clone().scale(I)),
        o.clone().add(g.clone().scale(I)),
        o,
        M,
        y,
        C,
        v,
        i,
        i.clone().add(g.clone().scale(x))],
    H = [e.clone().add(g.clone().invert().scale(x)),
        t.clone().add(g.clone().invert().scale(x)),
        t,
        E,
        S,
        i,
        i.clone().add(g.clone().scale(I)),
        o.clone().add(g.clone().scale(I)),
        o,
        _,
        P,
        e,
        e.clone().add(g.clone().invert().scale(x))],
    O = [6,
        7]
}
let R = w,
A = [];
switch (this.getWindowSillSide()) {

    case a.WindowSillSideType.OUTER:
    R = D;
    break;
    case a.WindowSillSideType.DOUBLE:
    R = H,
    A = O
}
const B = {

    points: R,
    innerSillPoints: w,
    outerSillPoints: D,
    doubleSillPoints: H,
    elevation: 0,
    moldingIndices: [0,
        1],
    secondMoldingIndices: A,
    outerMoldingIndices: O,
    moldingFlip: !1
},
U = {

    outline: [P.clone(),
        _.clone(),
        S.clone(),
        E.clone(),
        P.clone()],
    innerBound: [P.clone(),
        E.clone(),
        C.clone(),
        y.clone(),
        P.clone()],
    innerPoints: [P.clone(),
        E.clone()],
    outerPoints: [_.clone(),
        S.clone()]
};
this.partsInfo = {

    Sill: B,
    boundings: U
},
(!t  ||  t  &&  !t.previewDirty)  &&  this.forEachChild((e => {

    if (!(e instanceof l.ParametricModel)) return;
    const t = e,
    o = {
    };
Object.assign(o, t.parameters, this.partsInfo[t.parameters.partName]), t.parameters = o
})),
this._boundDirty = !0,
(!t  ||  t  &&  !t.previewDirty)  &&  this.dirtyGeometry()
}
getIO() {

    return u.instance()
}
}
t.Window = g,
n.Entity.registerClass(HSConstants.ModelClass.NgWindow, g)
}
