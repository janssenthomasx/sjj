/**
 * Module: NCPConstantEnum
 * Original ID: 78283
 * Exports: IPropertyPanelData, IInputData, EN_PROPERTY_PANEL_ITEM_TYPE, NCustomizedParametricModel, NCustomizedParametricModel_IO, NCPConstantEnum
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
t.IPropertyPanelData = t.IInputData = t.EN_PROPERTY_PANEL_ITEM_TYPE = t.NCustomizedParametricModel = t.NCustomizedParametricModel_IO = t.NCPConstantEnum = void 0;
const n = o(52881),
r = o(24567),
a = o(67171),
s = o(28394);
Object.defineProperty(t, "EN_PROPERTY_PANEL_ITEM_TYPE", {

    enumerable: !0,
    get: function () {

        return s.EN_PROPERTY_PANEL_ITEM_TYPE
    }
}),
Object.defineProperty(t, "IInputData", {

    enumerable: !0,
    get: function () {

        return s.IInputData
    }
}),
Object.defineProperty(t, "IPropertyPanelData", {

    enumerable: !0,
    get: function () {

        return s.IPropertyPanelData
    }
});
const l = o(49608),
c = o(20198),
d = o(33167),
h = o(55256),
u = o(39989),
g = o(97842),
p = o(84333),
f = o(98307),
m = o(24422),
y = o(82625),
C = o(52614),
S = o(47195),
P = o(61439),
E = o(86260),
M = o(28775),
v = o(55995),
b = o(30522);
var T;
! function (e) {

    e[e.PARAMETRIC_MODEL_SIZE_MIN = 1] = "PARAMETRIC_MODEL_SIZE_MIN",
    e[e.PARAMETRIC_MODEL_SIZE_MAX = 9999] = "PARAMETRIC_MODEL_SIZE_MAX"
}(T = t.NCPConstantEnum  ||  (t.NCPConstantEnum = {
}));
class x extends n.NCustomizedFeatureModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    const r = super.dump(e, void 0, o, i),
    a = r[0];
    return t  &&  t(r, e),
    a.parameters = {

        uuid: e.parameters.uuid,
        propertymp: e.properties,
        roomLoop: null   == =  (n = e.parameters.roomLoop)  ||  void 0   == =  n ? void 0 : n.toString(),
        roomHeight: e.parameters.roomHeight,
        rotation: e.parameters.rotation,
        parametricCeilingType: e.parameters.parametricCeilingType,
        targetFaceInfo: JSON.stringify(e.parameters.targetFaceInfo),
        range: e.parameters.range,
        isAutoFit: e.parameters.isAutoFit
    },
a.selfHostLightSlots = e.selfHostLightSlots.map((e => e.lightSlotId)),
a.selfHostMoldings = e.selfHostMoldings.map((e => e.moldingId)),
a.selfHostLightBands = e.selfHostLightBands.map((e => e.lightBandId)),
t  &&  t(r, e),
r
}
load(e, t, o = {
}) {

if (super.load(e, t, o), t.parameters  &&  t.parameters.roomLoop) {

    const o = h.Loader.reflect(t.parameters.roomLoop);
    let i = h.Loop.createByRectangle(new h.Vector2(0, 0), new h.Vector2(t.XLength, t.YLength)).scale(1e3);
    o  &&  1   == =  o.length  &&  (i = o[0]),
    e.parameters = {

        uuid: t.parameters.uuid,
        roomLoop: i,
        roomHeight: t.parameters.roomHeight,
        rotation: t.parameters.rotation,
        parametricCeilingType: t.parameters.parametricCeilingType,
        targetFaceInfo: t.parameters.targetFaceInfo  &&  JSON.parse(t.parameters.targetFaceInfo),
        range: t.parameters.range,
        isAutoFit: t.parameters.isAutoFit
    },
e.parameters.propertytree = e.generatePropertyPanelDatas(t.parameters.propertymp)
}
this._migrate(e, t),
o.entities  &&  (e.selfHostLightSlots = Object.values(o.entities).filter((e => e instanceof p.NCustomizedModelLightSlot  &&  t.selfHostLightSlots.includes(e.lightSlotId))), e.selfHostMoldings = Object.values(o.entities).filter((e => e instanceof u.NCustomizedModelMolding  &&  t.selfHostMoldings.includes(e.moldingId))), e.selfHostLightBands = Object.values(o.entities).filter((e => e instanceof C.NCustomizedModelLightBand  &&  t.selfHostLightBands  &&  t.selfHostLightBands.includes(e.lightBandId)))),
e.initModelDocument(e.parameters, !1, !0)
}
_migrate(e, t) {

    if (t.selfHostLightSlots.length > 0)
    for (let o = 0; o < t.selfHostLightSlots.length; o++) t.selfHostLightSlots[o].includes(e.id)  ||  (t.selfHostLightSlots[o]  +=  "-" + e.id);
    if (t.selfHostMoldings.length > 0)
    for (let o = 0; o < t.selfHostMoldings.length; o++) t.selfHostMoldings[o].includes(e.id)  ||  (t.selfHostMoldings[o]  +=  "-" + e.id);
    if (t.selfHostLightBands  &&  t.selfHostLightBands.length > 0)
    for (let o = 0; o < t.selfHostLightBands.length; o++) t.selfHostLightBands[o].includes(e.id)  ||  (t.selfHostLightBands[o]  +=  "-" + e.id)
}
}
t.NCustomizedParametricModel_IO = x;
class I extends n.NCustomizedFeatureModel {

    constructor(e = "", t) {

        super(e, t),
        this.parameters = {
        },
    this.selfHostLightSlots = [],
    this.selfHostMoldings = [],
    this.selfHostLightBands = [],
    this.isBuildCompleted = !1,
    this.signalClipDirty = new v.Signal(this)
}
destroy() {

    this.signalClipDirty.dispose(),
    this.signalClipDirty = void 0,
    super.destroy()
}
static cacheMoldingMeta(e) {

    I.defaultMoldingMeta = e
}
getMetaBySeekIdSync(e) {

    if (!e) return I.defaultMoldingMeta;
    const t = a.Manager.instance().getProductBySeekIdSync(e, {

        data: {
        }
});
return t  &&  t.seekId ? t : I.defaultMoldingMeta
}
get propertytree() {

    return this.parameters.propertytree
}
set propertytree(e) {

    if (this.propertytree) {

        const t = _.cloneDeep(this.parameters);
        t.propertytree = e,
        this.parameters = t
    } else this.parameters.propertytree = e
}
get properties() {

    const e = new Map;
    return this.parameters.propertytree ? (this.traversePropertyTree(this.parameters.propertytree, e), e) : e
}
initByMeta(e, t = void 0, o = !1) {

    super.initByMeta(e, t, o)
}
initModelDocument(e, t, o) {

}
initBySize() {

}
getPropertyRecord(e) {

    let t = this.map2record(this.properties);
    if (e)
    for (const o of Object.keys(e)) t[o] = e[o];
    else t = this.map2record(this.properties);
    return t
}
constructBrep(e, t, o = !1) {

    if (!this.metadata.parametricMeta) return;
    const i = this.getPropertyRecord(e),
    n = this.getModelData(i, o);
    n  &&  n.dataModel.brepShells  &&  (this.parameters.modelData = n, this.breps = n.dataModel.brepShells.map((e => e.shells)).flat()  ||  [], this.updateModelFromData(n, o), t ? this.propertytree = n.propertyPanelData : (this.clearAllSelfGeneratedSweepers(), this.generateChildren(n, o), this.updateDefaultMaterial(n), 0   == =  this.defaultmaterialmap.size  &&  this.dirtyFaceMaterials(), this.dirtyClipGeometry(), this.dirtyChildModels(!0, !0, !0), this.propertytree = n.propertyPanelData, this.parameters.range = n.range, this.refreshAllMitres(), this.isBuildCompleted = !0))
}
dirtyClipGeometry(e) {

    this.clearProjections(),
    this._graphicsData = void 0,
    this._graphicsDataPromise = void 0,
    this.signalClipDirty.dispatch({

        type: b.EntityEventType.Clip
    }),
this.dirty({

    type: b.EntityEventType.Geometry
}, e),
this._boundDirty = !0,
this.signalBrepChanged.dispatch()
}
getModelData(e, t) {

}
updateModelFromData(e, t) {

    e  &&  e.meta  &&  (this.updatePositionFromMeta(e.meta, t), this.updateSizeFromMeta(e.meta, t))
}
updateDefaultMaterial(e) {

    e  &&  e.dataModel.brepShells  &&  e.dataModel.brepShells.forEach((e => {

        if (!e.materials) return;
        let t;
        if ("string"  !=  typeof e.eId) {

            for (const o of e.materials.keys())
            if (t = e.materials.get(o), t)
            if (o  &&  ""  ! ==   o) {

                let i;
                for (const t of e.shells)
                if (i = t.getFaceByTag(o), i) break;
                if (!i) continue;
                const n = !i.tag.includes("s")  &&  i  &&  i.getSurface().getType()   == =  h.EN_GEO_ELEMENT_TYPE.EN_PLANE;
                this.setFaceDefaultMaterial(o, t, n)
            } else "stretch"   == =  t.paveMethod ? this.setShellDefaultStretchMaterial(e) : this.setShellDefaultMaterial(e)
    } else {

    const o = e.eId.split("#");
    if (!o  ||  !o.length  ||  "0"  ! ==   o[0]) return;
    for (const o of e.materials.keys()) o  &&  ""  ! ==   o  ||  (t = e.materials.get(o), e.shells.forEach((o => {

        o.getFaces().forEach((o => {

            const i = M.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t),
            n = o.tag.replace(e.eId + "/", "");
            this.setMaterialData(n, i), M.NCParametricModelMaterialDataUtil.isOldVersion(t)  &&  this._collectOldVerionMaterialData(n)
        }))
})))
}
}))
}
setShellDefaultMaterial(e) {

    const t = e.materials.get("");
    if (!t) return;
    const o = M.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t);
    e.shells.forEach((e => {

        e.getFaces().forEach((e => {

            const i = this.facematerialmap.get(e.tag);
            if ((null  ==  i ? void 0 : i.material)  &&  i.material instanceof HSCore.Material.Material) {

                const t = new HSCore.Material.MaterialDecorator(i.material).getMaterials().materials[0].seekId;
                if (t   == =  o.seekId) return void this.setFaceMaterialPolygon(i.material, e.tag, t)
            }
        const n = !e.tag.includes("s")  &&  e.getSurface().getType()   == =  h.EN_GEO_ELEMENT_TYPE.EN_PLANE;
        this.setFaceDefaultMaterial(e.tag, t, n, o)
    }))
}))
}
setShellDefaultStretchMaterial(e) {

    const t = e.materials.get("");
    t  &&  e.shells.forEach((e => {

        e.getFaces().forEach((e => {

            const o = this.facematerialmap.get(e.tag);
            if ((null  ==  o ? void 0 : o.material)  &&  o.material instanceof HSCore.Material.Material) {

                const i = new HSCore.Material.MaterialDecorator(o.material).getMaterials().materials[0].seekId;
                if (i   == =  t.seekId) return void this.setFaceMaterialPolygon(o.material, e.tag, i)
            }
        const i = !e.tag.includes("s")  &&  e.getSurface().getType()   == =  h.EN_GEO_ELEMENT_TYPE.EN_PLANE;
        this.setFaceDefaultMaterial(e.tag, t, i)
    }))
}))
}
setFaceDefaultMaterial(e, t, o = !0, i) {

    var n;
    if (!e  ||  !t) return;
    const r = t;
    if (r.pats  &&  r.regions) {

        const t = new c.MixPaveApi,
        o = HSCore.Material.Material.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL),
        i = t.loadMixPave(r);
        o.mixpaint = new d.MixPaint;
        const n = i.clone();
        o.mixpaint.mixPave = n,
        this.setFaceMaterialByTag(e, o)
    } else {

    const o = null   == =  (n = this.defaultmaterialmap.get(e))  ||  void 0   == =  n ? void 0 : n.material;
    if (o  &&  o.seekId   == =  t.seekId) {

        const e = HSCore.Util.NCParametricModelMaterial.getMaterialInfo(o);
        if (e.rotation  ! ==   t.rotation  ||  e.offsetX  ! ==   t.offsetX  ||  e.offsetY  ! ==   t.offsetY  ||  e.scaleX  ! ==   t.scaleX  ||  e.scaleY  ! ==   t.scaleY) return
    }
const r = M.NCParametricModelMaterialDataUtil.isOldVersion(t);
r  &&  (t.userDefined = {

    notExtendImageToFitFace: "stretch"  ! ==   t.paveMethod
});
const a = i  &&  (null  ==  i ? void 0 : i.seekId)   == =  t.seekId ? i : M.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t);
this.setMaterialData(e, a),
r  &&  this._collectOldVerionMaterialData(e)
}
}
_combineMaterialDataSingleGraphicsFace(e) {

    const t = this.getFaceTagByMeshKey(e.meshKey);
    this.isOldVersionMaterialData(t)  ||  f.ModelGraphicsHelper.getInstance().offsetFaceUVToLeftBottom(e),
    super._combineMaterialDataSingleGraphicsFace(e, t)
}
_collectOldVerionMaterialData(e) {

    this._defaultOldVersionMaterialDataSet  ||  (this._defaultOldVersionMaterialDataSet = new Set),
    this._defaultOldVersionMaterialDataSet.add(e)
}
isOldVersionMaterialData(e) {

    var t;
    return !!(null   == =  (t = this._defaultOldVersionMaterialDataSet)  ||  void 0   == =  t ? void 0 : t.has(e))
}
updatePositionFromMeta(e, t = !1) {

    var o,
    i,
    n;
    t  ||  (this.x = (null   == =  (o = e.position)  ||  void 0   == =  o ? void 0 : o.x)  ||  0, this.y = (null   == =  (i = e.position)  ||  void 0   == =  i ? void 0 : i.y)  ||  0, this.z = (null   == =  (n = e.position)  ||  void 0   == =  n ? void 0 : n.z)  ||  0)
}
updateSizeFromMeta(e, t = !1) {

    this.XLength = e.xLength,
    this.YLength = e.yLength,
    this.ZLength = e.zLength
}
generateChildren(e, t) {

    const o = [];
    if (e.dataModel.lightSlots  &&  e.dataModel.lightSlots.length > 0)
    for (const t of e.dataModel.lightSlots) {

        const e = this.generateParametricSelfLightSlot(t);
        if (this.addChild(e), t.material) {

            e.getBrep();
            const o = S.MaterialData.create(t.material);
            e.getAllFaceTags().forEach((t => {

                e.setFaceMaterialDataByTag(t, o)
            }))
    }
o.push(e)
}
if (e.dataModel.moldings  &&  e.dataModel.moldings.length > 0)
for (const t of e.dataModel.moldings) {

    const e = this.getMetaBySeekIdSync(t.seekId),
    o = this.generateParametricSelfMolding(t, e);
    this.addChild(o)
}
if (e.dataModel.lightBands  &&  e.dataModel.lightBands.length > 0)
for (const t of e.dataModel.lightBands) {

    const e = this.generateParametricSelfLightBand(t);
    this.addChild(e)
}
}
generateParametricSelfLightSlot(e) {

    const t = "parametricCeilingAddSlot-" + e.uniqueKey + "-" + this.id,
    o = this.selfHostLightSlots.filter((e => e.lightSlotId   == =  t));
    if (0  ! ==   o.length) {

        const t = o[0];
        return t.lightBandInitialized = !1,
        t.parameters = Object.assign(Object.assign({
        }, t.parameters), {

        aLength: e.profileHeight,
        bLength: e.profileWidth,
        pathCoedge3dsTags: e.path,
        faceTag: e.faceTag,
        coord: e.coord
    }),
t
}
const i = new p.NCustomizedModelLightSlot,
n = {

    aLength: e.profileHeight,
    bLength: e.profileWidth,
    flipVertical: e.flipY,
    flip: e.flip,
    pathCoedge3dsTags: e.path,
    faceTag: e.faceTag,
    relyerId: this.id,
    coord: e.coord
};
return i.init(n),
i.lightSlotId = t,
this.selfHostLightSlots.push(i),
i
}
removeParametricSelfLightSlot(e) {

    if (!e.includes("parametricCeilingAddSlot-")) return !1;
    const t = this.selfHostLightSlots.filter((t => t.lightSlotId   == =  e));
    let o;
    if (0   == =  t.length  &&  (o = t[0].id, this.selfHostLightSlots = this.selfHostLightSlots.filter((t => t.lightSlotId  ! ==   e))), !o) {

        const t = this.getLightSlotEntities().filter((t => t.lightSlotId   == =  e));
        t.length > 0  &&  (o = t[0].id)
    }
if (this.properties  &&  this.parameters.propertytree  &&  this.parameters.modelData) {

    const t = this.parameters.modelData.dataModel.lightSlots,
    o = null  ==  t ? void 0 : t.find((t => e.includes(t.uniqueKey)));
    if (o) {

        const e = o.eId,
        t = E.NCustomizedParametricModelUtil.findLightSlotNodeByEid(this.parameters.propertytree, e);
        t  &&  t.onEnter(t, !1)
    }
}
return !!o  &&  (this.removeChild(o), !0)
}
generateParametricSelfLightBand(e) {

    const t = "parametricCeilingAddBand-" + e.uniqueKey + "-" + this.id,
    o = this.selfHostLightBands.filter((e => e.lightBandId   == =  t));
    if (0  ! ==   o.length) {

        const t = o[0];
        return t.parameters = Object.assign(Object.assign({
        }, t.parameters), {

        pathCoedge3dsTags: e.path,
        faceTag: e.faceTag,
        coord: e.coord
    }),
t
}
const i = new C.NCustomizedModelLightBand,
n = {

    flip: e.flip,
    flipVertical: e.flipY,
    pathCoedge3dsTags: e.path,
    faceTag: e.faceTag,
    relyerId: this.id,
    coord: e.coord,
    profileWidth: e.profileWidth,
    profileHeight: e.profileHeight
};
return i.init(n),
i.lightBandId = t,
this.selfHostLightBands.push(i),
i
}
removeParametricSelfLightBand(e) {

    if (!e.includes("parametricCeilingAddBand-")) return !1;
    const t = this.selfHostLightBands.filter((t => t.lightBandId   == =  e));
    let o;
    if (0   == =  t.length  &&  (o = t[0].id, this.selfHostLightBands = this.selfHostLightBands.filter((t => t.lightBandId  ! ==   e))), !o) {

        const t = this.getLightBandEntities().filter((t => t.lightBandId   == =  e));
        t.length > 0  &&  (o = t[0].id)
    }
return !!o  &&  (this.removeChild(o), !0)
}
generateParametricSelfMolding(e, t) {

    const o = "parametricCeilingAddMolding-" + e.uniqueKey + "-" + this.id;
    let i;
    if (i = this instanceof HSCore.Model.NCPBackgroundWallBase ? this.selfHostMoldings.filter((t => {

        var i, n, r, a;
        return t.moldingId   == =  o  &&  t.metadata.seekId   == =  e.seekId  &&  (null   == =  (i = t.parameters)  ||  void 0   == =  i ? void 0 : i.materialData.seekId)   == =  (null   == =  (n = e.material)  ||  void 0   == =  n ? void 0 : n.seekId)  &&  (null   == =  (r = t.parameters)  ||  void 0   == =  r ? void 0 : r.profileWidth)   == =  e.profileWidth  &&  (null   == =  (a = t.parameters)  ||  void 0   == =  a ? void 0 : a.profileHeight)   == =  e.profileHeight
    })) : this.selfHostMoldings.filter((e => e.moldingId   == =  o)), 0  ! ==   i.length) {

    const t = i[0],
    {

        relyerId: o,
        pathCoedge3dsTags: n,
        faceTag: r
    } = this.calcParametricMoldingSweepPath(e);
return t.parameters.relyerId  ! ==   o ? t.parameters = Object.assign(Object.assign({
}, t.parameters), {

relyerId: o,
pathCoedge3dsTags: n,
faceTag: r,
flipHorizontal: e.flipX,
flipVertical: e.flipY,
flip: e.flip,
offsetX: e.offsetX,
offsetY: e.offsetY,
coord: e.coord
}) : t.parameters = Object.assign(Object.assign({
}, t.parameters), {

coord: e.coord,
relyerId: o,
pathCoedge3dsTags: n,
faceTag: r
}),
t
}
const n = new u.NCustomizedModelMolding,
{

    relyerId: r,
    pathCoedge3dsTags: a,
    faceTag: s
} = this.calcParametricMoldingSweepPath(e),
l = e.material  ||  HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL,
c = HSCore.Material.MaterialData.create(l),
d = {

    seekId: t.seekId,
    profile: t.profile,
    previewProfile: t.profile,
    relyerId: r,
    profileHeight: e.profileHeight,
    profileWidth: e.profileWidth,
    flipHorizontal: e.flipX,
    flipVertical: e.flipY,
    flip: e.flip,
    offsetX: e.offsetX,
    offsetY: e.offsetY,
    pathCoedge3dsTags: a,
    faceTag: s,
    materialData: c,
    normalTexture: t.normalTexture,
    normalTextureHigh: t.normalTextureHigh,
    iconSmall: t.iconSmallURI,
    contentType: t.contentType.getTypeString(),
    coord: e.coord
};
n.init(Object.assign(Object.assign({
}, t), {

contentTypeStr: t.contentType.getTypeString()
}), d),
n.moldingId = o;
const h = this.selfHostMoldings.findIndex((e => e.moldingId   == =  n.moldingId));
return -1  ! ==   h ? this.selfHostMoldings.splice(h, 1, n) : this.selfHostMoldings.push(n),
n
}
removeParametricSelfMolding(e) {

    if (!e.includes("parametricCeilingAddMolding-")) return !1;
    const t = this.selfHostMoldings.filter((t => t.moldingId   == =  e));
    let o;
    if (0  ! ==   t.length  &&  (o = t[0].id, this.selfHostMoldings = this.selfHostMoldings.filter((t => t.moldingId  ! ==   e))), !o) {

        const t = this.getMoldingEntities().filter((t => t.moldingId   == =  e));
        t.length > 0  &&  (o = t[0].id)
    }
if (this.properties  &&  this.parameters.propertytree  &&  this.parameters.modelData) {

    const t = this.parameters.modelData.dataModel.moldings,
    o = null  ==  t ? void 0 : t.find((t => e.includes(t.uniqueKey)));
    if (o) {

        const e = o.eId,
        t = E.NCustomizedParametricModelUtil.findMoldingNodeByEid(this.parameters.propertytree, e);
        t  &&  t.onEnter(t, !1)
    }
}
return !!o  &&  (this.removeChild(o), !0)
}
calcParametricMoldingSweepPath(e) {

    if (!e.parentSlotId) return {

        relyerId: this.id,
        pathCoedge3dsTags: e.path,
        faceTag: e.faceTag
    };
const t = this.getParametricSelfLightSlot(e.parentSlotId);
if (!t) return {

    relyerId: this.id,
    pathCoedge3dsTags: e.path,
    faceTag: e.faceTag
};
const o = t.id,
i = t.calcParametricLightSlotHostMoldingSweepPath();
return i ? {

    relyerId: o,
    pathCoedge3dsTags: i.pathCoedge3dsTags,
    faceTag: i.faceTag
} : {

relyerId: this.id,
pathCoedge3dsTags: e.path,
faceTag: e.faceTag
}
}
clearAllSelfGeneratedSweepers() {

    const e = Object.values(this.children);
    for (const t of e) (t instanceof p.NCustomizedModelLightSlot  &&  t.lightSlotId.includes("parametricCeilingAddSlot-")  ||  t instanceof C.NCustomizedModelLightBand  &&  t.lightBandId.includes("parametricCeilingAddBand-")  ||  t instanceof u.NCustomizedModelMolding  &&  t.moldingId.includes("parametricCeilingAddMolding-"))  &&  this.removeChild(t)
}
clearSweeperCachesByEids(e) {

    for (const t of e) {

        const e = t.toString();
        this.selfHostLightSlots = this.selfHostLightSlots.filter((t => {

            const o = t.lightSlotId.replace("parametricCeilingAddSlot-", "");
            return o  ! ==   e  &&  !o.startsWith(e + ".")
        })),
    this.selfHostMoldings = this.selfHostMoldings.filter((t => {

        const o = t.moldingId.replace("parametricCeilingAddMolding-", "");
        return o  ! ==   e  &&  !o.startsWith(e + ".")
    }))
}
}
getParentRoom() {

    const e = this.getHost();
    let t = e;
    if (e instanceof HSCore.Model.Wall  &&  (t = HSCore.Util.Face.getHostFaceFromWall(e, this)), t instanceof y.Face) {

        const e = t.roomInfos;
        if (e  &&  e.length) {

            const t = e[0].floors;
            if (t  &&  t.length) return t[0]
        }
}
}
traversePropertyTree(e, t) {

    if (!e) return;
    const o = e.boolInputData ? e.boolInputData : e;
    if (void 0  ! ==   !!o.value  &&  o.eId) {

        const e = o.name,
        i = o.value;
        t.set(e, i)
    }
if (e.children)
for (const o of e.children) this.traversePropertyTree(o, t)
}
dirtyChildModels(e = !1, t = !1, o = !1) {

    Object.values(this.children).forEach((t => {

        (t instanceof HSCore.Model.NCustomizedModelMolding  ||  t instanceof HSCore.Model.NCustomizedModelLightSlot  ||  t instanceof HSCore.Model.NCustomizedModelLightBand)  &&  (e ? t.dirtyGeometry() : t.dirty())
    }))
}
getIO() {

    return x.instance()
}
map2record(e) {

    const t = {
    };
for (const [o, i] of e) t[o] = i;
return t
}
getParametricSelfSweeper(e) {

    return this.getParametricSelfLightSlot(e)  ||  this.getParametricSelfMolding(e)
}
getParametricSelfLightSlot(e) {

    const t = "parametricCeilingAddSlot-" + e + "-" + this.id,
    o = this.getLightSlotEntities().filter((e => e.lightSlotId   == =  t));
    if (o  &&  0  ! ==   o.length) return o[0]
}
getParametricSelfMolding(e) {

    const t = "parametricCeilingAddMolding-" + e + "-" + this.id,
    o = this.getMoldingEntities().filter((e => e.moldingId   == =  t));
    if (o  &&  0  ! ==   o.length) return o[0]
}
getParametricSelfMoldingsByEID(e) {

    const t = this.getAllParametricSelfMoldings();
    return t.length ? t.filter((t => {

        const o = t.moldingId.replace("parametricCeilingAddMolding-", "");
        return !(o  ! ==   e  &&  o  ! ==   e + "-" + this.id  &&  !o.startsWith(e + "."))
    })) : []
}
getParametricSelfLightSlotsByEID(e) {

    const t = this.getAllParametricSelfLightSlots();
    return t.length ? t.filter((t => {

        const o = t.lightSlotId.replace("parametricCeilingAddSlot-", "");
        return !(o  ! ==   e  &&  !o.startsWith(e + "."))
    })) : []
}
getAllParametricSelfMoldings() {

    return this.getMoldingEntities().filter((e => e.moldingId.includes("parametricCeilingAddMolding-")))
}
getAllParametricSelfLightSlots() {

    return this.getLightSlotEntities().filter((e => e.lightSlotId.includes("parametricCeilingAddSlot-")))
}
getFaceProjectionPlane(e, t) {

    const o = super.getFaceProjectionPlane(e, t);
    if (!o) return o;
    if (!t) {

        const o = this.getGraphicsData().faces.get(e);
        if (!o) return;
        t = o
    }
const i = new m.UVCoordHelper(new h.Coordinate3),
n = t.facePaths[0].map((e => new h.Vector3(e))),
r = i.getReasonableXRay(new h.Vector3(o.normal), n);
return o.xRay = r,
o
}
getGraphicsOption(e, t = !0, o = !1) {

    return {

        isCeiling: !1,
        entityTag: this.tag,
        getEdge: e,
        useHighResolution: t,
        useDynamicResolution: o,
        isLightSlot: !1,
        isLightband: !1,
        isMolding: !1,
        sketchModelType: "GROUPFACE",
        documentId: this.tag
    }
}
getPlaneFaces() {

    const e = [];
    for (const t of this.breps) {

        const o = t.getFaces();
        for (const t of o)
        if (t.getSurface().isPlane()) {

            const o = this.getMeshKeyByFaceTag(t.tag);
            e.push(o)
        }
}
return e
}
mirror(e) {

    const t = _.cloneDeep(this.parameters);
    if (t.roomLoop  &&  (t.roomLoop.scale(.001).transform(e.matrix3).scale(1e3), t.roomLoop.isAnticlockwise()  ||  t.roomLoop.reverse()), t.rotation  &&  (e.type   == =  P.MirrorType.Horizontal ? t.rotation = [0, 90, 180, 270, 0][(360 - t.rotation) / 90] : t.rotation = [0, 90, 180, 270, 0][(180 - t.rotation) / 90]), t.targetFaceInfo  &&  (t.targetFaceInfo.outer  &&  t.targetFaceInfo.outer.length > 0  &&  (t.targetFaceInfo.outer = t.targetFaceInfo.outer.map((t => new h.Vector3(t).transform(e.matrix4).toXYZ())), t.targetFaceInfo.outer.reverse()), t.targetFaceInfo.newOuter  &&  t.targetFaceInfo.newOuter.length > 0  &&  (t.targetFaceInfo.newOuter = t.targetFaceInfo.newOuter.map((t => new h.Vector3(t).transform(e.matrix4).toXYZ())), t.targetFaceInfo.newOuter.reverse()), t.targetFaceInfo.holes  &&  t.targetFaceInfo.holes.length > 0)) {

        const o = [];
        t.targetFaceInfo.holes.forEach((t => {

            const i = t.map((t => new h.Vector3(t).transform(e.matrix4).toXYZ()));
            i.reverse(), o.push(i)
        })),
    t.targetFaceInfo.holes = o
}
this.parameters = t,
this.initModelDocument(this.parameters)
}
generatePropertyPanelDatas(e) {

}
getChildByEId(e) {

}
getBrepGraphicsDataByEId(e) {

}
getSizeRangeByMeta(e) {

    const t = {
    };
if (!e) return t;
const o = E.NCustomizedParametricModelUtil.unZipDocFile(e.userFreeData),
i = null  ==  o ? void 0 : o.doc,
n = {

    W: 1e3 * this.XSize,
    H: 1e3 * this.ZSize,
    D: 1e3 * this.YSize
};
if (i)
for (const e of ["W", "H", "D"]) {

    const o = i.find((t => "VariableElement"   == =  t._ctor_  &&  t.name   == =  e));
    o  &&  (o.limitType ? o.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION ? t[e] = {

        type: l.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION,
        value: n[e]
    } : o.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL ? t[e] = {

    type: l.expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL,
    value: [Number(o.minValue), Number(o.maxValue)]
} : o.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.FIXED ? t[e] = {

type: l.expr.EN_VARIABLE_LIMIT_TYPE.FIXED,
value: Number(o.expression.statement)
} : o.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS ? t[e] = {

type: l.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS,
value: o.options.map((e => Number(e)))
} : o.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.INCREMENT  &&  (t[e] = {

type: l.expr.EN_VARIABLE_LIMIT_TYPE.INCREMENT,
value: Number(o.expression.statement),
minValue: Number(o.minValue),
maxValue: Number(o.maxValue),
step: Number(o.step)
}) : t[e] = {

type: l.expr.EN_VARIABLE_LIMIT_TYPE.NONE
})
}
return t
}
isSizeInRangeByMeta(e, t) {

    const o = this.getSizeRangeByMeta(e);
    return this._checkSizeByRange(o, t)
}
getSizeRange() {

    const e = this.metadata;
    return this.getSizeRangeByMeta(e)
}
isSizeInRange(e) {

    const t = this.getSizeRange();
    return this._checkSizeByRange(t, e)
}
getSizeRangeInterval() {

    const e = T.PARAMETRIC_MODEL_SIZE_MIN,
    t = T.PARAMETRIC_MODEL_SIZE_MAX,
    o = {

        W: [e,
            t],
        H: [e,
            t],
        D: [e,
            t]
    },
i = this.getSizeRange();
for (const e of Object.keys(i)) switch (i[e].type) {

    case l.expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL:
    o[e] = i[e].value;
    break;
    case l.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS:
    o[e] = [Math.min(...i[e].value),
        Math.max(...i[e].value)];
    break;
    case l.expr.EN_VARIABLE_LIMIT_TYPE.FIXED:
    case l.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION:
    o[e] = [i[e].value,
        i[e].value];
    break;
    case l.expr.EN_VARIABLE_LIMIT_TYPE.INCREMENT:
    o[e] = [i[e].minValue,
        i[e].maxValue]
}
return o
}
_checkSizeByRange(e, t) {

    let o = !0;
    const i = (e, t) => {

        if (void 0   == =  t) return !1;
        if (e.type   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL) {

            if (t > e.value[1]  ||  t < e.value[0]) return !1
        } else if (e.type   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.FIXED  ||  e.type   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION) {

        if (t  ! ==   e.value) return !1
    } else if (e.type   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS) {

    if (!e.value.includes(t)) return !1
} else if (e.type   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.INCREMENT) {

if (t < e.minValue) return !1;
if (t > e.maxValue) return !1;
if ((t - e.minValue) % e.step  !=  0) return !1
}
return !0
};
for (const n of Object.keys(t))
if (void 0  ! ==   t[n]  &&  e[n]  &&  !i(e[n], t[n])) {

    o = !1;
    break
}
return o
}
_flipModel() {

    super._flipModel(),
    this.dirtyClipGeometry()
}
getOriginSize() {

    const e = {

        W: 1e3 * this.metadata.XLength,
        H: 1e3 * this.metadata.ZLength,
        D: 1e3 * this.metadata.YLength
    },
t = E.NCustomizedParametricModelUtil.unZipDocFile(this.metadata.userFreeData),
o = null  ==  t ? void 0 : t.doc;
if (o) {

    const t = {

        W: 1e3 * this.XSize,
        H: 1e3 * this.ZSize,
        D: 1e3 * this.YSize
    };
for (const i of ["W", "H", "D"]) {

    const n = o.find((e => "VariableElement"   == =  e._ctor_  &&  e.name   == =  i));
    n  &&  (n.limitType   == =  l.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION ? e[i] = t[i] : e[i] = Number(n.expression.statement))
}
}
return e
}
}
i([(0, g.EntityField)({

        partialSet(e) {

            this.__parameters = e
        },
    binaryEqual: () => !1
})], I.prototype, "parameters", void 0),
i([(0, g.EntityField)({

        binaryEqual: () => !1
    })], I.prototype, "selfHostLightSlots", void 0),
i([(0, g.EntityField)({

        binaryEqual: () => !1
    })], I.prototype, "selfHostMoldings", void 0),
i([(0, g.EntityField)({

        binaryEqual: () => !1
    })], I.prototype, "selfHostLightBands", void 0),
t.NCustomizedParametricModel = I,
r.Entity.registerClass(HSConstants.ModelClass.NCustomizedParametricModel, I)
}
