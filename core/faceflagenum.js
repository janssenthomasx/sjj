/**
 * Module: FaceFlagEnum
 * Original ID: 82625
 * Exports: Face_IO, Face, FaceHoleType, FaceFlagEnum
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
t.Face_IO = t.Face = t.FaceHoleType = t.FaceFlagEnum = void 0;
const n = o(24567),
r = o(11502),
a = o(40747),
s = o(30522),
l = o(55995),
c = o(14502),
d = o(97842),
h = o(55256),
u = o(39078),
g = o(62786),
p = o(93611),
f = o(41464),
m = o(94828),
y = o(73858),
_ = o(85492),
C = o(30817),
S = o(20198),
P = o(80300),
E = o(93932),
M = o(40193),
v = o(32441),
b = o(62266),
T = o(41861);
var x,
I;
(x = t.FaceFlagEnum  ||  (t.FaceFlagEnum = {
}))[x.singleRoomHidden = 512] = "singleRoomHidden";
class w extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0],
    a = e;
    if (a.__material) try {

        r.material = a.__material.id,
        (o  ||  this.mustDeepClone(a.__material.id))  &&  (n = n.concat(a.__material.dump(t, o, i)))
    } catch (e) {

    e instanceof Error  &&  a.logger.assert(!1, `failed to dump material of ${
        a.tag
    }: ${
    e.stack
}`)
}
a.__outerLoop  &&  (r.outerLoop = a.__outerLoop.id);
const s = Object.keys(a.__innerLoops);
return s.length > 0  &&  (r.innerLoops = s),
r.hs = e.holes.map((e => ({

    id: e.id,
    isRaw: e.isRaw,
    type: e.type,
    ps: [e.outer].concat(e.holes).map((e => e.map((e => e.dump()))))
}))),
a.surfaceObj  &&  (r.surObj = a.surfaceObj.dump()),
void 0  ! ==   a.discreteCount  &&  (r.dC = a.discreteCount),
t  &&  t(n, a),
n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (i.__outerLoop = n.Entity.loadFromDumpById(t.outerLoop, o), i.__innerLoops = {
    }, t.innerLoops  &&  t.innerLoops.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  (i.__innerLoops[t.id] = t)
})), t.surObj ? i.__surfaceObj = C.SurfaceObj.load(t.surObj) : i.__surfaceObj = C.SurfaceObj.createByPlanePath(i.__outerLoop.toDiscretePolygon()), i.__material = null, t.material) {

let e = n.Entity.loadFromDumpById(t.material, o);
HSCore.Util.Version.isEarlierThan(o.version, "0.19")  &&  e.textureURI  &&  e.colorMode   == =  HSCore.Material.ColorModeEnum.color  &&  (e.colorMode = HSCore.Material.ColorModeEnum.texture),
!e  ||  e instanceof a.Material  ||  (log.error(`${
    i.tag
}: invalid material ${
e.tag
}.`, "Load.Error"), e = null),
i.__material = e,
i._materialSignalHook.listen(e.signalDirty, i.dirtyMaterial),
i.__material  &&  i.__material.mixpaint  &&  !i.__material.mixpaint.faceEntity  &&  (i.__material.mixpaint.faceEntity = i)
}
i.moldings = {
},
i.forEachChild((e => {

    e instanceof HSCore.Model.Molding  &&  (i.moldings[e.type] ? i.moldings[e.type].push(e) : i.moldings[e.type] = [e], e._host = i)
})),
i.__holes = t.hs.map((e => {

    const t = e.ps.map((e => e.map((e => h.Loader.load(e)))));
    return {

        id: e.id,
        type: e.type,
        isRaw: e.isRaw,
        outer: t[0],
        holes: t.slice(1)
    }
})),
void 0  ! ==   t.dC  &&  (i.__discreteCount = t.dC)
}
migrateLoad(e, t, o) {

    const i = e;
    if (super.migrateLoad(i, t, o), i.__material = null, t.material) {

        let e = n.Entity.loadFromDumpById(t.material, o);
        e instanceof a.Material ? (HSCore.Util.Version.isEarlierThan(o.version, "0.19")  &&  e.textureURI  &&  e.colorMode   == =  HSCore.Material.ColorModeEnum.color  &&  (e.colorMode = HSCore.Material.ColorModeEnum.texture), i.__material = e, i._materialSignalHook.listen(e.signalDirty, i.dirtyMaterial), i.__material  &&  i.__material.mixpaint  &&  !i.__material.mixpaint.faceEntity  &&  (i.__material.mixpaint.faceEntity = i), !o.migrateSkipMixpaint  &&  o.migrateWallFaceChangedMap  &&  o.migrateWallFaceChangedMap.get(t.id)  &&  g.PaintsUtil.updateFaceMixpaint(i)) : (log.error(`${
            i.tag
        }: invalid material ${
        null  ==  e ? void 0 : e.tag
    }.`, "HSCore.Load.Error"), e = null)
}
i.moldings = {
},
i.forEachChild((e => {

    e instanceof HSCore.Model.Molding  &&  (i.moldings[e.type] ? i.moldings[e.type].push(e) : i.moldings[e.type] = [e], e._host = i)
}))
}
}
t.Face_IO = w,
(I = t.FaceHoleType  ||  (t.FaceHoleType = {
})).StructureHole = "StructureHole",
I.BeamHole = "BeamHole",
I.OpeningHole = "OpeningHole",
I.MoldingHole = "MoldingHole",
I.ClipHole = "ClipHole";
class D extends n.Entity {

    set clipHoles(e) {

        (0, d.isSameArray)(e, this._clipHoles)  ||  (this._clipHoles = e, this.dirtyGeometry({

            clipHolesChanged: !0
        }))
}
get clipHoles() {

    return this._clipHoles
}
constructor(e = "", t) {

    super(e, t),
    this.__innerLoops = {
    },
this.__moldings = {
},
this.__contents = {
},
this.holes = [],
this.signalContentAdded = new l.Signal(this),
this.signalContentRemoved = new l.Signal(this),
this.signalCustomizedWallAttachedModelAdded = new l.Signal(this),
this.signalCustomizedWallAttachedModelRemoved = new l.Signal(this),
this.signalFaceGeometryChanged = new l.Signal(this),
this._signalHook = new l.SignalHook(this),
this._materialSignalHook = new l.SignalHook(this),
this._clipHoles = []
}
static create(e, t, o, i, n = []) {

    const r = new D;
    return D._initFace(r, e, t, o, i),
    r.holes = n.map((e => ({

        outer: e,
        holes: []
    }))),
r
}
static _initFace(e, t, o, i, n) {

    if (e.__surfaceObj = n  ||  C.SurfaceObj.createByPlanePath(o.toDiscretePolygon().map((e => new h.Vector3(e)))), Array.isArray(t)) t.forEach((t => {

        e.__innerLoops[t.id] = t, e.addChild(t)
    }));
else {

    e.__innerLoops = t;
    for (const o of Object.values(t)) e.addChild(o)
}
e.__outerLoop = o,
e.addChild(o),
i  &&  (e.__material = a.Material.create(i)),
e._materialSignalHook.listen(e.material.signalDirty, e.dirtyMaterial)
}
get children() {

    return this._children
}
get _wires() {

    if (this._wiresCache) return this._wiresCache;
    const e = [];
    if (this.__outerLoop) {

        e.push(this.__outerLoop.getLoopCurves());
        for (const t of Object.values(this.__innerLoops)) e.push(t.getLoopCurves());
        this._wiresCache = e
    }
return e
}
get _wires2d() {

    return this._wires.map((e => this.surfaceObj.getCurve2ds(e)))
}
get wirePath() {

    const e = this._wires;
    return e.length > 0 ? {

        get outer() {

            return e[0].map((e => e.clone()))
        },
    get holes() {

        return e.slice(1).map((e => e.map((e => e.clone()))))
    }
} : {

outer: [],
holes: []
}
}
get rawPath() {

    if (!this.holes.some((e => e.isRaw))) return this.wirePath;
    const e = this.rawPath2d;
    return {

        outer: this.surfaceObj.getCurve3ds(e.outer),
        holes: e.holes.map((e => this.surfaceObj.getCurve3ds(e)))
    }
}
get holesPath() {

    const e = [];
    return this.holes.forEach((t => {

        e.push({

            outer: t.outer,
            holes: t.holes
        })
})),
e
}
get _softHolesPath() {

    const e = [];
    return this.holes.forEach((t => {

        t.isRaw  ||  e.push({

            outer: t.outer,
            holes: t.holes
        })
})),
e
}
get rawGeometry() {

    return _.TgWallUtil.getPathGeometry(this.rawPath)
}
get holesGeometry() {

    return this.holesPath.map((e => _.TgWallUtil.getPathGeometry(e)))
}
get realPath() {

    return this.realPath2d.map((e => ({

        outer: this.surfaceObj.getCurve3ds(e.outer),
        holes: e.holes.map((e => this.surfaceObj.getCurve3ds(e)))
    })))
}
get realPath2d() {

    const e = E.TgUtil.clip([this.rawPath2d], this.holesPath2d, S.ClipMode.Diff);
    return e.forEach((e => {

        void 0   == =  e.holes  &&  (e.holes = [])
    })),
e
}
get rawPath2d() {

    const e = this._wires2d;
    let t = {

        outer: e[0]  ||  [],
        holes: e.slice(1)
    };
const o = this.holes.filter((e => e.isRaw));
if (o.length) {

    const e = o.map((e => ({

        outer: this.surfaceObj.getCurve2ds(e.outer),
        holes: e.holes.map((e => this.surfaceObj.getCurve2ds(e)))
    }))),
i = E.TgUtil.clip([t], e, S.ClipMode.Diff)[0];
i  &&  (t = {

    outer: i.outer,
    holes: i.holes  ||  []
})
}
return t
}
get holesPath2d() {

    return this.holesPath.map((e => ({

        outer: this.surfaceObj.getCurve2ds(e.outer),
        holes: e.holes.map((e => this.surfaceObj.getCurve2ds(e)))
    })))
}
get softHolesPath2d() {

    return this._softHolesPath.map((e => ({

        outer: this.surfaceObj.getCurve2ds(e.outer),
        holes: e.holes.map((e => this.surfaceObj.getCurve2ds(e)))
    })))
}
get rawGeometry2d() {

    return _.TgWallUtil.getPathGeometry(this.rawPath2d)
}
get holesGeometry2d() {

    return this.holesPath2d.map((e => _.TgWallUtil.getPathGeometry(e)))
}
getOuterLoop() {

    return this.outerLoop
}
setOuterLoop(e) {

    this.outerLoop = e
}
_setOuterLoop(e) {

    const t = this.__outerLoop;
    this.__outerLoop = e,
    t  &&  this.removeChild(t, void 0, !1),
    e  &&  this.addChild(e)
}
getInnerLoops() {

    return this.innerLoops
}
setInnerLoops(e) {

    this.innerLoops = e
}
_setInnerLoops(e) {

    if ("object"  !=  typeof e) return void T.Logger.console.assert(!1, "invalid input!");
    const t = Object.values(this.__innerLoops),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        delete this.__innerLoops[e.id], this.removeChild(e, void 0, !1)
    })),
n.forEach((e => {

    this.__innerLoops[e.id] = e, this.addChild(e)
}))
}
isSameInnerLoops(e, t) {

    return JSON.stringify(Object.keys(e))   == =  JSON.stringify(Object.keys(t))
}
addInnerLoop(e) {

    if (!e  ||  this.hasChild(e)) return !1;
    const t = Object.assign({
    }, this.innerLoops);
return t[e.id] = e,
this.innerLoops = t,
!0
}
removeInnerLoop(e) {

    if (!e  ||  !this.hasChild(e)) return !1;
    const t = Object.assign({
    }, this.innerLoops);
return delete t[e.id],
this.innerLoops = t,
!0
}
updateOuterLoopByPoints(e) {

    this.outerLoop = r.Loop.createFromPoints(e)
}
getOuterLoopVertices() {

    return this.__outerLoop ? this.__outerLoop.getLoopVertices() : []
}
getOuterLoopPolygon() {

    return this.__outerLoop ? this.__outerLoop.toPolygon() : void 0
}
getClipFacePolygon() {

    const e = this.__outerLoop ? this.__outerLoop.toPolygon() : void 0;
    HSCore.Util.Math.isClockwise(e  ||  [])  &&  e.reverse();
    const t = [];
    for (const e of Object.keys(this.__innerLoops)) {

        const o = this.__innerLoops[e];
        if (o instanceof HSCore.Model.Loop  &&  o.verify()  &&  o.toPolygon()) {

            const e = o.toPolygon();
            HSCore.Util.Math.isClockwise(e  ||  [])  ||  e.reverse(),
            t.push(e)
        }
}
return {

    outer: e,
    holes: t
}
}
toDiscretePolygon() {

    return this.getOuterLoopPolygon()  ||  []
}
getMassProps() {

    const e = this.getOuterLoopPolygon();
    return e ? HSCore.Util.Math.getMassProperties(e) : void 0
}
forEachVertex(e, t) {

    this.outerLoop  &&  (this.outerLoop.forEachVertex((o => {

        e.call(t, o)
    })), this.innerLoops  &&  Object.values(this.innerLoops).forEach((o => {

    o.forEachVertex((o => {

        e.call(t, o)
    }))
})))
}
getMaterial() {

    return this.material
}
setMaterial(e) {

    this.material = e
}
refreshMaterialUniquePolygon() {

    if (!u.MaterialUtil.isMixPaintMaterial(this.material)) {

        const e = v.BackgroundPathUtil.getDiscretePath(this);
        if (e.outer.length < 3) return;
        if (HSCore.Util.Math.simplifyPolygon(e.outer, HSConstants.Constants.SKETCH2D_LENGTH_TOL).length < 3) return;
        const t = this.material.clone();
        t.createUniquePolygon(v.BackgroundPathUtil.toCurvePath(e), this),
        this.material = t
    }
}
onFieldChanged(e, t, o) {

    ["outerLoop",
        "innerLoops"].includes(e)  &&  (this._wiresCache = void 0, this.signalFaceGeometryChanged  &&  this.signalFaceGeometryChanged.dispatch(), this.dirtyGeometry()),
    "holes"   == =  e  &&  this.signalFaceGeometryChanged  &&  this.signalFaceGeometryChanged.dispatch(),
    super.onFieldChanged(e, t, o)
}
onChildRemoved(e) {

    e instanceof r.Loop  &&  (e   == =  this.__outerLoop ? this.outerLoop = void 0 : this.removeInnerLoop(e)),
    super.onChildRemoved(e)
}
onChildDirty(e, t) {

    ![s.EntityEventType.Position,
        s.EntityEventType.Geometry].includes(t.type)  ||  e instanceof HSCore.Model.Molding  ||  this.dirtyGeometry(),
    super.onChildDirty(e)
}
destroy() {

    if (this._disposed) return;
    this.moldings = {
    },
this.__contents = {
};
const e = this;
e._signalHook.dispose(),
e._signalHook = void 0,
e._materialSignalHook.dispose(),
e._materialSignalHook = void 0,
e.signalContentAdded.dispose(),
e.signalContentAdded = void 0,
e.signalContentRemoved.dispose(),
e.signalContentRemoved = void 0,
e.signalCustomizedWallAttachedModelAdded.dispose(),
e.signalCustomizedWallAttachedModelAdded = void 0,
e.signalCustomizedWallAttachedModelRemoved.dispose(),
e.signalCustomizedWallAttachedModelRemoved = void 0,
super.destroy()
}
verify(e = {
}) {

if (!this.getUniqueParent()) return log.error(`${
    this.tag
} doesn't have valid parent.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.__outerLoop instanceof HSCore.Model.Loop)) return log.error(`${
    this.tag
}: invalid outerLoop.`, "HSCore.Verify.Error", !0),
!1;
if (!this.__outerLoop.verify()) return !1;
if (!this.__outerLoop.toPolygon()) return !1;
this.__innerLoops  ||  (this.__innerLoops = {
});
const t = [],
o = [];
for (const e of Object.keys(this.__innerLoops)) {

    const i = this.__innerLoops[e];
    i instanceof HSCore.Model.Loop  &&  i.verify()  &&  i.toPolygon()  ||  (o.push(e), t.push(i))
}
t.forEach((e => {

    this.removeChild(e, void 0, !1)
}), this),
o.forEach((e => {

    delete this.__innerLoops[e]
}), this);
const i = [];
for (const e of Object.keys(this.moldings)) {

    const t = this.moldings[e];
    t  &&  t.forEach((t => {

        t  &&  t.verify()  ||  i.push(e)
    }))
}
for (let e = 0, t = i.length; e < t; e++) {

    const t = i[e],
    o = this.moldings[t];
    o  &&  o.forEach((e => {

        this.removeMolding(e, !0), this.removeChild(e)
    }))
}
return this.material  &&  !e.ignoreMaterial  &&  this.material.verify(),
!0
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset(),
    this.outerLoop ? this.outerLoop.forEachVertex((function (t) {

        e.appendPoint(t)
    })) : T.Logger.console.assert(!1, `${
    this.tag
}: undefined outerLoop!`)
}
getIO() {

    return w.instance()
}
mirror(e, t) {

    const o = this.holes.map((t => {

        const o = Object.assign({
        }, t);
    return o.outer = t.outer.map((t => t.transformed(e.matrix4).reverse())).reverse(), o
}));
this.holes = o;
const i = this.rawPath,
n = i.outer.map((t => t.transformed(e.matrix4).reversed())).reverse(),
r = i.holes.map((t => t.map((t => t.transformed(e.matrix4).reversed())).reverse()));
HSCore.Util.Face.updateFace(this, n, r, this.surfaceObj.surface.clone().transform(e.matrix4), this.surfaceObj.sameDirWithSurface),
this.dirtyGeometry()
}
translate(e) {

    const t = this.rawPath,
    o = t.outer.map((t => t.translate(e))),
    i = t.holes.map((t => t.map((t => t.translate(e)))));
    HSCore.Util.Face.updateFace(this, o, i, this.surfaceObj.surface.clone().translate(e), this.surfaceObj.sameDirWithSurface),
    this.dirtyGeometry()
}
validateGeometry() {

    return this.outerLoop  &&  this.outerLoop.root
}
Dirty(e) {

    super.onDirty(e),
    e  &&  e.type   == =  s.EntityEventType.Geometry  &&  this.getUniqueParent() instanceof HSCore.Model.Wall  &&  this.hasMoldings()  &&  !HSCore.Util.Face.canAddMolding(this)  &&  this.removeAllMoldings()
}
getMolding(e) {

    return this.moldings[e]
}
cloneMoldingsObj() {

    const e = {
    };
return this.moldings[c.MoldingTypeEnum.Baseboard]  &&  (e[c.MoldingTypeEnum.Baseboard] = [...this.moldings[c.MoldingTypeEnum.Baseboard]]),
this.moldings[c.MoldingTypeEnum.Cornice]  &&  (e[c.MoldingTypeEnum.Cornice] = [...this.moldings[c.MoldingTypeEnum.Cornice]]),
this.moldings[c.MoldingTypeEnum.WallBoardBaseboard]  &&  (e[c.MoldingTypeEnum.WallBoardBaseboard] = [...this.moldings[c.MoldingTypeEnum.WallBoardBaseboard]]),
this.moldings[c.MoldingTypeEnum.WallBoardWaistLine]  &&  (e[c.MoldingTypeEnum.WallBoardWaistLine] = [...this.moldings[c.MoldingTypeEnum.WallBoardWaistLine]]),
e
}
addMolding(e) {

    if (!e) return !1;
    const t = this.moldings[e.type];
    if (t  &&  t.includes(e)) return !0;
    const o = this.cloneMoldingsObj();
    return !(o[e.type]  &&  o[e.type].includes(e)  ||  (o[e.type] ? o[e.type].push(e) : o[e.type] = [e], this.addChild(e), this.moldings = o, 0))
}
removeMolding(e, t = !1) {

    if (!e  ||  !this.moldings[e.type]) return !1;
    const o = this.cloneMoldingsObj(),
    i = e.type   == =  HSCore.Model.MoldingTypeEnum.Cornice;
    if (t) o[e.type].forEach((e => this.removeChild(e))),
    i  &&  this._signalHook.unlistenAll(),
    delete o[e.type];
    else {

        const t = o[e.type].filter((t => t  ! ==   e));
        o[e.type] = t,
        this.removeChild(e),
        i  &&  0   == =  o[e.type].length  &&  this._signalHook.unlistenAll()
    }
return this.moldings = o,
!0
}
hasMoldings(e) {

    return e ? !!this.getMolding(e) : Object.values(this.moldings).filter((e => !!e)).length > 0
}
removeAllMoldings() {

    for (const e of Object.keys(this.moldings)) {

        const t = this.moldings[e];
        t  &&  t.forEach((e => this.removeMolding(e, !0)))
    }
}
refreshWallMoldings(e) {

    if (!e  ||  e.includes(c.MoldingTypeEnum.Baseboard)) {

        const e = this.getMolding(HSCore.Model.MoldingTypeEnum.Baseboard);
        e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
    }
if (!e  ||  e.includes(c.MoldingTypeEnum.Cornice)) {

    const e = this.getMolding(HSCore.Model.MoldingTypeEnum.Cornice);
    e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
}
if (!e  ||  e.includes(c.MoldingTypeEnum.WallBoardBaseboard)) {

    const e = this.getMolding(HSCore.Model.MoldingTypeEnum.WallBoardBaseboard);
    e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
}
if (!e  ||  e.includes(c.MoldingTypeEnum.WallBoardWaistLine)) {

    const e = this.getMolding(HSCore.Model.MoldingTypeEnum.WallBoardWaistLine);
    e  &&  e.length  &&  e.forEach((e => e.dirtyGeometry()))
}
e  &&  !e.includes(c.MoldingTypeEnum.Mitre)  ||  this.dirtyRelatedMitres()
}
dirtyRelatedMitres() {

    const e = this.parent;
    e  &&  e.forEachMolding((e => {

        e instanceof HSCore.Model.Mitre  &&  (e.face1   == =  this  ||  e.face2   == =  this)  &&  e.dirtyGeometry()
    }))
}
forEachMolding(e, t) {

    T.Logger.console.assert(Boolean(e), "undefined callback"),
    this.moldings  &&  Object.values(this.moldings).forEach((o => {

        o  &&  o.forEach((o => {

            e.call(t, o)
        }))
}))
}
setContents(e) {

    this.contents = e
}
addContent(e) {

    if (!e) return !1;
    const t = this.__contents[e.id];
    if (t) return t   == =  e  ||  (T.Logger.console.assert(!1, "different content object with the same id."), !1);
    if (!this.canAddContent(e)) return !1;
    const o = Object.assign({
    }, this.__contents);
return o[e.id] = e,
this.contents = o,
!0
}
canAddContent(e) {

    return e instanceof HSCore.Model.Content
}
canSelect() {

    const e = this.getUniqueParent();
    if (e instanceof p.Layer) {

        const t = e.roomBuilder.getFaceInfo(this.id);
        if (t  &&  t.isAux) return !1
    }
return super.canSelect()
}
removeContent(e) {

    if ("string"  ==  typeof e  &&  (e = this.__contents[e]), !e) return !1;
    const t = this.__contents[e.id];
    if (!t) return !0;
    t  ! ==   e  &&  T.Logger.console.assert(!1, "different content object with the same id.");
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

    if (!this.canAddContent(e)) return !1;
    if (this.__contents[e.id]) return !0;
    this.__contents[e.id] = e;
    const t = e.contentType;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelAdded.dispatch({

        customizedModel: e
    }),
this.signalContentAdded.dispatch({

    content: e
}),
!0
}
_removeContent(e) {

    if (!e  ||  !this.__contents[e.id]) return !1;
    delete this.__contents[e.id];
    const t = e.contentType;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelRemoved.dispatch({

        customizedModel: e
    }),
this.signalContentRemoved.dispatch({

    content: e
}),
!0
}
forEachContent(e, t) {

    e ? Object.values(this.__contents).forEach((o => {

        e.call(t, o)
    })) : T.Logger.console.assert(!1, "undefined callback")
}
getMaster() {

    const e = this.getUniqueParent();
    if (!e) return;
    const t = e.structures;
    for (const e of Object.values(t))
    if (!e.isWallPart()  &&  e.faceList.includes(this)) return e;
    const o = e.roomBuilder.faceMap.get(this.id)  ||  e.slabBuilder.faceMap.get(this.id)  ||  e.holeBuilder.faceMap.get(this.id)  ||  e.beamBuilder.faceMap.get(this.id);
    return o ? this.doc.getEntityById(o.masterId) : void 0
}
getLinkStructure() {

    var e;
    const t = [],
    o = this.getUniqueParent();
    if (!o) return t;
    const i = o.roomBuilder.faceMap.get(this.id);
    null   == =  (e = null  ==  i ? void 0 : i.linkStructureInfos)  ||  void 0   == =  e  ||  e.forEach((e => t.push(this.doc.getEntityById(e.id))));
    const n = o.structures;
    for (const e of Object.values(n)) !e.isWallPart()  &&  e.faceList.includes(this)  &&  t.push(e);
    return t
}
get roomInfos() {

    const e = HSCore.Util.Layer.getEntityLayer(this);
    return e ? this.doc.getLayerInfo(e).getFaceRoomInfos(this) : []
}
get roomInfo() {

    return this.roomInfos[0]
}
get spaceInfos() {

    const e = [];
    return this.roomInfos.forEach((t => t.spaceInfos.forEach((t => {

        t.containFace(this)  &&  e.push(t)
    })))),
e
}
get faceInfo() {

    const e = HSCore.Util.Layer.getEntityLayer(this);
    if (!e) return;
    const t = this.doc.getLayerInfo(e),
    o = this.getMaster();
    return o instanceof f.Wall  ||  o instanceof y.NCustomizedStructure ? t.getStructureFaceInfo(this) : o instanceof m.Slab ? t.getSlabFaceInfo(this) : o instanceof P.NCustomizedBeam ? t.getBeamFaceInfo(this) : void 0
}
get worldRawPath2d() {

    const e = E.TgUtil.convert3dPolygonTo2dPolygon(this.rawPath, !0);
    return S.ServiceManager.getMathService().isClockWise(e.outer)  &&  (e.outer.reverse().forEach((e => e.reverse())), e.holes.forEach((e => e.reverse().forEach((e => e.reverse()))))),
    e
}
isWireValid() {

    if (!this.isWireClosed()) return !1;
    let e = !0;
    const t = this._wires.flat();
    for (const o of t) this.surfaceObj.surface.containsPoint(o.getStartPt(), 1e-4)  ||  (e = !1);
    return e
}
isWireClosed() {

    const e = this._wires,
    t = e => {

        if (e.length < 3) return !1;
        let t = !0;
        for (let o = 0; o < e.length; o++) {

            const i = 0   == =  o ? e[e.length - 1] : e[o - 1];
            if (!e[o].getStartPt().equals(i.getEndPt())) {

                t = !1;
                break
            }
    }
return t
};
let o = !0;
for (const i of e)
if (!t(i)) {

    o = !1;
    break
}
return o
}
updateFaceMixpaint() {

    this.isWireValid()  &&  HSCore.Util.Paints.updateFaceMixpaint(this)
}
get parametricOpenings() {

    return this._getTgHoleSources().filter((e => e instanceof HSCore.Model.ParametricOpening))
}
get openings() {

    return this._getTgHoleSources().filter((e => e instanceof HSCore.Model.Opening))
}
get dopenings() {

    return this._getTgHoleSources().filter((e => e instanceof HSCore.Model.DOpening))
}
_getTgHoleSources() {

    const e = [],
    t = this.getUniqueParent();
    return t instanceof p.Layer  &&  t.holeBuilder.holes.forEach((t => {

        t.linkFaces.includes(this)  &&  e.push(t.source)
    })),
e
}
dirtyGeometry(e) {

    super.dirtyGeometry(e),
    !this.isWireValid()  ||  e  &&  e.clipHolesChanged  ||  (b.BaseboardTopoPather.faceDirty(this), this.refreshWallMoldings())
}
dirtyPosition(e) {

    super.dirtyPosition(e),
    this.isWireValid()  &&  (b.BaseboardTopoPather.faceDirty(this), this.refreshWallMoldings())
}
removeAllChildren(e = !1, t = !1, o) {

    Object.values(this._children).forEach((i => {

        this.removeChild(i, e, !(i instanceof r.Loop)  &&  t, o)
    }), this)
}
getArea(e = !0) {

    return e ? this.realPath2d.reduce(((e, t) => e + (h.MathAlg.LoopArea.areaOfLoop(t.outer) + t.holes.reduce(((e, t) => e + h.MathAlg.LoopArea.areaOfLoop(t)), 0))), 0) : this._wires2d.reduce(((e, t) => e + h.MathAlg.LoopArea.areaOfLoop(t)), 0)
}
}
i([(0, d.EntityField)({

        partialSet(e) {

            this._setOuterLoop(e)
        },
    fieldValueType: M.FieldValueType.KeyEntityMap
})], D.prototype, "outerLoop", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this._setInnerLoops(e)
        },
    fieldValueType: M.FieldValueType.KeyEntityMap
})], D.prototype, "innerLoops", void 0),
i([(0, d.EntityField)({

        get() {

            return this.__material  ||  (this.__material = a.Material.create(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL)), this.__material
        },
    preSet() {

        this._materialSignalHook.unlistenAll()
    },
postSet(e, t) {

    this.dirtyMaterial(), this.__material  &&  (this._materialSignalHook.listen(this.__material.signalDirty, this.dirtyMaterial), this.__material.dirtyGussetSurface())
},
validate(e) {

    return !e  ||  e instanceof a.Material  ||  (log.error(`${
        this.tag
    }: try to set ${
    e.tag
} as Material.`, "HSCore.Data.Error"), !1)
}
})], D.prototype, "material", void 0),
i([(0, d.EntityField)()], D.prototype, "surfaceObj", void 0),
i([(0, d.EntityField)({

        binaryEqual: (e, t) => !1
    })], D.prototype, "moldings", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this._setContents(e)
        }
})], D.prototype, "contents", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this.__holes = e, this.dirtyGeometry()
        }
})], D.prototype, "holes", void 0),
i([(0, d.EntityField)({

        partialSet(e) {

            this.__discreteCount = e, this.dirtyGeometry()
        }
})], D.prototype, "discreteCount", void 0),
t.Face = D,
n.Entity.registerClass(HSConstants.ModelClass.NgFace, D)
}
