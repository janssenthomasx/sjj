/**
 * Module: FloorplanDisplayAreaEnum
 * Original ID: 2703
 * Exports: Floorplan, Floorplan_IO, FloorplanDisplayAreaEnum, Class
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
    },
n = this  &&  this.__awaiter  ||  function (e, t, o, i) {

    return new (o  ||  (o = Promise))((function (n, r) {

        function a(e) {

            try {

                l(i.next(e))
            } catch (e) {

            r(e)
        }
}

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Floorplan = t.Floorplan_IO = t.FloorplanDisplayAreaEnum = void 0;
const r = o(24567),
a = o(2558),
s = o(84507),
l = o(17372),
c = o(5932),
d = o(27838),
h = o(31238),
u = o(94828),
g = o(71344),
p = o(10629),
f = o(14672),
m = o(18439),
y = o(48855),
C = o(18205),
S = o(59838),
P = o(1121),
E = o(55995),
M = o(96982),
v = o(46129),
b = o(56022),
T = o(97842),
x = o(69829),
I = o(15150),
w = o(66896),
D = o(33167),
H = o(78835),
O = o(59130),
L = o(268),
F = o(93363),
R = o(85492),
A = o(26564),
B = o(74098),
U = o(29461),
k = o(41861);
var W;
! function (e) {

    e.Outer = "outer",
    e.Inside = "inside",
    e.Used = "used"
}(W = t.FloorplanDisplayAreaEnum  ||  (t.FloorplanDisplayAreaEnum = {
}));
class j {

    static instance() {

        return j._Floorplan_IO_instance  ||  (j._Floorplan_IO_instance = new j),
        j._Floorplan_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = {

    l: HSConstants.ClassLNameToSName.get(e.Class),
    id: e.id
};
let r = [n];
return e._flag  &&  (n.flag = e._flag),
e.userDefined  &&  Object.keys(e.userDefined).length > 0  &&  (n.userDefined = _.cloneDeep(e.userDefined)),
n.global_wall_height3d = e.global_wall_height3d,
n.globalWallWidth = e.globalWallWidth,
n.displayLengthUnit = e.displayLengthUnit,
n.displayLengthPrecisionDigits = e.displayLengthPrecisionDigits,
n.displayAreaUnit = e.displayAreaUnit,
n.displayAreaPrecisionDigits = e.displayAreaPrecisionDigits,
n.environmentColor = e.environmentColor,
n.isWallFreezed = e.isWallFreezed,
n.displayAreaType = e.displayAreaType,
n.skybox = e.skybox.id,
n.scene = e.scene.id,
n.renderOptions = e.renderOptions.dump(),
n.snapshots = e._snapshots.map((e => ({

    camera: e
}))),
n.lightgroups = Object.keys(e.lightgroups),
n.wallJoints = e.wallJointManager.doDump(t, o, i),
o  &&  (r = r.concat(e.scene.dump(t, o, i)), r = r.concat(e.skybox.dump(t)), Object.values(e.cameras).forEach((e => {

    r = r.concat(e.dump())
})), Object.values(e.lightgroups).forEach((e => {

r.xPushCollection(e.dump())
}))),
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

const i = e;
t.hasOwnProperty("flag")  &&  (i._flag = t.flag),
i._flag = i._flag & ~HSCore.Model.EntityFlagEnum.selected,
t.userDefined  &&  (i.userDefined = _.cloneDeep(t.userDefined)),
i.global_wall_height3d = t.global_wall_height3d  ||  i.global_wall_height3d,
i.globalWallWidth = t.globalWallWidth  ||  i.globalWallWidth,
i.__displayLengthUnit = t.displayLengthUnit  ||  i.displayLengthUnit,
i.__isWallFreezed = !!t.isWallFreezed,
i.__displayAreaType = t.displayAreaType  ||  W.Outer,
void 0  ! ==   t.displayLengthPrecisionDigits  &&  (i.__displayLengthPrecisionDigits = t.displayLengthPrecisionDigits),
i.__displayAreaUnit = t.displayAreaUnit  ||  i.displayAreaUnit,
void 0  ! ==   t.displayAreaPrecisionDigits  &&  (i.__displayAreaPrecisionDigits = t.displayAreaPrecisionDigits),
void 0  ! ==   t.environmentColor  &&  (i.__environmentColor = t.environmentColor   == =  HSConstants.Constants.DEFAULT_ENVIRONMENT_COLOR ? HSConstants.Constants.DEFAULT_ENVIRONMENT_BACKGROUND_COLOR : t.environmentColor),
t.wallJoints  &&  i.wallJointManager.doLoad(t.wallJoints, o),
i.scene = r.Entity.loadFromDumpById(t.scene, o),
i._cleanupInvalidContents(o);
const n = o.data[t.skybox];
if (n) {

    const e = r.Entity.loadFromDump(n, o);
    n  &&  (i.__skybox = e)
} else i.__skybox  &&  (i.__skybox._id = HSCore.Util.IDGenerator.generate("", HSCore.Util.IDGeneratorType.Entity));
if (t.snapshots)
for (const e of t.snapshots) i._snapshots.push(e.camera);
if (i.lightgroups = {
}, t.lightgroups)
for (const e of t.lightgroups) {

    const t = r.Entity.loadFromDump(o.data[e], o);
    t  &&  (i.lightgroups[e] = t)
}
t.renderOptions  &&  (i.renderOptions.load(t.renderOptions), i.renderOptions.verify(i.lightgroups)  ||  i.renderOptions.reset());
try {

    i._migrateMaterial(t, o)
} catch (e) {

e instanceof Error  &&  log.error(`Floorplan throws '${
    e.stack
}' while doing migration`, "HSCore.Load.Error")
}
i.scene.forEachLayer((e => {

    e.clearFreeFaces()
}))
}
}
t.Floorplan_IO = j;
class z extends a.IObject {

    constructor(e) {

        super(),
        this.Class = HSConstants.ModelClass.NgFloorplan,
        this.logger = log.logger(this.Class),
        this.ext = {
        },
    this.signalUnderlayChanged = new E.Signal,
    this.lightgroups = {
    },
this.displayLengthUnit = x.Unit.LengthUnitTypeEnum.meter,
this.displayLengthPrecisionDigits = 2,
this.displayAreaUnit = x.Unit.AreaUnitTypeEnum.meter,
this.displayAreaPrecisionDigits = 2,
this.isWallFreezed = !1,
this.displayAreaType = W.Outer,
this.environmentColor = HSConstants.Constants.DEFAULT_ENVIRONMENT_BACKGROUND_COLOR,
this.global_wall_height3d = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT,
this.globalWallWidth = HSConstants.Constants.DEFAULT_WALL_WIDTH,
this.entityList = {
},
this.cameras = {
},
this._snapshots = [],
this._idGenerators = {
},
this._tgLayerInfo = new Map,
this._isMigration = !1,
this._isV2Design = !1,
this._migrateEntityIdsMap = new Map,
this.docMgr = e,
this.designMetadata = new f.Metadata,
this.renderOptions = new g.RenderOptions,
this._idGenerators[HSCore.Util.IDGeneratorType.Entity] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.State] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.Constraint] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.Association] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.Material] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.Pave] = new HSCore.Util.IDGenerator,
this._idGenerators[HSCore.Util.IDGeneratorType.Temp] = new HSCore.Util.IDGenerator,
HSCore.Util.IDGenerator.register(this, (e => this._idGenerators[e])),
this.id = this._idGenerators[HSCore.Util.IDGeneratorType.Entity].generate(),
this.signalActiveCameraChanged = new E.Signal,
this.stateManager = new P.Cache("HSCore.StateManager"),
this.constraintManager = new P.Cache("HSCore.StateManager"),
this.patternManager = new P.Cache("HSCore.PatternManager")
}
onFieldChanged(e, t, o) {

    "active_camera"   == =  e  &&  this.signalActiveCameraChanged.dispatch({

        oldValue: t,
        newValue: o
    }),
super.onFieldChanged(e, t, o)
}
init() {

    const e = HSCore.Doc.getDocManager().transManager;
    e.suppressed = !0,
    this.initCameras(),
    this.grid = new l.Grid,
    this.scene = d.Scene.create(),
    this.skybox = h.Skybox.create(),
    this.global_wall_height3d = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT,
    this.globalWallWidth = HSConstants.Constants.DEFAULT_WALL_WIDTH,
    this.displayLengthUnit = x.Unit.LengthUnitTypeEnum.meter,
    this.displayLengthPrecisionDigits = 2,
    this.displayAreaUnit = x.Unit.AreaUnitTypeEnum.meter,
    this.displayAreaPrecisionDigits = 2,
    this.environmentColor = HSConstants.Constants.DEFAULT_ENVIRONMENT_BACKGROUND_COLOR,
    this.userDefined = {
    },
this.isWallFreezed = !1,
this.displayAreaType = W.Outer,
this.geometryManager = new S.GeometryManager(this),
this.relationshipManager = new A.RelationshipManager(this),
this.associationManager = new C.AssociationManager,
e.suppressed = !1,
this.wallJointManager = new O.WallJointManager
}
getIdGenerator(e) {

    return this._idGenerators[e]
}
generateId() {

}
initCameras(e = !1) {

    this.cameras = {
    },
e ? this.__active_camera = s.Camera.create(s.CameraTypeEnum.OrbitView) : this.active_camera = s.Camera.create(s.CameraTypeEnum.OrbitView),
this._addCamera(this.active_camera);
const t = s.Camera.create(s.CameraTypeEnum.FirstPerson);
this._addCamera(t);
const o = s.Camera.create(s.CameraTypeEnum.OrthView);
this._addCamera(o)
}
get rooms() {

    const e = {
    };
return this.forEachSlab((t => {

    for (const o of Object.values(t.getFaces(u.SlabFaceType.top))) o instanceof HSCore.Model.Floor  &&  (e[o.id] = o)
})),
e
}
get boundInternal() {

    return k.Logger.console.assert(!1, "use floorplan.scene.boundInternal instead!"),
    this.scene.boundInternal
}
get bound() {

    return k.Logger.console.assert(!1, "use floorplan.scene.bound instead!"),
    this.scene.bound
}
get contents() {

    const e = {
    };
for (const t of Object.values(this.entityList)) t instanceof HSCore.Model.Content  &&  (e[t.id] = t);
return e
}
get snapshots() {

    return this._snapshots
}
set snapshots(e) {

    this._snapshots.length = 0,
    Array.isArray(e)  &&  e.forEach((e => {

        this.addSnapshot(e)
    }))
}
assignExt(e) {

    Object.assign(this.ext, e)
}
addLightGroup(e, t = !0) {

    this.lightgroups[e.id] = e
}
removeLightGroupById(e) {

    const t = this.lightgroups[e];
    t  &&  (t.removeAllMembers(), delete this.lightgroups[e])
}
refreshBoundInternal() {

    this.scene.refreshBoundInternal()
}
forEachPoint(e, t) {

    e  &&  this.forEachWall((o => {

        o  &&  (e.call(t, o.from), e.call(t, o.to))
    }))
}
forEachOperatePoint(e, t) {

    e  &&  this.forEachWall((o => {

        o  &&  (e.call(t, o.fromPoint), e.call(t, o.toPoint), o.midPoint  &&  e.call(t, o.midPoint))
    }))
}
forEachOpening(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachOpening((o => {

            e.call(t, o)
        }))
}))
}
forEachParametricOpenings(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        Object.values(o.parametricOpenings).forEach((o => {

            e.call(t, o)
        }))
}))
}
forEachRoof(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachRoof((o => {

            e.call(t, o)
        }))
}))
}
_addCamera(e) {

    if (e  &&  e.id) return "aerialview"   == =  e.type  &&  (e.type = s.CameraTypeEnum.OrbitView),
    this.cameras[e.id] = e,
    e
}
_removeCamera(e) {

    if (e  &&  e.id) return delete this.cameras[e.id],
    e
}
destroy() {

    if (this._disposed) return;
    this.associationManager.clear(),
    this.geometryManager.clear(),
    this.relationshipManager.clear(),
    this.stateManager.clear(),
    this.constraintManager.clear(),
    this.patternManager.clear(),
    WebCADModelAPI  &&  WebCADModelAPI.clearCachedDocuments  &&  WebCADModelAPI.clearCachedDocuments(),
    this.scene.destroy(),
    this.cameras = {
    },
this.entityList = {
},
this._idGenerators = {
};
const e = this;
e.designMetadata = void 0,
e.signalActiveCameraChanged.dispose(),
e.signalActiveCameraChanged = void 0,
e.signalUnderlayChanged.dispose(),
e.signalUnderlayChanged = void 0,
super.destroy()
}
open(e, t, o, i) {

    return n(this, void 0, void 0, (function* () {

        if (!e) return;
        o  &&  this.designMetadata.fromObject(o), t  &&  this.designMetadata.set("designId", t), t = (t = this.designMetadata.get("designId"))  ||  "";
        const n = this.designMetadata.get("designVersion")  ||  "";
        w.FloorplanStat.instance().openJsonParseStartTime = (new Date).getTime();
        const r = b.DocCrypto.toDecodeContent(e, t);
        if (w.FloorplanStat.instance().openJsonParseEndTime = (new Date).getTime(), this.logger.info("open floorplan - JsonParse id:" + t + ", version:" + n + ", time:" + w.FloorplanStat.instance().openJsonParseTime, !0), !r) return;
        const a = HSCore.Doc.getDocManager().transManager;
        let s;
        a.suppressed = !0, this.loading = !0;
        try {

            if (w.FloorplanStat.instance().openLoadEntitiesStartTime = (new Date).getTime(), s = yield this.loadEntities(r, i), w.FloorplanStat.instance().openLoadEntitiesEndTime = (new Date).getTime(), this.logger.info("open floorplan - LoadEntities id:" + t + ", version:" + n + ", time:" + w.FloorplanStat.instance().openLoadEntitiesTime, !0), !s) return delete this.loading, void (a.suppressed = !1);
            w.FloorplanStat.instance().openPostProcessStartTime = (new Date).getTime(), r.ext  &&  Object.assign(this.ext, r.ext), this.verify(), this.geometryManager.openDocument(), this.relationshipManager.openDocument(), w.FloorplanStat.instance().openPostProcessEndTime = (new Date).getTime(), this.logger.info("open floorplan - PostProcess id:" + t + ", version:" + n + ", time:" + w.FloorplanStat.instance().openPostProcessTime, !0), this._migratePave(s.version), this._isMigration  &&  (p.DocumentManager.instance().signalMigrateStatus.dispatch({

                success: !0
            }), this._isMigration = !1)
    } catch (e) {

    throw e instanceof Error  &&  log.error(`Floorplan throws '${
        e.stack
    }' when loading`, "HSCore.Load.Error"), delete this.loading, a.suppressed = !1, e
}
return delete this.loading, a.suppressed = !1, s
}))
}
dirtyMixpaintPolygons() {

    this.forEachMaterial((e => {

        e.mixpaint  &&  HSCore.Model.GussetGroup.dirtyGussetSurface(e.mixpaint)
    }))
}
clear() {

    this.destroy()
}
findRoom(e, t) {

    const o = [];
    return this.forEachRoom((e => {

        o.push(e)
    })),
o.find(e, t)
}
forEachActiveWall(e, t) {

    e  &&  this.scene.activeLayer.forEachWall((o => {

        e.call(t, o)
    }))
}
forEachWall(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachWall((o => {

            e.call(t, o)
        }))
}))
}
forEachStructure(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachStructure((o => {

            e.call(t, o)
        }))
}))
}
forEachBeam(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachBeam((o => {

            e.call(t, o)
        }))
}))
}
forEachSlab(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachFloorSlab((o => {

            e.call(t, o)
        }))
}))
}
forEachFloor(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachFloor((o => {

            e.call(t, o)
        }))
}))
}
forEachRoom(e, t) {

    e  &&  this.forEachSlab((o => {

        const i = o.getFaces(u.SlabFaceType.top);
        Object.values(i).filter((e => e instanceof HSCore.Model.Floor)).forEach((o => {

            e.call(t, o)
        }))
}))
}
forEachCeiling(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachCeiling((o => {

            e.call(t, o)
        }))
}))
}
forEachContent(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachContent((o => {

            e.call(t, o)
        }))
}))
}
forEachGroup(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachGroup((o => {

            e.call(t, o)
        }))
}))
}
forEachNgWall(e, t) {

    this.forEachWall(e, t)
}
forEachFaceContent(e, t) {

    e  &&  (this.forEachSlab((o => {

        o.forEachFace((o => {

            o.forEachContent((o => {

                o instanceof HSCore.Model.WaterJetTile  &&  e.call(t, o)
            }))
    }))
})), this.forEachWall((o => {

o.forEachFace((o => {

    o.forEachContent((o => {

        o instanceof HSCore.Model.WaterJetTile  &&  e.call(t, o)
    }))
}))
})))
}
forEachWallFace(e, t) {

    this.scene.forEachLayer((o => {

        o.forEachStructureFace((o => {

            e.call(t, o)
        }))
}))
}
forEachStructureFace(e, t) {

    this.scene.forEachLayer((o => {

        o.forEachStructureFace((o => {

            e.call(t, o)
        }))
}))
}
forEachMaterial(e, t) {

    e  &&  (this.forEachSlab((o => {

        o.forEachFace((i => {

            i.material  &&  e.call(t, i.material, o, o.getFaceType(i))
        }))
})), this.forEachWall((o => {

o.forEachFace((i => {

    i.material  &&  e.call(t, i.material, o, o.getFaceType(i))
}))
})), this.forEachOpening((o => {

o.forEachFace((i => {

    i.material  &&  e.call(t, i.material, o, o.getFaceType(i))
}))
})), this.forEachContent((o => {

if (o instanceof HSCore.Model.CustomizedModel)
for (const [, i] of o.faceMaterials) e.call(t, i, o)
})), this.forEachContent((o => {

if (o instanceof HSCore.Model.NCustomizedFeatureModel)
for (const [, i] of o.facematerialmap) e.call(t, i.material, o)
})))
}
forEachPAssembly(e, t) {

    this.forEachContent((o => {

        o instanceof HSCore.Model.PAssembly  &&  (Array.isArray(c.PAssemblyFilter.contentTypeFilter)  &&  c.PAssemblyFilter.contentTypeFilter.length > 0 ? o.contentType.isTypeOf(c.PAssemblyFilter.contentTypeFilter)  &&  e.call(t, o) : e.call(t, o))
    }))
}
forEachMolding(e, t) {

    e  &&  (this.forEachStructureFace((o => {

        o.forEachMolding((o => {

            e.call(t, o)
        }))
})), this.forEachContent((o => {

o instanceof HSCore.Model.Obstacle  &&  o.forEachMolding((o => {

    e.call(t, o)
}))
})), this.forEachPocket(e, t))
}
forEachPocket(e, t) {

    e  &&  this.forEachOpening((o => {

        const i = o.getPocket();
        i  &&  e.call(t, i)
    }))
}
forEachDIY2(e, t) {

    e  &&  this.scene.getCustomizedPms().forEach((o => {

        o.getAllChildren().forEach((o => e.call(t, o)))
    }))
}
forEachContentAndDIY2(e, t) {

    e  &&  (this.forEachContent((o => {

        e.call(t, o)
    })), this.forEachDIY2((o => {

    e.call(t, o)
})))
}
getIO() {

    return j.instance()
}
verify() {

    return this.scene instanceof d.Scene  &&  this.scene.verify()  ||  (this.scene = d.Scene.create()),
    this.skybox instanceof h.Skybox  &&  this.skybox.verify()  ||  (this.skybox = h.Skybox.create()),
    this._verifyCameras(),
    this._verifyLights(),
    !0
}
_verifyCameras() {

    const e = [];
    for (const t of Object.keys(this.cameras)) {

        const o = this.cameras[t];
        o ? o.verify()  ||  o.reset() : e.push(t)
    }
let t,
o,
i;
e.forEach((e => {

    delete this.cameras[e]
}), this),
Object.values(this.cameras).forEach((e => {

    e.type   == =  s.CameraTypeEnum.OrbitView ? t = e : e.type   == =  s.CameraTypeEnum.FirstPerson ? o = e : e.type   == =  s.CameraTypeEnum.OrthView  &&  (i = e)
})),
t  ||  (t = s.Camera.create(s.CameraTypeEnum.OrbitView), this._addCamera(t)),
o  ||  (o = s.Camera.create(s.CameraTypeEnum.FirstPerson), this._addCamera(o)),
i  ||  (i = s.Camera.create(s.CameraTypeEnum.OrthView), this._addCamera(i)),
this.__active_camera = t
}
_verifyLights() {

    this.scene.forEachLayer((e => {

        e.forEachChild((t => {

            t instanceof HSCore.Model.LightGroup ? e.removeChild(t) : t instanceof HSCore.Model.Light  &&  (t.owner  ||  e.removeChild(t))
        }))
})),
Object.values(this.lightgroups).forEach((e => {

    e.forEachMember((t => {

        t.getUniqueParent()  ||  e.removeMember(t)
    }))
}))
}
saveToJSON(e = {
}) {

const t = new Set,
o = new Set,
i = new Map,
n = new Map,
r = this.dump(e.callback, {

    saveDesign: !0,
    materialsData: i,
    productsMap: n,
    dumpedEntities: o,
    shallowSaveMeta: !0
}).filter((function (e) {

const o = e.id;
return !t.has(o)  &&  (t.add(o), !0)
})).map((t => (e.ignoreMixPaintTextureURI  &&  t.Class   == =  HSCore.Model.Material  &&  t.textureURI  &&  HSCore.Util.Url.isDataUrl(t.textureURI)  &&  (t.textureURI = ""), t))),
a = Array.from(i.values()),
s = {
};
v.StateUtil.forEachState((e => {

    e  &&  (s[e.id] = e)
}), this);
let l = [];
Object.values(s).forEach((e => {

    l = l.concat(e.dump())
}));
const c = {
};
l.forEach((e => {

    c[e.id] = e
})),
l = Object.values(c);
const d = [];
this.forEachConstraint((e => {

    const t = e.dump();
    t.length > 0  &&  d.push(t[0])
}));
const h = this.associationManager.dump(),
u = new Map;
n.forEach(((e, t) => {

    k.Logger.console.assert(e, `meta ${
        t
    } is undefined`), e  &&  u.set(e.id, {

    metadata: e
})
}));
const g = this._getAllMetadata(u, void 0, !0, I.EntityUtil.deepSaveMeta);
return this._meta = f.FloorplanMeta,
{

    meta: f.FloorplanMeta,
    data: r,
    materials: a,
    states: l,
    constraints: d,
    products: g,
    associations: h
}
}
saveToString(e = {
}) {

w.FloorplanStat.instance().dumpStartTime = (new Date).getTime();
const t = this.saveToJSON(e);
w.FloorplanStat.instance().dumpEndTime = (new Date).getTime(),
w.FloorplanStat.instance().dumpStringifyStartTime = (new Date).getTime();
const o = this.jsonToString(t, e);
return w.FloorplanStat.instance().dumpStringifyEndTime = (new Date).getTime(),
o
}
jsonToString(e, t = {
}) {

return JSON.stringify(e, (function (e, t) {

    if ("number"  ==  typeof t) return Number(t.toPrecision(15));
    switch (e) {

        case "comment":
        case "comment1":
        case "comment2":
        case "comment3":
        case "comments":
        case "comments1":
        case "comments2":
        case "comments3":
        case "_comments1":
        case "_comments2":
        case "_comments3":
        case "_des":
        return
    }
return t
}))
}
forEachConstraint(e, t) {

    e  &&  (this.forEachContent((o => {

        M.ConstraintUtil.collectConstraints.call(t, o, e)
    })), this.forEachPattern((o => {

    M.ConstraintUtil.collectConstraints.call(t, o, e)
})))
}
_getAllMetadata(e, t, o = !1, i = void 0) {

    const n = function (n) {

        I.EntityUtil.saveMetadata(n, e, t, o, i)
    },
r = e => {

    if (n(e), e.children)
    for (const t of Object.values(e.children)) r(t)
};
this.forEachContent((e => {

    r(e), e.forEachContent(n)
})),
this.forEachOpening((e => {

    n(e);
    const t = e.getPocket();
    t  &&  n(t)
})),
this.forEachGroup((e => {

    n(e), e.members.forEach((e => {

        n(e)
    }))
})),
this.forEachMolding(n);
const a = e => {

    "function"  ==  typeof e.forEachChild  &&  e.forEachChild((e => {

        a(e)
    })),
n(e)
};
return this.forEachPModel((e => a(e))),
this.forEachPattern((e => {

    n(e), e.forEachChild((e => n(e)))
})),
this.forEachFaceContent(n),
this.forEachWallFaceAssembly((e => {

    n(e), e.associatedContents.forEach((e => n(e)))
})),
Array.from(e.values()).map((e => {

    const t = o ? e.metadata : e;
    return t.toJSON ? t.toJSON(o ? {

        filter: e.filter
    } : {
}) : _.cloneDeep(t)
}))
}
forEachWallFaceAssembly(e, t) {

    e  &&  this.scene.forEachLayer((o => {

        o.forEachWallFaceAssembly((o => {

            e.call(t, o)
        }))
}))
}
forEachPModel(e, t) {

    e  &&  this.forEachContent((o => {

        o instanceof HSCore.Model.PAssembly  &&  o.forEachChild((o => {

            o instanceof HSCore.Model.PModel  &&  e.call(t, o)
        }))
}))
}
forEachPattern(e, t) {

    e  &&  this.forEachMaterial((o => {

        o.patterns  &&  Object.values(o.patterns).forEach((o => e.call(t, o)))
    }))
}
forEachContentOfType(e, t, o) {

    t  &&  this.forEachContent((i => {

        i instanceof e  &&  t.call(o, i)
    }))
}
loadEntities(e, t = new Map) {

    return n(this, void 0, void 0, (function* () {

        const o = e  &&  e.meta;
        if (!o  ||  ![f.FloorplanMeta.magic, "61cd47b78148"].includes(o.magic)) {

            const e = "Floorplan: can not recognize the design file.";
            throw log.error(e, "HSCore.Load.Error"), new Error(e)
        }
    if (this._meta = o, HSCore.Util.Version.isEarlierThan(o.version, f.FloorplanVersion.MIN)  ||  HSCore.Util.Version.isLaterThan(o.version, f.FloorplanVersion.MAX)) {

        const e = `Unsupported design file version '${
            o.version
        }', please upgrade your engine!`;
    throw log.error(e, "HSCore.Load.Error"), new Error(e)
}
e.products = e.products  ||  [], e.states = e.states  ||  [], e.constraints = e.constraints  ||  [], e.associations = e.associations  ||  [], e.materials = e.materials  ||  [];
const i = {
};
e.states.forEach((e => {

    i[e.id] = e
}));
const n = new Map;
e.constraints.forEach((e => {

    n.set(e.id, e)
}));
let a = 0;
const l = new Map;
e.materials.forEach((e => {

    const t = Number(e.id);
    a < t  &&  (a = t), l.set(e.id, e)
})), a > 0  &&  this._idGenerators[HSCore.Util.IDGeneratorType.Material].syncId(a + 1);
const c = {

    meta: o,
    version: o.version,
    customizationVersion: o.customizationVersion,
    data: {
    },
materialsData: l,
statesData: i,
constraintsData: n,
productsMap: t,
entities: {
},
materials: new Map,
states: {
},
constraints: {
},
cameras: {
},
invalidIds: [],
migrateEntitiesMap: new Map,
migrateEntityIdsMap: new Map,
wall2FaceMap: new Map,
clear() {

    this.data = {
    }, this.materialsData.clear(), this.statesData = {
}, this.constraintsData.clear(), this.productsMap.clear(), this.entities = {
}, this.materials.clear(), this.states = {
}, this.constraints = {
}, this.cameras = {
}, this.invalidIds = [], this.migrateEntitiesMap.clear(), this.migrateEntityIdsMap.clear(), this.wall2FaceMap.clear()
}
};
e.states.forEach((e => {

    m.State.loadFromDump(e, c)
})), e.constraints.forEach((e => {

y.Constraint.loadFromDump(e, c)
})), 0   == =  Array.from(t.keys()).length  &&  e.products.forEach((e => {

const o = HSCatalog.Meta.load(e),
i = e.id  ||  e.seekId;
i  &&  t.set(i, o)
}));
const d = HSCore.Material.Manager.instance();
for (const e of t.values()) d.setMetaData(e);
const h = [];
let u, g = 0;
const _ = HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgFloorplan),
C = HSConstants.ClassLNameToSName.get(HSConstants.ModelClass.NgCamera);
if (e.data.forEach((e => {

    c.data[e.id] = e;
    const t = Number(e.id);
    switch (!Number.isNaN(t)  &&  g < t  &&  (g = t), e.l  ||  e.Class) {

        case _:
        case HSConstants.ModelClass.NgFloorplan:
        k.Logger.console.assert(!u, "should be only 1 Floorplan entity"), u = e;
        break;
        case C:
        case HSConstants.ModelClass.NgCamera:
        h.push(e)
    }
})), this._idGenerators[HSCore.Util.IDGeneratorType.Entity].syncId(g + 1), HSCore.Util.Version.isEarlierThan(o.version, "0.28")  &&  this._idGenerators[HSCore.Util.IDGeneratorType.Pave].syncId(g + 1), h.length > 0) {

this.cameras = {
};
for (let e = 0; e < h.length; ++e) {

    const t = h[e],
    o = r.Entity.loadFromDump(t, c);
    o  &&  (o.type   == =  s.CameraTypeEnum.OrbitView ? (this.__active_camera = o, this._addCamera(o)) : this._addCamera(o), c.cameras[o.id] = o)
}
} else this.initCameras(!0);
if (HSCore.Util.Version.isEarlierThan(c.version, "1.0")) {

    this.isV2Design = !0;
    try {

        const t = yield H.Migration.migrate(e, c, this);
        if (t) {

            c.migrateEntitiesMap = t.migrateEntitiesMap, c.migrateEntityIdsMap = t.migrateEntityIdsMap, c.wall2FaceMap = t.wall2FaceMap, c.migrateWallFaceChangedMap = t.migrateWallFaceChangedMap, c.migrateFaceMapping = t.migrateFaceMapping, c.migrateMustUpdateFace = t.migrateMustUpdateFace, c.migrateSkipMixpaint = t.migrateSkipMixpaint;
            for (const [e, t] of c.migrateEntitiesMap) this._migrateEntityIdsMap.set(t.id, e)
        }
    this._meta = f.FloorplanMeta, this._isMigration = !0
} catch (e) {

p.DocumentManager.instance().signalMigrateStatus.dispatch({

    success: !1,
    error: e
});
const t = e  ||  {
};
throw t.isUpgradeMigrateError = !0, t
}
}
return this.load(u, c), HSCore.Util.Version.isEarlierThan(c.version, "1.0")  &&  this._postMigrate(c), this.scene.postLoad(c), c
}))
}
_postMigrate(e) {

    k.Logger.console.time("post migrate");
    const t = e.migrateFaceMapping;
    t.forEach(((t, o) => {

        t[0].migrateLoad(e.data[o], e);
        const i = [];
        t[0].forEachChild((e => {

            e instanceof HSCore.Model.WallMolding  &&  i.push(e)
        })), t.slice(1).forEach((e => {

        R.TgWallUtil.cloneMaterial(e, t[0].material), i.forEach((t => {

            const o = t.clone();
            HSCore.Util.Molding.copyMoldingAttribute(o, t), o.assignTo(e), e.addMolding(o)
        }))
}))
}));
const o = new Map;
t.forEach(((e, t) => {

    var i;
    const n = null   == =  (i = e[0].material)  ||  void 0   == =  i ? void 0 : i.mixpaint;
    n  &&  (o.has(n) ? o.get(n).push(t) : o.set(n, [t]))
})),
o.forEach(((o, i) => {

    if (o.some((t => e.migrateWallFaceChangedMap.get(t)))) U.MigrateMixpaint.updateMigrationFaceGroup(o, i, t);
    else if (B.FaceGroupUtil.isFaceGroupMixpaint(i)) {

        const t = i.faceGroup,
        o = {
        },
    n = t.getFaceIds().map((i => {

        let n = i;
        return e.migrateEntitiesMap  &&  e.migrateEntitiesMap.get(i)  &&  (n = e.migrateEntitiesMap.get(i).id), o[n] = t.faceGroupBoundMap[i], n
    }));
i.faceGroup.faceGroupId = n.join(";"), i.faceGroup.faceGroupBoundMap = o
}
})),
e.migrateMustUpdateFace.forEach((e => HSCore.Util.Paints.updateFaceMixpaint(e))),
k.Logger.console.timeEnd("post migrate")
}
_migrateLayers(e, t) {

    HSCore.Util.Version.isEarlierThan(t.version, "0.2")  &&  (this.scene.forEachLayer((e => {

        const t = Object.values(e.slabs);
        e.setFloorSlabs(t)
    })), this.scene.forEachLayer((e => {

    const t = HSCore.Util.Layer.getUnderLayer(e);
    if (t) {

        const o = Object.values(e.floorSlabs);
        t.setCeilingSlabs(o)
    }
})))
}
_migrateCeiling(e, t) {

    if (HSCore.Util.Version.isEarlierThan(t.version, "0.3")) {

        const e = e => {

            if (!e  ||  e instanceof HSCore.Model.Ceiling) return;
            const t = e.getUniqueParent();
            if (!t) return;
            const o = HSCore.Model.Ceiling.create(e.innerLoops, e.outerLoop, e.material),
            i = HSCore.Model.SlabFaceType.bottom;
            t.addFace(i, o),
            t.removeFace(i, e)
        };
    this.forEachFloor((t => {

        const o = HSCore.Util.Floor.getFloorCeiling(t);
        e(o)
    }))
}
}
_migrateMaterial(e, t) {

    HSCore.Util.Version.isEarlierThan(t.version, "0.4")  &&  this.forEachMaterial((e => {

        HSCore.Util.PaintMaterial.migrateMaterial(e)
    }));
const o = new Set;
this.forEachMaterial((e => {

    e.paintData  &&  e.paintData.mixpaint ? e = HSCore.Util.PaintMaterial.migrateMaterialWithMixPaintEntity(e) : e.mixpaint  &&  HSCore.Util.PaintMaterial.fixMaterialWithSamePatternIssue(e, o)
})),
this.forEachMaterial((e => {

    HSCore.Util.PaintMaterial.migrateSeamMaterial(e)
}))
}
_migrateMaterialUniquePolygon() {

    const e = new Set;
    this.forEachWall((t => t.forEachFace((t => e.add(t))))),
    this.forEachSlab((t => t.forEachFace((t => e.add(t))))),
    this.forEachContent((t => t instanceof HSCore.Model.CustomizedModel  &&  e.add(t))),
    e.forEach((e => e.refreshMaterialUniquePolygon()))
}
_migratePave2To3(e) {

    D.MixPaint.getUpdater().postUpdateFloorplan(this, e)
}
_migratePave(e) {

    L.Version.isEarlierThan(e, "0.19")  &&  this._migrateMaterialUniquePolygon(),
    L.Version.isEarlierThan(e, "0.28")  &&  this._migratePave2To3(e),
    L.Version.isEarlierThan(e, "0.31")  &&  L.Version.isLaterThan(e, "0.27")  &&  this._migrateMaterialUniquePolygon()
}
_migrateCornerWindow() {

    this.forEachContentOfType(HSCore.Model.CornerWindow, (e => {

        try {

            e.partsInfo  &&  0  ! ==   Object.values(e.partsInfo).length  ||  e.buildPartsInfo()
        } catch (t) {

        t instanceof Error  &&  log.error(`Floorplan throws '${
            t.stack
        }' when migrating ${
        e.tag
    }`, "HSCore.Load.Error")
}
}))
}
_cleanupInvalidContents(e) {

    e.invalidIds.forEach((t => {

        k.Logger.console.assert(!1, `Remove ${
            t
        } from entities since it is invalid`), e.entities[t] = null, delete e.entities[t]
})),
e.invalidIds.length = 0
}
getRoomsInFloorplan() {

    const e = [];
    return this.forEachRoom((t => {

        t instanceof HSCore.Model.Floor  &&  e.push(t)
    })),
e
}
getEntityById(e) {

    return this.scene  &&  this.scene.id   == =  e ? this.scene : this.entityList[e]
}
addEntity(e) {

    e  &&  (this.entityList[e.id] = e)
}
removeEntity(e) {

    e  &&  delete this.entityList[e.id]
}
canEdit() {

    return this.isFlagOff(HSCore.Model.EntityFlagEnum.freezed)
}
load(e, t = {
}) {

this.getIO().load(this, e, t)
}
dump(e, t = {
}) {

return this.getIO().dump(this, e, !0, t)
}
dirty() {

    k.Logger.console.error("stop to use this function!")
}
loadEntity(e, t) {

    return k.Logger.console.error("use Entity.loadFromDump instead!"),
    r.Entity.loadFromDump(e, t)
}
addSnapshot(e, t = !1) {

    t ? this._snapshots.unshift(e) : this._snapshots.push(e)
}
removeSnapshot(e) {

    for (const t of this._snapshots) t.id   == =  e  &&  this._snapshots.xRemove(t)
}
getMeta() {

    return this._meta  ||  f.FloorplanMeta
}
getLayerInfo(e) {

    let t = this._tgLayerInfo.get(e.id);
    return t  ||  (t = new F.TgLayerInfo(e), this._tgLayerInfo.set(e.ID, t)),
    t
}
dirtyLayerInfo(e) {

    this._tgLayerInfo.delete(e.id)
}
set isV2Design(e) {

    this._isV2Design = e
}
get isV2Design() {

    return this._isV2Design
}
get doorIdsMap() {

    return this._migrateEntityIdsMap
}
get migrateEntityIdsMap() {

    return this._migrateEntityIdsMap
}
}
i([(0, T.EntityField)({

        get() {

            return this.__active_camera
        }
})], z.prototype, "active_camera", void 0),
i([(0, T.EntityField)()], z.prototype, "lightgroups", void 0),
i([(0, T.EntityField)()], z.prototype, "skybox", void 0),
i([(0, T.EntityField)()], z.prototype, "displayLengthUnit", void 0),
i([(0, T.EntityField)()], z.prototype, "displayLengthPrecisionDigits", void 0),
i([(0, T.EntityField)()], z.prototype, "displayAreaUnit", void 0),
i([(0, T.EntityField)()], z.prototype, "displayAreaPrecisionDigits", void 0),
i([(0, T.EntityField)()], z.prototype, "isWallFreezed", void 0),
i([(0, T.EntityField)()], z.prototype, "displayAreaType", void 0),
i([(0, T.EntityField)()], z.prototype, "environmentColor", void 0),
t.Floorplan = z,
r.Entity.registerClass(HSConstants.ModelClass.NgFloorplan, z)
}
