/**
 * Module: DWindow_IO
 * Original ID: 78649
 * Exports: DWindow, DWindow_IO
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
t.DWindow = t.DWindow_IO = void 0;
const n = o(24567),
r = o(83663),
a = o(41464),
s = o(28020),
l = o(56599),
c = o(48961),
d = o(97842),
h = o(59145),
u = o(48584),
g = o(41861),
p = {

    name: "windowSill",
    type: "windowSill",
    partName: "Sill",
    height: .05,
    concretHeight: .1,
    concretWidth: 0,
    edgeProfile: {

        profile: "M0.0, 1.0 L0.7, 1.0 L1.0, 0.7 L1.0, 0.0",
        XSize: .03,
        YSize: .05
    },
unit: "m",
side: "double",
materialData: {

    seekId: "4e8506de-27a6-47a2-9f56-d58bab8c263a",
    textureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/4e8506de-27a6-47a2-9f56-d58bab8c263a/wallfloor.jpg",
    tileSize_x: .6,
    tileSize_y: .6,
    offsetX: 0,
    offsetY: 0,
    flipX: !1,
    flipY: !0,
    rotation: 0,
    wrap: 1e3,
    color: 16777215,
    seamColor: "FFFFFF",
    seamWidth: 2,
    isCustomized: !1,
    uvConsistentInfo: {
    },
seamFillerSupported: !0,
userDefined: null,
defaultTextureURI: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/i/4e8506de-27a6-47a2-9f56-d58bab8c263a/wallfloor.jpg"
}
};
class f extends r.DHole_IO {

    static instance() {

        return this._DWindow_IO_instance  ||  (this._DWindow_IO_instance = new f),
        this._DWindow_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.thickness = e.__thickness,
r.indent = e.__indent,
r.swing = e.__swing,
t  &&  t(n, e),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__thickness = t.thickness,
    i.__indent = t.indent,
    i.__swing = t.swing
}
}
t.DWindow_IO = f;
class m extends r.DHole {

    constructor() {

        super(...arguments),
        this.__indent = 0,
        this.__thickness = .1,
        this.__swing = 0
    }
getIndentDirection() {

    let e = new h.Vec2(1, 0);
    const t = this.getHost();
    return t instanceof a.Wall  &&  t.direction  &&  (e = t.direction.clone().invert().rotateAround(new THREE.Vector2, Math.PI / 2)),
    1  ! ==   this.swing  &&  2  ! ==   this.swing  ||  e.invert(),
    e
}
getWindowSills() {

    const e = [];
    return this.forEachChild((function (t) {

        t instanceof l.WindowSill  &&  e.push(t)
    }), this),
e
}
getWindowSill() {

    const e = this.getWindowSills();
    return DEBUG  &&  g.Logger.console.assert(e.length < 2, "wrong window sill numbers"),
    e.length > 0 ? e[0] : null
}
addSill() {

    if (this.isShowSill()) return;
    let e = this.getWindowSill();
    e  ||  (e = this.createWindowSill(), e  &&  this.addChild(e)),
    e ? (e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), this.buildPartsInfo()) : g.Logger.console.assert(!1, "error get or create windowSill")
}
removeSill() {

    this.getWindowSills().forEach((e => {

        this.removeChild(e)
    }))
}
canAddSill() {

    return !0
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

    const e = p;
    return s.Manager.instance().createParametricModel(e)
}
getIndentVector() {

    return this.getIndentDirection().setLength(this.indent - this.thickness / 2)
}
_setThickness(e) {

    this.__thickness  !=  e  &&  (this.__indent = e / 2)
}
onFieldChanged(e, t, o) {

    super.onFieldChanged(e, t, o),
    "XScale"  ! ==   e  &&  "YScale"  !=  e  &&  "ZScale"  !=  e  ||  this.buildPartsInfo(),
    this._boundDirty = !0
}
onHostChanged() {

}
getWindowSillSide() {

    const e = this.getWindowSills();
    DEBUG  &&  g.Logger.console.assert(e.length < 2, "wrong window sill numbers");
    const t = e.length > 0 ? e[0] : null;
    return t ? t.side : l.WindowSillSideType.INNER
}
buildPartsInfo(e, t) {

    const o = {
    };
if (e ? e.forEach((function (e) {

    o[e.partName] = e
})) : Object.values(this.children).forEach((function (e) {

e instanceof c.ParametricModel  &&  (o[e.parameters.partName] = e.parameters)
})), !o.Sill) return;
const i = function (e) {

    return new THREE.Vector2(e.x, e.y)
},
n = this.getHost();
if (!(n instanceof a.Wall)) return;
const r = n,
s = new HSCore.Util.Math.Vec2(1, 0),
d = r ? r.width : HSConstants.Constants.MAX_WALL_THICKNESS,
h = s.clone().invert().clone().rotate(Math.PI / 2),
u = (new HSCore.Util.Math.Vec2).add(h.clone().scale(-this.indent)),
g = this.XSize,
p = d - this.indent,
f = i(u.clone().add(s.clone().scale(g / 2)).add(h.clone().scale(d - p))),
m = i(u.clone().add(s.clone().scale(g / 2)).add(h.clone().scale(d))),
y = i(u.clone().add(s.clone().invert().scale(g / 2)).add(h.clone().scale(d - p))),
_ = i(u.clone().add(s.clone().invert().scale(g / 2)).add(h.clone().scale(d))),
C = i(u.clone().add(s.clone().scale(g / 2))),
S = i(u.clone().add(s.clone().invert().scale(g / 2))),
P = C.clone().add(h.clone().scale(d)),
E = S.clone().add(h.clone().scale(d)),
M = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH,
v = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_WIDTH;
let b = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS,
T = HSConstants.Constants.DEFAULT_WINDOWSILL_EAR_THICKNESS,
x = [C,
    S,
    y,
    f,
    C],
I = [E,
    P,
    m,
    _,
    E],
w = [C,
    S,
    E,
    P,
    C],
D = [2,
    3];
const {

    innerExtend: H,
    outerExtend: O
} = this.getWindowSill();
if (b  +=  H, T  +=  O, b > 0  ||  T > 0  ||  M > 0) {

    const e = C.clone().add(s.clone().scale(M)),
    t = S.clone().add(s.clone().invert().scale(M)),
    o = P.clone().add(s.clone().scale(v)),
    i = E.clone().add(s.clone().invert().scale(v));
    x = [e.clone().add(h.clone().invert().scale(b)),
        t.clone().add(h.clone().invert().scale(b)),
        t,
        S,
        y,
        f,
        C,
        e,
        e.clone().add(h.clone().invert().scale(b))],
    I = [i.clone().add(h.clone().scale(T)),
        o.clone().add(h.clone().scale(T)),
        o,
        P,
        f,
        y,
        E,
        i,
        i.clone().add(h.clone().scale(b))],
    w = [e.clone().add(h.clone().invert().scale(b)),
        t.clone().add(h.clone().invert().scale(b)),
        t,
        S,
        _,
        i,
        i.clone().add(h.clone().scale(T)),
        o.clone().add(h.clone().scale(T)),
        o,
        m,
        C,
        e,
        e.clone().add(h.clone().invert().scale(b))],
    D = [6,
        7]
}
let L = x,
F = [];
switch (this.getWindowSillSide()) {

    case l.WindowSillSideType.OUTER:
    L = I;
    break;
    case l.WindowSillSideType.DOUBLE:
    L = w,
    F = D
}
const R = {

    points: L,
    innerSillPoints: x,
    outerSillPoints: I,
    doubleSillPoints: w,
    elevation: 0,
    moldingIndices: [0,
        1],
    secondMoldingIndices: F,
    outerMoldingIndices: D,
    moldingFlip: !1
},
A = {

    outline: [C.clone(),
        m.clone(),
        _.clone(),
        S.clone(),
        C.clone()],
    innerBound: [C.clone(),
        S.clone(),
        y.clone(),
        f.clone(),
        C.clone()],
    innerPoints: [C.clone(),
        S.clone()],
    outerPoints: [m.clone(),
        _.clone()]
};
this.partsInfo = {

    Sill: R,
    boundings: A
},
(!t  ||  t  &&  !t.previewDirty)  &&  this.forEachChild((e => {

    if (!(e instanceof HSCore.Model.ParametricModel)) return;
    const t = e,
    o = Object.assign({
    }, t.parameters);
this.partsInfo  &&  Object.assign(o, this.partsInfo[t.parameters.partName]), t.parameters = o
})),
this._boundDirty = !0,
(!t  ||  t  &&  !t.previewDirty)  &&  this.dirtyGeometry()
}
getIO() {

    return f.instance()
}
canTransactField() {

    return !1
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return u.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, d.EntityField)({

        get() {

            return this.__indent
        },
    partialSet(e) {

        this.__indent = e
    },
postSet(e, t) {

    this.dirtyGeometry()
}
})], m.prototype, "indent", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this._setThickness(e)
        },
    postSet(e, t) {

        this.dirtyGeometry()
    }
})], m.prototype, "thickness", void 0),
i([(0, d.EntityField)()], m.prototype, "swing", void 0),
t.DWindow = m,
n.Entity.registerClass(HSConstants.ModelClass.DWindow, m)
}
