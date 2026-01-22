/**
 * Module: Wall
 * Original ID: 44029
 * Exports: Wall_IO, WallFlagEnum, WallTypeEnum, WallSurfaceTypeEnum, WallFaceType, Wall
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
t.Wall_IO = t.WallFlagEnum = t.WallTypeEnum = t.WallSurfaceTypeEnum = t.WallFaceType = t.Wall = void 0;
const n = o(99338),
r = o(17135),
a = o(17808),
s = o(9619),
l = o(68469),
c = o(72132),
d = o(85689),
h = o(55995),
u = o(59145),
g = o(97842),
p = o(59145),
f = o(93099),
m = o(21770),
y = o(50922),
_ = o(33037),
C = o(20927),
S = o(41861);
var P,
E,
M,
v;
! function (e) {

    e[e.dimensionOff = 256] = "dimensionOff",
    e[e.hoverOn = 512] = "hoverOn",
    e[e.clickOn = 1024] = "clickOn",
    e[e.heightEditable = 2048] = "heightEditable",
    e[e.transparent = 4096] = "transparent"
}(P  ||  (P = {
})),
t.WallFlagEnum = P,
Object.freeze(P),
function (e) {

    e.left = "left",
    e.right = "right",
    e.top = "top",
    e.bottom = "bottom",
    e.front = "front",
    e.back = "back"
}(E  ||  (E = {
})),
t.WallFaceType = E,
Object.freeze(E),
function (e) {

    e.inner = "inner",
    e.outer = "outer",
    e.top = "top",
    e.bottom = "bottom",
    e.from = "from",
    e.to = "to",
    e.outerfrom = "outerfrom",
    e.outerto = "outerto"
}(M  ||  (M = {
})),
t.WallSurfaceTypeEnum = M,
Object.freeze(M),
function (e) {

    e.generic = "generic",
    e.gypsum_generic = "gypsum_generic",
    e.brick_generic = "brick_generic",
    e.concrete = "concrete"
}(v  ||  (v = {
})),
t.WallTypeEnum = v,
Object.freeze(v);
class b extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const r = e;
        r.__from = n.Entity.loadFromDumpById(t.from, o),
        r.__to = n.Entity.loadFromDumpById(t.to, o),
        r.__width = t.width,
        r.__height3d = t.height3d,
        t.wallType  &&  (r.wallType = t.wallType),
        r.isLoadBearing = !!t.isLoadBearing;
        const a = l.Curve.buildCurveFromDump(t.curve, o, i);
        o.dispatchEvent ? r.curve = a : r.__curve = a,
        e.parentIds = t.p,
        r._faces = {
        };
    for (const e in t.faces) {

        const i = t.faces[e],
        a = r._faces[e] = {
        };
    i.forEach((e => {

        const t = n.Entity.loadFromDumpById(e, o);
        t  &&  (a[t.id] = t)
    }))
}
}
}

function T(e) {

    const t = {

        get() {

            return this.getFaces(e)
        },
    partialSet(t) {

        this._setFaces(e, t)
    }
};
return (0, g.EntityMapField)(t)
}
t.Wall_IO = b;
class x extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__wallType = v.generic,
        this.__isLoadBearing = !1,
        this._faces = {
        },
    this.__contents = {
    },
this.__openings = {
},
this.signalContentAdded = new h.Signal(this),
this.signalContentRemoved = new h.Signal(this),
this.signalCustomizedWallAttachedModelAdded = new h.Signal(this),
this.signalCustomizedWallAttachedModelRemoved = new h.Signal(this),
this.signalOpeningAdded = new h.Signal(this),
this.signalOpeningRemoved = new h.Signal(this),
this._signalHookWainScot = new h.SignalHook(this),
this.outline = [],
this.__width = HSConstants.Constants.DEFAULT_WALL_WIDTH,
this.__height3d = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT
}
get parent() {

    return this.getUniqueParent()
}
verify() {

    return this.validate(!0)
}
validate(e = !1) {

    if (!(this.from instanceof r.Vertex  &&  this.from.verify())) return log.error(`${
        this.tag
    }: invalid from.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.to instanceof r.Vertex  &&  this.to.verify())) return log.error(`${
    this.tag
}: invalid to.`, "HSCore.Verify.Error", !0),
!1;
if (this.__curve  &&  !(this.__curve instanceof l.Curve)) return log.error(`${
    this.tag
}: invalid curve.`, "HSCore.Verify.Error", !0),
!1;
HSCore.Util.Object.isNumber(this.__width)  ||  (log.error(`${
    this.tag
}: invalid width.`, "HSCore.Verify.Error", !0), this.__width = HSCore.Doc.getDocManager().activeDocument.globalWallWidth),
HSCore.Util.Object.isNumber(this.__height3d)  ||  (log.error(`${
    this.tag
}: invalid height3d.`, "HSCore.Verify.Error", !0), this.__height3d = HSCore.Doc.getDocManager().activeDocument.global_wall_height3d),
Object.values(v).includes(this.wallType)  ||  (log.error(`${
    this.tag
}: invalid wallType.`, "HSCore.Verify.Error", !0), this.wallType = v.generic);
let t = !0;
const o = !e;
for (const i of Object.values(this._faces))
for (const n of Object.keys(i)) {

    const r = i[n];
    r instanceof a.Face  &&  r.verify({

        ignoreMaterial: o
    })  ||  (e  &&  (delete i[n], this.removeChild(r)), t = !1, log.error(`${
    this.tag
}: invalid child ${
r.tag
}.`, "HSCore.Verify.Error", !0))
}
if (!e) return t;
const i = [];
this.forEachContentExceptOpenings((e => {

    e.getUniqueParent()  &&  e.verify()  ||  i.push(e.id)
}), this),
i.forEach((e => {

    this.removeContent(e)
}), this);
const n = [];
return this.forEachOpening((e => {

    e.getUniqueParent()  &&  e.verify()  ||  n.push(e.id)
}), this),
n.forEach((e => {

    this.removeOpening(e)
}), this),
t
}
get length() {

    return this.from  &&  this.to ? HSCore.Util.Math.Vec2.fromCoordinate(this.to).subtract(this.from).magnitude() : 0
}
get middle() {

    if (!this.from  ||  !this.to) return null;
    const e = .5 * (this.from.x + this.to.x),
    t = .5 * (this.from.y + this.to.y);
    return new u.Vec2(e, t)
}
get rotation() {

    return this.from  &&  this.to ? -HSCore.Util.Math.getAngleHorizontaleCCW(this.from, this.to) : 0
}
get direction() {

    return this.from  &&  this.to ? u.Vec2.fromCoordinate(this.to).subtract(this.from) : null
}
get transDirection() {

    return f.WallUtil.getWallInfo(this).outerWallSide   == =  E.left ? this.direction.clone().invert() : this.direction.clone()
}
get transRotation() {

    return f.WallUtil.getWallInfo(this).outerWallSide   == =  E.left ? -HSCore.Util.Math.getAngleHorizontaleCCW(this.to, this.from) : -HSCore.Util.Math.getAngleHorizontaleCCW(this.from, this.to)
}
get center() {

    return this.isArcWall() ? this.__curve.center : this.middle
}
get clockwise() {

    return !!this.isArcWall()  &&  this.__curve.clockwise
}
get radius() {

    return this.isArcWall() ? this.__curve.getRadius(this.from, this.to) : 0
}
get arcInfo() {

    return this.isArcWall() ? {

        center: this.center,
        radius: this.radius,
        clockwise: this.clockwise
    } : {
}
}
get geometry() {

    return [this.__from.geometry,
        this.__to.geometry]
}
get faces() {

    return this._faces
}
_setFrom(e) {

    if (e  &&  !e.verify()) return void log.error(`${
        this.tag
    }: set invalid vertex 'from'.`, "HSCore.Data.Error");
const t = this.__from;
this.__from = e,
t  &&  t  ! ==   this.__to  &&  this.removeChild(t),
e  &&  this.addChild(e)
}
_setTo(e) {

    if (e  &&  !e.verify()) return void log.error(`${
        this.tag
    }: set invalid vertex 'to'.`, "HSCore.Data.Error");
const t = this.__to;
this.__to = e,
t  &&  t  ! ==   this.__from  &&  this.removeChild(t),
e  &&  this.addChild(e)
}
getFrom() {

    return this.from
}
getTo() {

    return this.to
}
getWidth() {

    return this.width
}
getHeight3d() {

    return this.height3d
}
getCurve() {

    return this.curve
}
copyProperty(e) {

    e  &&  (this.width = e.width, this.height3d = e.height3d, this.wallType = e.wallType, this.isLoadBearing = e.isLoadBearing, e.curve ? this.curve = e.curve.clone() : this.curve = void 0, e.isFlagOn(P.heightEditable) ? this.setFlagOn(P.heightEditable) : this.setFlagOff(P.heightEditable), e.isFlagOn(n.EntityFlagEnum.hidden) ? this.setFlagOn(n.EntityFlagEnum.hidden) : this.setFlagOff(n.EntityFlagEnum.hidden))
}
isArcWall() {

    return this.__curve instanceof s.ArcCurve
}
getTangent(e) {

    if (this.isArcWall()) {

        const t = f.WallUtil.toTHREECurve(this).getTangent(e);
        return u.Vec2.fromCoordinate(t)
    }
return this.direction
}
getPointAt(e) {

    if (this.isArcWall()) {

        const t = f.WallUtil.toTHREECurve(this).getPointAt(e);
        return u.Vec2.fromCoordinate(t)
    } {

    const t = new p.Line(this.from.x, this.from.y, this.to.x, this.to.y);
    return u.Vec2.fromCoordinate(t.getInterpolatedPoint(e))
}
}
unshelveredWallGeometry() {

    const e = this.width;
    if (GeLib.MathUtils.smallerOrEqual(e, 0)) return;
    const t = GeLib.VectorUtils.toTHREEVector3(this.direction);
    if (!t  ||  !(0, g.isValidNumber)(t.x)) return void S.Logger.console.assert(!1, "invalid wall direction!");
    const o = GeLib.VectorUtils.toTHREEVector3(this.from),
    i = GeLib.VectorUtils.toTHREEVector3(this.to);
    if (GeLib.VectorUtils.isPointEqual(o, i)) return;
    const n = t.clone().normalize(),
    r = GeLib.VectorUtils.getPerpendicularVector(n);
    r.multiplyScalar(e / 2);
    const a = o.clone().add(r),
    s = i.clone().add(r),
    l = o.clone().sub(r);
    return [a,
        s,
        i.clone().sub(r),
        l]
}
getFrontBackSideFace(e, t) {

    if (t) {

        const t = Object.values(this._getFaces(E.front));
        if (e   == =  E.left) return t[t.length - 1];
        if (e   == =  E.right) return t[0]
    } else {

    const t = Object.values(this._getFaces(E.back));
    if (e   == =  E.left) return t[0];
    if (e   == =  E.right) return t[t.length - 1]
}
}
getFaces(e) {

    return this._getFaces(e)
}
_getFaces(e) {

    const t = this._faces[e];
    return S.Logger.console.assert(Boolean(t), "Unknown face type in getFaces method."),
    t  ||  {
    }
}
setFaces(e, t) {

    const o = {
    };
t.forEach((e => {

    o[e.id] = e
})),
this._setFacesObj(e, o)
}
_setFacesObj(e, t) {

    switch (e) {

        case E.left:
        this.leftFaces = t;
        break;
        case E.right:
        this.rightFaces = t;
        break;
        case E.top:
        this.topFaces = t;
        break;
        case E.bottom:
        this.bottomFaces = t;
        break;
        case E.front:
        this.frontFaces = t;
        break;
        case E.back:
        this.backFaces = t
    }
}
getFaceType(e) {

    if (!e) return "";
    for (const t in this._faces)
    if (this._faces[t][e.id]) return t;
    return ""
}
_setFaces(e, t) {

    const o = this._getFaces(e),
    i = Object.values(o),
    n = Object.values(t),
    r = i.filter((e => !n.includes(e))),
    a = n.filter((e => !i.includes(e)));
    r.forEach((e => {

        delete o[e.id], this.removeChild(e)
    })),
a.forEach((e => {

    o[e.id] = e, this.addChild(e)
}))
}
forEachFace(e, t) {

    e  &&  Object.values(this._faces).forEach((function (o) {

        Object.values(o).forEach((o => {

            o instanceof a.Face  &&  e.call(t, o)
        }))
}))
}
removeFromParent(e) {

    super.removeFromParent(e),
    this.isOrphan()  &&  (this.forEachContent((e => {

        e.assignTo(null)
    })), this.removeChild(this.from), this.removeChild(this.to))
}
destroy() {

    this._disposed  ||  (this._signalHookWainScot.dispose(), this._signalHookWainScot = void 0, this.signalContentAdded.dispose(), this.signalContentAdded = void 0, this.signalContentRemoved.dispose(), this.signalContentRemoved = void 0, this.signalCustomizedWallAttachedModelAdded.dispose(), this.signalCustomizedWallAttachedModelAdded = void 0, this.signalCustomizedWallAttachedModelRemoved.dispose(), this.signalCustomizedWallAttachedModelRemoved = void 0, this.signalOpeningAdded.dispose(), this.signalOpeningAdded = void 0, this.signalOpeningRemoved.dispose(), this.signalOpeningRemoved = void 0, this.__contents = {
    }, this.__openings = {
}, super.destroy())
}
get edge() {

    return DEBUG  &&  S.Logger.console.error("stop to use Wall.edge!"),
    this
}
get coedge() {

    return DEBUG  &&  S.Logger.console.error("stop to use Wall.coedge!"),
    this
}
getValidCoEdge() {

    return S.Logger.console.error("stop to use Wall.getValidCoEdge!"),
    this
}
getParentRoom() {

    return DEBUG  &&  S.Logger.console.error("stop to use Wall.getParentRoom!"),
    null
}
isShared() {

    return S.Logger.console.error("deprecated, stop to use Wall.isShared!"),
    !1
}
getIO() {

    return b.instance()
}
modelSpaceToUVWSpace(e) {

    const t = e.x  ||  0,
    o = e.y  ||  0,
    i = e.z  ||  0,
    n = this.direction.normalize(),
    r = new u.Vec2(t, o).subtract(this.from);
    return {

        u: u.Vec2.dot(r, n),
        v: i,
        w: u.Vec2.dot(r, n.rotate(-.5 * Math.PI))
    }
}
UVWSpaceToModelSpace(e) {

    const t = e.u  ||  0,
    o = e.v  ||  0,
    i = e.w  ||  0,
    n = this.direction.normalize(),
    r = u.Vec2.fromCoordinate(n).scale(t),
    a = u.Vec2.fromCoordinate(n).rotate(-.5 * Math.PI).scale(i),
    s = u.Vec2.fromCoordinate(this.from).add(r).add(a),
    l = o;
    return {

        x: s.x,
        y: s.y,
        z: l
    }
}
getConnectedEdges() {

    const e = [],
    t = this,
    o = function (o) {

        Object.keys(o.parents).forEach((function (i) {

            const n = o.parents[i];
            n   == =  t  ||  e.includes(n)  ||  e.push(n)
        }))
};
return o(this.from),
o(this.to),
e
}
isValidChild(e) {

    return !(!super.isValidChild(e)  ||  (e instanceof d.Opening ? (S.Logger.console.error("Error: opening should not be added to Wall as a child"), 1) : e instanceof c.Content  &&  (S.Logger.console.error("Error: content should not be added to Wall as a child"), 1)))
}
hookWainScotSignal(e) {

    this._signalHookWainScot  &&  this._signalHookWainScot.listen(e.signalDirty, (e => {

        e  &&  e.data  &&  e.data.type
    }), e.id)
}
isValid() {

    return !this.isOrphan()  &&  !this.isFlagOn(n.EntityFlagEnum.hidden)
}
canEdit() {

    return !!super.canEdit()  &&  this.isFlagOff(n.EntityFlagEnum.unselectable)
}
canSelect(e = !1) {

    if (e) return super.canSelect();
    for (const e in this.parents)
    if (!1   == =  this.parents[e].canSelect()) return !1;
    return !0
}
forEachSurface(e, t) {

    if (!e) return;
    const o = [];
    o.push(E.back),
    o.push(E.bottom),
    o.push(E.front),
    o.push(E.left),
    o.push(E.right),
    o.push(E.top),
    o.forEach((o => {

        e.call(t, o)
    }))
}
getMaterial(e) {

    const t = Object.values(this._getFaces(e));
    if (t.length < 1) return null;
    const o = t[0];
    return o ? o.material : null
}
setContents(e) {

    this.contents = e
}
addContent(e) {

    if (!e) return !1;
    const t = this.__contents[e.id]  ||  this.__openings[e.id];
    if (t) return t   == =  e  ||  (S.Logger.console.assert(!1, "different content object with the same id."), !1);
    if (e instanceof d.Opening) return this.addOpening(e);
    if (!(e instanceof c.Content)) return !1;
    const o = Object.assign({
    }, this.__contents);
return o[e.id] = e,
this.contents = o,
!0
}
removeContent(e) {

    if ("string"  ==  typeof e  &&  (e = this.__contents[e]  ||  this.__openings[e]), !e) return !1;
    const t = this.__contents[e.id]  ||  this.__openings[e.id];
    if (!t) return !0;
    if (t  ! ==   e  &&  S.Logger.console.assert(!1, "different content object with the same id."), e instanceof d.Opening) return this.removeOpening(e);
    const o = Object.assign({
    }, this.__contents);
return delete o[e.id],
this.contents = o,
!0
}
hasContent(e, t = !0) {

    return !!e  &&  (!!this.__contents[e.id]  ||  t  &&  Object.values(this.__contents).some((o => o.hasContent  &&  o.hasContent(e, t))))
}
_setContents(e) {

    const t = Object.values(this.__contents),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeContent(e)
    })),
n.forEach((e => {

    this._addContent(e)
}))
}
_addContent(e) {

    if (!(e  &&  e instanceof c.Content)) return !1;
    if (this.__contents[e.id]) return !0;
    if (this.__contents[e.id] = e, m.ContentUtil.isWainscot(e)  &&  this.hookWainScotSignal(e), this.signalCustomizedWallAttachedModelAdded) {

        const t = e.contentType;
        (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelAdded.dispatch({

            customizedModel: e
        })
}
return this.signalContentAdded.dispatch({

    content: e
}),
!0
}
_removeContent(e) {

    if (!e  ||  !this.__contents[e.id]) return !1;
    if (delete this.__contents[e.id], m.ContentUtil.isWainscot(e)  &&  this._signalHookWainScot.unlistenGroup(e.id), this.signalCustomizedWallAttachedModelRemoved) {

        const t = e.contentType;
        (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelRemoved.dispatch({

            customizedModel: e
        })
}
return this.signalContentRemoved.dispatch({

    content: e
}),
!0
}
forEachContent(e, t) {

    e ? (Object.values(this.__contents).forEach((o => {

        e.call(t, o)
    })), Object.values(this.openings).forEach((o => {

    o instanceof c.Content  &&  e.call(t, o)
}))) : S.Logger.console.assert(!1, "undefined callback")
}
forEachContentExceptOpenings(e, t) {

    e  &&  Object.values(this.contents).forEach((o => {

        e.call(t, o)
    }))
}
setOpenings(e) {

    this.openings = e
}
addOpening(e) {

    if (!e  ||  this.__openings[e.id]   == =  e) return !1;
    const t = Object.assign({
    }, this.__openings);
return t[e.id] = e,
this.openings = t,
!0
}
removeOpening(e) {

    if ("string"  ==  typeof e  &&  (e = this.__openings[e]), !e) return !1;
    const t = Object.assign({
    }, this.__openings);
return delete t[e.id],
this.openings = t,
!0
}
hasOpening(e) {

    return this.__openings[e.id]   == =  e
}
_setOpenings(e) {

    const t = Object.values(this.__openings),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeOpening(e)
    })),
n.forEach((e => {

    this._addOpening(e)
}))
}
_addOpening(e) {

    return !(!e  ||  this.hasOpening(e)  ||  (this.__openings[e.id] = e, e instanceof d.Opening  &&  (e.dirtyGeometry(), e.dirtyFaces()), this.signalOpeningAdded.dispatch({

        entity: e
    }), 0))
}
_removeOpening(e) {

    return !(!e  ||  !this.__openings[e.id]  ||  (delete this.__openings[e.id], this.signalOpeningRemoved.dispatch({

        entity: e
    }), 0))
}
forEachOpening(e, t) {

    e ? Object.values(this.__openings).forEach((o => {

        e.call(t, o)
    })) : S.Logger.console.assert(!1, "undefined callback")
}
updateFaces(e = !1) {

    if (HSCore.Util.Math.isSamePoint(this.from, this.to)) return void [E.top,
        E.bottom,
        E.left,
        E.right].forEach((e => {

        this.setFaces(e, [])
    }));
const [t,
    o,
    i,
    n] = this.unshelveredWallGeometry(),
s = new THREE.Vector3(t.x, t.y, 0),
l = new THREE.Vector3(n.x, n.y, 0),
c = new THREE.Vector3(i.x, i.y, 0),
d = new THREE.Vector3(o.x, o.y, 0),
h = new THREE.Vector3(t.x, t.y, this.height3d),
u = new THREE.Vector3(n.x, n.y, this.height3d),
g = new THREE.Vector3(i.x, i.y, this.height3d),
p = new THREE.Vector3(o.x, o.y, this.height3d),
f = (e, t) => {

    const o = [],
    i = Object.values(this._faces[e]);
    for (let e = 0; e < t.length; e++) {

        const n = t[e],
        s = i[e];
        if (s) y.FaceUtil.updateIsolateFace(s, n, []),
        o.push(s);
        else {

            const e = n.map((e => r.Vertex.create(e.x, e.y, e.z))),
            t = a.Face.create([], C.Loop.createFromPoints(e), HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL);
            o.push(t)
        }
}
this.setFaces(e, o)
};
if (f(E.top, [
    [h, u, g, p]
]), f(E.bottom, [
[s, d, c, l]
]), this._needSplit(E.front)) {

const e = new THREE.Vector3(this.from.x, this.from.y, 0),
t = new THREE.Vector3(this.from.x, this.from.y, this.height3d);
f(E.front, [
    [s, e, t, h],
    [e, l, u, t]
])
} else f(E.front, [
[s, l, u, h]
]);
if (this._needSplit(E.back)) {

    const e = new THREE.Vector3(this.to.x, this.to.y, 0),
    t = new THREE.Vector3(this.to.x, this.to.y, this.height3d);
    f(E.back, [
        [c, e, t, g],
        [t, e, d, p]
    ])
} else f(E.back, [
[d, p, g, c]
]);
e  &&  (f(E.left, [
    [s, h, p, d]
]), f(E.right, [
[l, c, g, u]
]))
}
_needSplit(e) {

    let t;
    switch (e) {

        case E.front:
        t = this.from;
        break;
        case E.back:
        t = this.to;
        break;
        default:
        return !1
    }
const o = _.PointUtil.getParentWalls(t).filter((e => e  ! ==   this), this);
if (1   == =  o.length) {

    const e = o[0];
    return e.width < this.width  &&  !f.WallUtil.isCalculateCrossIntersection(this, t, e)
}
return o.length > 0
}
}
i([(0, g.EntityField)({

        partialSet(e) {

            this._setFrom(e)
        }
})], x.prototype, "from", void 0),
i([(0, g.EntityField)({

        partialSet(e) {

            this._setTo(e)
        }
})], x.prototype, "to", void 0),
i([(0, g.EntityField)()], x.prototype, "width", void 0),
i([(0, g.EntityField)()], x.prototype, "height3d", void 0),
i([(0, g.EntityField)()], x.prototype, "curve", void 0),
i([(0, g.EntityField)()], x.prototype, "wallType", void 0),
i([(0, g.EntityField)()], x.prototype, "isLoadBearing", void 0),
i([T(E.left)], x.prototype, "leftFaces", void 0),
i([T(E.right)], x.prototype, "rightFaces", void 0),
i([T(E.top)], x.prototype, "topFaces", void 0),
i([T(E.bottom)], x.prototype, "bottomFaces", void 0),
i([T(E.front)], x.prototype, "frontFaces", void 0),
i([T(E.back)], x.prototype, "backFaces", void 0),
i([(0, g.EntityMapField)({

        partialSet(e) {

            this._setContents(e)
        }
})], x.prototype, "contents", void 0),
i([(0, g.EntityMapField)({

        partialSet(e) {

            this._setOpenings(e)
        }
})], x.prototype, "openings", void 0),
t.Wall = x,
n.Entity.registerClass(HSConstants.ModelClass.NgWall, x)
}
