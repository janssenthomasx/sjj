/**
 * Module: Scene
 * Original ID: 27838
 * Exports: Scene_IO, Scene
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
t.Scene_IO = t.Scene = void 0;
const n = o(24567),
r = o(93611),
a = o(41464),
s = o(30522),
l = o(73751),
c = o(55995),
d = o(97842),
h = o(48217),
u = o(85492),
g = o(65581),
p = o(64144),
f = o(62266),
m = o(59256),
y = o(36455),
_ = o(41861);
class C extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = e;
    i.exclude = n._previewLayer;
    let r = super.dump(n, void 0, o, i);
    const a = r[0];
    a.rootLayer = n._rootLayer ? n._rootLayer.id : 0,
    a.activeLayer = n._activeLayer ? n._activeLayer.id : 0,
    a.outdoorLayer = n._outdoorLayer ? n._outdoorLayer.id : 0,
    a.ceilingLayer = n._ceilingLayer ? n._ceilingLayer.id : 0,
    a.layers = [];
    for (const e of Object.values(n.layers)) a.layers.push(e.id),
    !o  ||  i.dumpedEntities  &&  i.dumpedEntities.has(e.id)  ||  (r = r.concat(e.dump(t, o, i)));
    return n._sunPath  &&  (a.sunPath = n._sunPath.id),
    n._previewLayer  &&  (a.previewLayer = n._previewLayer.id),
    t  &&  t(r, n),
    r
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    for (const e of t.layers) {

        const t = n.Entity.loadFromDumpById(e, o);
        t  &&  (i._layers[t.id] = t)
    }
if (i._rootLayer = n.Entity.loadFromDumpById(t.rootLayer, o), i._activeLayer = n.Entity.loadFromDumpById(t.activeLayer, o), i._ceilingLayer = n.Entity.loadFromDumpById(t.ceilingLayer, o), i._outdoorLayer = n.Entity.loadFromDumpById(t.outdoorLayer, o), !i._ceilingLayer) {

    const e = r.Layer.create();
    i._ceilingLayer = e,
    i._layers[e.id] = e,
    i.addChild(e, !1)
}
if (t.previewLayer) {

    const e = r.Layer.create(t.previewLayer);
    i._previewLayer = e,
    i.addChild(e, !1)
}
t.sunPath  &&  (i._sunPath = l.SunPath.create(t.sunPath)),
this._migrateWallJoints(e, o)
}
_addHost(e, t, o) {

    if (!t) return;
    let i = null;
    if (e)
    if (o  &&  o.invalidIds  &&  o.invalidIds.includes(e)) log.error(`Floorplan: ${
        t.tag
    }'s host ${
    e
} is invalid`, "HSCore.Load.Error");
else {

    const r = n.Entity.loadFromDumpById(e, o);
    r  &&  r.verify() ? (i = r, !(i instanceof HSCore.Model.Wall)  ||  t instanceof HSCore.Model.Opening  ||  t instanceof HSCore.Model.ParametricOpening  ||  t instanceof HSCore.Model.DOpening  ||  (i = p.ContentUtil.getNearWallFace(i, t))) : log.error(`Floorplan: failed to load host ${
        e
    } for ${
    t.tag
}`, "HSCore.Load.Error")
}
t.assignTo(i)
}
postLoad(e, t) {

    if (e.refreshEntityList(e), super.postLoad(e, t), Object.values(e.layers).forEach((e => Object.values(e.children).forEach((e => {

        var o, i;
        if (!(e instanceof HSCore.Model.Content  &&  e.getUniqueParent())) return;
        let n = null   == =  (o = t.data)  ||  void 0   == =  o ? void 0 : o[e.id];
        const r = t.migrateEntityIdsMap;
        !n  &&  r  &&  r.get(e.id)  &&  (n = null   == =  (i = t.data)  ||  void 0   == =  i ? void 0 : i[r.get(e.id)]);
        try {

            this._addHost(n.host, e, t)
        } catch (t) {

        t instanceof Error  &&  log.error(`Floorplan throws '${
            t.stack
        }' when assigning host for ${
        e.tag
    }`, "HSCore.Load.Error");
try {

    e.remove()
} catch (t) {

t instanceof Error  &&  log.error(`Floorplan throws '${
    t.stack
}' when remove ${
e.tag
}`, "HSCore.Load.Error")
}
}
})))), this._removeMalformedOpenings(e), Object.values(e.layers).forEach((e => e.holeBuilder.holes.forEach((t => t.refreshLinkFaces(e))))), HSCore.Util.Version.isEarlierThan(t.version, "1.1") ? this._migrateOrdinaryMoldings(e, "1.1") : HSCore.Util.Version.isEarlierThan(t.version, "1.3") ? this._migrateOrdinaryMoldings(e, "1.2") : HSCore.Util.Version.isEarlierThan(t.version, "1.6")  &&  this._migrateOutdoorLayerSlabs("1.5"), !HSCore.Util.Version.isEarlierThan(t.version, "1.0")  &&  HSCore.Util.Version.isEarlierThan(t.version, "1.1"))
for (const t of Object.values(e.layers)) this._refreshWhenTopoNameChanged(t);
HSCore.Util.Version.isEarlierThan(t.version, "1.4")  &&  this._migrateCrossLayerOpenings(e)
}
_removeMalformedOpenings(e) {

    const t = e => [e.XSize,
        e.YSize,
        e.ZSize].some((e => isNaN(e)  ||  e > HSConstants.Constants.MAX_OPENING_SIZE  ||  e < HSConstants.Constants.MIN_OPENING_SIZE));
    e.forEachLayer((e => {

        let o = !1;
        e.forEachOpening((i => {

            t(i)  &&  (e.removeChild(i), o = !0)
        })), e.forEachParametricOpening((i => {

        t(i)  &&  (e.removeChild(i), o = !0)
    })), o  &&  (e.holeBuilder.buildAllWallHole(), e.holeBuilder.buildAllSlabHole())
}))
}
_migrateOutdoorLayerSlabs(e) {

    "1.5"   == =  e  &&  HSCore.Util.Slab.buildOutDoorSlabAndFaces([], [], !0)
}
_migrateCrossLayerOpenings(e) {

    e.forEachLayer((e => {

        var t;
        const o = null   == =  (t = e.prev)  ||  void 0   == =  t ? void 0 : t.holeBuilder.holes.map((e => e.source)).filter((t => HSCore.Util.Opening.isOpeningPartialInLayer(t, e)));
        (null  ==  o ? void 0 : o.length)  &&  e.holeBuilder.buildAllWallHole(o)
    }))
}
_migrateOrdinaryMoldings(e, t) {

    e.forEachLayer((e => {

        e.forEachFace((e => {

            if ("1.1"   == =  t) {

                const t = e.moldings[f.MoldingTypeEnum.Baseboard] ? e.moldings[f.MoldingTypeEnum.Baseboard].slice() : [],
                o = e.moldings[f.MoldingTypeEnum.Cornice] ? e.moldings[f.MoldingTypeEnum.Cornice].slice() : [];
                t  &&  t.length > 0  &&  t[0].host instanceof f.Face  &&  (HSCore.Util.Molding.reAddFaceBaseboard(e, !0), HSCore.Util.Molding.autoConnectFaceBaseboards(e)), o  &&  o.length > 0  &&  o[0].host instanceof f.Face  &&  (HSCore.Util.Molding.reAddFaceCornice(e, !0), HSCore.Util.Molding.autoConnectFaceCornices(e))
            } else if ("1.2"   == =  t) {

            const t = e.moldings[f.MoldingTypeEnum.Baseboard] ? e.moldings[f.MoldingTypeEnum.Baseboard].slice() : [],
            o = e.moldings[f.MoldingTypeEnum.Cornice] ? e.moldings[f.MoldingTypeEnum.Cornice].slice() : [];
            for (const e of t) {

                0  ! ==   e.topoPathers.length  &&  0  ! ==   e.sweepPath.length  ||  e.parent.removeMolding(e);
                const t = e.sweepPath,
                o = [];
                t.forEach((e => {

                    o.push(new f.BaseboardTopoPather("1", !1, 0, 1, e))
                })), e.topoPathers = o
        }
    for (const e of o) {

        0  ! ==   e.topoPathers.length  &&  0  ! ==   e.sweepPath.length  ||  e.parent.removeMolding(e);
        const t = e.sweepPath,
        o = [];
        t.forEach((e => {

            o.push(new f.CorniceTopoPather("1", !1, 0, 1, e))
        })), e.topoPathers = o
}
}
}))
}))
}
_migrateWallJoints(e, t) {

    if (!HSCore.Util.Version.isEarlierThan(t.version, "1.0")  &&  HSCore.Util.Version.isEarlierThan(t.version, "1.1")) {

        h.JointUtil.convertUnCrossToCross(e.doc.wallJointManager.wallJointList);
        const t = new Set;
        e.doc.wallJointManager.wallJointList.forEach((e => {

            e.type  ! ==   g.JointType.DIYJoint  &&  e.walls.forEach((e => t.add(e)))
        })),
    t.size  &&  u.TgWallUtil.processWallsJoints(Array.from(new Set(t)))
}
}
_refreshWhenTopoNameChanged(e) {

    e.slabBuilder.clearCache();
    const t = e.roomBuilder.refreshWallFace();
    e.holeBuilder.updateWallHole(Array.from(t)),
    e.slabBuilder.updateRoomRegion(),
    e.slabBuilder.roomRegionList.forEach((t => {

        if (t.splitCurves.length) {

            const o = u.TgWallUtil.getInsideCurves(t.path, t.splitCurves.map((e => e.curve)));
            t.splitCurves = new HSCore.Model.Geom.SplitHelper(e).calculateSplitData(t, o.map((e => ({

                curve: e,
                type: y.RoomSplitCurveType.Deprecated
            }))))
    }
}));
const o = m.TgSlabUtil.updateLayerSlabAuxFaces(e);
e.slabBuilder.updateSlabFaceToStructFaces(o)
}
}
t.Scene_IO = C;
class S extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this._layers = {
        },
    this.__baseHeight = 0,
    this.signalActiveLayerChanged = new c.Signal(this),
    this.signalLayerAdded = new c.Signal(this),
    this.signalLayerDeleted = new c.Signal(this),
    this.signalBaseHeightChanged = new c.Signal(this)
}
static create() {

    const e = new S,
    t = r.Layer.create();
    e._outdoorLayer = t,
    e.layers[t.id] = t,
    e.addChild(t);
    const o = r.Layer.create();
    e._rootLayer = o,
    e.layers[o.id] = o,
    e.addChild(o),
    e._activeLayer = o;
    const i = r.Layer.create();
    return e._ceilingLayer = i,
    e.layers[i.id] = i,
    e.addChild(i),
    e._sunPath = l.SunPath.create(),
    e
}
isRoot() {

    return !0
}
destroy() {

    if (this._disposed) return;
    const e = this;
    e.signalActiveLayerChanged.dispose(),
    e.signalActiveLayerChanged = void 0,
    e.signalLayerAdded.dispose(),
    e.signalLayerAdded = void 0,
    e.signalLayerDeleted.dispose(),
    e.signalLayerDeleted = void 0,
    e.signalBaseHeightChanged.dispose(),
    e.signalBaseHeightChanged = void 0,
    this._rootLayer = void 0,
    this._outdoorLayer = void 0,
    this._ceilingLayer = void 0,
    this._activeLayer = void 0,
    this._previewLayer = void 0,
    this._layers = {
    },
super.destroy()
}
getBaseHeight() {

    return this.baseHeight
}
setBaseHeight(e) {

    this.baseHeight = e
}
setLayers(e) {

    this.layers = e
}
get lastLayer() {

    let e = this._rootLayer;
    for (; e  &&  e.next;) e = e.next;
    return e
}
get lowestLayer() {

    let e = this._rootLayer;
    for (; e  &&  e.prev;) e = e.prev;
    return e
}
get previewLayer() {

    return this._previewLayer  ||  (this._previewLayer = r.Layer.create(), this.addChild(this._previewLayer)),
    this._previewLayer
}
get sunpath() {

    return this._sunPath  ||  (this._sunPath = l.SunPath.create()),
    this._sunPath
}
getLayerAltitude(e) {

    if (this.ceilingLayer   == =  e) {

        const t = this.lastLayer;
        return this.getLayerAltitude(t) + t.height + e.slabThickness
    }
if (!(this._rootLayer  &&  e  ! ==   this._rootLayer  &&  e instanceof r.Layer  &&  e  ! ==   this._previewLayer  &&  e  ! ==   this._outdoorLayer)) return this.__baseHeight;
let t = this.__baseHeight + this._rootLayer.height,
o = this._rootLayer.next;
for (; o;) {

    if (e   == =  o) return t + o.slabThickness;
    t  +=  o.height + o.slabThickness,
    o = o.next
}
for (t = this.__baseHeight - this._rootLayer.slabThickness, o = this._rootLayer.prev; o;) {

    if (e   == =  o) return t - o.height;
    t  -=  o.height + o.slabThickness,
    o = o.prev
}
return t
}
dirtyLayerPosition(e, t = !1) {

    let o = e;
    if (void 0   == =  t  &&  (t = this.isUndergroundLayer(e)), t)
    for (; o;) o.dirtyPosition(),
    o = o.prev;
    else
    for (; o;) o.dirtyPosition(),
    o = o.next
}
isUndergroundLayer(e) {

    let t = this._rootLayer.prev;
    for (; t;) {

        if (e   == =  t) return !0;
        t = t.prev
    }
return !1
}
isSurfaceLayer(e) {

    let t = this._rootLayer;
    for (; t;) {

        if (e   == =  t) return !0;
        t = t.next
    }
return !1
}
addLayer(e, t = !1, o = {
}) {

if (this._rootLayer)
if (t) {

    const t = o.nextLayer  ||  this.lowestLayer,
    i = t.prev;
    e.prev = i,
    e.next = t
} else {

const t = o.previousLayer  ||  this.lastLayer,
i = t.next;
e.prev = t,
e.next = i
}
else this.rootLayer = e,
this.rootLayer.next = void 0,
this.rootLayer.prev = void 0;
return this._addLayer(e),
this.dirtyLayerPosition(e, t),
this.signalLayerAdded.dispatch({

    layer: e
}),
e
}
_addLayer(e) {

    if (!e) return !1;
    const t = Object.assign({
    }, this._layers);
return t[e.id] = e,
this.layers = t,
!0
}
removeLayer(e, t = !0, o = !0) {

    this.removeChild(e, t, o)
}
_setCeilingLayer(e) {

    this._ceilingLayer = e,
    this._addLayer(e)
}
_setLayers(e) {

    const t = Object.values(this._layers),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        delete this._layers[e.id], this.removeChild(e)
    })),
n.forEach((e => {

    this._layers[e.id] = e, this.addChild(e)
}))
}
_removeLayer(e) {

    if (!e) return;
    const t = this.isUndergroundLayer(e),
    o = Object.assign({
    }, this._layers);
delete o[e.id],
this.layers = o;
const i = e.prev,
n = e.next;
this._rootLayer  &&  e.id   == =  this._rootLayer.id ? this.rootLayer = n : this._ceilingLayer  &&  e.id   == =  this._ceilingLayer.id ? this.ceilingLayer = void 0 : this._outdoorLayer  &&  e.id   == =  this._outdoorLayer.id ? this.outdoorLayer = void 0 : this._previewLayer  &&  e.id   == =  this._previewLayer.id  &&  (this._previewLayer = void 0),
e.id   == =  this._activeLayer.id  &&  (this.activeLayer = i  ||  n ? i  ||  n : this.rootLayer),
i  &&  (i.next = n),
n  &&  (n.prev = i),
this.dirtyLayerPosition(t ? i : n, t),
e.prev = void 0,
e.next = void 0
}
findLayer(e, t) {

    if (e) return Object.values(this._layers).find(e, t)
}
forEachLayer(e, t) {

    e  &&  Object.values(this._layers).forEach((function (o) {

        o  &&  e.call(t, o)
    }), this)
}
getLayersInOrder() {

    const e = [];
    let t = this.rootLayer.prev;
    for (; t;) e.push(t),
    t = t.prev;
    for (e.reverse(), e.push(this.outdoorLayer), t = this.rootLayer; t;) e.push(t),
    t = t.next;
    return e.push(this.ceilingLayer),
    e
}
getActualLayersOnGround() {

    const e = [];
    let t = this.rootLayer;
    for (; t;) e.push(t),
    t = t.next;
    return e
}
getIO() {

    return C.instance()
}
verify() {

    this._rootLayer instanceof HSCore.Model.Layer  ||  (log.error(`${
        this.tag
    }: invalid rootLayer.`, "HSCore.Verify.Error", !0), this._rootLayer = r.Layer.create()),
this._ceilingLayer instanceof HSCore.Model.Layer  ||  (log.error(`${
    this.tag
}: invalid ceilingLayer.`, "HSCore.Verify.Error", !0), this._ceilingLayer = r.Layer.create()),
this._outdoorLayer instanceof HSCore.Model.Layer  ||  (log.error(`${
    this.tag
}: invalid outdoorLayer.`, "HSCore.Verify.Error", !0), this._outdoorLayer = r.Layer.create()),
this._activeLayer instanceof HSCore.Model.Layer  ||  (log.error(`${
    this.tag
}: invalid activeLayer.`, "HSCore.Verify.Error", !0), this._activeLayer = this.rootLayer);
const e = this.getLayersInOrder().filter((e => e instanceof HSCore.Model.Layer  &&  e.verify()));
this._layers = {
};
const t = this.getCustomizedPms();
return this._children = {
},
e.forEach((e => {

    this._layers[e.id] = e, this.addChild(e);
    const t = HSCore.Util.Layer.getUnderLayer(e);
    if (t) {

        const o = new Set;
        t.forEachCeilingSlab((e => o.add(e))), e.forEachFloorSlab((e => o.add(e)));
        const i = Array.from(o);
        t.setCeilingSlabs(i), e.setFloorSlabs(i)
    }
}), this),
t.forEach((e => this.addChild(e))),
!0
}
onActiveLayerChanged(e, t) {

    _.Logger.console.error("don't call this function!"),
    this._onActiveLayerChanged(e, t)
}
_onActiveLayerChanged(e, t) {

    if (e   == =  t) return;
    const o = e,
    i = t,
    n = {
    };
n[o.id] = o,
o.prev  &&  (n[o.prev.id] = o.prev),
n[i.id] = i,
i.prev  &&  (n[i.prev.id] = i.prev),
[o,
    i].includes(this.rootLayer)  &&  this._dirtyLayer(this.outdoorLayer),
Object.values(n).forEach((e => {

    this._dirtyLayer(e)
}), this),
this.signalActiveLayerChanged.dispatch({

    oldValue: e,
    newValue: t
}),
this._floorplan.signalUnderlayChanged.dispatch(t.underlay)
}
_dirtyLayer(e) {

    const t = e   == =  this._activeLayer;
    e.forEachChild((e => {

        e.dirty(), e instanceof a.Wall  &&  (t ? e.setFlagOff(n.EntityFlagEnum.unselectable) : e.setFlagOn(n.EntityFlagEnum.unselectable)), e.forEachChild((function (e) {

            e.dirty()
        }))
}))
}
onFieldChanged(e, t, o) {

    "baseHeight"   == =  e  &&  this.signalBaseHeightChanged.dispatch({

        oldValue: t,
        newValue: o
    }),
super.onFieldChanged(e, t, o)
}
onChildRemoved(e, t = !0) {

    e instanceof r.Layer  &&  (this._removeLayer(e), this.signalLayerDeleted.dispatch({

        layer: e
    })),
super.onChildRemoved(e, t)
}
onChildDirty(e, t) {

    t  &&  t.type   == =  s.EntityEventType.Geometry  &&  this.dirty(t)
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e  &&  (e.reset(), this.forEachPoint((function (t) {

        e.appendPoint(t)
    })))
}
forEachPoint(e, t) {

    e  &&  this.forEachLayer((o => {

        o.forEachWall((o => {

            e.call(t, o.from), e.call(t, o.to)
        }))
}))
}
getCustomizedPms() {

    return Object.values(this.children).filter((e => e instanceof HSCore.Model.CustomizedPMModel))
}
getNCustomizedFeatureModels() {

    const e = Object.values(this.children),
    t = [];
    return e.forEach((e => {

        const o = Object.values(e.children);
        for (const e of o) e instanceof HSCore.Model.NCustomizedFeatureModel  &&  t.push(e)
    })),
t
}
}
i([(0, d.EntityField)({

        prefix: "_",
        validate(e) {

            return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
        }
})], S.prototype, "rootLayer", void 0),
i([(0, d.EntityField)({

        prefix: "_",
        validate: e => !e  ||  e instanceof r.Layer
    })], S.prototype, "outdoorLayer", void 0),
i([(0, d.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._setCeilingLayer(e)
        },
    validate(e) {

        return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
    }
})], S.prototype, "ceilingLayer", void 0),
i([(0, d.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._onActiveLayerChanged(e, t)
        },
    validate(e) {

        return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
    }
})], S.prototype, "activeLayer", void 0),
i([(0, d.EntityMapField)({

        prefix: "_",
        partialSet(e) {

            this._setLayers(e)
        }
})], S.prototype, "layers", void 0),
i([(0, d.EntityField)()], S.prototype, "baseHeight", void 0),
t.Scene = S,
n.Entity.registerClass(HSConstants.ModelClass.Scene, S)
}
