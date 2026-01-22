/**
 * Module: Layer
 * Original ID: 93611
 * Exports: Layer_IO, SlabType, LayerTypeEnum, LayerFlagEnum, Layer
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
t.Layer_IO = t.SlabType = t.LayerTypeEnum = t.LayerFlagEnum = t.Layer = void 0;
const n = o(24567),
r = o(94828),
a = o(41464),
s = o(30522),
l = o(55995),
c = o(97842),
d = o(62266),
h = o(96736),
u = o(14502),
g = o(20551),
p = o(82625),
f = o(82657),
m = o(36455),
y = o(55256),
_ = o(27445),
C = o(32176),
S = o(42612),
P = o(64741),
E = o(41861),
M = o(1966);
var v,
b,
T;
! function (e) {

    e[e.LayerTypeNormal = 1] = "LayerTypeNormal",
    e[e.LayerTypeBasement = 2] = "LayerTypeBasement"
}(v  ||  (v = {
})),
t.LayerTypeEnum = v,
Object.freeze(v),
function (e) {

    e[e.normal = 256] = "normal",
    e[e.deActive = 512] = "deActive",
    e[e.active = 1024] = "active"
}(b  ||  (b = {
})),
t.LayerFlagEnum = b,
function (e) {

    e.Slab = "slab",
    e.Molding = "molding",
    e.Opening = "opening",
    e.ParametricOpening = "popening",
    e.ParametricDoor = "pdoor",
    e.Content = "content",
    e.Wall = "wall",
    e.Group = "group",
    e.Light = "light",
    e.Face = "face",
    e.ConcealedWork = "cwork",
    e.Floor = "floor",
    e.Ceiling = "ceiling",
    e.Structure = "structure",
    e.Beam = "beam",
    e.AuxiliaryLine = "auxiliaryline",
    e.WallFaceAssembly = "wfassembly",
    e.RoofsDrawing = "roofsDrawing"
}(T  ||  (T = {
})),
Object.freeze(T);
const x = new Map;
var I;
x.set(HSConstants.ModelClass.NgWall, T.Wall),
x.set(HSConstants.ModelClass.NgFloor, T.Floor),
x.set(HSConstants.ModelClass.NgCeiling, T.Ceiling),
x.set(HSConstants.ModelClass.ParametricOpening, T.ParametricOpening),
x.set(HSConstants.ModelClass.ParametricDoor, T.ParametricOpening),
x.set(HSConstants.ModelClass.AuxiliaryLine, T.AuxiliaryLine),
x.set(HSConstants.ModelClass.DOpening, T.Opening),
[HSConstants.ModelClass.NCustomizedStructure,
    HSConstants.ModelClass.NCustomizedSquareColumn,
    HSConstants.ModelClass.NCustomizedCircleColumn,
    HSConstants.ModelClass.NCustomizedFlue,
    HSConstants.ModelClass.NCustomizedRiser,
    HSConstants.ModelClass.NCustomizedOutlet].forEach((e => {

    x.set(e, T.Structure)
})),
[HSConstants.ModelClass.NCustomizedBeam].forEach((e => {

    x.set(e, T.Beam)
})),
[HSConstants.ModelClass.NgHole,
    HSConstants.ModelClass.NgDoor,
    HSConstants.ModelClass.NgWindow,
    HSConstants.ModelClass.NgOpening].forEach((e => {

    x.set(e, T.Opening)
})),
[HSConstants.ModelClass.NgCornice,
    HSConstants.ModelClass.NgBaseboard,
    HSConstants.ModelClass.Mitre].forEach((e => {

    x.set(e, T.Molding)
})),
[HSConstants.ModelClass.NgContent,
    HSConstants.ModelClass.NgSoftCloth,
    HSConstants.ModelClass.NgCustomizedModel,
    HSConstants.ModelClass.CustomizedCeilingModel,
    HSConstants.ModelClass.CustomizedBackgroundWall,
    HSConstants.ModelClass.CustomizedPlatform,
    HSConstants.ModelClass.NCustomizedCeilingModel,
    HSConstants.ModelClass.NCustomizedSketchModel,
    HSConstants.ModelClass.NCustomizedBackgroundWall,
    HSConstants.ModelClass.NCustomizedPlatform,
    HSConstants.ModelClass.NCustomizedParametricCeiling,
    HSConstants.ModelClass.NCustomizedParametricRoof,
    HSConstants.ModelClass.NCustomizedParametricStairs,
    HSConstants.ModelClass.NCustomizedParametricBackgroundWall,
    HSConstants.ModelClass.NCPBackgroundWallUnit,
    HSConstants.ModelClass.NCPBackgroundWallSubpart,
    HSConstants.ModelClass.NCPBackgroundWallContent,
    HSConstants.ModelClass.NCPBackgroundWallArray,
    HSConstants.ModelClass.NgCornerWindow,
    HSConstants.ModelClass.NgBayWindow,
    HSConstants.ModelClass.NgCornerFlatWindow,
    HSConstants.ModelClass.NgPOrdinaryWindow,
    HSConstants.ModelClass.NgPAssembly,
    HSConstants.ModelClass.NgPSlidingDoor,
    HSConstants.ModelClass.NgPSlidingDoorLeaf,
    HSConstants.ModelClass.NgFlue,
    HSConstants.ModelClass.NgSewerPipe,
    HSConstants.ModelClass.NgColumn,
    HSConstants.ModelClass.NgCurtain,
    HSConstants.ModelClass.NgBeam,
    HSConstants.ModelClass.WaterJetTile,
    HSConstants.ModelClass.DAssembly,
    HSConstants.ModelClass.DMolding,
    HSConstants.ModelClass.DContent,
    HSConstants.ModelClass.DExtruding,
    HSConstants.ModelClass.MeshContent,
    HSConstants.ModelClass.ParametricBathroomCabinet,
    HSConstants.ModelClass.ParametricCurtain].forEach((e => {

    x.set(e, T.Content)
})),
x.set(HSConstants.ModelClass.Slab, T.Slab),
x.set(HSConstants.ModelClass.NgGroup, T.Group),
x.set(HSConstants.ModelClass.NgLight, T.Light),
x.set(HSConstants.ModelClass.NgFace, T.Face),
x.set(HSConstants.ModelClass.ConcealedWork, T.ConcealedWork),
x.set(HSConstants.ModelClass.WallFaceAssembly, T.WallFaceAssembly),
x.set(HSConstants.ModelClass.RoofsDrawing, T.RoofsDrawing),
function (e) {

    e.floor = "floor",
    e.ceiling = "ceiling",
    e.other = "other"
}(I  ||  (I = {
})),
t.SlabType = I,
Object.freeze(I);
class w extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    const r = super.dump(e, void 0, o, i),
    a = r[0],
    s = e;
    return a.prev = s.__prev  &&  s.__prev.id,
    a.next = s.__next  &&  s.__next.id,
    a.height = s.height,
    a.slabThickness = s.slabThickness,
    s.displayName  &&  (a.displayName = s.displayName),
    a.floorSlabs = Object.keys(s.floorSlabs),
    a.ceilingSlabs = Object.keys(s.ceilingSlabs),
    a.sLs = s.slabSketch2dGuildLines ? s.slabSketch2dGuildLines.map((e => ({

        c: e.curve.dump(),
        f: e.fromAnchor,
        e: e.endAnchor,
        t: e.type
    }))) : [],
a.sSHs = s.slabSketch2dHoles ? s.slabSketch2dHoles.map((e => ({

    c: e.loop.dump(),
    id: e.id
}))) : [],
a.rB = e.roomBuilder.dump(void 0, o, i)[0],
a.hB = e.holeBuilder.dump(void 0, o, i)[0],
a.bB = e.beamBuilder.dump(void 0, o, i)[0],
a.sB = e.slabBuilder.dump(void 0, o, i)[0],
a.underlay = null   == =  (n = s.underlay)  ||  void 0   == =  n ? void 0 : n.dump(void 0, o, i)[0],
t  &&  t(r, s),
r
}
load(e, t, o) {

    const i = t.floorSlabs  ||  [];
    e.floorSlabs = {
    },
i.forEach((t => {

    const i = n.Entity.loadFromDumpById(t, o);
    i  &&  (e.floorSlabs[i.id] = i)
}));
const r = t.ceilingSlabs  ||  [];
e.ceilingSlabs = {
},
r.forEach((t => {

    const i = n.Entity.loadFromDumpById(t, o);
    i  &&  (e.ceilingSlabs[i.id] = i)
})),
super.load(e, t, o),
e.__prev = n.Entity.loadFromDumpById(t.prev, o),
e.__next = n.Entity.loadFromDumpById(t.next, o),
e.__height = t.height,
e.__slabThickness = t.slabThickness  ||  HSConstants.Constants.SLAB_THICKNESS,
e.displayName = t.displayName  ||  "",
e.slabSketch2dGuildLines = t.sLs ? t.sLs.map((e => d.ExtraordinaryGuideline.create(y.Loader.load(e.c), e.f, e.e, e.t))) : [],
e.slabSketch2dHoles = t.sSHs ? t.sSHs.map((e => ({

    loop: y.Loader.load(e.c),
    id: e.id
}))) : [],
e.roomBuilder.load(t.rB, o),
e.slabBuilder.load(t.sB, o),
e.beamBuilder.load(t.bB, o),
e.holeBuilder.load(t.hB, o),
e.__underlay = n.Entity.loadFromDump(t.underlay, o)
}
postLoad(e, t) {

    super.postLoad(e, t),
    e.roomBuilder.postLoad(t),
    e.slabBuilder.postLoad(t),
    e.beamBuilder.postLoad(t),
    e.holeBuilder.postLoad(t),
    HSCore.Util.Version.isEarlierThan(t.version, "1.1")  &&  [...Object.values(e.auxFaces),
        ...Object.values(e.slabAuxFaces)].forEach((e => {

        e.material = h.Material.create(HSConstants.Constants.DEFAULT_WALL_AUXFACE_MATERIAL)
    })),
HSCore.Util.Version.isEarlierThan(t.version, "1.7")  &&  this._migrateUnderlay(e, t)
}
_migrateUnderlay(e, t) {

    const o = e._floorplan.id,
    i = t.data  &&  t.data[o];
    if (!i) return;
    const n = i.underlayData,
    r = t.data[i.underlay];
    let a;
    if (a = n ? new Map(n) : r  &&  r.enabled ? new Map([
        [0, r]
    ]) : new Map, !a.size) return;
const s = 1   == =  a.size ? 0 : HSCore.Util.Layer.getLayerIndex(e),
l = a.get(s);
l  &&  (!l.url  &&  l.imageurl  &&  (l.url = l.imageurl), e.underlay = d.Underlay.create(l))
}
migrateLoad(e, t, o) {

    super.migrateLoad(e, t, o),
    e.__height = t.height,
    e.__slabThickness = t.slabThickness  ||  HSConstants.Constants.SLAB_THICKNESS,
    e.displayName = t.displayName  ||  ""
}
}
t.Layer_IO = w;
class D extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__height = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT,
        this.__slabThickness = HSConstants.Constants.SLAB_THICKNESS,
        this.__floorSlabs = {
        },
    this.__ceilingSlabs = {
    },
this._roofs = {
},
this.displayName = "",
this.slabSketch2dGuildLines = [],
this.slabSketch2dHoles = [],
this.slabeditor = void 0,
this.signalSlabThicknessChanged = new l.Signal(this),
this._signalHookWainScot = new l.SignalHook(this),
this.roomBuilder = new f.RoomBuilder(void 0, this),
this.holeBuilder = new m.HoleBuilder(void 0, this),
this.beamBuilder = new _.BeamBuilder(void 0, this),
this.slabBuilder = new C.SlabBuilder(void 0, this),
this.interiorAuxFaces = {

    [a.WallFaceType.top]: {
    },
[a.WallFaceType.bottom]: {
}
},
this.childrenMap = {
},
Object.values(T).forEach((e => {

    this.childrenMap[e] = {
    }
}))
}
static create(e = "", t, o, i) {

    const n = new D(e, t),
    r = {
    };
return o  &&  (r.height = o),
i  &&  (r.slabThickness = i),
n.setInternalFields(r),
n
}
get parent() {

    return this.getUniqueParent()
}
get parents() {

    return this._parents
}
get gussetGroup() {

    return this._gussetGroup
}
set gussetGroup(e) {

    this._gussetGroup  ||  (this._gussetGroup = e, this.addChild(e))
}
getSketch() {

    return this.slabeditor
}
setSketch(e) {

    this.slabeditor = e
}
updateSketch(e) {

    this.slabeditor = Object.assign({
    }, e)
}
get thickness() {

    return DEBUG  &&  E.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness
}
set thickness(e) {

    DEBUG  &&  E.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness = e
}
getThickness() {

    return DEBUG  &&  E.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness
}
setThickness(e) {

    DEBUG  &&  E.Logger.console.warn("deprecated, use Layer.slabThickness instead."),
    this.slabThickness = e
}
getHeight() {

    return this.height
}
setHeight(e) {

    this.height = e
}
verify() {

    if (HSCore.Util.Object.isNumber(this.__height)  ||  (this.__height = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT), HSCore.Util.Object.isNumber(this.__slabThickness)  ||  (this.__slabThickness = HSConstants.Constants.SLAB_THICKNESS), this._verifyChildren()) try {

        HSCore.Util.TgSlab.updateLayersSlabAfterStructureChanged(this),
        this.slabBuilder.slabChangedFacesMap = new Map
    } catch (e) {

    e instanceof Error  &&  log.error(`${
        this.tag
    } throws exception '${
    e.stack
}' while updating slab.`, "HSCore.Verify.Error", !0),
this._verifyChildren()
}
return !0
}
_verifyChildren() {

    let e = !1;
    const t = new Set;
    return this.forEachChild((e => {

        e.verify() ? e instanceof HSCore.Model.Slab  &&  this.getSlabType(e)   == =  I.other  &&  t.add(e) : t.add(e)
    })),
t.forEach((t => {

    t instanceof HSCore.Model.Content  &&  this.removeChild(t), t instanceof HSCore.Model.ContentBase  &&  this.removeChild(t), t instanceof HSCore.Model.Slab  &&  (this.removeChild(t), e = !0), t instanceof HSCore.Model.Wall  &&  (this.removeChild(t), e = !0)
})),
e
}
_onHeightChanged(e, t) {

    const o = new Set;
    if (this.forEachWall((e => {

        e.isFlagOn(HSCore.Model.WallFlagEnum.heightEditable)  ||  e.height3d  ! ==   this.height  &&  (e.height3d = this.height, o.add(e))
    })), HSCore.Util.Wall.getWallsAssociatedByWalls(o).forEach((e => o.add(e))), HSCore.Util.Wall.updateWallsFaces(o), !this.next) {

    const e = this.parent;
    e  &&  e.ceilingLayer.dirtyPosition()
}
let i = this;
for (; i;) i.dirtyPosition(),
Object.values(i.ceilingSlabs).forEach((e => {

    e.dirtyPosition()
})),
i = i.next
}
_onSlabThicknessChanged(e, t) {

    this.forEachFloorSlab((e => {

        e.thickness = t
    })),
this.forEachWall((e => {

    e.forEachFace((e => {

        e.dirtyGeometry()
    }))
}));
let o = this;
for (; o;) o.dirtyPosition(),
o = o.next
}
getPrev() {

    return this.prev
}
setPrev(e) {

    this.prev = e
}
_onPrevChanged(e, t) {

    e  &&  e.next   == =  this  &&  (e.next = void 0),
    t  &&  (t.next = this)
}
getNext() {

    return this.next
}
setNext(e) {

    this.next = e
}
_onNextChanged(e, t) {

    e  &&  e.prev   == =  this  &&  (e.prev = void 0),
    t  &&  (t.prev = this)
}
_updateChildrenMap(e, t) {

    let o = this.childrenMap[t];
    o  ||  (o = {
    }, this.childrenMap[t] = o),
o[e.id] = e
}
getSlabType(e) {

    return this.isFloorSlab(e) ? I.floor : this.isCeilingSlab(e) ? I.ceiling : I.other
}
getSlabs(e) {

    return this._getSlabs(e)
}
_getSlabs(e) {

    switch (e) {

        case I.floor:
        return this.__floorSlabs;
        case I.ceiling:
        return this.__ceilingSlabs;
        default:
        return void E.Logger.console.assert(!1, "unexpected slab type!")
    }
}
setSlabs(e, t) {

    const o = {
    };
t.forEach((e => {

    o[e.id] = e
})),
this._setSlabsObj(e, o)
}
_setSlabsObj(e, t) {

    switch (e) {

        case I.floor:
        this.floorSlabs = t;
        break;
        case I.ceiling:
        this.ceilingSlabs = t;
        break;
        default:
        E.Logger.console.assert(!1, "unexpected slab type!")
    }
}
_setSlabs(e, t) {

    const o = this._getSlabs(e),
    i = Object.values(o),
    n = Object.values(t),
    r = i.filter((e => !n.includes(e))),
    a = n.filter((e => !i.includes(e)));
    r.forEach((e => {

        this.removeChild(e), delete o[e.id]
    })),
a.forEach((e => {

    o[e.id] = e, this.addChild(e)
}))
}
isFloorSlab(e) {

    return !!e  &&  this.floorSlabs[e.id]   == =  e
}
isCeilingSlab(e) {

    return !!e  &&  this.ceilingSlabs[e.id]   == =  e
}
setFloorSlabs(e) {

    this.setSlabs(I.floor, e)
}
setCeilingSlabs(e) {

    this.setSlabs(I.ceiling, e)
}
addFloorSlab(e) {

    if (!e  ||  this.floorSlabs[e.id]   == =  e) return !1;
    const t = Object.assign({
    }, this.floorSlabs);
return t[e.id] = e,
this.floorSlabs = t,
!0
}
addCeilingSlab(e) {

    if (!e  ||  this.ceilingSlabs[e.id]   == =  e) return !1;
    const t = Object.assign({
    }, this.ceilingSlabs);
return t[e.id] = e,
this.ceilingSlabs = t,
!0
}
onChildAdded(e) {

    super.onChildAdded(e);
    const t = x.get(e.Class);
    if (t  &&  this._updateChildrenMap(e, t), e instanceof g.Content  &&  HSCore.Util.Content.isWainscot(e)) {

        this.hookWainScotSignal(e);
        const t = HSCore.Util.Content.getHostedFace(e);
        t instanceof p.Face  &&  t.refreshWallMoldings([u.MoldingTypeEnum.WallBoardBaseboard, u.MoldingTypeEnum.WallBoardWaistLine])
    }
e instanceof M.NCustomizedParametricRoof  &&  (this._roofs[e.id] = e)
}
onChildRemoved(e) {

    const t = x.get(e.Class);
    if (t) {

        const o = this.childrenMap[t];
        o  &&  delete o[e.id]
    }
if (e instanceof HSCore.Model.Slab) {

    const t = this.getSlabType(e);
    if (t   == =  I.floor) {

        const t = Object.assign({
        }, this.floorSlabs);
    delete t[e.id],
    this.floorSlabs = t
} else if (t   == =  I.ceiling) {

const t = Object.assign({
}, this.ceilingSlabs);
delete t[e.id],
this.ceilingSlabs = t
}
}
if (e instanceof HSCore.Model.Wall  &&  this.doc.wallJointManager.removeWall(e), e instanceof g.Content  &&  HSCore.Util.Content.isWainscot(e)) {

    this._signalHookWainScot.unlistenGroup(e.id);
    const t = HSCore.Util.Content.getHostedFace(e);
    t instanceof p.Face  &&  t.refreshWallMoldings([u.MoldingTypeEnum.WallBoardBaseboard, u.MoldingTypeEnum.WallBoardWaistLine])
}
if (t   == =  T.Face) {

    const t = this.childrenMap[T.Molding];
    Object.values(t).forEach((t => {

        t instanceof P.Mitre  &&  t.relatedFaceIds.includes(e.id)  &&  this.removeChild(t)
    }))
}
e instanceof M.NCustomizedParametricRoof  &&  delete this._roofs[e.id]
}
findWall(e, t) {

    if (e) return Object.values(this.walls).find(e, t)
}
forEachPoint(e, t) {

    e  &&  this.forEachWall((function (o) {

        o  &&  (e.call(t, o.from), e.call(t, o.to))
    }))
}
forEachFloorSlab(e, t) {

    Object.values(this.floorSlabs).forEach((function (o) {

        e.call(t, o)
    }), this)
}
forEachCeilingSlab(e, t) {

    Object.values(this.ceilingSlabs).forEach((function (o) {

        e.call(t, o)
    }), this)
}
forEachRoof(e, t) {

    Object.values(this.roofs).forEach((function (o) {

        e.call(t, o)
    }), this)
}
forEachFloor(e, t) {

    e  &&  Object.values(this.floorSlabs).forEach((function (o) {

        const i = o.getFaces(r.SlabFaceType.top);
        Object.values(i).filter((e => e instanceof HSCore.Model.Floor)).forEach((o => {

            e.call(t, o)
        }))
}), this)
}
forEachCeiling(e, t) {

    e  &&  Object.values(this.ceilingSlabs).forEach((function (o) {

        const i = o.getFaces(r.SlabFaceType.bottom);
        Object.values(i).filter((e => e instanceof HSCore.Model.Ceiling)).forEach((o => {

            e.call(t, o)
        }))
}), this)
}
_forEachEntity(e, t, o) {

    if (!t) return;
    const i = this.childrenMap[e];
    if (i)
    for (const e of Object.values(i)) t.call(o, e)
}
forEachRoom(e, t) {

    e  &&  this.forEachFloorSlab((o => {

        const i = o.getFaces(HSCore.Model.SlabFaceType.top);
        Object.values(i).filter((e => e instanceof HSCore.Model.Floor)).forEach((o => {

            e.call(t, o)
        }))
}))
}
forEachMaterial(e, t) {

    if (e) {

        for (const o in this.children)
        if (Object.prototype.hasOwnProperty.call(this.children, o)) {

            const i = this.children[o];
            i instanceof HSCore.Model.Slab  &&  i.forEachFace((o => {

                e.call(t, o.material, i, i.getFaceType(o))
            }))
    }
this.forEachWall((function (o) {

    o.forEachFace((i => {

        e.call(t, i.material, o, o.getFaceType(i))
    }))
}))
}
}
onFieldChanged(e, t, o) {

    "slabThickness"   == =  e  &&  this.signalSlabThicknessChanged.dispatch({

        oldValue: t,
        newValue: o
    }),
super.onFieldChanged(e, t, o)
}
onChildDirty(e, t) {

    t = e instanceof HSCore.Model.Content ? {

        type: s.EntityEventType.Geometry
    } : t,
this.dirty(t)
}
findSlab(e, t) {

    if (e) return Object.values(this.floorSlabs).find(e, t)
}
destroy() {

    if (this._disposed) return;
    this.__floorSlabs = {
    },
this.__ceilingSlabs = {
};
for (const e in this.childrenMap) Object.prototype.hasOwnProperty.call(this.childrenMap, e)  &&  (this.childrenMap[e] = {
});
const e = this;
e.signalSlabThicknessChanged.dispose(),
e.signalSlabThicknessChanged = void 0,
e._signalHookWainScot.dispose(),
e._signalHookWainScot = void 0,
super.destroy()
}
getIO() {

    return w.instance()
}
isValid() {

    return !this.isOrphan()  &&  this.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
}
removeAllChildrenByTypes(e) {

    for (const t of e) {

        const e = this.childrenMap[t];
        e  &&  Object.values(e).forEach((e => {

            this.removeChild(e)
        }))
}
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset(),
    this.forEachFloorSlab((t => {

        e.appendBound(t.bound)
    }), this),
this.forEachWall((t => {

    e.appendPoint(t.from), e.appendPoint(t.to)
}))
}
get slabs() {

    return this.childrenMap[T.Slab]
}
get moldings() {

    return this.childrenMap[T.Molding]
}
get openings() {

    return this.childrenMap[T.Opening]
}
get contents() {

    return this.childrenMap[T.Content]
}
get walls() {

    return this.childrenMap[T.Wall]
}
get auxiliaryLines() {

    return this.childrenMap[T.AuxiliaryLine]
}
get structures() {

    return this.childrenMap[T.Structure]
}
get beams() {

    return this.childrenMap[T.Beam]
}
get parametricOpenings() {

    return this.childrenMap[T.ParametricOpening]
}
get roofs() {

    return this._roofs
}
get roofsDrawing() {

    const e = this.childrenMap[T.RoofsDrawing],
    t = Object.values(e);
    return t.length ? t[0] : void 0
}
getFaceQuery(e = !1) {

    return new S.HSIterableQuery(function* (e, t, o, i, n, r = !1) {

        for (const a of [T.Face, T.Ceiling, T.Floor]) {

            const s = Object.values(n[a]);
            for (let n = s.length - 1; n  >=  0; n--) {

                const a = s[n],
                l = e.get(a.id)  ||  t.get(a.id)  ||  i.get(a.id)  ||  o.get(a.id);
                l  &&  (l.isAux  ||  !1)   == =  r  &&  (yield a)
            }
    }
}(this.roomBuilder.faceMap, this.slabBuilder.faceMap, this.beamBuilder.faceMap, this.holeBuilder.faceMap, this.childrenMap, e))
}
get faces() {

    return this.getFaceQuery(!1).convert(((e, t) => (e[t.id] = t, e)), {
    })
}
get auxFaces() {

    return this.getFaceQuery(!0).convert(((e, t) => (e[t.id] = t, e)), {
    })
}
get groups() {

    return this.childrenMap[T.Group]
}
get lights() {

    return this.childrenMap[T.Light]
}
get wallFaceAssemblies() {

    return Object.values(this.childrenMap[T.WallFaceAssembly])
}
get concealedWork() {

    const e = this.childrenMap[T.ConcealedWork],
    t = Object.values(e);
    return t.length ? t[0] : void 0
}
forEachSlab(e, t) {

    this._forEachEntity(T.Slab, e, t)
}
forEachMolding(e, t) {

    this._forEachEntity(T.Molding, e, t)
}
forEachOpening(e, t) {

    this._forEachEntity(T.Opening, e, t)
}
forEachParametricOpening(e, t) {

    this._forEachEntity(T.ParametricOpening, e, t)
}
forEachContent(e, t) {

    this._forEachEntity(T.Content, e, t)
}
forEachWall(e, t) {

    this._forEachEntity(T.Wall, e, t)
}
forEachStructure(e, t) {

    this._forEachEntity(T.Structure, e, t)
}
forEachBeam(e, t) {

    this._forEachEntity(T.Beam, e, t)
}
forEachFace(e, t) {

    e  &&  this.getFaceQuery(!1).forEach((o => {

        e.call(t, o)
    }))
}
forEachGroup(e, t) {

    this._forEachEntity(T.Group, e, t)
}
forEachLight(e, t) {

    this._forEachEntity(T.Light, e, t)
}
forEachStructureFace(e, t) {

    if (e)
    for (const o of this.roomBuilder.faceObjs)
    if (!o.obj.isAux  &&  o.obj.linkWallInfos) {

        const i = this.childrenMap[T.Face][o.id];
        i  &&  e.call(t, i)
    }
}
forEachBeamFace(e, t) {

    if (e)
    for (const [o, i] of this.beamBuilder.faceMap)
    if (this.beams[i.masterId]) {

        const n = this.childrenMap[T.Face][o];
        n  &&  e.call(t, n, !!i.isAux)
    }
}
forEachWallFaceAssembly(e, t) {

    this._forEachEntity(T.WallFaceAssembly, e, t)
}
get structureFaces() {

    const e = [];
    for (const t of this.roomBuilder.faceObjs)
    if (!t.obj.isAux  &&  t.obj.linkWallInfos) {

        const o = this.childrenMap[T.Face][t.id];
        o  &&  e.push(o)
    }
return e
}
get structureAuxFaces() {

    const e = [];
    for (const t of this.roomBuilder.faceObjs)
    if (t.obj.isAux  &&  t.obj.linkWallInfos) {

        const o = this.childrenMap[T.Face][t.id];
        o  &&  e.push(o)
    }
return e
}
get slabFaces() {

    return this.getFaceQuery(!1).filter((e => e.getMaster() instanceof r.Slab))
}
get slabAuxFaces() {

    return this.getFaceQuery(!0).filter((e => e.getMaster() instanceof r.Slab))
}
get layerInfo() {

    return this.doc.getLayerInfo(this)
}
clearParents() {

    this._parents = {
    }
}
clearFreeFaces() {

    const e = [];
    Object.values(this.children).forEach((t => {

        t instanceof HSCore.Model.Face  &&  !t.getMaster()  &&  (this.roomBuilder.faceMap.has(t.id)  ||  this.slabBuilder.faceMap.has(t.id)  ||  this.beamBuilder.faceMap.has(t.id)  ||  this.holeBuilder.faceMap.has(t.id)  ||  e.push(t))
    })),
e.forEach((e => this.removeChild(e))),
this.roomBuilder.cleanFreeFaces(),
this.slabBuilder.cleanFreeFaces(),
this.beamBuilder.cleanFreeFaces(),
this.holeBuilder.cleanFreeFaces()
}
hookWainScotSignal(e) {

    this._signalHookWainScot  &&  this._signalHookWainScot.listen(e.signalDirty, (t => {

        const o = t  &&  t.data  &&  t.data.type;
        if (o  &&  [s.EntityEventType.Geometry, s.EntityEventType.Position].includes(o)) {

            const t = HSCore.Util.Content.getHostedFace(e);
            t instanceof p.Face  &&  t.refreshWallMoldings([u.MoldingTypeEnum.WallBoardBaseboard, u.MoldingTypeEnum.WallBoardWaistLine])
        }
}), e.id)
}
mirror(e) {

    this.slabSketch2dHoles = this.slabSketch2dHoles.map((t => ({

        loop: t.loop.transformed(e.matrix3),
        id: t.id
    }))),
this.slabSketch2dGuildLines = this.slabSketch2dGuildLines.map((t => {

    const o = d.ExtraordinaryGuideline.create(t.curve.transformed(e.matrix3), new y.Vector2(t.fromAnchor).transformed(e.matrix3), new y.Vector2(t.endAnchor).transformed(e.matrix3), t.type);
    return o.forceSetId(t.id), o
})),
this.mirrorBuilders(e)
}
mirrorBuilders(e) {

    this.slabBuilder.mirror(e),
    this.roomBuilder.mirror(e),
    this.beamBuilder.mirror(e)
}
translate(e) {

    const t = y.Matrix3.makeTranslate(e);
    this.slabSketch2dGuildLines = this.slabSketch2dGuildLines.map((e => {

        const o = d.ExtraordinaryGuideline.create(e.curve.transformed(t), new y.Vector2(e.fromAnchor).transformed(t), new y.Vector2(e.endAnchor).transformed(t), e.type);
        return o.forceSetId(e.id), o
    })),
this.slabSketch2dHoles = this.slabSketch2dHoles.map((e => ({

    loop: e.loop.transformed(t),
    id: e.id
}))),
this.slabeditor = void 0
}
addInteriorAuxFace(e, t) {

    this.addChild(e),
    t  ! ==   a.WallFaceType.top  &&  t  ! ==   a.WallFaceType.bottom  ||  (this.interiorAuxFaces[t][e.id] = e)
}
removeInteriorAuxFace(e) {

    this.removeChild(e),
    this.interiorAuxFaces.top[e.id]  &&  delete this.interiorAuxFaces.top[e.id],
    this.interiorAuxFaces.bottom[e.id]  &&  delete this.interiorAuxFaces.bottom[e.id]
}
}
D.SlabType = I,
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onHeightChanged(e, t)
        }
})], D.prototype, "height", void 0),
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onSlabThicknessChanged(e, t)
        }
})], D.prototype, "slabThickness", void 0),
i([(0, c.EntityField)()], D.prototype, "underlay", void 0),
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onPrevChanged(e, t)
        },
    validate: e => !e  ||  e instanceof D
})], D.prototype, "prev", void 0),
i([(0, c.EntityField)({

        postSet(e, t) {

            this._onNextChanged(e, t)
        },
    validate: e => !e  ||  e instanceof D
})], D.prototype, "next", void 0),
i([(0, c.EntityMapField)({

        partialSet(e) {

            this._setSlabs(I.floor, e)
        },
    binaryEqual: (e, t) => !1
})], D.prototype, "floorSlabs", void 0),
i([(0, c.EntityMapField)({

        partialSet(e) {

            this._setSlabs(I.ceiling, e)
        },
    binaryEqual: (e, t) => !1
})], D.prototype, "ceilingSlabs", void 0),
i([(0, c.EntityField)()], D.prototype, "displayName", void 0),
i([(0, c.EntityField)({

        binaryEqual: (e, t) => !1
    })], D.prototype, "slabSketch2dGuildLines", void 0),
i([(0, c.EntityField)({

        binaryEqual: (e, t) => !1
    })], D.prototype, "slabSketch2dHoles", void 0),
i([(0, c.EntityField)({

        binaryEqual: (e, t) => !1
    })], D.prototype, "slabeditor", void 0),
t.Layer = D,
n.Entity.registerClass(HSConstants.ModelClass.Layer, D)
}
