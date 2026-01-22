/**
 * Module: Sketch2d
 * Original ID: 46583
 * Exports: Sketch2d_IO, Sketch2d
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
t.Sketch2d_IO = t.Sketch2d = void 0;
const n = o(24567),
r = o(89497),
a = o(482),
s = o(45793),
l = o(81346),
c = o(85409),
d = o(55995),
h = o(97842),
u = o(59145),
g = o(43297),
p = o(96415),
f = o(34927),
m = o(41861);
class y extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._background = new r.Background,
        this.face2dAdded = new d.Signal(this),
        this.face2dCopied = new d.Signal(this),
        this.signalBuildComplete = new d.Signal(this)
    }
isRoot() {

    return !0
}
getIO() {

    return _.instance()
}
get faces() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof a.Face2d  &&  e.push(t)
    })),
e
}
set faces(e) {

    const t = this.faces;
    this.replaceChildren(t, e)
}
get guideLines() {

    const e = [];
    return this.forEachChild((t => {

        t instanceof s.GuideLine2d  &&  e.push(t)
    })),
e
}
_setBackground(e) {

    if (!(e instanceof r.Background)) return DEBUG  &&  m.Logger.console.assert(!1, "set background without Background type"),
    void this._background.setFromData(e);
    this._background = e
}
transform(e) {

    if (!this.faces.length) return;
    const t = new Set,
    o = (e, o) => {

        t.has(e)  ||  (t.add(e), o())
    },
{

    xAxis: i,
    yAxis: n
} = (0, u.decomposeAxis)(e),
r = (0, u.getCrossValue)(i, n) < 0,
a = i.length(),
s = !(0, u.nearlyEquals)(i.dot(n), 0)  ||  !(0, u.nearlyEquals)(a, n.length());
this.faces.forEach((t => {

    [t.outerLoop].concat(t.innerLoops).forEach((t => {

        t.curves.forEach((t => {

            if (t instanceof g.Line2d) {

                if (!t.from  ||  !t.to) return void m.Logger.console.assert(!1, "invalid curve!");
                o(t.from.id, (() => (0, u.transformPoint)(t.from, e))), o(t.to.id, (() => (0, u.transformPoint)(t.to, e))), t.refreshBoundInternal()
            } else if (t instanceof p.Circle2d) {

            if (s) return void m.Logger.console.assert(!1, "圆暂不支持变换成椭圆！！！");
            o(t.id, (() => {

                t.center = (0, u.transformCenterPoint)(t.center, e), t.radius  *=  a
            })), t.refreshBoundInternal()
    } else if (t instanceof f.CircleArc2d) {

    if (!t.from  ||  !t.to) return void m.Logger.console.assert(!1, "invalid curve!");
    if (s) return void m.Logger.console.assert(!1, "圆弧暂不支持变换成椭圆弧！！！");
    o(t.from.id, (() => (0, u.transformPoint)(t.from, e))), o(t.to.id, (() => (0, u.transformPoint)(t.to, e))), o(t.id, (() => {

        t.center = (0, u.transformCenterPoint)(t.center, e), t.radius  *=  a, r  &&  (t.clockwise = !t.clockwise)
    })), t.refreshBoundInternal()
}
})), r  &&  (t.curves = [...t.curves].reverse()), t.refreshBoundInternal()
})), t.refreshBoundInternal()
})),
this.background.transform(e),
this.refreshBoundInternal()
}
removeAllFaces(e = !1, t = !1, o = void 0) {

    this.faces.forEach((i => {

        this.removeChild(i, e, t, o)
    }), this)
}
getBackgroundOuter() {

    return this._background  &&  this._background.getFirstPolygonOuter()  ||  []
}
getAllCurves() {

    return Array.from(c.Util.getChildCurves(this))
}
getAllPoints() {

    return Array.from(c.Util.getChildPoint2d(this))
}
createBuilder() {

    return new l.Sketch2dBuilder(this)
}
initWithBackground(e, t = !0) {

    if (e instanceof r.Background) this.background = e;
    else {

        const t = new r.Background;
        t.setFromData(e),
        this.background = t
    }
this.faces.length > 0  ||  !t  ||  this.addBackground()
}
changeBackground(e, t) {

    const o = this.createBuilder(),
    i = new r.Background;
    i.setFromData(e),
    o.changeBackground(i, t)  &&  (this._boundDirty = !0)
}
isSameBackground(e) {

    if (!(e instanceof r.Background)) {

        const t = new r.Background;
        t.setFromData(e),
        e = t
    }
return this._background.isSameBackground(e)
}
clear(e = !0) {

    this.faces = [],
    e  &&  this.addBackground(),
    this.dirtyGeometry()
}
addPaths(e, t) {

    this.createBuilder().addPaths(e, t)
}
addCirclePath(e, t) {

    this.createBuilder().addCirclePath(e, t)
}
updateAfterChanges(e, t, o, i, n) {

    this.createBuilder().updateAfterChanges(e, t, o, i, n)
}
postBuild() {

    this.createBuilder().postBuild()
}
removeCurves(e, t, o) {

    this.createBuilder().removeCurves(e, t, o)
}
removeFace(e) {

    this.createBuilder().removeFace(e)
}
addCurvesPath(e, t) {

    this.createBuilder().addCurvePath(e, t)
}
addBackground(e = {
}) {

e.hasBackground = !0,
this.createBuilder().addBackground(e)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset();
    for (const t of this.faces) e.appendBound(t.bound)
}
copyFace(e, t, o) {

    const i = t.clone();
    i.getAllPoints().forEach((t => {

        t.set(t.x + e.x, t.y + e.y), o  &&  (o[t.id] = {

            x: t.x,
            y: t.y
        })
}));
for (const t of i.getAllCurves()) (t instanceof HSCore.Model.Circle2d  ||  t instanceof HSCore.Model.CircleArc2d)  &&  (t.center = {

    x: t.center.x + e.x,
    y: t.center.y + e.y
}, o  &&  (o[t.id] = {

x: t.center.x,
y: t.center.y
}));
return this.addChild(i),
i
}
forEachFace(e, t) {

    e  &&  Object.values(this.faces).forEach((o => {

        e.call(t, o)
    }), this)
}
addGuideLine(e, t) {

    const o = s.GuideLine2d.create(e, t);
    this.addChild(o)
}
removeGuideLines(e) {

    e.forEach((e => {

        this.removeChild(e)
    }))
}
verify() {

    return super.verify()
}
onFieldChanged(e, t, o) {

    this._processFieldChanged(e),
    super.onFieldChanged(e, t, o)
}
_processFieldChanged(e) {

    ["background",
        "faces"].includes(e)  &&  this.dirtyGeometry()
}
dispatchCopyFace2dSignal(e, t, o, i) {

    const n = {

        sourceId: e,
        copyId: t,
        sourceAffectedFaceInfo: o,
        copiedAffectedFaceInfo: i
    };
this.face2dCopied.dispatch(n)
}
dispatchFace2dAddedSignal(e) {

    const t = {

        faceId: e
    };
this.face2dAdded.dispatch(t)
}
dispatchBuildCompleteSignal(e) {

    const t = {

        copyFacePropsPairs: e
    };
this.signalBuildComplete.dispatch(t)
}
dirtyMaterial(e = {
}) {

const t = e.faceIds;
super.dirtyMaterial(e),
this.forEachChild((e => {

    (!t  ||  !t.length  ||  t.find((t => t.indexOf(`customized_feature_model_${
        e.id
    }<bottomFace>`)  >=  0)))  &&  e.dirtyMaterial()
}))
}
applyTransform(e = 1, t = 1, o = 0, i = 0, n = 0) {

    const r = (new THREE.Matrix3).scale(e, t),
    a = (new THREE.Matrix3).translate(o, i),
    s = (new THREE.Matrix3).rotate(n),
    l = (new THREE.Matrix3).multiply(a).multiply(s).multiply(r),
    c = (e, t, o) => {

        if (o.has(t)) return !1;
        o.add(t);
        const i = new THREE.Vector2(e.x, e.y).applyMatrix3(l);
        return e.x = i.x,
        e.y = i.y,
        !0
    },
d = new Set;
this.faces.forEach((t => {

    let o = [];
    t.isBackground() ? t.forEachChild((e => {

        o = o.concat(e.curves)
    })) : o = t.outerLoop.curves, o.forEach((t => {

    if (t.transact(), t instanceof HSCore.Model.Line2d  ||  t instanceof HSCore.Model.CircleArc2d) {

        const e = t;
        c(e.from, e.from.id, d), c(e.to, e.to.id, d)
    }
if (t instanceof HSCore.Model.CircleArc2d  ||  t instanceof HSCore.Model.Circle2d) {

    const o = t,
    i = o.id + "/center";
    c(o.center, i, d)  &&  (o.radius  *=  e)
}
t.verify()
}))
}))
}
destroy() {

    if (this._disposed) return;
    const e = this;
    e.face2dAdded.dispose(),
    e.face2dAdded = void 0,
    e.face2dCopied.dispose(),
    e.face2dCopied = void 0,
    e.signalBuildComplete.dispose(),
    e.signalBuildComplete = void 0,
    super.destroy()
}
mirror(e) {

    this.transform((new THREE.Matrix3).fromArray(e.toArray()))
}
}
i([(0, h.EntityField)({

        get() {

            return this._background
        },
    partialSet(e) {

        this._setBackground(e)
    },
equals(e) {

    return e instanceof r.Background  &&  this._background.equals(e)
}
})], y.prototype, "background", void 0),
t.Sketch2d = y,
n.Entity.registerClass(HSConstants.ModelClass.Sketch2d, y);
class _ extends n.Entity_IO {

    static instance() {

        return _._Sketch2d_IO_instance  ||  (_._Sketch2d_IO_instance = new _),
        _._Sketch2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i);
return n[0].background = e._background.dump(),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e._background.load(t.background)
}
}
t.Sketch2d_IO = _
}
