/**
 * Module: module_156253
 * Original ID: 156253
 */

(e, t, n) => {

    "use strict";
    var a,
    o,
    i,
    r = n(283673),
    l = r(n(420799)),
    s = n(926e3),
    c = r(n(536676)),
    d = r(n(83749)),
    u = r(n(331469)),
    p = r(n(961255)),
    g = r(n(844125)),
    f = r(n(648749)),
    h = r(n(886117)),
    m = r(n(224533)),
    y = r(n(272564)),
    _ = r(n(600840)),
    v = r(n(69225)),
    C = n(273901),
    b = r(n(256848)),
    S = r(n(940973)),
    w = n(827088),
    I = n(804270),
    M = n(650545),
    A = n(971639),
    T = n(999673),
    x = n(406318);
    a = "hsw.plugin.customizedmodeling",
    o = HSApp.Util.Core.define(a),
    i = HSApp.Util.Core.define(a + ".cmd"),
    o.Handler = {

        logger: null,
        app: null,
        cmdMgr: null,
        transMgr: null,
        catalogMgr: null,
        _signalHook: null,
        _lastCmdData: null,
        isCreateNewDocId: !1,
        modelingMsgHandler: {
        },
    init: function(e, t, n, a) {

        this.app = HSApp.App.getApp(),
        this.cmdMgr = e,
        this.transMgr = t,
        this.catalogMgr = n,
        this.logger = log.logger("hsw.plugin.customizedmodeling"),
        this.app.registerEnvironment(HSFPConstants.Environment.CustomizedModeling, new s.CustomizedModelingEnv(this.app)),
        this._registerRequests(this.transMgr);
        var i = a[HSFPConstants.PluginType.ContextualTools];
        this._contextualToolsPlugin = i,
        this._propertyBarPlugin = a[HSFPConstants.PluginType.PropertyBar],
        (this._signalHook = new HSCore.Util.SignalHook(this)).listen(e.signalCommandStarted, this.beginShowCommandDisplay).listen(e.signalCommandResumed, this.beginShowCommandDisplay).listen(e.signalCommandSuspending, this.endShowCommandDisplay).listen(e.signalCommandTerminating, this.endShowCommandDisplay).listen(i.signalPopulateCommandStatusBar, this._onPopulateCommandStatusBar).listen(this._propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(e.signalCommandTerminating, this._onMoveCmdComplete),
        o.UI.onUndo(this.onUIUndo.bind(this)),
        o.UI.onRedo(this.onUIRedo.bind(this)),
        o.UI.onApply(this.onUIApply.bind(this)),
        o.UI.onCancel(this.onUICancel.bind(this)),
        o.UI.onReceiveMsg(this.onUIReceiveMsg.bind(this)),
        o.UI.onEditBtnClk(this.onUIEditBtnClk.bind(this)),
        o.UI.onUISaveCustomizedModelClk(this.onUISaveCustomizedModelClk.bind(this)),
        o.UI.onSetEditTypeBtnClkHandler(this.onUIEditTypeBtnClk.bind(this)),
        o.UI.onAddMaterialBtnClk(this.onUIAddMaterialBtnClk.bind(this)),
        o.UI.onUIGroupSelectClk(this.onUIGroupSelectClk.bind(this)),
        o.UI.init(a)
    },
uninit: function() {
},
beginShowCommandDisplay: function(e) {

    var t = e.data.cmd;
    t  &&  t.showGizmo
},
endShowCommandDisplay: function() {
},
onUIUndo: function() {

    this.transMgr.undo()
},
onUIRedo: function() {

    this.transMgr.redo()
},
onUIApply: function() {

    this.cmdMgr.complete()
},
onUICancel: function() {

    this.cmdMgr.cancel()
},
onUIReceiveMsg: function(e) {

    if (e.data) {

        var t,
        n = JSON.parse(e.data),
        a = o.ModelingMsgHandler[n.name];
        a  &&  (a[n.action]  &&  a[n.action].handler  &&  (t = a[n.action].handler), t  &&  t(n.data))
    }
},
clearEntity: function() {

    this.entity = void 0
},
_onPopulatePropertyBar: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected(!1);
    if (n.map((function(e) {

        return e.entity
    })), HSApp.Config.ENABLE_CUSTOMIZED_MODELING  &&  1   == =  n.length  &&  n[0].entity instanceof HSCore.Model.CustomizedModel  &&  !(n[0].entity instanceof HSCore.Model.Beam)  &&  !(n[0].entity instanceof HSCore.Model.Obstacle)) {

    this.entity = n[0].entity;
    var a = this.app.selectionManager.selected(!0),
    i = a.length > 0  &&  a[0] instanceof HSCore.Model.CustomizedModelMolding;
    if (!this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !i) {

        var r = o.UI.initEditTypeBarItemsV2(this.entity, "content-base-property");
        if (this.entity instanceof HSCore.Model.CustomizedFeatureModel  &&  (r = []), t.push.apply(t, (0, l.default)(r)), this.entity  &&  !this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !(this.entity instanceof HSCore.Model.CustomizedFeatureModel)  &&  !this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  &&  this.entity.metadata.creator   == =  adskUser.uid  &&  (HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  ||  HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel)) {

            var s = o.UI.initPropertyBarSaveItemV2("parameter-setting-first-level");
            t.push(s)
        }
}
}
},
_onPopulateCommandStatusBar: function(e) {

    var t = e.data;
    t.cmd instanceof i.CmdCustomizedModel  &&  (t.menuItems.xPushCollection(o.ModelingMsgHandler.getStatusBarItemsForCommand()), t.rightItems.xPushCollection(o.ModelingMsgHandler.getRightItemsForCommand()))
},
_popUpConfirmEditSmartCustomizedCeilingDialog: function(e) {

    MessageBox.create(ResourceManager.getString("popup_confirm_edit_smart_customized_ceiling_msg"), [ResourceManager.getString("cancel"), ResourceManager.getString("popup_confirm_edit_smart_customized_ceiling_ok")], 1, {

        title: ResourceManager.getString("popup_confirm_edit_smart_customized_ceiling_titile"),
        disablemask: !0,
        dontShowAgain: !1
    }).show((function(t) {

    0   == =  t  &&  e  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Customize, "customized_ceiling_ok_event"), e())
}))
},
onUIEditBtnClk: function() {

    var e = this;
    if (this.entity) {

        var t = this.entity,
        n = t.contentType.getTypeString(),
        a = n.substr(n.indexOf("/") + 1),
        i = function() {

            o.ModelingMsgHandler.clearPropertybar();
            var n = t.getHost();
            e.onStartEditCustomizedModel(t, n, a)
        };
    t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling) ? this._popUpConfirmEditSmartCustomizedCeilingDialog(i) : i()
}
},
onUISaveCustomizedModelClk: function() {

    this.entity  &&  this.uploadCustomizedContent(this.entity)
},
uploadCustomizedContent: function(e) {

    var t = this;
    if (adskUser.isLogin()) {

        var n,
        a = "",
        i = new THREE.Vector3(0, -1, -1),
        r = HSCatalog.ContentTypeEnum.CustomizedContent + "/";
        this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall) ? (a = NWTK.api.catalog.UserDataCategoryType.FeatureWall, n = HSCatalog.CategoryTypeEnum.MyFeatureWall, r  +=  HSCatalog.ContentTypeEnum.CustomizedFeaturewall) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor) ? (a = NWTK.api.catalog.UserDataCategoryType.Floor, n = HSCatalog.CategoryTypeEnum.MyFloor, r  +=  HSCatalog.ContentTypeEnum.CustomizedFloor) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture) ? (a = NWTK.api.catalog.UserDataCategoryType.FixedFurniture, n = HSCatalog.CategoryTypeEnum.MyFixedFurniture, r  +=  HSCatalog.ContentTypeEnum.CustomizedFixedFurniture) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling) ? (a = NWTK.api.catalog.UserDataCategoryType.Ceiling, n = HSCatalog.CategoryTypeEnum.MyCeiling, r  +=  HSCatalog.ContentTypeEnum.CustomizedCeiling) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPlatform) ? (a = NWTK.api.catalog.UserDataCategoryType.Floor, n = HSCatalog.CategoryTypeEnum.MyFloor, r  +=  HSCatalog.ContentTypeEnum.CustomizedPlatform) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFurniture) ? (a = NWTK.api.catalog.UserDataCategoryType.Furniture, n = HSCatalog.CategoryTypeEnum.MyFurniture, r  +=  HSCatalog.ContentTypeEnum.CustomizedFurniture) : this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  &&  (a = NWTK.api.catalog.UserDataCategoryType.PersonalizedModel, n = HSCatalog.CategoryTypeEnum.MyPersonalizedModel, r  +=  HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel);
        var l = HSApp.App.getApp(),
        s = l.getActive3DView(),
        c = s.displayList[e.ID];
        if (""  ! ==   a) {

            l.userTrackLogger.push("saveCustomizedModel", {

                description: "收藏到我的素材库",
                group: HSFPConstants.LogGroupTypes.ContentOperation,
                type: "diy1.0"
            });
        var d = s.getEntityThumbnail(c, i, 256, 256),
        u = "fp"   == =  HSApp.Config.TENANT ? {

            resType: "model"
        } : {
    };
HSApp.Io.Request.Design.uploadFile(d, u).then((function(i) {

    var l = {

        model3d: e.webCADDocument,
        modelObj: e.getModelObjStr(),
        modelInfo: {

            unit: e.metadata.unit,
            XLength: e.XLength,
            YLength: e.YLength,
            ZLength: e.ZLength
        }
};
o.MetaProcess.getAvailableItemName(a).then((function(s) {

    var c = {

        description: s,
        thumb: i,
        category: a,
        name: s,
        productType: HSCatalog.ProductTypeEnum.Model,
        contentType: r,
        attributes: [],
        free: JSON.stringify(l)
    };
t.catalogMgr.getAttribute("isScalable").then((function(t) {

    var a = e.metadata.isScalable ? "true" : "false",
    o = t.values.find((function(e) {

        return e.value   == =  a
    })),
i = Object.assign({
}, t, {

values: [o]
});
c.attributes.push(i), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).addCustomizedProduct(c, n), LiveHint.show(ResourceManager.getString("plugin_customizedModeling_add_success"), 2e3, void 0, {

    status: LiveHint.statusEnum.completed,
    canclose: !0
})
})).catch((function() {

var e = ResourceManager.getString("plugin_customizedModeling_livehint_save_getattribute_failed");
o.UI.showLiveHint(e, 1e3)
}))
})).catch((function() {

var e = ResourceManager.getString("plugin_customizedModeling_submit_failed");
o.UI.showLiveHint(e, 1e3)
}))
}))
}
} else adskUser.openLoginWindow()
},
onUIEditTypeBtnClk: function() {

    var e = function() {

        i.CmdEditCustomizedModelType.edit()
    };
this.entity  &&  this.entity.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling) ? this._popUpConfirmEditSmartCustomizedCeilingDialog(e) : e()
},
onUIAddMaterialBtnClk: function(e) {

    var t,
    n = HSApp.App.getApp();
    n.cmdManager.cancel(),
    n.switchTo3DView(),
    HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((t = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var a = {

    mydata: {
    }
};
a.mydata.types = HSCatalog.CategoryTypeEnum.ext_diy_material,
a.isKeepCategory = !0,
a.notFilter = !0,
a.optionFilters = t,
a.uiControl = {

    type: "pickMaterial"
},
this.entity = e  ||  this.entity,
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "enter_diy_material_env_event", {

    entrance: "leftmenu",
    IF_env: n.activeEnvironmentId
});
var o = this.app.pluginManager.getPlugin("hsw.plugin.facematerial.Plugin");
o  &&  o.startFaceMaterial(this.entity, a)
},
onUIGroupSelectClk: function() {

    function e(e) {

        e  &&  e.getHost()   == =  this.entity  &&  !this.selectionMgr.hasSelected(e)  &&  HSApp.Util.Selection.canMultiSelect(e)  &&  this.selectionMgr.select(e)
    }
this.selectionMgr  ||  (this.selectionMgr = HSApp.Selection.Manager);
var t = HSApp.App.getApp().floorplan;
t.forEachContent((function(t) {

    e.call(this, t)
}), this),
t.forEachGroup((function(t) {

    e.call(this, t)
}), this)
},
onStartEditCustomizedModel: function(e, t, n, a) {

    var o = HSApp.App.getApp();
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "enter_diy_env_event", {

        entrance: "leftmenu",
        IF_env: o.activeEnvironmentId
    });
var i = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [e, t, n, a]);
this.cmdMgr.execute(i)
},
findCustomizedModel: function(e, t) {

    var n = void 0,
    a = HSCore.Util.Layer.getEntityLayer(e);
    if (a) return a.forEachContent((function(a) {

        a.contentType.isTypeOf(t)  &&  e  &&  HSCore.Util.Room.isContentInRoom(a, e)  &&  (n = a)
    })),
n
},
_registerRequests: function(e) {

    var t = HSFPConstants.RequestType;
    e.register([
        [t.ResizeCustomizedModel, c.default],
        [t.EditParametricCeiling, d.default],
        [t.NEditParametricCeiling, u.default],
        [t.EditCustomizedMolding, p.default],
        [t.AddCustomizedModelMolding, g.default],
        [t.DeleteCustomizedModelMolding, f.default],
        [t.AddCustomizedModelLightSlot, h.default],
        [t.DeleteCustomizedModelLightSlot, m.default],
        [t.DeleteCustomizedModelLightBand, y.default],
        [t.EditCustomizedModelLightSlot, _.default],
        [t.EditCustomizedModelLightBand, v.default],
        [t.EditNCustomizedModelLightBand, C.EditNCustomizedModelLightBandRequest],
        [t.EditNCustomizedModelLightSlot, b.default],
        [t.ToggleSelfHostLightBand, S.default],
        [t.EditNCPBackgroundWallBase, w.EditNCPBackgroundWallBaseRequest],
        [t.ResizeNCustomizedParametricModel, I.ResizeNCustomizedParametricModel],
        [t.ResizeNCustomizedParametricStairs, M.ResizeNCustomizedParametricStairsRequest],
        [t.ScaleNCustomizedParametricStairsRequest, A.ScaleNCustomizedParametricStairsRequest],
        [t.EditNCPBackgroundWallUnitSelfMolding, T.EditNCPBackgroundWallUnitSelfMoldingRequest],
        [t.EditParametricContentBase, x.EditParametricContentBaseRequest]
    ])
},
_onMoveCmdComplete: function() {

    var e = this.cmdMgr.current;
    if (e  &&  (e.type   == =  HSFPConstants.CommandType.MoveContent  ||  e.type   == =  HSFPConstants.CommandType.MoveContents  ||  e.type   == =  HSFPConstants.CommandType.PlaceProduct)  &&  e.output) {

        var t = e.output.content  ||  e.output;
        if (t) {

            var n = [];
            Array.isArray(t) ? n = t : n.push(t);
            var a = this.transMgr,
            o = HSFPConstants.RequestType;
            n.forEach((function(e) {

                if (e instanceof HSCore.Model.CustomizedModel) {

                    var t = {

                        XScale: e.XScale,
                        YScale: e.YScale,
                        ZScale: e.ZScale
                    },
                n = a.createRequest(o.ResizeCustomizedModel, [e, t]);
                a.commit(n, !0)
            }
    }))
}
}
}
}
}
