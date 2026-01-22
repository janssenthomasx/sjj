/**
 * Module: CustomizedModel
 * Original ID: 43113
 * Exports: CustomizedModel_IO, CustomizedModel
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
t.CustomizedModel_IO = t.CustomizedModel = void 0;
const r = o(20551),
a = o(14502),
s = o(24567),
l = o(62786),
c = o(39078),
d = o(64144),
h = o(8013),
u = o(55995),
g = o(97842),
p = o(14269),
f = o(27705),
m = o(32441),
y = o(41861),
C = new THREE.Vector3(0, 0, 1);
class S extends r.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = e;
    e.metadata.webCADDocument  &&  n._webCADDocument  &&  (e.metadata.webCADDocument = P.stringifyWebCADDocument(n._webCADDocument));
    let r = super.dump(e, void 0, o, i);
    const a = r[0];
    a.draggable = n.draggable,
    a.pamatricPath = n._pamatricPath,
    a.apiVersion = n._apiVersion,
    a.faceMaterials = {
    };
for (const [s, l] of n._faceMaterials) e.isValidFace(s)  &&  (a.faceMaterials[s] = l.id, r = r.concat(l.dump(t, o, i)));
a.hostPolygon = [],
n._hostPolygon  &&  (a.hostPolygon = n._hostPolygon.slice());
const s = new Map;
for (const [e, t] of n._matMap) HSCore.Material.MaterialData.dumpMaterialData(t, i),
s.set(e, t.id);
return a.matMap = s,
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.isPreloading  &&  i.webCADDocumentPromise ? i.webCADDocumentPromise.then((function () {

    i.webCADDocument = e._migrateJSONForUnitChange(i.webCADDocument)
})) : i.webCADDocument  &&  (i.webCADDocument = e._migrateJSONForUnitChange(i.webCADDocument)),
null  !=  t.draggable  &&  (i.draggable = t.draggable),
i._pamatricPath = t.pamatricPath,
i._apiVersion = t.apiVersion  ||  0;
const n = new Map;
if (t.faceMaterials)
for (const e of Object.keys(t.faceMaterials)) {

    const i = s.Entity.loadFromDumpById(t.faceMaterials[e], o);
    i  &&  n.set(e, i)
}
if (i._faceMaterials = n, Array.from(i._faceMaterials.keys()).forEach((t => e._addFaceMaterialListener(t))), i._hostPolygon = t.hostPolygon  ||  [], t.host) {

    const e = o.data  &&  o.data[t.host];
    if (e  &&  e.Class  ==  HSConstants.ModelClass.NgFace  &&  e.parents  &&  e.parents.length > 0) {

        const i = o.data  &&  o.data[e.parents[0]];
        i  &&  i.Class  ==  HSConstants.ModelClass.NgWall  &&  (t.host = e.parents[0])
    }
}
if (i._webCADDocument  ||  i.webCADDocumentPromise  ||  e instanceof HSCore.Model.CustomizedFeatureModel  ||  log.error(`${
    e.tag
}: failed to load DIY content.`, "HSCore.Load.Error"), t.matMap) {

const e = new Map,
n = function (e) {

    const t = new Map;
    return e  &&  e.forEach((e => {

        t.set(e[0], e[1])
    })),
t
},
r = Array.isArray(t.matMap) ? n(t.matMap) : t.matMap;
for (const [t, i] of r) {

    let n;
    HSCore.Util.Version.isEarlierThan(o.version, "0.14") ? (i.useColor  &&  (i.colorMode = HSCore.Material.ColorModeEnum.color, i.useColor = void 0), n = HSCore.Material.MaterialData.create(i)) : n = HSCore.Material.MaterialData.loadFromDumpById(i, o),
    y.Logger.console.assert(n, `failed to load MaterialData for key ${
        t
    }.`),
n  &&  e.set(t, n)
}
i._matMap = e
} else {

const t = new Map;
e.faceIds.forEach((o => {

    e.hasFaceMaterial(o)  ||  t.set(o, e.getNormalFaceMaterialData(o))
})),
i._matMap = t
}
}
postLoad(e, t = {
}) {

super.postLoad(e, t);
const o = e;
o._webCADDocument  &&  HSCore.Util.Version.isEarlierThan(t.version, "0.13")  &&  o.migrateMixPaintBackground(),
o._webCADDocument  &&  HSCore.Util.Version.isEarlierThan(t.version, "0.14")  &&  o.migrateMixpaintRCP();
try {

    HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(e)
} catch (t) {

t instanceof Error  &&  log.error(`Floorplan throws '${
    t.stack
}' when migrating ${
e.tag
}`, "HSCore.Load.Error")
}
}
}
t.CustomizedModel_IO = S;
class P extends r.Content {

    constructor(e = "", t = void 0) {

        super(e, t),
        this._faceMaterials = new Map,
        this.topProjection = void 0,
        this.bottomProjection = void 0,
        this.frontProjection = void 0,
        this.lightBandTopProjection = void 0,
        this.lightBandBottomProjection = void 0,
        this.lightBandFrontProjection = void 0,
        this.moldings = void 0,
        this._graphicsData = void 0,
        this._graphicsDataPromise = void 0,
        this.draggable = !0,
        this.topOffset = 0,
        this._hostPolygon = [],
        this._matMap = new Map,
        this.signalWebCADDocChanged = new u.Signal(this),
        this._materialManager = void 0
    }
get contentType() {

    return this.metadata ? this.metadata.contentType  ||  y.Logger.console.assert(!1, `${
        this.tag
    }: undefined contentType!`) : y.Logger.console.assert(!1, `${
    this.tag
}: undefined metadata!`),
this.metadata  &&  this.metadata.contentType  ||  new HSCatalog.ContentType("")
}
set contentType(e) {

    this._createNewMetadata(),
    this.metadata.contentType = e
}
get materialManager() {

    return this._materialManager  ||  (this._materialManager = new HSCore.Util.ParametricDIYMaterial.MaterialManager, this._materialManager.updateMaterialData(this)),
    this._materialManager
}
_setHost(e) {

    if (HSCore.Util.Content.isCeiling(this)  &&  !(e  &&  e instanceof p.Ceiling)) {

        const t = this.getUniqueParent(),
        o = HSCore.Util.Content.getCeilingContentIn(this, t);
        o  &&  (e = o)
    }
super._setHost(e)
}
_getWebCADDocument() {

    return !this._webCADDocument  &&  this.metadata  &&  this.metadata.webCADDocument  &&  (this._webCADDocument = P.parseWebCADDocument(this.metadata.webCADDocument)),
    this._webCADDocument
}
_setWebCADDocument(e) {

    this._webCADDocument = P.parseWebCADDocument(e),
    this.clearProjections(),
    this.moldings = void 0,
    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    this.dirty()
}
setWebCADDocumentQuietly(e) {

    this._int_webCADDocument_Quietly = e
}
_setWebCADDocument_Quietly(e) {

    this._webCADDocument = e,
    this.clearProjections()
}
get sizeRangeType() {

    return this.metadata  &&  this.metadata.sizeRangeType
}
get matMap() {

    return this._matMap
}
clearProjections() {

    this.topProjectionNeedUpdate = !0,
    this.bottomProjection = void 0,
    this.frontProjection = void 0,
    this.lightBandTopProjection = void 0,
    this.lightBandBottomProjection = void 0,
    this.lightBandFrontProjection = void 0
}
isFaceSupportPaintMaterial(e) {

    if (this.contentType  &&  this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return !1;
    const t = this._getFaceGraphicData(e);
    if (!t) return !1;
    if (!t.facePaths  ||  t.facePaths.length < 1) return !1;
    if (t.smoothMeshKeys) return !1;
    const o = t.sketchModelData.type  &&  t.sketchModelData.type.toUpperCase();
    return !!["FACE",
        "GROUPFACE",
        "LIGHTSLOT"].includes(o)
}
isValidFace(e) {

    return !!this._getFaceGraphicData(e)
}
get faceIds() {

    const e = this.getGraphicsData();
    return e  &&  e.faces  &&  e.faces.size ? Array.from(e.faces.keys()) : []
}
get faceMaterials() {

    return new Map(this._faceMaterials)
}
hasFaceMaterial(e) {

    return this._faceMaterials.has(e)
}
createFaceMaterial(e) {

    if (this.hasFaceMaterial(e)) return void y.Logger.console.assert(!1, "faceId with material cannot be used");
    const t = HSCore.Material.Material.create(this.getNormalFaceMaterialData(e));
    return HSCore.Util.PaintMaterial.migrateSeamMaterial(t),
    t
}
getNormalFaceMaterialData(e) {

    if (this.hasFaceMaterial(e)) return void y.Logger.console.assert(!1, "faceId with material cannot be used");
    const t = this._getFaceGraphicData(e);
    let o = this._matMap.get(e);
    return o  ||  (o = (e => {

        if (e  &&  e.customData  &&  e.customData.fpMaterialData  &&  e.customData.fpMaterialData.seekId  ! ==   HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId) return HSCore.Material.MaterialData.create(e.customData.fpMaterialData)
    })(t), o ? (this._matMap.set(e, o), o) : this.getDefaultMaterialData())
}
getFaceMaterial(e) {

    return this._faceMaterials.get(e)
}
removeFaceMaterial(e) {

    this.hasFaceMaterial(e)  &&  (this._removeFaceMaterialListener(e), this._faceMaterials.delete(e), this.dirtyFaceMaterial([e]))
}
setFaceMaterial(e, t, o) {

    o  ||  c.MaterialUtil.isMixPaintMaterial(t) ? (this._removeFaceMaterialListener(e), this._faceMaterials.set(e, t), t.dirtyGussetSurface(), this._addFaceMaterialListener(e), this.dirtyFaceMaterial([e])) : y.Logger.console.warn("缺失mixpaint, 错误调用")
}
_addFaceMaterialListener(e) {

    const t = this._faceMaterials.get(e);
    t  &&  t.signalDirty.listen(this._onFaceMaterialDirty, this)
}
_removeFaceMaterialListener(e) {

    const t = this._faceMaterials.get(e);
    t  &&  t.signalDirty.unlisten(this._onFaceMaterialDirty, this)
}
_onFaceMaterialDirty(e) {

    const t = [];
    this._faceMaterials.forEach(((o, i) => {

        e.target   == =  o  &&  t.push(i)
    })),
t.length  &&  this.dirtyFaceMaterial(t)
}
onFaceMaterialChanged(e) {

}
refreshFaceMaterial(e, t = {
}) {

const o = [],
i = this.faceIds;
Array.from(this._faceMaterials.keys()).forEach((e => {

    i.includes(e)  ||  (this._removeFaceMaterialListener(e), this._faceMaterials.delete(e), o.push(e))
}));
const n = e  ||  i;
Array.from(this._faceMaterials.keys()).forEach((e => {

    n.includes(e)  &&  (l.PaintsUtil.updateEntityFacePaint(this, e, t), o.push(e))
})),
this.dirtyFaceMaterial(o)
}
setFaceMaterialData(e, t) {

    const o = this._faceMaterials.get(e);
    if (o) return o.set(t),
    void this.dirtyFaceMaterial([e]);
    const i = new Map;
    i.set(e, t),
    this.setMaterialData(i)
}
dirtyFaceMaterial(e, t = !0, o = !0) {

    let i = e  &&  e.slice();
    this.dirtyMaterial({

        faceIds: i,
        keepData: o
    }),
t  &&  Object.values(this.children).forEach((e => {

    if (!i) return void e.dirtyMaterial();
    let t;
    if (e instanceof HSCore.Model.CustomizedModelLightSlot ? t = e.lightSlotId : e instanceof HSCore.Model.CustomizedModelMolding  &&  (t = this._getMoldingId(e)), t) {

        const o = i.filter((e => {

            const o = e.split("/"),
            i = o[o.length - 2];
            return i  &&  t  &&  i.includes(t)
        }));
    o.length  &&  (e.dirtyMaterial({

        faceIds: o
    }), i = i.filter((e => !o.includes(e))))
}
})),
this.onFaceMaterialChanged(i),
this.signalMaterialChanged.dispatch({

    faceIds: i
})
}
isMoldingFace(e) {

    return Object.values(this.children).some((t => t instanceof HSCore.Model.CustomizedModelMolding  &&  e.includes(this._getMoldingId(t))))
}
_getMoldingId(e) {

    let t = e.moldingId;
    const o = /molding<(\S+)>/i.exec(t);
    return o  &&  o.length  >=  2  &&  (t = o[1]),
    t
}
_getFaceGraphicData(e) {

    const t = this.getGraphicsData().faces;
    if (t)
    for (const [o, i] of t)
    if (o   == =  e) return i
}
getFacePaths(e, t) {

    return (t = t  ||  this._getFaceGraphicData(e))  &&  t.facePaths ? t.facePaths : []
}
getFaceProjectionPlane(e, t) {

    if (!(t = t  ||  this._getFaceGraphicData(e))) return;
    const {

        faceXRay: o,
        faceNormal: i,
        facePaths: n
    } = t;
if (o  &&  i  &&  n[0]  &&  n[0][0]) {

    const e = n[0][0],
    t = new THREE.Plane;
    return t.setFromNormalAndCoplanarPoint(new THREE.Vector3(i.x, i.y, i.z), new THREE.Vector3(e.x, e.y, e.z)),
    t.xRay = new THREE.Vector3(o.x, o.y, o.z),
    t
}
}
getFacePlaneProject(e, t) {

    const o = this.getFaceProjectionPlane(e, t);
    if (!o) return;
    const i = WebCADModelAPI.export2DProjection(this.webCADDocument, o);
    return i  &&  (i.surfaceArea = WebCADModelAPI.getSurffaceArea(this.webCADDocument, [o]), i.contours = this._calcProjectionContours(i)),
    i
}
static getDefaultSizeRange(e) {

    let t = P.SizeRangeTypeEnum.low;
    return "string"  ==  typeof e ? e  ! ==   HSCatalog.ContentTypeEnum.CustomizedFeaturewall  &&  e  ! ==   HSCatalog.ContentTypeEnum.CustomizedCeiling  &&  e  ! ==   HSCatalog.ContentTypeEnum.CustomizedPlatform  ||  (t = P.SizeRangeTypeEnum.middle) : e  &&  e.isTypeOf  &&  (e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPlatform))  &&  (t = P.SizeRangeTypeEnum.middle),
    t
}
static parseWebCADDocument(e) {

    if ("string"  !=  typeof e) return e;
    const t = JSON.parse(e);
    return !0   == =  t.circularReference  &&  HSCore.Util.JSONRetrocycle(t),
    t
}
static stringifyWebCADDocument(e) {

    if (!e) return;
    if ("string"  ==  typeof e) return e;
    let t;
    try {

        delete e.cachedID,
        t = JSON.stringify(e, ((e, t) => t  &&  t.toFixed ? Number(t.toFixed(6)) : t))
    } catch (o) {

    assert(!1, "The web CAD document might have circular references.", "HSCore.Model.Error"),
    e.circularReference = !0,
    t = JSON.stringify(HSCore.Util.JSONDecycle(e))
}
return t
}
initByMeta(e, t = void 0, o = !1) {

    if (super.initByMeta(e, t, o), this.metadata = e.clone(), (e = this.metadata).webCADDocument) {

        const t = P.parseWebCADDocument(e.webCADDocument);
        delete t.cachedID,
        t.customData  &&  void 0  ! ==   t.customData.topOffset  &&  (this.topOffset = t.customData.topOffset),
        this.webCADDocument = t
    } else if (e.customizedProductUrl) this.webCADDocument = WebCADModelAPI.createPreloadBoxDocument(this.XLength, this.YLength, this.ZLength),
this.isPreloading = !0,
NWTK  &&  (this.webCADDocumentPromise = NWTK.ajax.get(e.customizedProductUrl, {

    dataType: "json"
}).then((e => {

this.webCADDocument = P.stringifyWebCADDocument(e.model3d), this.webCADDocument  &&  delete this.webCADDocument.cachedID, this.webCADDocument  &&  this.webCADDocument.customData  &&  void 0  ! ==   this.webCADDocument.customData.topOffset  &&  (this.topOffset = this.webCADDocument.customData.topOffset), this.signalWebCADDocChanged.dispatch(), this.isPreloading = !1
})));
else if (e.parameters) {

    if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)) {

        const e = !1;
        this.updateSmartCustomizedCeiling(e)
    }
} else if (this.metadata.userFreeData  &&  this.metadata.userFreeData.model3d) {

this.metadata.webCADDocument = this.metadata.userFreeData.model3d;
const e = P.parseWebCADDocument(this.metadata.userFreeData.model3d);
e  &&  e.customData  &&  void 0  ! ==   e.customData.topOffset  &&  (this.topOffset = e.customData.topOffset),
this.webCADDocument = e,
delete this.metadata.userFreeData.model3d
}
this.metadata.contentType  &&  this.metadata.contentType.getTypeString  &&  this.metadata.contentType.getTypeString().includes("unknown")  &&  (this.metadata.contentType = new HSCatalog.ContentType(`${
    HSCatalog.ContentTypeEnum.CustomizedContent
}/${
HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel
}`)),
this.initialXLength = this.__XLength,
this.initialYLength = this.__YLength,
this.initialZLength = this.__ZLength,
null  !=  e.draggable  &&  (this.draggable = e.draggable),
null  ==  this._apiVersion  &&  (this._apiVersion = WebCADModelAPI.Version),
this.metadata.sizeRangeType = e.sizeRangeType  ||  P.getDefaultSizeRange(this.contentType),
o  ||  this.refreshFaceMaterial()
}
getMetadataFilterKeys() {

    return null
}
getIO() {

    return S.instance()
}
_postMigrationAfterLoad(e) {

    this.webCADDocument = this._migrateJSONForUnitChange(this.webCADDocument)
}
_migrateJSONForUnitChange(e) {

    const t = this.getLocalToWorldTransform(100),
    o = {

        worldToLocalTransform: (new THREE.Matrix4).getInverse(t)
    };
return WebCADModelAPI.migrateJSON(e, o)
}
onFieldChanged(e, t, o) {

    if ("z"  ! ==   e  ||  HSCore.Util.Math.nearlyEquals(t, o)) "topView"   == =  e  ||  "modelTexture"   == =  e ? assert.error("should not change the '" + e + "' in the instance of " + this.Class, "HSCore.Verify.Error") : "flip"   == =  e ? t  !=  o  &&  this._flipModel() : "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  ||  this.dirtyGussetSurface();
    else {

        this.clearProjections();
        const e = this.getHost();
        e instanceof HSCore.Model.Ceiling  &&  HSCore.Util.Room.autoFitCornicesInRoom(e)
    }
this.dirtyChildModels(!1),
super.onFieldChanged(e, t, o)
}
moveAttachedContents(e, t) {

    const o = this[e] - t;
    if (HSCore.Util.Math.isZero(o)) return;
    const i = HSCore.Doc.getDocManager().activeDocument,
    n = i.scene.activeLayer ? i.scene.activeLayer.height : i.global_wall_height3d;
    this.forEachContent((t => {

        const i = t["__" + e];
        i instanceof HSCore.State.State ? i.value  +=  o : t["__" + e]  +=  o, t.contentType  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  "z"   == =  e  &&  t["__" + e]  >=  n  &&  (t["__" + e] = n - .001), t.dirtyPosition()
    }))
}
dirtyChildModels(e = !1) {

    Object.values(this.children).forEach((t => {

        (t instanceof HSCore.Model.CustomizedModelMolding  ||  t instanceof HSCore.Model.CustomizedModelLightSlot  ||  t instanceof HSCore.Model.CustomizedModelLightBand)  &&  (e ? t.dirtyGeometry() : t.dirty())
    }))
}
getChildrenByClass(e) {

    return Object.values(this.children).filter((t => t instanceof e))
}
getChildByWebDocId(e) {

    let t;
    const o = Object.values(this.children);
    for (let i = 0; i < o.length; ++i) {

        const n = o[i];
        if (n instanceof HSCore.Model.CustomizedModelMolding  &&  n.moldingId   == =  e  ||  n instanceof HSCore.Model.CustomizedModelLightSlot  &&  n.lightSlotId   == =  e  ||  n instanceof HSCore.Model.CustomizedModelLightBand  &&  n.lightBandId   == =  e) {

            t = n;
            break
        }
}
return t
}
getMoldingEntityById(e) {

    const t = this.getChildrenByClass(HSCore.Model.CustomizedModelMolding).filter((t => t.moldingId   == =  e));
    return t.length > 0 ? t[0] : void 0
}
getMoldingEntities() {

    return Object.values(this.children).filter((e => e instanceof HSCore.Model.CustomizedModelMolding))
}
getLightSlotEntities() {

    return Object.values(this.children).filter((e => e instanceof HSCore.Model.CustomizedModelLightSlot))
}
getLightBandEntities() {

    return Object.values(this.children).filter((e => e instanceof HSCore.Model.CustomizedModelLightBand))
}
addMoldingEntity(e) {

    e  &&  e.applyToCustomizedModel(this)  &&  (this.getMoldingEntityById(e.moldingId)  ||  (this.addChild(e), this.clearProjections()), WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.moldingId))
}
removeMoldingEntity(e) {

    e  &&  (this._webCADDocument = WebCADModelAPI.removeChildDocument(this.webCADDocument, e.moldingId), this.getMoldingEntityById(e.moldingId)  &&  (this.removeChild(e), this.clearProjections()), WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.moldingId))
}
getLightSlotEntityById(e) {

    const t = this.getChildrenByClass(HSCore.Model.CustomizedModelLightSlot).filter((t => t.lightSlotId   == =  e));
    return t.length > 0 ? t[0] : void 0
}
addLightSlotEntity(e) {

    e  &&  e.applyToCustomizedModel(this)  &&  (this.getLightSlotEntityById(e.lightSlotId)  ||  (this.addChild(e), this.clearProjections()), WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.lightSlotId, !0))
}
removeLightSlotEntity(e) {

    if (!e) return;
    const t = WebCADModelAPI.getAffectedChildIds(this.webCADDocument, e.lightSlotId);
    this._webCADDocument = WebCADModelAPI.removeChildDocument(this.webCADDocument, e.lightSlotId),
    this.getLightSlotEntityById(e.lightSlotId)  &&  (this.removeChild(e), this.clearProjections());
    const o = this.getMoldingEntities();
    t.forEach((e => {

        o.forEach((t => {

            t  &&  t.moldingId   == =  e  &&  (this.removeChild(t), this.clearProjections())
        }))
}));
const i = this.getLightBandEntities();
t.forEach((e => {

    i.forEach((t => {

        t  &&  t.lightBandId   == =  e  &&  this.removeChild(t)
    }))
})),
WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.lightSlotId, !0)
}
getLightBandEntityById(e) {

    const t = this.getChildrenByClass(HSCore.Model.CustomizedModelLightBand).filter((t => t.lightBandId   == =  e));
    return t.length > 0 ? t[0] : void 0
}
addLightBandEntity(e) {

    e  &&  e.applyToCustomizedModel(this)  &&  (this.getLightBandEntityById(e.lightBandId)  ||  (this.addChild(e), this.clearProjections()), WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.lightBandId))
}
removeLightBandEntity(e) {

    e  &&  (this._webCADDocument = WebCADModelAPI.removeChildDocument(this.webCADDocument, e.lightBandId), this.getLightBandEntityById(e.lightBandId)  &&  (this.removeChild(e), this.clearProjections()), WebCADModelAPI.updateGraphicsDataByChild(this.webCADDocument, this._graphicsData, e.lightBandId))
}
getModelObjStr() {

    return WebCADModelAPI.exportObj(this.webCADDocument, !0)
}
canAddContent(e) {

    return e instanceof r.Content
}
setFlagOn(e, t) {

    e  ! ==   HSCore.Model.EntityFlagEnum.selected  &&  this.forEachChild((function (o) {

        o.setFlagOn(e, t)
    })),
super.setFlagOn(e, t)
}
setFlagOff(e, t) {

    e  ! ==   HSCore.Model.EntityFlagEnum.selected  &&  this.forEachChild((function (o) {

        o.setFlagOff(e, t)
    })),
super.setFlagOff(e, t)
}
assignTo(e) {

    if (HSCore.Util.Content.isCeiling(this)  &&  !(e  &&  e instanceof p.Ceiling)) {

        const t = this.getUniqueParent(),
        o = HSCore.Util.Content.getCeilingContentIn(this, t);
        o  &&  (e = o)
    }
super.assignTo(e)
}
getGraphicsData() {

    return this._graphicsData  ||  (this._graphicsData = this._loadGraphicsData(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot))),
    this._graphicsData
}
getGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        if (this._graphicsData) return this._graphicsData;
        this._graphicsDataPromise  ||  (this._graphicsDataPromise = this._loadGraphicsDataAsync(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)));
        const e = this._graphicsDataPromise,
        t = yield e;
        return this._graphicsDataPromise   == =  e  &&  (this._graphicsData = t, this._graphicsDataPromise = void 0), this._graphicsData ? this._graphicsData : t
    }))
}
getHighResolutionGraphicsDataAsync() {

    return n(this, void 0, void 0, (function* () {

        return this._loadGraphicsDataAsync(!this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot), !0)
    }))
}
_dealGraphicsDatas(e) {

    const t = {
    };
return t.faces = new Map,
t.edges = new Map,
t.contents = new Map,
e  &&  e.faces  &&  e.faces.forEach((e => {

    t.faces.set(e.meshKey, e)
})),
e  &&  e.edges  &&  e.edges.forEach((e => {

    t.edges.set(e.meshKey, e)
})),
e  &&  e.updatedFaces  &&  (t.updatedFaces = new Map, e.updatedFaces.forEach((e => {

    t.updatedFaces.set(e.meshKey, e)
}))),
e  &&  e.updatedEdges  &&  (t.updatedEdges = new Map, e.updatedEdges.forEach((e => {

    t.updatedEdges.set(e.meshKey, e)
}))),
e  &&  e.removedGroupDocIds  &&  (t.removedGroupDocIds = e.removedGroupDocIds),
e  &&  e.contents  &&  e.contents.forEach((e => {

    const o = Object.assign({
    }, e.data);
if (o.Class = HSConstants.ModelClass.NgContent, o.children = [], o.transformArray) {

    const e = new THREE.Matrix4;
    e.fromArray(o.transformArray);
    const t = new THREE.Vector3,
    i = new THREE.Quaternion,
    n = new THREE.Vector3;
    e.decompose(t, i, n), o.x = t.x, o.y = t.y, o.z = t.z, o.XScale = n.x < 0 ? -n.x : n.x, o.YScale = n.z, o.ZScale = n.y, o.flip = n.x < 0, o.z  -=  o.ZScale * o.ZLength / 2;
    const r = new THREE.Quaternion;
    r.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2), r.multiply(i);
    const a = new THREE.Euler;
    a.setFromQuaternion(r, "YZX"), o.XRotation = -THREE.Math.radToDeg(a.x), o.YRotation = THREE.Math.radToDeg(a.z), o.ZRotation = -THREE.Math.radToDeg(a.y)
}
const i = s.Entity.loadFromDump(o, {
});
i  &&  (i.customizedParent = this), t.contents.set(i.id, i)
})),
t
}
_loadGraphicsDataAsync(e, t) {

    return n(this, void 0, void 0, (function* () {

        let o = {
        },
    i = this.webCADDocument;
    try {

        JSON.stringify(i)
    } catch (e) {

    i = JSON.parse(JSON.stringify(HSCore.Util.JSONDecycle(this.webCADDocument)))
}
const n = yield WebCADModelAPI.getGraphicsDataAsync(i, e, {

    useHighResolution: t
});
return o = this._dealGraphicsDatas(n), o
}))
}
dirtyGeometry(e) {

    super.dirtyGeometry(e),
    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0
}
dirtyMaterial(e) {

    super.dirtyMaterial(e),
    e  &&  e.keepData  ||  (this._graphicsData = void 0, this._graphicsDataPromise = void 0)
}
_loadGraphicsData(e) {

    let t = {
    };
const o = WebCADModelAPI.getGraphicsData(this.webCADDocument, e);
return t = this._dealGraphicsDatas(o),
t
}
getLocalToWorldTransform(e) {

    const t = this.rotation / 180 * Math.PI,
    o = new THREE.Quaternion;
    o.setFromAxisAngle(C, -t);
    const i = new THREE.Vector3(this.x, this.y, this.z);
    i.multiplyScalar(e);
    const n = new THREE.Vector3(e, e, e),
    r = new THREE.Matrix4;
    return r.compose(i, o, n),
    r
}
getMoldings() {

    if (this.moldings) return this.moldings;
    const e = this.getTopProjectionPlane(),
    t = this.getBottomProjectionPlane(),
    o = this.getFrontProjectionPlane();
    return this.moldings = WebCADModelAPI.exportMoldings(this.webCADDocument, e, t, o),
    this.moldings
}
refreshBoundInternalAsync() {

    return this.webCADDocument ? this.getTopProjectionAsync().then((e => {

        const t = e.contours;
        if (t  &&  t.length > 0) {

            const e = t[0],
            o = this.boundInternal;
            o.reset();
            const i = new THREE.Vector2,
            n = new THREE.Vector2(this.x, this.y),
            r = THREE.Math.degToRad(this.rotation  ||  0);
            this.outline = e.map((e => {

                const t = new THREE.Vector2(e.x, e.y);
                return t.rotateAround(i, r), t.add(n), o.appendPoint(t), t
            }))
    }
})) : Promise.resolve()
}
refreshBoundInternal() {

    if (!this.webCADDocument) return void (this.outline = []);
    const e = this.getTopProjection(),
    t = e  &&  e.contours;
    if (t  &&  t.length > 0) {

        const e = t[0],
        o = this.boundInternal;
        o.reset();
        const i = new THREE.Vector2,
        n = new THREE.Vector2(this.x, this.y),
        r = -THREE.Math.degToRad(this.rotation  ||  0);
        this.outline = e.map((e => {

            const t = new THREE.Vector2(e.x, e.y);
            return t.rotateAround(i, r), t.add(n), o.appendPoint(t), t
        }))
} else this.outline = []
}
getMoldingsInfo() {

    const e = this.getMoldings(),
    t = [];
    return e  &&  e.forEach((e => {

        let o = 0;
        e.pathCordinateInfo.forEach((function (e) {

            const t = new THREE.Vector3(e.start.x, e.start.y, e.start.z),
            i = new THREE.Vector3(e.end.x, e.end.y, e.end.z);
            o  +=  t.distanceTo(i)
        }));
    const i = new HSCatalog.ContentType(e.profileData.contentType._types);
    let n = a.MoldingTypeEnum.Cornice;
    (i.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  i.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (n = a.MoldingTypeEnum.Baseboard);
    let r = e.materialId;
    const s = e.docId;
    this.getGraphicsData().faces.forEach((function (e, t) {

        if (0  ==  t.indexOf(s)) {

            const t = e.customData.fpMaterialData;
            t  &&  (r = t.seekId)
        }
})), t.push({

profile: e.profileData.seekId,
material: r  ||  "",
moldingLength: o,
type: n,
topProjection: e.topProjection,
frontProjection: e.frontProjection,
moldingWidth: e.profileData.profileWidth,
moldingHeight: e.profileData.profileHeight
})
})),
t
}
_updateProjectionMaterialData(e) {

    if (!e) return;
    const t = this.getGraphicsData().faces;
    e.forEach((e => {

        e.paths.forEach((function (e) {

            const o = e.graphicsPath,
            i = t.get(o);
            i  &&  i.customData  &&  i.customData.fpMaterialData  &&  (e.materialData = i.customData.fpMaterialData)
        }))
}))
}
_calcProjectionContours(e) {

    if (!e  ||  e.length  <=  0) return [];
    let t = [];
    return e.unioned  &&  e.unioned.length > 0 ? t = e.unioned : e.forEach((function (e) {

        e.paths.forEach((function (e) {

            e.paths.length > 0  &&  t.push(e.paths)
        }))
})),
t = t.filter((e => !!e)),
t.length  <=  0 ? [] : WebCADModelAPI.getContours(t)
}
getTopProjectionAsync(e, t) {

    return n(this, void 0, void 0, (function* () {

        const o = void 0   == =  e  ||  e;
        if (t  &&  t.useCacheProjection  &&  this.topProjection) return o  &&  this._updateProjectionMaterialData(this.topProjection), this.topProjection;
        if (this.topProjectionNeedUpdate  ||  !this.topProjection) {

            const e = this.getTopProjectionPlane();
            HSCore.Util.CustomizedModel.markParamType(e);
            const t = yield WebCADModelAPI.export2DProjectionAsync(this.webCADDocument, e);
            if (t) {

                const o = [e];
                HSCore.Util.CustomizedModel.markParamType(o), t.surfaceArea = yield WebCADModelAPI.getSurffaceAreaAsync(this.webCADDocument, o), t.contours = this._calcProjectionContours(t)
            }
    }
return o  &&  this._updateProjectionMaterialData(this.topProjection), this.topProjection
}))
}
getTopProjection(e, t) {

    const o = void 0   == =  e  ||  e;
    if (t  &&  t.useCacheProjection  &&  this.topProjection) return o  &&  this._updateProjectionMaterialData(this.topProjection),
    this.topProjection;
    if (this.topProjectionNeedUpdate  ||  !this.topProjection) {

        const e = this.getTopProjectionPlane(),
        t = WebCADModelAPI.export2DProjection(this.webCADDocument, e);
        t  &&  (t.surfaceArea = WebCADModelAPI.getSurffaceArea(this.webCADDocument, [e]), t.contours = this._calcProjectionContours(t)),
        this.topProjection = t,
        this.topProjectionNeedUpdate = !1
    }
return o  &&  this._updateProjectionMaterialData(this.topProjection),
this.topProjection
}
getBottomProjection(e) {

    const t = void 0   == =  e  ||  e;
    if (!this.bottomProjection) {

        const e = this.getBottomProjectionPlane(),
        t = WebCADModelAPI.export2DProjection(this.webCADDocument, e);
        t  &&  (t.surfaceArea = WebCADModelAPI.getSurffaceArea(this.webCADDocument, [e]), t.contours = this._calcProjectionContours(t)),
        this.bottomProjection = t
    }
return t  &&  this._updateProjectionMaterialData(this.bottomProjection),
this.bottomProjection
}
clipFrontProjection(e) {

    if (!this.isClipped) return e;
    e = JSON.parse(JSON.stringify(e));
    const {

        obstacles: t,
        coWall: o
    } = HSCore.Doc.getDocManager().geometryManager.getContentClipper(this).getClipInfo(this),
i = h.GeometryUtil.getContentBaseWallScope(this, o),
n = h.GeometryUtil.getContentBaseObstacleLoops(this, t, o),
r = [];
return e.forEach((e => {

    const t = [];
    e.paths.forEach((e => {

        let o = e.paths.map((e => e.map((e => ({

            x: e.X,
            y: e.Y
        })))));
    i  &&  (o = HSCore.Util.Collision.ClipPolygon(o, [i], {

        operation: HSCore.Util.Collision.ClipType.inter
    })), n  &&  n.length > 0  &&  o.length > 0  &&  (o = HSCore.Util.Collision.ClipPolygon(o, n, {

    operation: HSCore.Util.Collision.ClipType.diff
})), o.length > 0  &&  (e.paths = function (e) {

return e.map((e => e.map((e => ({

    X: e.x,
    Y: e.y
})))))
}(o), t.push(e))
})), t.length > 0  &&  (e.paths = t, r.push(e))
})),
r
}
getFrontProjection(e) {

    const t = void 0   == =  e  ||  e;
    if (!this.frontProjection  ||  this.topProjectionNeedUpdate) {

        const e = this.getFrontProjectionPlane(),
        t = WebCADModelAPI.export2DProjection(this.webCADDocument, e);
        t  &&  (t.surfaceArea = WebCADModelAPI.getSurffaceArea(this.webCADDocument, [e]), t.contours = this._calcProjectionContours(t)),
        this.frontProjection = t
    }
return t  &&  this._updateProjectionMaterialData(this.frontProjection),
this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot) ? this.clipFrontProjection(this.frontProjection) : this.frontProjection
}
getTopProjectionPlane() {

    const e = this.z > 0 ? -this.z : 0,
    t = (new THREE.Plane).setFromNormalAndCoplanarPoint(C, new THREE.Vector3(0, 0, e));
    return t.xRay = new THREE.Vector3(1, 0, 0),
    t
}
getBottomProjectionPlane() {

    const e = this.getParentRoom(),
    t = e ? HSCore.Util.Layer.getLayerHeight(e) - this.z : this.ZSize,
    o = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, t));
    return o.xRay = new THREE.Vector3(1, 0, 0),
    o
}
getFrontProjectionPlane() {

    const e = .5 * this.YSize,
    t = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, e, 0));
    return t.xRay = new THREE.Vector3(-1, 0, 0),
    t
}
updateSmartCustomizedCeiling(e, t, o, i) {

    const n = this.getHost();
    if (!t  ||  t.length < 3) {

        let e,
        o = [];
        if (this._floorplan.scene.activeLayer.forEachContent((e => {

            e instanceof HSCore.Model.CustomizedCeilingModel  &&  e.getHost()   == =  n  &&  o.push(e)
        })), o.filter((e => {

        const t = e.bound;
        return this.x  >=  t.left  &&  this.x  <=  t.left + t.width  &&  this.y  >=  t.top  &&  this.y  <=  t.top + t.height
    })).some((t => {

    t.sketch.faces.some((o => {

        const i = HSCore.Util.Curve2d.isPointInsideFace2d(this, o)  &&  0   == =  t.sketch.getExtrusionValue(o.id);
        return i  &&  (e = o), i
    }))
})), e) {

let o = !1;
e.outerLoop.forEachChild((e => {

    e instanceof HSCore.Model.Line2d  ||  (o = !0)
})),
o  ||  (t = e.outerLoop.getDiscretePoints())
}
if (!t) {

    const e = {

        x: this.x,
        y: this.y
    };
t = new HSCore.Util.CustomizedModel.ParametricCustomizedCeilingLoopBuilder(n, e).generateOutlinePolygon()
}
}
if (HSCore.Util.Math.isSamePolygon(this._hostPolygon, t)  &&  void 0  ! ==   this.webCADDocument  &&  !e) return !0;
const r = this.metadata.parameters,
a = r.ceilingHeight  ||  r.profileHeight;
r.parametricCeilingType  ||  (r.parametricCeilingType = HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.OlderCascadeCeiling),
r.parametricCeilingType   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.OlderCascadeCeiling  &&  (r.autoFillGap = !0);
const s = new HSCore.Util.ParametricCeilingHelper.ParametricCeiling(t, r),
l = s.createWebCADDocument(this.webCADDocument);
o  ||  (o = this.webCADDocument);
const c = this.metadata.parameters.fastComputing;
if (delete this.metadata.parameters.fastComputing, !l) return !1;
WebCADModelAPI.clearCachedDocuments(),
this.webCADDocument = l,
this.metadata.webCADDocument = P.stringifyWebCADDocument(this._webCADDocument);
const d = n ? HSCore.Util.Layer.getLayerHeight(n) : a,
h = r.autoFillGap ? s._roomPathBound : s._mainPartPathBound,
u = h.center,
g = r.autoFillGap ? s._roomPolygon : s._mainPartPolygon;
if (this.__XLength = this.metadata.XLength = h.XSize, this.__YLength = this.metadata.YLength = h.YSize, this.__ZLength = this.metadata.ZLength = a, this.__XScale = this.__YScale = this.__ZScale = 1, this.__XRotation = this.__YRotation = this.__ZRotation = 0, n  &&  (this.__x = u.x, this.__y = u.y, this.__z = d - a), this._boundDirty = !0, this._pamatricPath = g, this._hostPolygon = t, void 0   == =  this.metadata.parameters.needUpdateMaterial  ||  this.metadata.parameters.needUpdateMaterial) {

    this.materialManager.updateMoldingMaterialData(this);
    const e = i  ||  this.materialManager.getMaterialData(this);
    e  &&  this.setMaterialData(e)
}
if (!c) {

    const e = WebCADModelAPI.reconstructOriginChildren(l, o);
    e  &&  e.webCADDocument  &&  (this.webCADDocument = e.webCADDocument),
    Object.values(this.children).forEach((e => {

        e.dirtyGeometry()
    }))
}
return HSCore.Util.CustomizedModel.syncChildrenByWebCADDocument(this),
this.signalWebCADDocChanged.dispatch(),
this.refreshBoundInternal(),
this.dirtyGeometry(),
this.dirtyMaterial(),
!0
}
updateCustomizedCeiling(e) {

    this.webCADDocument = e,
    this.metadata.webCADDocument = P.stringifyWebCADDocument(this._webCADDocument),
    this.signalWebCADDocChanged.dispatch(),
    this.refreshBoundInternal(),
    this.dirtyMaterial()
}
getLightBandData() {

    const e = this._generateLightBandObjStr();
    if (!e) return [];
    const t = [];
    return e.forEach((({

        docId: e,
        objs: o,
        graphicsData: i
    }) => {

    o  &&  t.push({

        docId: e,
        x: this.x,
        y: this.z,
        z: -this.y,
        rotation: THREE.Math.degToRad(-this.rotation),
        XScale: this.XScale,
        YScale: this.ZScale,
        ZScale: this.YScale,
        obj: o,
        graphicsData: this._dealGraphicsDatas(i)
    })
})),
t
}
_generateLightBandObjStr() {

    return WebCADModelAPI.generateLightBandObjStrV2(this.webCADDocument)
}
getLightBandOverallLength() {

    return WebCADModelAPI.generateLightBandOverallLength(this.webCADDocument)
}
getLightBandTopProjection() {

    if (!this.lightBandTopProjection) {

        const e = this.z > 0 ? -this.z : 0,
        t = (new THREE.Plane).setFromNormalAndCoplanarPoint(C, new THREE.Vector3(0, 0, e));
        t.xRay = new THREE.Vector3(1, 0, 0),
        this.lightBandTopProjection = WebCADModelAPI.generateLightBandProjection(this.webCADDocument, t)
    }
return this.lightBandTopProjection
}
getLightBandBottomProjection() {

    if (!this.lightBandBottomProjection) {

        const e = this.getParentRoom(),
        t = e ? HSCore.Util.Layer.getLayerHeight(e) - this.z : this.ZSize,
        o = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, t));
        o.xRay = new THREE.Vector3(1, 0, 0),
        this.lightBandBottomProjection = WebCADModelAPI.generateLightBandProjection(this.webCADDocument, o)
    }
return this.lightBandBottomProjection
}
getLightBandFrontProjection() {

    if (!this.lightBandFrontProjection) {

        const e = .5 * this.YSize,
        t = (new THREE.Plane).setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, e, 0));
        t.xRay = new THREE.Vector3(-1, 0, 0),
        this.lightBandFrontProjection = WebCADModelAPI.generateLightBandProjection(this.webCADDocument, t)
    }
return this.lightBandFrontProjection
}
refreshMaterialData() {

    const e = this.faceIds;
    Array.from(this._matMap.keys()).forEach((t => !e.includes(t)  &&  this._matMap.delete(t)))
}
setMaterialData(e, t, o = !0) {

    if (!e) return;
    const i = this._updateMaterialDataMap(e);
    o  &&  this._createNewMetadataForWebDocumentChange(),
    this._webCADDocument = WebCADModelAPI.setFPMaterialData(this.webCADDocument, i, t),
    this.getMoldingEntities().forEach((e => {

        const t = e.getParameters();
        if (-1   == =  t.error  &&  t.materialData) {

            e.materialData = t.materialData;
            const o = t.profileData,
            i = {

                data: o,
                materialData: e.materialData,
                normalTexture: o.normalTexture,
                normalTextureHigh: o.normalTextureHigh,
                flipHorizontal: o.flipHorizontal,
                considerYRayNegate: !0
            },
        n = f.CustomizedModelMolding.constructMetaData(e.path, e.wholePath, i, t.flip, t.flipNormal, !!e.keepProfileCordinate, e.moldingId, e.options);
        e.updateMetadata(n)
    }
}));
let n = !1;
!this._graphicsDataPromise  &&  this._graphicsData  &&  this._graphicsData.faces  &&  (this._graphicsData.faces.forEach((e => {

    const t = i.get(e.meshKey);
    t  &&  (e.customData.fpMaterialData = t)
})), n = !0),
this.dirtyFaceMaterial(Array.from(e.keys()), !0, n)
}
setMoldingMaterialData(e) {

    e  &&  this._updateMaterialDataMap(e)
}
_updateMaterialDataMap(e) {

    this.refreshMaterialData();
    const t = new Map;
    for (const [o, i] of e) i instanceof HSCore.Material.MaterialData ? (this._matMap.set(o, i), t.set(o, i.toJson())) : i  &&  (this._matMap.set(o, HSCore.Material.MaterialData.create(i)), t.set(o, i));
    return t
}
forEachMaterial(e, t) {

    e  &&  (this._faceMaterials.forEach((o => {

        e.call(t, o)
    })), Object.keys(this.contents).forEach((o => {

    this.contents[o].forEachMaterial(e, t)
}), this))
}
getMaterialData() {

    const e = new Map;
    return this.faceIds.forEach((t => {

        this.hasFaceMaterial(t)  ||  e.set(t, this.getNormalFaceMaterialData(t))
    })),
e
}
getFaceMaterialData(e) {

    const t = this._faceMaterials.get(e);
    return t ? t.getMaterialDataForFGI() : this.getNormalFaceMaterialData(e)
}
getDefaultMaterialData() {

    return HSCore.Util.Content.isWainscot(this) ? HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT) : HSCore.Material.MaterialData.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL)
}
static migrateMetaMaterialMap(e) {

    if (!e  ||  !e.materialMap  ||  !e.webCADDocument) return;
    const t = e.materialMap,
    o = [],
    i = [],
    n = Object.keys(t);
    for (const e of n) {

        let n;
        if (0  ==  e.indexOf("face") ? n = parseInt(e.replace("face", "")) : 0  ==  e.indexOf("molding")  &&  (n = e.replace("molding", "")), void 0  ! ==   n) {

            o.push(n);
            const r = _.cloneDeep(t[e]);
            i.push(r)
        }
}
const r = P.parseWebCADDocument(e.webCADDocument);
r  &&  (e.webCADDocument = P.stringifyWebCADDocument(WebCADModelAPI.migrateIndexMaterialDatas(r, o, i)))
}
isCurrentMaterialDefault() {

    return !!this.webCADDocument  &&  WebCADModelAPI.isCurrentMaterialDefault(this.webCADDocument)
}
getMaterialsArea() {

    const e = new Map,
    t = this.getGraphicsData().faces;
    return t ? (t.forEach(((t, o) => {

        if (this.isMoldingData(t)) return;
        let i;
        t.customData  &&  (i = t.customData.fpMaterialData), i  &&  e.set(o, {

            material: i,
            area: t.sketchModelData.area
        })
}), this), e) : e
}
isMoldingType(e, t) {

    return "MOLDING"  ==  e.sketchModelData.type  &&  e.sketchModelData.profileData  &&  e.sketchModelData.profileData.contentType._types.find((e => e   == =  t))
}
isMoldingData(e) {

    return "MOLDING"  ==  e.sketchModelData.type
}
lineIntersectionPoints(e, t, o, i) {

    let n;
    return i  &&  (n = this.getLocalToWorldTransform(1)),
    WebCADModelAPI.lineIntersectionPoints(this.webCADDocument, n, e, t, o)
}
getPathsCoplanarWithWall(e, t) {

    const o = h.GeometryUtil.getWallDimension(e);
    if (!o  ||  !this.webCADDocument) return;
    const i = o.from,
    n = o.to,
    r = e.height3d,
    a = new THREE.Vector3(i.x, i.y, 0),
    s = new THREE.Vector3(n.x, n.y, 0),
    l = new THREE.Vector3(i.x, i.y, r),
    c = (new THREE.Plane).setFromCoplanarPoints(a, s, l),
    d = this.getLocalToWorldTransform(1);
    return WebCADModelAPI.getPathsOnPlane(this.webCADDocument, d, c, .001, t)
}
_updatePlaneConstant(e, t) {

    if (e  &&  t) {

        if (t instanceof HSCore.Model.Ceiling) {

            const t = this._floorplan,
            o = t.scene.activeLayer ? t.scene.activeLayer.height : t.global_wall_height3d;
            return e.constant = o,
            void (e.normal = new THREE.Vector3(0, 0, -1))
        }
    return t instanceof HSCore.Model.Floor ? (e.constant = 0, void (e.normal = new THREE.Vector3(0, 0, -1))) : void 0
}
}
getPathsCoplanarWithFace(e, t) {

    const o = e.getOuterLoopPolygon();
    if (!o  ||  !this.webCADDocument) return;
    let i = GeLib.VectorUtils.toTHREEVector3(o[0]);
    const n = GeLib.VectorUtils.toTHREEVector3(o[1]),
    r = new THREE.Line3(i, n),
    a = o.find((e => !GeLib.LineUtils.isPointOnLine(new THREE.Vector3(e.x, e.y, e.z), r)));
    if (!a) return;
    let s = GeLib.VectorUtils.toTHREEVector3(a);
    HSCore.Util.Math.isClockwise(o)  ! ==   HSCore.Util.Math.isClockwise([i, n, s, i])  &&  ([i, s] = [s, i]);
    const l = (new THREE.Plane).setFromCoplanarPoints(i, n, s);
    this._updatePlaneConstant(l, e);
    const c = this.getLocalToWorldTransform(1);
    return WebCADModelAPI.getPathsOnPlane(this.webCADDocument, c, l, .001, t)
}
getCoWall() {

    if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

        const e = d.ContentUtil.getCoWall(this);
        return e ? e.coWall : null
    }
const e = this.getHost();
if (!e) return null;
if (e instanceof HSCore.Model.Wall) return e;
if (e instanceof HSCore.Model.Face) {

    const t = Object.values(e.parents).filter((e => e instanceof HSCore.Model.Wall));
    if (t.length > 0) return t[0]
}
return null
}
_createNewMetadata() {

    const e = this.metadata.clone ? this.metadata.clone() : _.cloneDeep(this.metadata);
    e.id = HSCore.Util.String.randomGUID(),
    void 0  ! ==   e.seekId  &&  (e.seekId = e.id),
    this.metadata = e
}
_createNewMetadataForWebDocumentChange() {

    this._createNewMetadata(),
    this.metadata.customizedProductUrl  &&  (this.metadata.customizedProductUrl = void 0)
}
flipSelf() {

    super.flipSelf(),
    this._flipModel()
}
_flipModel() {

    this._createNewMetadataForWebDocumentChange();
    const e = new THREE.Matrix4;
    e.makeScale(-1, 1, 1);
    const t = _.cloneDeep(this.webCADDocument),
    o = WebCADModelAPI.transformJSON(t, void 0, e);
    this.webCADDocument = o,
    this.dirtyGeometry(),
    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    this.signalWebCADDocChanged.dispatch(),
    this.dirtyChildModels(!0)
}
applyLengths(e, t, o) {

    const i = e / this.metadata.XLength,
    n = t / this.metadata.YLength,
    r = o / this.metadata.ZLength,
    a = new THREE.Matrix4;
    a.makeScale(i, n, r);
    const s = WebCADModelAPI.transformJSON(this.webCADDocument, void 0, a);
    s ? (this.XLength = e, this.YLength = t, this.ZLength = o, this.topOffset = s.customData.topOffset, this._createNewMetadataForWebDocumentChange(), this.metadata.XLength = this.XLength, this.metadata.YLength = this.YLength, this.metadata.ZLength = this.ZLength, this.webCADDocument = s, this.dirtyChildModels(!0), this.dirtyGeometry()) : this.logger  &&  this.logger.error(`${
        this.tag
    }: failed to transform DIY content.`)
}
isContentInRoom(e) {

    if (!(e instanceof HSCore.Model.Face)) return assert(!1, `invalid room: ${
        e  &&  e.tag
    }}.`, "HSCore.Verify.Error"),
!1;
if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return super.isContentInRoom(e);
if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
let t = e.getOuterLoopPolygon();
if (!t  ||  !t.length) return y.Logger.console.assert(!1, "invalid room!"),
!1;
const o = this.getTopProjection(void 0, {

    useCacheProjection: !0
});
if (!o  ||  o.length  <=  0) return this._isAllVerticesInRoom(e);
const i = (new THREE.Matrix4).makeTranslation(this.x, this.y, 0).multiply((new THREE.Matrix4).makeRotationZ(-this.rotation / 180 * Math.PI));
let n = o.contours;
n = n.map((function (e) {

    return e.map((function (e) {

        const t = new THREE.Vector3(e.x, e.y, 0);
        return t.applyMatrix4(i), t
    }))
}));
const r = n.map((function (e) {

    return [e]
}));
t = t.map((function (e) {

    return new THREE.Vector3(e.x, e.y, 0)
}));
const a = WebCADModelAPI.intersectFaces(r, [
    [t]
]),
s = WebCADModelAPI.getFacesArea(a),
l = WebCADModelAPI.getFacesArea(r);
return !!HSCore.Util.Math.nearlyEquals(l, 0)  ||  Math.abs(s / l) > .5
}
isContentInLoop(e) {

    if (this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) return super.isContentInLoop(e);
    const t = this.getTopProjection();
    if (!t  ||  t.length  <=  0) return this._isAllVerticesInRoom(e);
    const o = (new THREE.Matrix4).makeTranslation(this.x, this.y, 0).multiply((new THREE.Matrix4).makeRotationZ(-this.rotation / 180 * Math.PI));
    let i = t.contours;
    i = i.map((function (e) {

        return e.map((function (e) {

            const t = new THREE.Vector3(e.x, e.y, 0);
            return t.applyMatrix4(o), t
        }))
}));
const n = i.map((function (e) {

    return [e]
})),
r = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e).loop.loopPath.map((function (e) {

    return new THREE.Vector3(e.x, e.y, 0)
})),
a = WebCADModelAPI.intersectFaces(n, [
    [r]
]),
s = WebCADModelAPI.getFacesArea(a),
l = WebCADModelAPI.getFacesArea(n);
return !!HSCore.Util.Math.nearlyEquals(l, 0)  ||  Math.abs(s / l) > .5  ||  HSCore.Util.Math.isPointInPolygon({

    x: this.x,
    y: this.y
}, r, !0)
}
_isAllVerticesInRoom(e) {

    if (!this.webCADDocument  ||  !e) return !1;
    if (!this.webCADDocument.vertices  ||  !this.webCADDocument.vertices.length) return !1;
    const t = (new THREE.Matrix4).makeTranslation(this.x, this.y, 0).multiply((new THREE.Matrix4).makeRotationZ(-this.rotation / 180 * Math.PI)),
    o = e.getOuterLoopPolygon();
    return !this.webCADDocument.vertices.some((function (e) {

        const i = new THREE.Vector3(e[0], e[1], 0);
        return i.applyMatrix4(t), !HSCore.Util.Math.isPointInPolygon(i, o)
    }))
}
migrateMixPaintBackground() {

    if (this._faceMaterials.size)
    for (const [e, t] of this._faceMaterials)
    if (t  &&  t.mixpaint) {

        const o = m.BackgroundPathUtil.getCurvePath(this, e);
        t.mixpaint.updateBackgroundPolygon(o)
    }
}
migrateMixpaintRCP() {

    const e = new Set;
    this._faceMaterials.forEach(((t, o) => {

        const i = t.mixpaint;
        if (i  &&  !e.has(i.id)  &&  (e.add(i.id), c.MaterialUtil.isRCP(this, o))) {

            const e = c.MaterialUtil.getMigrateCustomizedModelRCPMatrix(i);
            e  &&  i.transform(e)
        }
}))
}
refreshMaterialUniquePolygon(e) {

    (e  ||  this.faceIds).forEach((e => {

        const t = this._faceMaterials.get(e);
        if (t  &&  !c.MaterialUtil.isMixPaintMaterial(t)) {

            const o = m.BackgroundPathUtil.getDiscretePath(this, e);
            if (o.outer.length < 3) return;
            if (HSCore.Util.Math.simplifyPolygon(o.outer, HSConstants.Constants.SKETCH2D_LENGTH_TOL).length < 3) return;
            const i = t.clone();
            i.createUniquePolygon(m.BackgroundPathUtil.toCurvePath(o), this, e), this.setFaceMaterial(e, i)
        }
}))
}
dirtyGussetSurface(e = void 0) {

    if (e) {

        const t = this._faceMaterials.get(e);
        t  &&  t.dirtyGussetSurface()
    } else this._faceMaterials.forEach((e => {

    e  &&  e.dirtyGussetSurface()
}))
}
canTransactField() {

    return !1
}
}
P.SizeRangeTypeEnum = {

    low: "low",
    middle: "middle",
    high: "high"
},
i([(0, g.EntityField)({

        prefix: "_",
        get() {

            return this._getWebCADDocument()
        },
    partialSet(e) {

        this._setWebCADDocument(e)
    }
})], P.prototype, "webCADDocument", void 0),
i([(0, g.EntityField)({

        get() {

            return this._getWebCADDocument()
        },
    partialSet(e) {

        this._setWebCADDocument_Quietly(e)
    },
noEvent: !0
})], P.prototype, "_int_webCADDocument_Quietly", void 0),
t.CustomizedModel = P,
s.Entity.registerClass(HSConstants.ModelClass.NgCustomizedModel, P)
}
