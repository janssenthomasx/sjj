/**
 * Module: WallDecorationHandler
 * Original ID: 503601
 * Exports: WallDecorationHandler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallDecorationHandler = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(990225),
l = n(474537),
s = n(511541),
c = n(216797),
u = n(476056),
d = n(230145),
p = n(833730),
g = n(40950),
h = n(968805),
f = n(170897),
m = n(182988),
v = n(178564),
y = n(196323),
A = n(485997),
C = n(895516),
S = n(814171),
w = n(798663),
_ = n(868722),
M = n(81182),
b = n(565549),
P = n(910028),
x = n(127561),
E = n(163845),
k = n(130387),
H = n(969076),
T = n(318698),
I = n(922167),
R = n(501961),
F = n(893431),
L = n(772943),
D = n(724402),
B = n(905984),
W = n(642007),
U = n(55138),
O = n(809130),
N = n(133107),
z = n(583115),
V = n(440899),
G = n(674479),
j = n(518193),
q = n(635589),
Q = n(857121),
K = i(n(873185)),
Y = n(283552),
J = function(e) {

    return e.baseboardType = "baseboardType",
    e.baseboardTexture = "baseboardTexture",
    e.corniceType = "corniceType",
    e.color = "color",
    e
}(J  ||  {
});
t.WallDecorationHandler = function() {

    return (0, o.default)((function e(t, n) {

        var i = this;
        (0, a.default)(this, e), this.app = void 0, this.selectionMgr = void 0, this.cmdMgr = void 0, this.catalogMgr = void 0, this.contextualToolsPlugin = void 0, this.catalogPlugin = void 0, this.leftmenuPlugin = void 0, this.RightPropertybarPlugin = void 0, this.wallMoldingPlugin = void 0, this.materialImagePlugin = void 0, this.signalTextureLoadSuccess = new q.HSCore.Util.Signal, this.entity = void 0, this.faceType = void 0, this.ceilingMaterialMeta = void 0, this.baseboardEnabled = !1, this.corniceEnabled = !1, this.isEditMaterial = !1, this.isEditSeamMaterial = !1, this.isBaseboardAvailable = !1, this.isCorniceAvailable = !1, this.lockTextureScale = !1, this.lockImageScaleRatio = !0, this._catalogHelper = void 0, this._rightPropertyHelper = void 0, this._editingEntityViewObject = void 0, this._roomHook = new q.HSCore.Util.SignalHook(this), this.dispose = function() {

            i.selectionMgr.signalSelectionChanged.unlisten(i._onSelectionChanged), i.leftmenuPlugin.signalPopulateCustomizedItems.unlisten(i._onPopulateLfetmenuCustomized), i.contextualToolsPlugin.signalRetiringStatusBar.unlisten(i._onRetiringStatusBar), i.signalTextureLoadSuccess.unlisten(i._onSignalTextureLoadSuccess), i.RightPropertybarPlugin.signalPopulatePropertyBar.unlisten(i._onPopulateStatusBar), i._catalogHelper.dispose()
        }, this.applyMold = function(e, t, n) {

        var a = i.entity instanceof q.HSCore.Model.Molding ? i.entity.getUniqueParent()  ||  i.entity.getHost() : i.entity;
        if ((0, G.executeCmd)(i.cmdMgr, e, a, i.faceType, t, n), i.cmdMgr.complete(), i.entity instanceof q.HSCore.Model.Molding) {

            i.selectionMgr.unselectAll();
            var o = a.getMolding(t);
            o  &&  o.length  &&  i.selectionMgr.select(o[0])
        }
}, this.applyToAll = function(e) {

i.applyMold(HSFPConstants.CommandType.ApplyMoldingToAllFace, e)
}, this.applyToAllRooms = function(e) {

i.applyMold(HSFPConstants.CommandType.ApplyMoldingToAllRoomFace, e)
}, this.clearToAllRooms = function(e) {

i.applyMold(HSFPConstants.CommandType.ApplyMoldingToAllRoomFace, e, !1)
}, this.clearMaterial = function() {

(0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.EditMaterial, i.entity, i.faceType, i.contextualToolsPlugin, i.signalTextureLoadSuccess), i.cmdMgr.receive(j.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.clearMaterial), i.cmdMgr.complete()
}, this.changeWallMoldingType = function(e) {

if (e instanceof q.HSCore.Model.Cornice  ||  e instanceof q.HSCore.Model.Baseboard  ||  e instanceof q.HSCore.Model.Mitre) {

    i.cmdMgr.cancel();
    var t = e instanceof q.HSCore.Model.Cornice ? q.HSCore.Model.MoldingTypeEnum.Cornice : e instanceof q.HSCore.Model.Mitre ? q.HSCore.Model.MoldingTypeEnum.Mitre : q.HSCore.Model.MoldingTypeEnum.Baseboard,
    n = e.getUniqueParent()  ||  e.host;
    (0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingType, n, i.faceType, t, e)
}
}, this.enterMixpaintEnv = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : i.entity,
t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : i.faceType,
n = arguments.length > 2 ? arguments[2] : void 0;
(0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.MixPaint.Start, {

    entity: e,
    faceType: t,
    info: n
})
}, this.editMaterial = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : i.entity,
t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : i.faceType;
j.HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler.onEditMaterial(i.getMaterialParam(e, t), {

    type: "wallPaint",
    entity: e,
    faceType: t
})
}, this.copyMolding = function(e) {

if ("contentmaterialreplace"  ! ==   i.app.activeEnvironmentId  &&  i.app.getActive3DView()) {

    var t = e.metadata;
    q.HSCatalog.Manager.instance().getProductBySeekId(t.seekId).then((function(t) {

        if (e instanceof q.HSCore.Model.NCustomizedModelMolding) {

            var n, a = K.default.cloneDeep(e.parameters);
            if (!a) return;
            a.contentType = new q.HSCatalog.ContentType(a.contentType), n = a, Object.assign(n, t), n.profileSizeX = void 0, n.profileSizeY = void 0;
            var o = a.materialData,
            r = o  ||  q.HSCore.Material.Material.create(o),
            l = i._getMoldingType(e),
            s = {

                profile: n,
                material: r,
                undefined: void 0
            },
        c = "";
        t.image ? c = t.image : t.images  &&  t.images[0]  &&  (c = t.images[0]), (0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.CmdCopyMolding, s, l, c, void 0, !0)
    } else {

    var u = e instanceof q.HSCore.Model.CustomizedModelMolding,
    d = void 0;
    u  &&  (d = K.default.cloneDeep(e.getParameters()));
    var p = u ? d.profileData : K.default.cloneDeep(t);
    p.offsetX  &&  delete p.offsetX, p.offsetY  &&  delete p.offsetY, void 0  ! ==   p.flipHorizontal  &&  delete p.flipHorizontal;
    var g = u ? e.getMaterialData() : e.getMaterial().getMaterialData(),
    h = u ? g : q.HSCore.Material.Material.create(g),
    f = i._getMoldingType(e),
    m = {

        XSize: e.XSize,
        YSize: e.YSize,
        height: e.height,
        thickness: e.thickness
    },
v = {

    profile: p,
    material: h,
    entityAttribute: m = u ? void 0 : m
},
y = "";
t.image ? y = t.image : t.images  &&  t.images[0]  &&  (y = t.images[0]);
var A = HSFPConstants.CommandType.CmdCopyMolding;
f   == =  q.HSCore.Model.MoldingTypeEnum.Mitre  &&  (A = HSFPConstants.CommandType.AddMitreMolding), (0, G.executeCmd)(i.cmdMgr, A, v, f, y, m, u)
}
}))
}
}, this.handleWallPaper = function() {

var e, t, n = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
i.willShowIndependentPanel();
var a = "192bcf0c-d231-4ebb-8fbb-d147d428e7e7",
o = i.faceType   == =  q.HSCore.Model.RoomSurfaceTypeEnum.ceiling,
r = "",
l = "",
s = q.HSCore.Util.Entity.isStructureBody(i.entity);
if (i.entity instanceof q.HSCore.Model.Face) {

    var c = i.entity.getMaster();
    if (c  &&  c instanceof q.HSCore.Model.Slab) o = q.HSCore.Util.Face.getFaceType(i.entity)   == =  q.HSCore.Model.WallFaceType.bottom
}
var u = !1;
!o  &&  i.entity instanceof q.HSCore.Model.Floor  &&  (u = !0);
var d = !1;
i.entity  &&  i.entity.parent   == =  q.HSCore.Util.Layer.getOutdoorLayer()  &&  (d = !0);
var p, g = o ? "ceiling" : u ? "floor" : "wall";
i.app.userTrackLogger.push("wallPaperButton", {

    description: "面材质",
    group: HSFPConstants.LogGroupTypes.CatalogOperation,
    type: g,
    activeSection: "propertyPanel",
    activeSectionName: "属性面板",
    clicksRatio: {

        id: "basicStyle",
        name: "基础风格",
        subItem: {

            id: "material",
            name: "面材质"
        }
}
}), o ? (t = q.HSCatalog.CategoryTypeEnum.ext_ceiling_material, e = [q.HSCatalog.CategoryTypeEnum.SC_MixPaint_PaintProject, q.HSCatalog.CategoryTypeEnum.SC_Mixpaint_Floor_Panel]) : (e = q.HSCatalog.CategoryTypeEnum.ext_mixpaint_replace_material_exclude, t = q.HSCatalog.CategoryTypeEnum.ext_material), !s  &&  j.HSApp.PaintPluginHelper.Util.MixPaintUtil.isSuspendedCeilingMixpaint(i.entity.material.mixpaint)  &&  (e = q.HSCatalog.CategoryTypeEnum.ext_mixpaint_material_exclude), j.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((p = [{

    categoryType: q.HSCatalog.CategoryTypeEnum.Filter2D,
    filters: {
    }
}])[0].filters[j.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = j.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var h = {

    optionFilters: p
};
if (s) {

    r = q.HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL.seekId;
    var f = q.HSCatalog.MetaManager.instance().getBuildingProductMeta(r);
    l = f ? f.categories[0] : l, e = e ? e.concat(q.HSCatalog.CategoryTypeEnum.SC_MixPaint_Exclude) : q.HSCatalog.CategoryTypeEnum.SC_MixPaint_Exclude
} else {

var m = i.getMaterialParam(i.entity, i.faceType);
if (m  &&  (l = m.categoryId, r = m.seekId), q.HSCore.Util.PaintMaterial.isMixPaintMaterial(m)) {

    var v = m.mixpaint.mixPave.regions[0].pattern;
    if (v instanceof q.HSPaveSDK.PavePattern) {

        var y = v.template.metadata;
        if (l = y.categories[0], (r = y.seekId)   == =  q.HSPaveSDK.PatternTypeSeekId.AlignRect  &&  !1   == =  n) {

            r = v.patternUnits[0].materials[0].seekId;
            var A = q.HSCatalog.MetaManager.instance().getBuildingProductMeta(r);
            l = A ? A.categories[0] : l
        }
} else if (v instanceof q.HSPaveSDK.DefaultPattern) {

r = v.material.seekId;
var C = q.HSCatalog.MetaManager.instance().getBuildingProductMeta(r);
l = C ? C.categories[0] : l, e = e ? e.concat(q.HSCatalog.CategoryTypeEnum.SC_MixPaint_Exclude) : q.HSCatalog.CategoryTypeEnum.SC_MixPaint_Exclude
}
}
}
var S = {

    seekId: r,
    categoryId: l
};
h.query = S, h.excludeType = e, h.mydata = {

    types: t,
    modelSearchFilter: {

        sceneType: j.HSApp.Catalog.DataConfig.SceneType.Material
    }
}, h.notFilter = !0;
var w = j.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
"fp"  ! ==   j.HSApp.Config.TENANT  ||  w  &&  w.showGuide()  ||  (a = j.HSApp.Catalog.DataConfig.TreeIdEnum.MaterialReplaceCategoryRoot), h.onEnableCloseModal = function(e) {

    return (null  ==  w  ||  !w.showGuide())  &&  (j.HSApp.Catalog.Manager.closeIndependentPanel(), !0)
}, d  &&  u  &&  (a = j.HSApp.Catalog.DataConfig.TreeIdEnum.PremiumModelLibraryRoot, S.categoryId = j.HSApp.Catalog.DataConfig.TreeIdEnum.OutdoorCategoryRoot), i.catalogPlugin.openIndependentPanel(h, a), i.catalogPlugin.signalIndependentHidden.listen(i._onIndependentHidden, i);
var _ = i.contextualToolsPlugin.getStatusBarControlById("wallPaperButton");
_  &&  _.update({

    isActive: !0
}), i.isEditMaterial = !0
}, this.handlePatternClick = function(e, t) {

j.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.showPatternCatalog(e.material, i._onIndependentHidden), i.updateArgs({

    entity: e,
    faceType: t
}, !0)
}, this.onSeamParamsChanged = function() {

var e, t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
},
n = null   == =  (e = i.entity)  ||  void 0   == =  e ? void 0 : e.material;
if (n) {

    var a = t.metaData;
    if (a) {

        var o = j.HSApp.App.getApp(),
        r = o.transManager,
        l = {

            material: j.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getSeamMaterialArgs(a)
        },
    s = {

        entity: i.entity
    },
c = r.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [n.mixpaint.mixPave.getUniqueRegion(), l, s]);
r.commit(c), o.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
}), o.signalPropertyBarRefresh.dispatch()
}
}
}, this.executeEditMaterialCmd = function() {

(0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.EditMaterial, i.entity, i.faceType)
}, this.getMoldingParam = function(e, t) {

var n = function(e, n, a) {

    if (e) {

        var o = e.getMolding(n);
        if (!o  ||  !o.length) return "";
        t = o[0]
    }
switch (a) {

    case J.baseboardType:
    return t.metadata.thumbnail;
    case J.baseboardTexture:
    var r = t.material;
    return r ? i.catalogMgr.getProductBySeekId(r.seekId).then((function(e) {

        return {

            imgSrc: e.thumbnail
        }
})) : "";
case J.color:
var l = t.material;
return l ? l.color : "";
default:
return ""
}
};
return {

    baseboardType: n(e, q.HSCore.Model.MoldingTypeEnum.Baseboard, J.baseboardType),
    baseboardTexture: n(e, q.HSCore.Model.MoldingTypeEnum.Baseboard, J.baseboardTexture),
    baseboardColor: n(e, q.HSCore.Model.MoldingTypeEnum.Baseboard, J.color),
    gypsum: n(e, q.HSCore.Model.MoldingTypeEnum.Cornice, J.baseboardType),
    gypsumTexture: n(e, q.HSCore.Model.MoldingTypeEnum.Cornice, J.baseboardTexture),
    gypsumColor: n(e, q.HSCore.Model.MoldingTypeEnum.Cornice, J.color)
}
}, this.willShowIndependentPanel = function() {

i.cmdMgr.cancel()
}, this.getMaterialParam = function(e, t) {

return q.HSCore.Material.Util.getEntityMaterial(e, t)
}, this.duplicateCustomizedModelLightSlot = function(e) {

var t = Y;
i.cmdMgr.cancel(), (0, G.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.CmdDuplicateCustomizedLightSlot, e, t)
}, this.updateCeilingMaterialMeta = function() {

if (i.entity) {

    var e = i.entity.ceilingMaterial;
    i.entity  &&  i.entity instanceof q.HSCore.Model.Face  &&  (e = i.entity.material);
    var t = [q.HSCore.Material.MaterialIdEnum.local, q.HSCore.Material.MaterialIdEnum.customized],
    n = function(e) {

        if (i.ceilingMaterialMeta = e, j.HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.KitchenCeiling))
        if (i.entity.instanceOf(q.HSConstants.ModelClass.NgFace)) {

            var t = i.entity.getMaster();
            t.instanceOf(q.HSConstants.ModelClass.Slab)  &&  t.updateCeilingMaterialUV(i.entity)
        } else i.entity.updateCeilingMaterialUV  &&  i.entity.updateCeilingMaterialUV()
};
if (t.includes(e.seekId)) {

    if (q.HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

        var a = e.mixpaint,
        o = a  &&  a.backgroundMaterial  &&  a.backgroundMaterial.seekId;
        i.catalogMgr.getProductBySeekId(o).then((function(e) {

            return n(e)
        }))
}
} else e.seekId  &&  i.catalogMgr.getProductBySeekId(e.seekId).then((function(e) {

return n(e)
}))
}
}, this._registerCmd = function() {

var e = HSFPConstants.CommandType;
i.cmdMgr.register([
    [e.AddCatalogMolding, r.CmdAddCatalogMolding],
    [e.AddMitreMolding, l.CmdAddMitreMolding],
    [e.AddCustomizedLightSlot, s.CmdAddCustomizedLightSlot],
    [e.AddCustomizedLightBand, c.CmdAddCustomizedLightBand],
    [e.Decoration, u.CmdDecoration],
    [e.DecorationEx, d.CmdDecorationEx],
    [e.EditMaterial, p.CmdEditMaterial],
    [e.ChangeMoldingType, e.OpenIndependentPanel, _.changeMoldingTypeAdapter],
    [e.ChangeMoldingTexture, e.OpenIndependentPanel, w.changeMoldingTextureAdapter],
    [e.CmdCopyMolding, g.CmdCopyMolding],
    [e.CmdDuplicateCustomizedLightSlot, h.CmdDuplicateCustomizedLightSlot],
    [e.RotateMoldingTexture, f.CmdRotateMoldingTexture],
    [e.DeleteNCustomizedModelMolding, m.CmdDeleteNCustomizedModelMolding],
    [e.DeleteNCustomizedModelLightSlot, v.CmdDeleteNCustomizedModelLightSlot],
    [e.DeleteNCustomizedModelLightBand, y.CmdDeleteNCustomizedModelLightBand],
    [e.EditNCustomizedMolding, A.CmdEditNCustomizedMolding],
    [e.FlipNCustomizedMolding, C.CmdFlipNCustomizedMolding],
    [e.FlipNCustomizedLightSlot, S.CmdFlipNCustomizedLightSlot],
    [e.ChangeNCustomizedMoldingType, e.OpenIndependentPanel, M.changeNCustomizedMoldingTypeAdapter],
    [e.ApplyNCustomizedModelMoldingMaterial, e.OpenIndependentPanel, b.ApplyNCustomizedModelMoldingMaterialAdapter]
])
}, this._registerTrans = function() {

i.app.transManager.register(HSFPConstants.RequestType.EditWallPaper, P.EditWallPaperRequest).register(HSFPConstants.RequestType.Decorate, x.DecorateRequest).register(HSFPConstants.RequestType.PasteMaterialRequest, E.PasteRequest).register(HSFPConstants.RequestType.EditMaterial, k.EditMaterialRequest).register(HSFPConstants.RequestType.RotateMoldingTexture, H.RotateMoldingTextureRequest).register(HSFPConstants.RequestType.AddNCustomizedMolding, T.AddNCustomizedMoldingRequest).register(HSFPConstants.RequestType.PreviewNCustomizedMoldingRequest, I.PreviewNCustomizedMoldingRequest).register(HSFPConstants.RequestType.AddNCustomizedModelLightSlot, F.AddNCustomizedModelLightSlotRequest).register(HSFPConstants.RequestType.AddNCustomizedModelLightBand, O.AddNCustomizedModelLightBandRequest).register(HSFPConstants.RequestType.DeleteNCustomizedModelMolding, R.DeleteNCustomizedModelMoldingRequest).register(HSFPConstants.RequestType.DeleteNCustomizedModelLightSlot, L.DeleteNCustomizedModelLightSlotRequest).register(HSFPConstants.RequestType.DeleteNCustomizedModelLightBand, D.DeleteNCustomizedModelLightBandRequest).register(HSFPConstants.RequestType.EditNCustomizedMolding, B.EditNCustomizedModelMoldingRequest).register(HSFPConstants.RequestType.FlipNCustomizedMolding, W.FlipNCustomizedModelMoldingRequest).register(HSFPConstants.RequestType.FlipNCustomizedLightSlot, U.FlipNCustomizedLightSlotRequest).register(HSFPConstants.RequestType.ChangeNCustomizedMoldingType, N.ChangeNCustomizedMoldingTypeRequest)
}, this._onSignalTextureLoadSuccess = function() {

i.faceType   == =  q.HSCore.Model.RoomSurfaceTypeEnum.ceiling  &&  i.updateCeilingMaterialMeta()
}, this._onIndependentHidden = function() {

var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
};
if (!e.data  ||  !e.data.keepOpening) {

    i.isEditMaterial = !1, i.isEditSeamMaterial = !1, i.catalogPlugin.signalIndependentHidden.unlisten(i._onIndependentHidden, i), i._onUnSelect();
    var t = i.app.cmdManager.current;
    t  &&  i.app.cmdManager.cancel(t)
}
var n = i.contextualToolsPlugin.getStatusBarControlById("wallPaperButton");
n  &&  n.update({

    isActive: !1
})
}, this._onUnSelect = function() {

i._editingEntityViewObject  &&  "function"  ==  typeof i._editingEntityViewObject.hideOutline  &&  (i._editingEntityViewObject.hideOutline(), i._editingEntityViewObject.stopPreviewMaterial(), i._editingEntityViewObject = void 0)
}, this._onPopulateLfetmenuCustomized = function(e) {

!i.isMixpaintActiveEnv  &&  i.isCustomizedTilesActiveEnv
}, this._onPopulateStatusBar = function(e) {

if (!i.isMixpaintActiveEnv  &&  !i.isCustomizedTilesActiveEnv) {

    var t = i.app.selectionManager.selected(!1);
    if (!(t.length < 1)) {

        var n = t[0].entity;
        i.entity = n, i._rightPropertyHelper.getConfigs().some((function(t) {

            return t.handler  &&  t.handler(e)
        }))
}
}
}, this._onRetiringStatusBar = function() {

i._roomHook.unlistenAll()
}, this._onSelectionChanged = function() {

i.faceType = void 0, i.entity = void 0, i.ceilingMaterialMeta = void 0;
var e = i.app.getActive3DView();
if (e) {

    var t = i._getFaceEntityAndFaceType();
    if (t) {

        var n = t.entity,
        a = t.faceType;
        if (n instanceof q.HSCore.Model.WaterJetTile) {

            var o = e.getDisplayItem(n);
            o  &&  "function"  ==  typeof o.drawOutline  &&  o.drawOutline()
        } else if (a) {

        i.faceType = a, i.entity = n;
        var r = i.getMaterialParam(n, i.faceType),
        l = r ? r.seekId : "",
        s = j.HSApp.App.getApp().materialManager;
        l  &&  (s.getMetaData(l)  ||  i.catalogMgr.getProductBySeekId(l).then((function(e) {

            s.setMetaData(e), j.HSApp.App.getApp().signalContextualtoolRefresh.dispatch()
        }))), i.entity.instanceOf(q.HSConstants.ModelClass.NgWall)  &&  i.faceType   == =  q.HSCore.Model.WallSurfaceTypeEnum.inner  &&  (i._updateMoldingEnableStatus(), j.HSApp.App.getApp().signalContextualtoolRefresh.dispatch());
    var c = e.getDisplayItem(i.entity);
    c  &&  ("function"  ==  typeof c.drawOutline  &&  c.drawOutline(i.faceType), i._editingEntityViewObject = c)
}
}
} else i._onUnSelect()
}, this._updateMoldingEnableStatus = function() {

if (i.entity) {

    var e = i.entity.getMolding(q.HSCore.Model.MoldingTypeEnum.Baseboard)  ||  [];
    i.baseboardEnabled = e[0] instanceof q.HSCore.Model.Molding, e = i.entity.getMolding(q.HSCore.Model.MoldingTypeEnum.Cornice)  ||  [], i.corniceEnabled = e[0] instanceof q.HSCore.Model.Molding
}
}, this._getMoldingType = function(e) {

return e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.Baseboard)  ||  e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.Decoline) ? q.HSCore.Model.MoldingTypeEnum.Baseboard : e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.Cornice) ? q.HSCore.Model.MoldingTypeEnum.Cornice : e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.WaistlineTiles) ? q.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine : e.contentType.isTypeOf(q.HSCatalog.ContentTypeEnum.Mitre) ? q.HSCore.Model.MoldingTypeEnum.Mitre : null
}, this.app = t.app, this.selectionMgr = this.app.selectionManager, this.cmdMgr = this.app.cmdManager, this.catalogMgr = this.app.catalogManager, this.contextualToolsPlugin = n[HSFPConstants.PluginType.ContextualTools], this.catalogPlugin = n[HSFPConstants.PluginType.Catalog], this.leftmenuPlugin = n[HSFPConstants.PluginType.LeftMenu], this.wallMoldingPlugin = n["hsw.plugin.WallMolding.Plugin"], this.materialImagePlugin = n[HSFPConstants.PluginType.MaterialImage], this.RightPropertybarPlugin = n[HSFPConstants.PluginType.PropertyBar], this.wallMoldingPlugin.getDefaultBaseboard().then((function(e) {

i.isBaseboardAvailable = void 0  ! ==   e.profile  &&  void 0  ! ==   e.material
})), this.wallMoldingPlugin.getDefaultCornice().then((function(e) {

i.isCorniceAvailable = void 0  ! ==   e.profile  &&  void 0  ! ==   e.material
})), this._registerCmd(), this._registerTrans(), this.selectionMgr.signalSelectionChanged.listen(this._onSelectionChanged), this.leftmenuPlugin.signalPopulateCustomizedItems.listen(this._onPopulateLfetmenuCustomized), this.contextualToolsPlugin.signalRetiringStatusBar.listen(this._onRetiringStatusBar), this.signalTextureLoadSuccess.listen(this._onSignalTextureLoadSuccess), this.RightPropertybarPlugin.signalPopulatePropertyBar.listen(this._onPopulateStatusBar), this._catalogHelper = new z.CatalogHelper(this), this._rightPropertyHelper = new V.RightPropertyHelper(this)
}), [{

    key: "isCustomizedTilesActiveEnv",
    get: function() {

        var e = j.HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler;
        return e  &&  e.isCustomizedTilesActiveEnv()
    }
}, {

key: "isMixpaintActiveEnv",
get: function() {

    return HSFPConstants.Environment.MixPaint   == =  this.app.activeEnvironmentId
}
}, {

key: "clearToAll",
value: function(e) {

    var t = this.entity instanceof q.HSCore.Model.Molding ? this.entity.getUniqueParent()  ||  this.entity.getHost() : this.entity;
    if ((0, G.executeCmd)(this.cmdMgr, HSFPConstants.CommandType.ClearFacesMolding, [{

            face: t,
            moldingType: e
        }]), this.cmdMgr.complete(), this.entity instanceof q.HSCore.Model.Molding) {

    this.selectionMgr.unselectAll();
    var n = t.getMolding(e);
    n  &&  n.length  &&  this.selectionMgr.select(n[0])
}
}
}, {

key: "onMetaRotationValid",
value: function(e, t) {

    var n = this.app.transManager,
    i = {

        entity: this.entity
    },
a = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion();
if (a) {

    var o = n.createRequest(HSFPConstants.RequestType.useMetaRotation, [a, t, i]);
    n.commit(o)
}
this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "onMixRotationPatternUnit",
value: function(e, t) {

    var n = this.app.transManager,
    i = {

        entity: this.entity
    },
a = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion(),
o = (null  ==  a ? void 0 : a.pattern) instanceof Q.PavePattern  &&  (new Q.ConfigShapeDecorator).enableMixRotation(a.pattern);
if (a  &&  o) {

    var r = n.createRequest(HSFPConstants.RequestType.MixRotation, [a, t, i]);
    n.commit(r)
}
this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "handleSeamClick",
value: function(e) {

    var t = e.seekId;
    this.willShowIndependentPanel(), this.catalogPlugin.openIndependentPanel({

        query: {

            seekId: t,
            categoryId: "e537e285-798c-37a4-883e-e080803ddec5"
        },
    types: [q.HSCatalog.CategoryTypeEnum.SC_Seam_Filler],
    mydata: {

        types: q.HSCatalog.CategoryTypeEnum.SC_Seam_Filler,
        modelSearchFilter: {

            filterType: j.HSApp.Catalog.DataConfig.SceneType.SeamFiller,
            sceneType: j.HSApp.Catalog.DataConfig.SceneType.SeamFiller
        }
}
}), this.catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this), this.isEditSeamMaterial = !0
}
}, {

key: "updateArgs",
value: function(e, t) {

    this.isEditMaterial = t, this.entity = e.entity, this.faceType = e.faceType
}
}, {

key: "_getFaceEntityAndFaceType",
value: function() {

    var e = this.selectionMgr.selected(!1);
    if (0  ! ==   e.length) {

        var t, n = e[0].entity,
        i = !1,
        a = !1;
        n instanceof q.HSCore.Model.Face  &&  (i = (t = n.getMaster()) instanceof q.HSCore.Model.Wall, a = t instanceof q.HSCore.Model.NCustomizedStructure  ||  t instanceof q.HSCore.Model.NCustomizedBeam);
        var o = n instanceof q.HSCore.Model.Floor;
        if (!(e.length > 1)) {

            var r = "unknown";
            return n instanceof q.HSCore.Model.Face  &&  (r = q.HSCore.Util.Face.getFaceType(n)), r  &&  "unknown"  ! ==   r ? {

                entity: n,
                faceType: r
            } : (this._onUnSelect(), {

            entity: n
        })
}!i  &&  !o  &&  !a  &&  this._onUnSelect()
} else this._onUnSelect()
}
}], [{

key: "getEditMaterialRequest",
value: function(e, t, n, i) {

    return j.HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.EditMaterial, [e, t, {

            data: i,
            msg: n
        }])
}
}])
}()
}
