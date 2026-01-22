/**
 * Module: module_927831
 * Original ID: 927831
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589),
s = n(223720),
l = a(n(315090)),
u = a(n(604503)),
c = n(485111),
d = n(207983),
p = n(730940),
f = a(n(504337)),
g = n(568835),
h = n(756170),
v = a(n(565529)),
m = n(898949),
y = a(n(892013)),
S = n(903847),
b = a(n(421766)),
_ = n(966086),
C = a(n(832120)),
k = n(656359),
P = n(100192),
w = a(n(622130)),
M = n(205287),
x = n(873185),
H = a(n(16986)),
R = n(503951),
E = n(81744),
T = n(815362),
A = a(n(966036)),
D = n(592486),
I = n(330524);
t.default = function() {

    return (0, o.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this._signalHook = void 0, this._viewController = new p.ViewController, this._initEdgeViewController = new M.InitEdgeViewController, this._inputViewController = new E.InputViewController, this._propertyBarHandler = new h.RoofPropertyBarHandler, this._resourceHelper = b.default, this.app = void 0, this.catalogPlugin = void 0, this.isEditMaterial = !1, this.isEditSeamMaterial = !1, this.curReplaceFaceIds = [], this._onIndependentHidden = function(e) {

            if (!e.data  ||  !e.data.keepOpening) {

                t.isEditMaterial = !1, t.isEditSeamMaterial = !1, t.curReplaceFaceIds = [], t.catalogPlugin.signalIndependentHidden.unlisten(t._onIndependentHidden, t);
                var n = t.app.cmdManager.current;
                n  &&  t.app.cmdManager.cancel(n)
            }
    }, this.showReplaceMaterialPanel = function() {

    var e, n = HSApp.Catalog.DataConfig.TreeIdEnum.PremiumModelLibraryRoot,
    a = HSCatalog.CategoryTypeEnum.ext_material,
    r = HSCatalog.CategoryTypeEnum.ext_mixpaint_replace_material_exclude.concat(HSCatalog.CategoryTypeEnum.SC_MixPaint_Exclude),
    o = HSApp.Catalog.DataConfig.TreeIdEnum.RoofMaterialCategoryRoot;
    HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((e = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var i = {

    optionFilters: e
},
s = {

    categoryId: o
};
i.query = s, i.excludeType = r, i.mydata = {

    types: a,
    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
}, i.notFilter = !0, t.catalogPlugin.openIndependentPanel(i, n), t.catalogPlugin.signalIndependentHidden.listen(t._onIndependentHidden, t), t.isEditMaterial = !0
}
}), [{

    key: "init",
    value: function(e, t) {

        this.app = e.app, this.catalogPlugin = t[HSFPConstants.PluginType.Catalog], this._signalHook = new i.HSCore.Util.SignalHook(this), this._resourceHelper.init(), this._registerEnvironments(t), this._registerCommands(), this._registerRequests(), this._bindHooks(t)
    }
}, {

key: "uninit",
value: function() {

    this._unbindHooks()
}
}, {

key: "_bindHooks",
value: function(e) {

    var t = e[HSFPConstants.PluginType.PropertyBar];
    this._signalHook.listen(t.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(this.catalogPlugin.signalItemClicked, this._onCatalogItemClick).listen(this.app.signalDocumentOpened, this._onDocumentOpened).listen(this.app.signalDocumentClosed, this._onDocumentClosed).listen(this.app.appSettings.signalValueChanged, this._onSettingChanged).listen(this.app.signalEnvironmentActivated, this._onEnvActivated)
}
}, {

key: "getCurrentRoof",
value: function() {

    var e = A.default.getRoof(),
    t = HSApp.App.getApp();
    e  ||  t.activeEnvironmentId   == =  HSFPConstants.Environment.RoofsDrawing  &&  (e = t.pluginManager.getPlugin(HSFPConstants.PluginType.RoofsDrawing).getSelectedRoof());
    return e
}
}, {

key: "propertyBarHandler",
get: function() {

    return this._propertyBarHandler
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    var t = HSApp.App.getApp();
    if (t.activeEnvironmentId   == =  HSFPConstants.Environment.AddRoofEnv  ||  t.activeEnvironmentId   == =  HSFPConstants.Environment.Default) {

        this._propertyBarHandler.generateProperty(e);
        var n = this.getCurrentRoof();
        this._initEdgeViewController.refresh(n), this._inputViewController.refresh(n)
    }
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t;
    "displayMode"   == =  (null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.fieldName)  &&  this._onLayerChanged()
}
}, {

key: "_onEnvActivated",
value: function(e) {

    var t, n;
    (null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.newEnvironmentId)  ! ==   HSFPConstants.Environment.Default  &&  (null   == =  (n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar))  ||  void 0   == =  n  ||  null   == =  (n = n.toolTipSignalHook)  ||  void 0   == =  n  ||  n.dispatch({

        showTips: !1
    }))
}
}, {

key: "_onLayerChanged",
value: function() {

    this.app.activeEnvironmentId   == =  HSFPConstants.Environment.AddRoofEnv  &&  this.closeAddEnv()
}
}, {

key: "_onDocumentOpened",
value: function() {

    var e = this.app.floorplan.scene;
    e.signalActiveLayerChanged  &&  e.signalLayerAdded  &&  e.signalLayerDeleted  &&  (this._signalHook.listen(e.signalActiveLayerChanged, this._onLayerChanged), this._signalHook.listen(e.signalLayerAdded, this._onLayerChanged), this._signalHook.listen(e.signalLayerDeleted, this._onLayerChanged))
}
}, {

key: "_onDocumentClosed",
value: function() {

    var e = this.app.floorplan.scene;
    e.signalActiveLayerChanged  &&  e.signalLayerAdded  &&  e.signalLayerDeleted  &&  (this._signalHook.unlisten(e.signalActiveLayerChanged, this._onLayerChanged), this._signalHook.unlisten(e.signalLayerAdded, this._onLayerChanged), this._signalHook.unlisten(e.signalLayerDeleted, this._onLayerChanged))
}
}, {

key: "_unbindHooks",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_registerCommands",
value: function() {

    this.app.cmdManager.register([
        [HSFPConstants.CommandType.CreateRoof, l.default],
        [HSFPConstants.CommandType.AddRoof, u.default],
        [HSFPConstants.CommandType.EndRoofPreview, f.default],
        [HSFPConstants.CommandType.ChangeRoofParam, v.default],
        [HSFPConstants.CommandType.ToggleGenerateRoof, y.default],
        [HSFPConstants.CommandType.ReplaceRoof, C.default],
        [HSFPConstants.CommandType.UpdateRoofDirection, w.default],
        [HSFPConstants.CommandType.AddRoofMaterial, H.default]
    ])
}
}, {

key: "_registerRequests",
value: function() {

    this.app.transManager.register([
        [HSFPConstants.RequestType.AddRoof, c.AddRoofRequest],
        [HSFPConstants.RequestType.EndRoofPreview, g.EndRoofPreviewRequest],
        [HSFPConstants.RequestType.ChangeRoofParam, m.ChangeRoofParamRequest],
        [HSFPConstants.RequestType.ToggleGenerateRoof, S.ToggleGenerateRoofRequest],
        [HSFPConstants.RequestType.ReplaceRoof, _.ReplaceRoofRequest],
        [HSFPConstants.RequestType.DeleteRoof, k.DeleteRoofRequest],
        [HSFPConstants.RequestType.UpdateRoofDirection, P.UpdateRoofDirectionRequest],
        [HSFPConstants.RequestType.ClearRoofFaceMaterial, D.ClearRoofFaceMaterialRequest],
        [HSFPConstants.RequestType.ResetRoofFaceMaterial, I.ResetRoofFaceMaterialRequest]
    ])
}
}, {

key: "_registerEnvironments",
value: function(e) {

    var t = new d.AddRoofEnv({

        app: this.app,
        handler: this,
        dependencies: e
    });
this.app.registerEnvironment(HSFPConstants.Environment.AddRoofEnv, t)
}
}, {

key: "_getHighestLayer",
value: function() {

    for (var e = this.app.floorplan.scene.rootLayer; e.next;) e = e.next;
    return e
}
}, {

key: "_getTotalHigh",
value: function() {

    var e = this._getHighestLayer();
    return i.HSCore.Util.Layer.getAltitude(e) + e.height
}
}, {

key: "_calcBBoxInPlanXYwithBound",
value: function(e) {

    return {

        minX: e.left,
        maxX: e.left + e.width,
        minY: e.top,
        maxY: e.top + e.height
    }
}
}, {

key: "_calcFloorPlanBBox",
value: function() {

    var e = this._calcBBoxInPlanXYwithBound(this.app.floorplan.scene.bound),
    t = e.minX,
    n = e.minY,
    a = e.maxX,
    r = e.maxY,
    o = this._getTotalHigh();
    return new T.Box3([{

            x: t,
            y: n,
            z: 0
        }, {

        x: a,
        y: r,
        z: o
    }])
}
}, {

key: "_sqDistance",
value: function(e, t) {

    return e.sqDistanceTo(t)
}
}, {

key: "fitViewForAddRoof",
value: function() {

    this.app.switchPrimaryViewMode(HSApp.View.ViewModeEnum.OrbitView);
    for (var e = this.app.floorplan.active_camera, t = this._calcFloorPlanBBox(), n = t.min.x, a = t.min.y, r = t.min.z, o = t.max.x, i = t.max.y, s = t.max.z, l = Math.max(o - n, i - a, s - r), u = this.app.cmdManager, c = u.createCommand(HSFPConstants.CommandType.MoveCamera3D, [e]), d = t.getCornerPts(), p = 0, f = new T.Vector3(e.x, e.y, e.z), g = this._sqDistance(f, d[0]), h = 1; h < d.length; h++) {

        var v = this._sqDistance(f, d[h]);
        v < g  &&  (g = v, p = h)
    }
var m = d[p],
y = 2 * l;
if (!(m.distanceTo(f)  >=  y)) {

    var S = y,
    b = e.x - m.x,
    _ = e.y - m.y,
    C = e.z - m.z,
    k = e.x - e.target_x,
    P = e.y - e.target_y,
    w = e.z - e.target_z,
    M = new T.Vector3(k, P, w).normalize(),
    x = M.x,
    H = M.y,
    R = M.z,
    E = 2 * (b * x + _ * H + C * R),
    A = b * b + _ * _ + C * C - S * S,
    D = (Math.sqrt(E * E - 4 * A) - E) / 2,
    I = {

        x: e.x + D * x,
        y: e.y + D * H,
        z: e.z + D * R
    };
new TWEEN.Tween({

    x: e.x,
    y: e.y,
    z: e.z
}).to(I, 1e3).onUpdate((function() {

u.execute(c);
var e = {

    x: this.x,
    y: this.y,
    z: this.z
};
u.receive("cameraMoveTo", {

    position: e
})
})).easing(TWEEN.Easing.Linear.None).onComplete((function() {

u.complete()
})).start()
}
}
}, {

key: "openAddEnv",
value: function(e) {

    this.app.appSettings.getViewItem("showHalfWall")  &&  this.app.appSettings.setViewItem("showHalfWall", !1), this.app.appSettings.getViewItem("roofVisible")  ||  this.app.appSettings.setViewItem("roofVisible", !0), this.app.cmdManager.cancel(), this.fitViewForAddRoof(), this.app.activateEnvironment(HSFPConstants.Environment.AddRoofEnv, e)
}
}, {

key: "closeAddEnv",
value: function() {

    this.app.activateEnvironment(HSFPConstants.Environment.Default)
}
}, {

key: "showGenerativeLoops",
value: function(e) {

    this._viewController.createGizmo(e)
}
}, {

key: "hideGenerativeLoops",
value: function() {

    this._viewController.deactiveGizmo()
}
}, {

key: "isShowAllLayer",
value: function() {

    return this.app.appSettings.displayMode   == =  HSApp.App.DisplayModeEnum.AllLayer
}
}, {

key: "isValidLayer",
value: function() {

    if (!this.isShowAllLayer()) {

        var e = this.app.floorplan.scene.activeLayer;
        if (i.HSCore.Util.Layer.getLayerIndex(e) < 1) return !1
    }
return !0
}
}, {

key: "toast",
value: function(e) {

    LiveHint.show(e, 3e3, null, {

        status: "warning"
    })
}
}, {

key: "getViewController",
value: function() {

    return this._viewController
}
}, {

key: "getResource",
value: function() {

    return this._resourceHelper
}
}, {

key: "replaceRoof",
value: function(e, t) {

    var n = HSApp.App.getApp(),
    a = n.cmdManager,
    r = a.createCommand(HSFPConstants.CommandType.ReplaceRoof, [e, t]),
    o = a.execute(r);
    n.activeEnvironmentId   == =  HSFPConstants.Environment.AddRoofEnv ? n.activeEnvironment.status.setRoof(o) : (n.selectionManager.unselectAll(), n.selectionManager.select(o)), this.catalogPlugin.closeIndependent()
}
}, {

key: "_onCatalogItemClick",
value: function(e) {

    if (this.isEditMaterial  ||  this.isEditSeamMaterial) {

        var t = this.getCurrentRoof();
        if (t) {

            var n = null  ==  e ? void 0 : e.data;
            this.isEditMaterial  &&  n instanceof s.Material ? this._onReplaceRoofMaterial(t, n) : this.isEditSeamMaterial  &&  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_all_seamfiller)  &&  this._onSeamParamsChanged(t, n)
        }
}
}
}, {

key: "_onReplaceRoofMaterial",
value: function(e, t) {

    var n = this.app.getActive3DView().displayList[e.id],
    a = (0, x.isFunction)(null  ==  n ? void 0 : n.getChoiceFaceName)  &&  n.getChoiceFaceName(),
    r = e.getPartFaceIds(),
    o = r.top.flat().concat(r.bottom.flat()).concat(r.side.flat()),
    i = 0   == =  this.curReplaceFaceIds.length ? o : this.curReplaceFaceIds;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "propertybar_material_event", {

        IF_env: HSApp.App.getApp().activeEnvironmentId,
        materialId: t.seekId,
        choiceId: a ? [a] : i
    });
var s = a ? [a] : i,
l = this.app.cmdManager,
u = l.createCommand(HSFPConstants.CommandType.AddRoofMaterial, [e, t, s]);
l.execute(u)
}
}, {

key: "_onSeamParamsChanged",
value: function(e, t) {

    var n = HSApp.App.getApp(),
    a = n.getActive3DView().displayList[e.id],
    r = (0, x.isFunction)(null  ==  a ? void 0 : a.getChoiceFaceName)  &&  a.getChoiceFaceName(),
    o = A.default.getEntityFaceMaterial(e, r);
    if (o.mixpaint  &&  t) {

        var i = {

            material: HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getSeamMaterialArgs(t)
        },
    s = {

        entity: e,
        faceIds: [r]
    },
l = this.app.transManager.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [o.mixpaint.mixPave.getUniqueRegion(), i, s]);
this.app.transManager.commit(l), n.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
}), n.signalPropertyBarRefresh.dispatch()
}
}
}, {

key: "clearFaceMaterial",
value: function(e, t) {

    if (e  ||  (e = this.getCurrentRoof()), e) {

        if (!t) {

            var n = this.app.getActive3DView().displayList[e.id],
            a = (0, x.isFunction)(null  ==  n ? void 0 : n.getChoiceFaceName)  &&  n.getChoiceFaceName();
            t = a ? [a] : e.faceIds
        }
    var r = this.app.transManager.createRequest(HSFPConstants.RequestType.ClearRoofFaceMaterial, [e, t]);
    this.app.transManager.commit(r), this.app.signalContextualtoolRefresh.dispatch({

        forceUpdate: !0
    }), this.app.signalPropertyBarRefresh.dispatch()
}
}
}, {

key: "getNameByType",
value: function(e) {

    return (0, R.getNameByType)(e)
}
}, {

key: "getAllTopCeilings",
value: function() {

    for (var e = [], t = i.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer;
    t.next;
) t = t.next;
return t.forEachCeiling((function(t) {

    e.push(t)
})), e
}
}, {

key: "getTargetsAllByVisiable",
value: function(e, t) {

    return e.filter((function(e) {

        return t ? e.isFlagOff(i.HSCore.Model.EntityFlagEnum.hidden) : e.isFlagOn(i.HSCore.Model.EntityFlagEnum.hidden)
    }))
}
}, {

key: "changeTargetsVisiable",
value: function(e, t) {

    if (e.length > 0) {

        var n = this.app.cmdManager,
        a = n.createCommand(HSFPConstants.CommandType.DisplayContents, [e, t]);
        n.execute(a), n.complete(a), e.forEach((function(e) {

            e instanceof i.HSCore.Model.Ceiling  &&  e.dirtyGeometry()
        }))
}
}
}, {

key: "refreshViewController",
value: function(e) {

    this._initEdgeViewController.refresh(e), this._inputViewController.refresh(e)
}
}, {

key: "openReplacePanel",
value: function(e, t) {

    if (e.length) {

        var n, a = HSApp.App.getApp(),
        r = {

            mydata: {

                modelSearchFilter: {

                    sceneType: HSApp.Catalog.DataConfig.SceneType.Material
                },
            types: HSCatalog.CategoryTypeEnum.ext_diy_material
        },
    isKeepCategory: !1,
    notFilter: !0,
    uiControl: {

        type: "pickMaterial"
    },
supportEnterpriseCategory: !0,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
optionFilters: void 0,
query: {

    categoryId: HSApp.Catalog.DataConfig.TreeIdEnum.RoofMaterialCategoryRoot
}
};
HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((n = [{

        categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
        filters: {
        }
}])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), r.optionFilters = n;
var o = a.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
this.beforeOpenIndependentPanel(!0, !1, e), o.openIndependentPanel(r, HSApp.Catalog.DataConfig.TreeIdEnum.PremiumModelLibraryRoot)
}
}
}, {

key: "beforeOpenIndependentPanel",
value: function(e, t, n) {

    this.isEditMaterial = e, this.isEditSeamMaterial = t, this.curReplaceFaceIds = n, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).signalIndependentHidden.listen(this._onIndependentHidden, this)
}
}])
}()
}
