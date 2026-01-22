/**
 * Module: Slab
 * Original ID: 94828
 * Exports: Slab_IO, SlabFaceType, Slab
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
t.Slab_IO = t.SlabFaceType = t.Slab = void 0;
const n = o(24567),
r = o(82625),
a = o(47264),
s = o(11502),
l = o(30522),
c = o(55995),
d = o(97842),
h = o(59256),
u = o(41861);
var g;
! function (e) {

    e.top = "top",
    e.bottom = "bottom",
    e.side = "side"
}(g  ||  (g = {
})),
t.SlabFaceType = g,
Object.freeze(g);
class p extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.height = e.height,
    r.thickness = e.thickness,
    r.baseProfile = e.baseProfile.id,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__height = t.height,
    i.__thickness = t.thickness,
    i.__baseProfile = n.Entity.loadFromDumpById(t.baseProfile, o, o.duringRestore),
    i._flag = i._flag & ~n.EntityFlagEnum.hidden
}
migrateLoad(e, t, o) {

    const i = e;
    o  &&  (t.c  ||  t.children  ||  []).forEach((e => {

        const t = o.data  &&  o.data[e];
        if (!t) return;
        const i = [HSConstants.ModelClass.NgFloor, HSConstants.ModelClass.NgCeiling, HSConstants.ModelClass.NgFace];
        ([HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFloor), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgCeiling), HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFace)].includes(t.l)  ||  i.includes(t.Class))  &&  n.Entity.loadFromDumpById(e, o, o.duringRestore)
    })),
i.__height = t.height,
i.__thickness = t.thickness,
i._flag = i._flag & ~n.EntityFlagEnum.hidden
}
}
t.Slab_IO = p;
class f extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__height = 0,
        this.__thickness = HSConstants.Constants.SLAB_THICKNESS,
        this.signalOpeningAdded = new c.Signal(this),
        this.signalOpeningRemoved = new c.Signal(this)
    }
static create(e, t = 0, o = HSConstants.Constants.SLAB_THICKNESS) {

    const i = new f;
    return i.__height = t,
    i.__thickness = o,
    i.__baseProfile = e,
    i.addChild(e),
    i
}
get parents() {

    return this._parents
}
get sideFaces() {

    return this.getFaces(g.side)
}
get bottomFaces() {

    return this.getFaces(g.bottom)
}
get topFaces() {

    return this.getFaces(g.top)
}
setFlagOn(e, t = !1) {

    e & n.EntityFlagEnum.hidden ? this.logger.error("slab should not be set to hidden!") : super.setFlagOn(e, t)
}
getBaseProfile() {

    return this.__baseProfile
}
setBaseProfile(e) {

    this.baseProfile = e
}
_setBaseProfile(e) {

    const t = this.__baseProfile;
    this.__baseProfile = e,
    t  &&  this.removeChild(t),
    e  &&  this.addChild(e)
}
getThickness() {

    return this.thickness
}
setThickness(e) {

    this.thickness = e
}
_onThicknessChanged(e, t) {

    const o = t / 2;
    this.forEachFace((e => {

        e.forEachVertex((e => {

            e.z > 0 ? e.z = o : e.z < 0  &&  (e.z = -o)
        }))
})),
this.dirtyGeometry(),
this.dirtyPosition()
}
get center() {

    const e = this.baseProfile.toPolygon();
    if (e.length < 1) return;
    const t = e.reduce(((e, t) => (e.x  +=  t.x, e.y  +=  t.y, e)), {

        x: 0,
        y: 0
    });
return t.x  /=  e.length,
t.y  /=  e.length,
t
}
get faces() {

    return this._getFacesObj(!1)
}
get auxFaces() {

    return this._getFacesObj(!0)
}
get faceList() {

    return Object.values(this.faces).reduce(((e, t) => (e.push(...Object.values(t)), e)), [])
}
get auxFaceList() {

    return Object.values(this.auxFaces).reduce(((e, t) => (e.push(...Object.values(t)), e)), [])
}
get openings() {

    const e = {
    },
t = this.getUniqueParent();
return Object.values(t.openings).forEach((t => {

    var o;
    (null   == =  (o = t.host)  ||  void 0   == =  o ? void 0 : o.id)   == =  this.id  &&  (e[t.id] = t)
})),
e
}
getFace(e) {

    return this.doc.getEntityById(e)
}
dirtyFaces() {

    this.forEachFace((e => {

        e.dirtyGeometry()
    }))
}
_getFacesObj(e) {

    var t;
    const o = {
    };
Object.values(g).forEach((e => {

    o[e] = {
    }
}), this);
const i = this.getBaseLayer(),
n = this.getUnderLayer(),
a = [];
i  &&  a.push({

    isBottom: !1,
    faceObjs: i.slabBuilder.faceObjs
}),
n  &&  a.push({

    isBottom: !0,
    faceObjs: n.slabBuilder.faceObjs
});
for (const {

    isBottom: n,
    faceObjs: s
} of a)
for (const a of s) {

    const s = (null   == =  (t = a.obj.linkSlabInfo)  ||  void 0   == =  t ? void 0 : t.type)   == =  g.bottom;
    if (!!a.obj.isAux   == =  e  &&  a.obj.linkSlabInfo  &&  a.obj.linkSlabInfo.id   == =  this.id  &&  (i   == =  HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer  ||  (n ? s : !s))) {

        const e = this.doc.getEntityById(a.id);
        e instanceof r.Face  &&  (o[a.obj.linkSlabInfo.type][a.id] = e)
    }
}
return o
}
getFaces(e, t = !1) {

    return this._getFaces(e, t)
}
_getFaces(e, t = !1) {

    return (t ? this.auxFaceList : this.faceList).reduce(((t, o) => (this.getFaceType(o)   == =  e  &&  (t[o.id] = o), t)), {
    })
}
getFaceType(e) {

    const t = e instanceof r.Face ? e.id : e,
    o = this.getBaseLayer(),
    i = this.getUnderLayer(),
    n = o  &&  o.slabBuilder.faceMap.get(t)  ||  i  &&  i.slabBuilder.faceMap.get(t);
    if ((null  ==  n ? void 0 : n.masterId)   == =  this.id) return n.type
}
static getMaterial(e) {

    return e ? e.material : void 0
}
destroy() {

    this._disposed  ||  (this.signalOpeningAdded.dispose(), this.signalOpeningAdded = void 0, this.signalOpeningRemoved.dispose(), this.signalOpeningRemoved = void 0, super.destroy())
}
getIO() {

    return p.instance()
}
forEachFace(e, t) {

    e  &&  this.faceList.forEach((o => {

        e.call(t, o)
    }))
}
getBaseLayer() {

    let e;
    return Object.values(this.parents).forEach((t => {

        t.isFloorSlab(this)  &&  (e = t)
    })),
e
}
getUnderLayer() {

    let e;
    return Object.values(this.parents).forEach((t => {

        t.isCeilingSlab(this)  &&  (e = t)
    })),
e
}
getUniqueParent() {

    return this.getBaseLayer()
}
onFieldChanged(e, t, o) {

    ["baseProfile"].includes(e)  &&  (this._pathCache = void 0, this.dirtyGeometry()),
    super.onFieldChanged(e, t, o)
}
onChildDirty(e, t) {

    super.onChildDirty(e, t),
    t  &&  t.type   == =  l.EntityEventType.Geometry  &&  e   == =  this.__baseProfile  &&  this.dirty(t)
}
onChildRemoved(e) {

    let t = !1;
    this.baseProfile   == =  e  &&  (this.baseProfile = void 0, t = !0),
    t  &&  this.dirtyGeometry(),
    super.onChildRemoved(e)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset(),
    this.__baseProfile  ||  assert(!1, `${
        this.tag
    }: undefined baseProfile.`, "HSCore.Data.Error"),
this.__baseProfile.forEachVertex((function (t) {

    e.appendPoint(t)
}))
}
verify() {

    if (!this._verifyBaseProfile()) return log.error(`${
        this.tag
    }: invalid baseProfile.`, "HSCore.Verify.Error", !0),
!1;
const e = this.getUniqueParent();
if (!e) return !1;
const t = this.getBaseLayer();
t  &&  this.thickness  ! ==   t.slabThickness  &&  (this.thickness = t.slabThickness),
HSCore.Util.Object.isNumber(this.height)  ||  (this.height = 0),
HSCore.Util.Object.isNumber(this.__thickness)  ||  (this.__thickness = HSConstants.Constants.SLAB_THICKNESS);
const o = [];
this.faceList.forEach((e => {

    e instanceof r.Face  &&  e.verify()  ||  (o.push(e), log.error(`${
        this.tag
    }: invalid child ${
    e.tag
}.`, "HSCore.Verify.Error", !0))
})),
e.slabBuilder.removeSlabFaces(o);
const i = [];
return this.forEachOpening((e => {

    e.getUniqueParent()  &&  e.verify()  ||  i.push(e.id)
}), this),
i.forEach((e => {

    this.removeContent(e)
}), this),
!0
}
_verifyBaseProfile() {

    if (!(this.__baseProfile instanceof s.Loop)) return !1;
    const e = this.__baseProfile.toPolygon();
    if (!e) return !1;
    const t = HSCore.Util.Math.getMassProperties(e)[0];
    return Math.abs(t) > HSConstants.Constants.MINIMUM_ROOMSIZE
}
validateFloorGeometries() {

    const e = HSCore.Doc.getDocManager().geometryManager,
    t = this._getFaces(g.top);
    if (!t) return !1;
    const o = Object.values(t);
    for (let t = 0, i = o.length; t < i; t++) {

        const i = o[t];
        if (i instanceof a.Floor  &&  !e.isValidFaceGeometry(i)) return log.error(`${
            i.tag
        }: invalid geometry`, "HSCore.Verify.Error"),
    !1
}
return !0
}
mirror(e) {

    const t = this.baseProfile.getLoopCurves().map((e => e.clone()));
    t.forEach((t => {

        t.transform(e.matrix4), t.reverse()
    })),
t.reverse(),
this.baseProfile = s.Loop.createFromCurves(t)
}
updateCeilingMaterialUV(e) {

    if (this.getFaceType(e)  ! ==   g.bottom) return;
    const t = e,
    o = t.material;
    if (!o) return;
    const i = o.tileSize_x  ||  1,
    n = o.tileSize_y  ||  1,
    r = this.parents;
    let a;
    for (const e in r)
    if (r[e].ceilingSlabs[this.id]) {

        a = r[e];
        break
    }
if (!a  ||  !a.children) return;
const s = new Set,
l = a.children;
for (const e of Object.keys(l)) {

    const t = l[e];
    if (t instanceof HSCore.Model.Wall) {

        const e = t;
        for (const t of Object.keys(e.openings))
        if (e.openings[t] instanceof HSCore.Model.Door) {

            s.add(e);
            break
        }
}
}
if (0   == =  s.size) return;
const c = (e, t) => {

    const o = t[1].x - t[0].x,
    i = t[1].y - t[0].y;
    return GeLib.MathUtils.nearlyEqual(e.x * i - e.y * o, 0)
};
let d,
h = !1,
u = !1;
const p = [{

        x: 0,
        y: 0
    },
{

    x: 1,
    y: 0
}],
f = [{

        x: 0,
        y: 0
    },
{

    x: 0,
    y: 1
}];
if (s.forEach((function (e) {

    d  ||  (h = c(e.direction, p), u = c(e.direction, f), (h  ||  u)  &&  (d = e))
})), !d) return;
const m = HSCore.Doc.getDocManager().geometryManager,
y = m.getGeometry(t);
if (!y) return;
const _ = m.getGeometry(d);
if (!_.geometry  ||  !_.indices) return;
let C = 1 / 0,
S = -1 / 0;
y.forEach((function (e) {

    C = Math.min(C, e.x), S = Math.max(S, e.y)
}));
const P = [_.geometry[_.indices[0]],
    _.geometry[_.indices[1]]],
E = (P[0].x + P[1].x) / 2,
M = (P[0].y + P[1].y) / 2,
v = E - C,
b = S - M;
let T = 0,
x = 0;
u  &&  v > .001 ? T = i - v % i : h  &&  b > .001  &&  (x = n - b % n),
o.offsetX = T,
o.offsetY = x,
o.dirty()
}
addContent(e) {

}
removeContent(e) {

}
setOpenings(e) {

}
addOpening(e) {

}
removeOpening(e) {

}
hasOpening(e) {

    return this.openings[e.id]   == =  e
}
forEachOpening(e, t) {

    u.Logger.console.assert(Boolean(e), "undefined callback"),
    e  &&  Object.values(this.openings).forEach((o => {

        e.call(t, o)
    }))
}
get slabInfo() {

    const e = this.getBaseLayer();
    if (e) return this.doc.getLayerInfo(e).getSlabInfo(this)
}
get path() {

    if (!this._pathCache) {

        const e = this.getBaseLayer();
        if (!e) return;
        this._pathCache = h.TgSlabUtil.getSlabRealPath(e, this)
    }
return this._pathCache
}
}
i([(0, d.EntityField)()], f.prototype, "height", void 0),
i([(0, d.EntityField)({

        postSet(e, t) {

            this._onThicknessChanged(e, t)
        }
})], f.prototype, "thickness", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this._setBaseProfile(e)
        }
})], f.prototype, "baseProfile", void 0),
t.Slab = f,
n.Entity.registerClass(HSConstants.ModelClass.Slab, f)
}
