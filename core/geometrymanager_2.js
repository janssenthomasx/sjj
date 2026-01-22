/**
 * Module: GeometryManager
 * Original ID: 59838
 * Exports: GeometryManager
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__awaiter  ||  function (e, t, o, i) {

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
t.GeometryManager = void 0;
const n = o(82625),
r = o(47264),
a = o(1316),
s = o(38361),
l = o(32002),
c = o(29594),
d = o(40884),
h = o(17947),
u = o(2387),
g = o(55949),
p = o(41464),
f = o(24292),
m = o(62266),
y = o(55256),
_ = o(20307),
C = o(41861);
t.GeometryManager = class {

    constructor(e) {

        this.geometries = new Map,
        this._wallCachedData = new Map,
        this._faceCachedData = new Map,
        this.entityId2GeomObject = new Map,
        this._dirtyObjectMap = new Map,
        this._layerInfo = new Map,
        this._contentClipperInfo = new Map,
        this._customizedModelCacheMap = new Map,
        this._faceGeomInfoMap = new Map,
        this._view3dCache = new c.Cache,
        this._fgiScene = null,
        this.layerDiscretePoints = new Map,
        this.floorplan = e,
        this.profileFactory = new s.ProfileFactory,
        this.geometryFactory = new l.GeometryFactory,
        this._context = this._createView3DContext(),
        this._fgiScene = new a.Scene(e.scene, this._context, void 0),
        this._paintService = h.PaintService.instance(),
        this.signalLayerInfoChanged = new HSCore.Util.Signal(this)
    }
openDocument() {

    this._layerInfo.clear(),
    this._view3dCache.clear(),
    this._fgiScene  &&  this._fgiScene.clear(),
    this._fgiScene = new a.Scene(this.floorplan.scene, this._context, void 0)
}
_createView3DContext() {

    const e = this._dirtyObjectMap;
    return {

        enableModelClip: !1,
        WallGeometryService: this,
        createViewModel(t, o) {

            const i = this.WallGeometryService.geometryFactory.createViewModel(t, this, o);
            return i  &&  e.set(t.id, i),
            i
        },
    setGraphicsData: this._view3dCache.setGraphicsData.bind(this._view3dCache),
    removeGraphicsData: this._view3dCache.removeGraphicsData.bind(this._view3dCache),
    setHighResolutionGraphicsData: this._view3dCache.setHighResolutionGraphicsData.bind(this._view3dCache),
    removeHighResolutionGraphicsData: this._view3dCache.removeHighResolutionGraphicsData.bind(this._view3dCache),
    convertUnit: this._view3dCache.convertUnit.bind(this._view3dCache),
    objectMap: this.entityId2GeomObject,
    dirtyObjectMap: this._dirtyObjectMap
}
}
duplicateMeshesRemove(e, t) {

    const o = new Map,
    i = new Map,
    n = new Map,
    r = new Map;
    t.forEach((e => {

        o.set(e.meshKey, e)
    }));
const a = [];
e.forEach((e => {

    if (e  &&  e.customAttrs  &&  e.customAttrs.needGroup  &&  e.seekId)
    if (i.has(e.seekId)) {

        const t = i.get(e.seekId);
        if (e.entityId   == =  t) {

            const t = n.get(e.seekId);
            t.push(o.get(e.mesh)), n.set(e.seekId, t)
        } else {

        const t = n.get(e.seekId);
        let o = r.get(e.seekId);
        e.mesh = t[o].meshKey, o++, o   == =  t.length  &&  (o = 0), r.set(e.seekId, o)
    }
} else r.set(e.seekId, 0), n.set(e.seekId, [o.get(e.mesh)]), i.set(e.seekId, e.entityId)
}));
const s = new Map;
return e.forEach((e => {

    if (e.mesh  &&  !s.has(e.mesh)) {

        const t = o.get(e.mesh);
        a.push(t), s.set(e.mesh, t)
    }
})),
{

    meshDefs: a,
    objects: e
}
}
getAllGraphicsData(e = []) {

    Array.from(this._dirtyObjectMap.values()).forEach((e => {

        e.update(!0)
    })),
this.updateFaceWorldMatrixOfOpening(),
this._fgiScene  &&  this._fgiScene.update();
const t = this._view3dCache.getAllGraphicsData(e);
return this.compositeGraphicsData(t)
}
getAllGraphicsDataAsync(e = !1, t) {

    return i(this, void 0, void 0, (function* () {

        this.refershLayerDiscretePoints(e);
        const o = [],
        i = t => e  &&  t  &&  t.needGenerateHighResolutionData  &&  t.needGenerateHighResolutionData();
        return Array.from(this._dirtyObjectMap.values()).forEach((e => {

            e  &&  !i(e)  &&  e.update(!0)
        })), e  &&  Array.from(this.entityId2GeomObject.values()).forEach((t => {

        i(t)  &&  t.entity  &&  !this._view3dCache.hasHighResolutionGraphicsData(t.entity.id)  &&  o.push(t.updateAsync(!0, e))
    })), Promise.all(o).then((() => {

    this.updateFaceWorldMatrixOfOpening(), this._fgiScene  &&  this._fgiScene.update();
    const o = e ? this._view3dCache.getAllHighResolutionGraphicsData(t) : this._view3dCache.getAllGraphicsData(t);
    return this.compositeGraphicsData(o)
}))
}))
}
updateFaceWorldMatrixOfOpening() {

    this.floorplan.forEachOpening((e => {

        e.forEachFace((e => {

            const t = this.entityId2GeomObject.get(e.id);
            t  &&  t.updateWorldMatrix(!0)
        }))
}))
}
getGraphicsDataByOptions(e, t) {

    const {

        appendArray: o
    } = HSCore.Util.Array,
i = {

    meshDefs: [],
    objects: []
};
if (!e) return i;
let n;
for (let r = 0, a = e.length; r < a; r++) {

    const a = e[r];
    if (!a) continue;
    const s = this.entityId2GeomObject.get(a.ID);
    s  &&  (void 0  ! ==   a.cutHeight3d  &&  a.patchFace ? (s.onUpdate(a), s.geometryDirty = !0, n = s.toGraphicsData(), this._view3dCache.convertUnit(i.objects, i.meshDefs)) : n = s.geometry, this.compositeGraphicsData(n, {

        setCustomAttrs: a.setCustomAttrs  ||  !1,
        forceVisibilityMap: t
    }), o(i.meshDefs, n.meshDefs), o(i.objects, n.objects))
}
return i
}
refershLayerDiscretePoints(e) {

    var t;
    if (this.layerDiscretePoints.clear(), e) {

        const e = null   == =  (t = this._fgiScene)  ||  void 0   == =  t ? void 0 : t.entity;
        e  &&  Object.values(e.layers).forEach((e => {

            const t = y.DiscreteParameter.NORMAL;
            this.layerDiscretePoints.set(e.id, this._getLayerDiscreteControlPoints(e, t))
        }))
}
}
convertUnit(e, t) {

    this._view3dCache.convertUnit(e, t)
}
getUpdatedGraphicsData() {

    return this._fgiScene  &&  this._fgiScene.update(),
    this.compositeGraphicsData({

        objects: [],
        meshDefs: []
    })
}
getGraphicsDataAsync(e, t) {

    const o = this.entityId2GeomObject.get(e);
    if (!o) return;
    let i = !(!t  ||  !t.forceRefresh)  &&  t.forceRefresh;
    return this._dirtyObjectMap.has(e)  &&  (i = !0),
    o.updateAsync(i).then((() => this.compositeGraphicsData(o._cachedData, t)))
}
getGraphicsData(e, t) {

    const o = this.entityId2GeomObject.get(e);
    if (!o) return;
    let i = !(!t  ||  !t.forceRefresh)  &&  t.forceRefresh;
    return this._dirtyObjectMap.has(e)  &&  (i = !0),
    o.update(i),
    this.compositeGraphicsData(o._cachedData, t)
}
getGeometryObject(e) {

    const t = this.entityId2GeomObject.get(e);
    if (t) return t.update(),
    t
}
getGeometryObjectWithoutUpdate(e) {

    return this.entityId2GeomObject.get(e)
}
getGeometry(e, t) {

    if (!e) return null;
    if (e instanceof p.Wall) return this.getWallGeometry(e);
    if (e instanceof m.NCustomizedStructure  ||  e instanceof m.NCustomizedBeam) {

        const t = e.geometry;
        return t  &&  0  ! ==   t.length ? {

            geometry: t,
            indices: null  ==  t ? void 0 : t.map(((e, t) => t))
        } : null
}
if (e instanceof n.Face) {

    const o = this.getFaceGeometry(e);
    return t  &&  t.includeHoles ? o : o  &&  o.outer
}
return null
}
getRoomGeometry(e) {

    if (!(e instanceof r.Floor)) return null;
    const t = HSCore.Util.Floor.getFloorCeiling(e);
    if (!t) return {

        floor: null,
        ceiling: null
    };
const o = this.getFaceGeometry(e),
i = this.getFaceGeometry(t);
return {

    floor: o  &&  o.outer,
    ceiling: i  &&  i.outer
}
}
getFaceRoomInfo(e) {

    const t = HSCore.Util.Layer.getEntityLayer(e);
    if (!t) return;
    const o = this.getLayerInfo(t);
    return o ? e instanceof r.Floor ? o.getFloorRoomInfo(e) : e instanceof HSCore.Model.Ceiling ? o.getCeilingRoomInfo(e) : o.getFaceRoomInfo(e) : void 0
}
getFaceRoomInfoExt(e) {

    return this.getFaceRoomInfo(e)
}
getFaceWallLoopInfo(e) {

    const t = HSCore.Util.Layer.getEntityLayer(e);
    if (!t) return;
    const o = this.getLayerInfo(t);
    return o ? o.getFaceWallLoopInfo(e) : void 0
}
getLayerInfo(e) {

    if (!e) return;
    let t = this._layerInfo.get(e.id);
    return t  ||  (t = new f.LayerInfo(e), this._layerInfo.set(e.ID, t)),
    t
}
isClosedWallPoint(e) {

    const t = HSCore.Util.Layer.getEntityLayer(e);
    return !!t  &&  !!this.getLayerInfo(t)
}
getContentClipper(e) {

    if (!e) return;
    let t = this._contentClipperInfo.get(e.ID);
    return t  ||  (t = e instanceof m.ParametricModelContent ? new _.NCPContentClipper(e) : new d.ContentClipper(e), this._contentClipperInfo.set(e.ID, t)),
    this._contentClipperInfo.get(e.ID)
}
getWallInfo(e) {

    if (!e) return;
    const t = e.getUniqueParent(),
    o = this.getLayerInfo(t);
    return o ? o.getWallInfo(e) : void 0
}
getWallRoomsInfo(e) {

    const t = e.getUniqueParent(),
    o = this.getLayerInfo(t);
    return o  &&  o.getWallRoomsInfo(e)  ||  []
}
getInteriorRoomsInfo(e) {

    return this.getWallRoomsInfo(e)
}
dirtyLayerInfo(e) {

    e ? (this._layerInfo.delete(e.id), this.signalLayerInfoChanged.dispatch({

        layer: e
    })) : assert(!1, "undefined layer", "HSCore.Geometrymanager.Error")
}
compositeGraphicsData(e, t) {

    const o = (e, o) => {

        const i = this.entityId2GeomObject.get(e);
        if (!i) return C.Logger.console.warn(`failed to get view object for entity ${
            e
        }`),
    void (o.isValid = !1);
    (!t  ||  t  &&  !1  ! ==   t.updateMatrix)  &&  i.updateWorldMatrix(!0),
    o.isValid = !0;
    const n = i.entity;
    if (!n) return;
    let r = n.getUniqueParent()  ||  n.getFirstParent();
    if (!r) {

        const e = n.customizedParent;
        e  &&  (r = e.getUniqueParent()  ||  n.getFirstParent())
    }
if (r) {

    if (!t  ||  t  &&  t.setCustomAttrs) {

        const e = i.updateRoomCustomAttrs();
        o.customAttrs = e
    }
o.matrixWorld = i.matrixWorld ? i.matrixWorld.clone() : void 0,
o.isVisible = n.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  n.isFlagOff(HSCore.Model.EntityFlagEnum.removed),
n.getParentsInPath().find((e => !(e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.removed))))  &&  (o.isVisible = !1)
}
},
i = new Map;
return e ? (e.objects = e.objects.filter((e => ((e, n) => {

    if (e.skipComposite) return !0;
    let r = i.get(n);
    return r  ||  (r = {
    }, o(n, r), i.set(n, r)), !!r.isValid  &&  !!r.isVisible  &&  (e.customAttrs = Object.assign(e.customAttrs, r.customAttrs), e.visible = r.isVisible, (null  ==  t ? void 0 : t.invMatrix) ? e.matrixWorld = r.matrixWorld ? r.matrixWorld.clone().premultiply(t.invMatrix) : void 0 : e.matrixWorld = r.matrixWorld ? r.matrixWorld.clone() : void 0, !0)
})(e, e.entityId)), this), e) : null
}
getWallGeometry(e) {

    return {

        geometry: e.geometry,
        indices: [0,
            1,
            2,
            3]
    }
}
getFaceGeometry(e) {

    return e.rawGeometry
}
getWallBorderGeometry(e) {

    return e.geometry
}
isValidFaceGeometry(e) {

    if (!(e instanceof HSCore.Model.Face)) return !1;
    let t = this.geometries.get(e.id);
    if (!t) {

        const o = {

            database: this._faceCachedData,
            manager: this
        };
    t = this.profileFactory.createFaceProfile(e, o),
    t  &&  this.geometries.set(e.id, t)
}
return t  &&  t.isValidFaceGeometry()
}
clearCacheFaceGeomInfo(e) {

    e ? this._faceGeomInfoMap.delete(e) : this._faceGeomInfoMap.clear()
}
getFaceGeomInfo(e) {

    if (e instanceof HSCore.Model.Face) {

        if (!this._faceGeomInfoMap.has(e.id)) {

            const t = this.entityId2GeomObject.get(e.id);
            if (t) {

                const o = t.provider.getFacePath(e);
                let i;
                i = o  &&  o.surface  &&  o.surface.planePath ? o.surface.planePath : o;
                const n = t.getMatrixToLocal(i);
                t.geometryDirty  &&  t.onUpdate();
                const r = t.matrix,
                a = t.faceInfo;
                this._faceGeomInfoMap.set(e.id, {

                    faceGeomPath: o,
                    matrixToLocal: n,
                    faceInfo: a,
                    matrix: r
                })
        }
}
return this._faceGeomInfoMap.get(e.id)
}
}
getCustomizedModelCacheData(e) {

    let t = this._customizedModelCacheMap.get(e);
    return t  ||  (t = {
    }, this._customizedModelCacheMap.set(e, t)),
t
}
removeItem(e) {

    if (!e) return;
    const t = this.geometries.get(e.ID);
    t  &&  (t.clear(), this.geometries.delete(e.ID))
}
clearGeometryCache(e) {

    const t = this.geometries.get(e);
    t  &&  t.clearCachedData()
}
clear() {

    this.clearCacheData(),
    this._fgiScene  &&  (this._fgiScene.clear(), this._fgiScene = null),
    this._wallCachedData.clear(),
    this._faceCachedData.clear(),
    this.entityId2GeomObject.clear(),
    this._dirtyObjectMap.clear(),
    this._layerInfo.clear(),
    this.layerDiscretePoints.clear(),
    this._contentClipperInfo.clear(),
    this._customizedModelCacheMap.clear(),
    this._faceGeomInfoMap.clear()
}
clearCacheData() {

    this._fgiScene  &&  this._fgiScene.clearCache(),
    this.geometries.forEach((function (e) {

        e.clear()
    })),
this.geometries.clear(),
this._view3dCache.clear()
}
clearHighResolutionCacheData() {

    this._view3dCache.clearHighResolutionData()
}
dump() {

    let e = "Total count: " + this.geometries.size;
    return e  +=  "\nEntities: ",
    this.geometries.forEach((function (t, o) {

        e  +=  o, e  +=  " "
    })),
e
}
getPaintsSurfaceData(e) {

    if (this._paintService  &&  e) return this._paintService.getSurfaceData(e)
}
getPaintsSurfaceDataForFloor(e) {

    if (!(this._paintService  &&  e  &&  e instanceof HSCore.Model.Floor)) return null;
    const t = this.entityId2GeomObject.get(e.id);
    if (!t) return null;
    const o = t.getBottomFaceGeometries();
    return !o  ||  o.length < 1 ? null : this._paintService.getSurfaceData(e, o)
}
getMixPaintData(e) {

    if (!(this._paintService  &&  e  &&  e instanceof HSCore.Model.Face)) return null;
    const t = this.entityId2GeomObject.get(e.id);
    if (!t) return null;
    let o;
    return e instanceof HSCore.Model.Floor  &&  (o = t.getBottomFaceGeometries()),
    this._paintService.getMixPaintData(e, o)
}
getPaintsData(e, t) {

    if (this._paintService  &&  e) return this._paintService.getMixPaints(e, t)
}
getPinhuaPaintsData(e) {

    if (this._paintService) return this._paintService.getPinhuaPaintData(e)
}
getMixPaintsDataForDWG(e, t) {

    if (this._paintService) return this._paintService.getMixpaintDataForDWG(e, t)
}
getNormalGraphicsData(e, t, o) {

    return u.PaintHandler.getNormalGraphicsData(e, t, o)
}
getSurfaceMeta(e, t) {

    return (0, g.getSurfaceMeta)(e, t)
}
_getFaceGeometry(e) {

    let t = this.geometries.get(e.id);
    if (!t) {

        const o = {

            database: this._faceCachedData,
            manager: this
        };
    t = this.profileFactory.createFaceProfile(e, o),
    t  &&  this.geometries.set(e.id, t)
}
if (!t  ||  !t.geometry) return;
const o = t.geometry;
return {

    outer: o.outer  &&  o.outer.slice(),
    holes: o.holes  &&  o.holes.map((e => e.slice()))
}
}
_getLayerDiscreteControlPoints(e, t) {

    const o = [];
    return Object.values(e.faces).forEach((e => {

        HSCore.Util.Face.isPlaneDiscreteControl(e)  &&  [e.rawPath.outer].concat(e.rawPath.holes).forEach((e => e.forEach((e => {

            if (!e.isLine3d()) {

                const i = e.discrete(t);
                o.push(i)
            }
    }))))
})),
o
}
static setGlobalSetting(e, t) {

    this._globalSettings  ||  (this._globalSettings = new Map),
    this._globalSettings.set(e, t)
}
static getGlobalSetting(e) {

    var t;
    return null   == =  (t = this._globalSettings)  ||  void 0   == =  t ? void 0 : t.get(e)
}
}
}
