/**
 * Module: module_584638
 * Original ID: 584638
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(796219)),
    i = a(n(420799)),
    r = a(n(751224)),
    l = a(n(684190)),
    s = a(n(999944)),
    c = a(n(126007)),
    d = a(n(474653)),
    u = a(n(690294));
    n(295736);
    var p = n(442312),
    g = n(327377),
    f = n(458659),
    h = n(557e3),
    m = n(639980),
    y = n(573948),
    _ = n(176860),
    v = n(762066),
    C = n(120824),
    b = n(728732),
    S = n(947750),
    w = n(561118),
    I = n(194358),
    M = n(239888),
    A = n(913088),
    T = n(866016),
    x = n(837398),
    E = n(179270);
    n(800067);
    var k = n(349388);

    function P(e, t, n) {

        return t = (0, d.default)(t),
        (0, c.default)(e, H() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
    }

function H() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (H = function() {

    return !!e
})()
}
var D = function(e) {

    function t() {

        return (0, l.default)(this, t),
        P(this, t, [{

                name: "Customized parametric modeling plugin",
                description: "support Customized parametric modeling",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PageHeader, "hsw.plugin.userguide.Plugin", "hsw.brand.ezhome.feedback.Plugin", HSFPConstants.PluginType.Feedback, HSFPConstants.PluginType.TeachingAbility, HSFPConstants.PluginType.firstLoginPlugin]
            }])
}
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n, a = this,
            o = e.app;
            if (this.app = o, this.cmdMgr = o.cmdManager, this.transMgr = o.transManager, this.dependencies = t, HSApp.Config.ENABLE_CUSTOMIZED_MODELING) {

                this.cmdMgr.register(HSFPConstants.CommandType.CreateRoomAttachedCustomizedPModel, p.CmdCreateRoomAttachedCustomizedPModel), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedPModel, p.CmdEditCustomizedPModel), this.cmdMgr.register(HSFPConstants.CommandType.DeleteCustomizedPMInstanceModel, h.CmdDeleteCustomizedPMInstance), this.cmdMgr.register(HSFPConstants.CommandType.MoveCustomizedPMInstanceModel, m.CmdMoveCustomizedPMInstance), this.cmdMgr.register(HSFPConstants.CommandType.CopyCustomizedPMInstanceModel, y.CmdCopyCustomizedPMInstance), this.cmdMgr.register(HSFPConstants.CommandType.ImportCustomizedPMInstanceModel, _.CmdImportCustomizedPMInstance), this.cmdMgr.register(HSFPConstants.CommandType.RotateCustomizedPMInstanceModel, v.CmdRotateCustomizedPMInstance), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedPModelType, p.CmdEditCustomizedPModelType);
                var i = t[HSFPConstants.PluginType.Catalog];
                HSCatalog.Builder.addMetaProcessor(f.metaProcess), i.addMiniMetaProcessor(f.metaMiniProcess);
                var r = HSFPConstants.RequestType;
                this.transMgr.register([
                    [r.DeleteCustomizedPMInstanceModel, C.DeleteCustomizedPMInstanceRequest],
                    [r.MoveCustomizedPMInstanceModel, M.MoveCustomizedPMInstanceRequest],
                    [r.CopyCustomizedPMInstanceModel, A.CopyCustomizedPMInstanceRequest],
                    [r.ImportCustomizedPMInstanceModel, T.ImportCustomizedPMInstanceRequest],
                    [r.RotateCustomizedPMInstanceModel, x.RotateCustomizedPMInstanceRequest],
                    [r.EditCustomizedPMModel, S.EditCustomizedPMRequest],
                    [r.TransformCustomizedPMModel, w.TransformCustomizedPMRequest],
                    [r.EditCustomizedPMModelType, I.EditCustomizedPMTypeRequest],
                    [r.CreateCustomizedPMModel, E.CreateCustomizedPMRequest]
                ]), this.catalogSignalManager = HSApp.Catalog.CatalogSignalManager.getInstance(), this.catalogManager = HSApp.Catalog.Manager;
            var l = new HSCore.Util.SignalHook(this);
            this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar], l.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBar).listen(this.catalogSignalManager.signalExpandCatalog, (function(e) {

                var t = e.data.position,
                n = void 0   == =  t ? {
                } : t,
            a = n.width,
            o = n.isShow;
            if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedPM) {

                var i = {

                    name: "hs.diy",
                    action: "expandCatalog",
                    data: {
                    }
            },
        r = document.querySelector(".hsc-menu-container");
        r  &&  (i.data = {

            positionLeft: o ? a + r.clientWidth : 0
        }), g.MessageHandler.instance().postMessageToModeling(i)
}
})).listen(this.catalogSignalManager.signalCatalogRenderEnd, (function() {

HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedPM  &&  a.catalogManager.signalToCatalog(HSCatalogLib.EventBusType.closePageContainer)
})), this.init(), this.app.registerEnvironment(HSFPConstants.Environment.CustomizedPM, new b.CustomizedPmEnv(this.app)), this.app.signalDocumentClosing.listen((function() {

var e, t = HSCore.Doc.getDocManager().activeDocument.scene.getCustomizedPms();
if (t.length  &&  null  ! ==   (e = t[0])  &&  void 0  ! ==   e  &&  e._webCADDocument  &&  HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.Bom) try {

    var n, a = JSON.parse(null   == =  (n = t[0])  ||  void 0   == =  n ? void 0 : n._webCADDocument).docUUID;
    a  &&  DiySdk.DmDiyApi.closeDocument(a)
} catch (e) {
}
})), this.firstLoginPlugin = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), null   == =  (n = this.firstLoginPlugin)  ||  void 0   == =  n  ||  null   == =  (n = n.signalWhiteLabelSetting)  ||  void 0   == =  n  ||  n.listen((function() {

var e, t = {

    name: "hs.restart",
    action: "clear",
    data: {

        disableGuide: !0   == =  (null   == =  (e = adskUser.checkBenefit("whiteLabel", "hideNewTutorial"))  ||  void 0   == =  e ? void 0 : e.useful)
    }
};
g.MessageHandler.instance().postMessageToModeling(t)
}))
}
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "signalPick",
get: function() {

    return HSApp.App.getApp().signalDIY2SubPick
}
}, {

key: "highlightMeshs",
value: function(e, t) {

    var n = HSCore.Doc.getDocManager().activeDocument.scene.getCustomizedPms();
    if (n.length  &&  HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Bom) return HSApp.View.T3d.Util.highlightDIYMeshs(n[0].ID, e, t)
}
}, {

key: "init",
value: function() {

    if (HSApp.Config.ENABLE_CUSTOMIZED_MODELING) {

        g.MessageHandler.instance().init(this.cmdMgr, this.dependencies);
        var e = HSApp.App.getApp().appParams;
        DiySdk.DmDiyApi.init((function() {

            return NWTK.mtop
        }), HSApp.Config.TENANT, e.locale  ||  e.lang)
}
}
}, {

key: "uninit",
value: function() {

    g.MessageHandler.instance().uninit()
}
}, {

key: "uploadCustomizedContent",
value: function() {

    k.DIYUtils.uploadCustomizedPMInstance()
}
}, {

key: "modifyModelType",
value: function() {

    console.error("TODO...")
}
}, {

key: "onReqCommitted",
value: function() {

    console.error("TODO...")
}
}, {

key: "enterCustomizedModel",
value: (a = (0, r.default)(o.default.mark((function e() {

    var t, n, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.checkEnterRights();
            case 1:
            if ((t = e.sent).canEnter) {

                e.next = 2;
                break
            }
        return this.showMarketModal("customizedpm"), this.app.getPendingSuspendedEnvironment()  &&  this.app.resumeSuspendedEnvironment(), e.abrupt("return");
        case 2:
        t.success  &&  t.amount > 0  &&  this.payTrialCost();
        case 3:
        HSApp.App.getApp().pluginManager.plugins[HSFPConstants.PluginType.LeftMenu].hideLeftMenu(), this.cmdMgr.cancel(), n = HSFPConstants.CommandType.CreateRoomAttachedCustomizedPModel, (a = this.cmdMgr.createCommand(n))  &&  this.cmdMgr.execute(a);
        case 4:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "needCheckBenefit",
value: function() {

    var e = [HSFPConstants.Environment.MixPaint, HSFPConstants.Environment.CustomizedPM, HSFPConstants.Environment.TPZZCabinet, HSFPConstants.Environment.ConcealedWorkV2],
    t = this.app.activeEnvironmentId;
    return this.app.getPendingSuspendedEnvironment()  &&  (t = this.app.getPendingSuspendedEnvironment().id), "fp"   == =  HSApp.Config.TENANT  &&  !adskUser.isEnterprise  &&  !e.includes(t)
}
}, {

key: "getBenefitAmount",
value: function() {

    var e;
    return this.needCheckBenefit() ? null   == =  (e = adskUser.checkBenefit("customizedpm"))  ||  void 0   == =  e  ||  null   == =  (e = e.payload)  ||  void 0   == =  e ? void 0 : e.amount : -1
}
}, {

key: "checkEnterRights",
value: function() {

    return this.needCheckBenefit() ? this.firstLoginPlugin.checkEnterRights("customizedpm") : {

        success: !0,
        amount: -1,
        canEnter: !0
    }
}
}, {

key: "payTrialCost",
value: function() {

    return this.firstLoginPlugin.payTrialCost("customizedpm")
}
}, {

key: "showMarketModal",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    t  &&  t.showMarketModal("render", e)
}
}, {

key: "onUIEditBtnClk",
value: (n = (0, r.default)(o.default.mark((function e() {

    var t, n, a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this.checkEnterRights();
            case 1:
            if ((t = e.sent).canEnter) {

                e.next = 2;
                break
            }
        return this.showMarketModal("customizedpm"), this.app.getPendingSuspendedEnvironment()  &&  this.app.resumeSuspendedEnvironment(), e.abrupt("return");
        case 2:
        t.success  &&  t.amount > 0  &&  this.payTrialCost();
        case 3:
        if (!((n = HSApp.Selection.Manager.selected()).length < 1)) {

            e.next = 4;
            break
        }
    return e.abrupt("return");
    case 4:
    if ((a = n[0]) instanceof HSCore.Model.CustomizedPMInstanceModel) {

        e.next = 5;
        break
    }
return e.abrupt("return");
case 5:
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "enter_diy2_env_event", {

    entrance: "leftmenu",
    IF_env: HSApp.App.getApp().activeEnvironmentId
}), i = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [a.getUniqueParent(), void 0]), this.cmdMgr.execute(i);
case 6:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "saveDIYInPave",
value: function() {

    g.MessageHandler.instance().saveDIYInPave()
}
}, {

key: "setMathTestInDIY",
value: function(e, t, n) {

    g.MessageHandler.instance().setMathTestInDIY(e, t, n)
}
}, {

key: "_onPopulatePropertyBar",
value: function(e) {

    var t = e.data,
    n = this.app.selectionManager.selected(!1);
    if (HSApp.Config.ENABLE_CUSTOMIZED_MODELING  &&  1   == =  n.length  &&  n[0].entity instanceof HSCore.Model.CustomizedPMInstanceModel) {

        var a = n[0].entity,
        o = this._initEditTypeBarItemsV2(a);
        if (t.push.apply(t, (0, i.default)(o)), a) {

            var r = this._initPropertyBarSaveItemV2();
            t.push(r)
        }
}
}
}, {

key: "_initPropertyBarSaveItemV2",
value: function() {

    return {

        id: "saveCustomizedModelButton",
        parentId: "content-base-property",
        type: HSFPConstants.PropertyBarType.Button,
        order: 500,
        data: {

            text: ResourceManager.getString("plugin_right_propertybar_save_model"),
            onClick: function() {

                k.DIYUtils.uploadCustomizedPMInstance()
            }
    }
}
}
}, {

key: "_initEditTypeBarItemsV2",
value: function(e) {

    var t = this,
    n = [],
    a = new HSCatalog.ContentType(e.contentType._types),
    o = k.DIYUtils.getContentTypeString(a);
    return n.push({

        id: "plugin_customizedmodeling_type",
        parentId: "content-base-property",
        order: 20,
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        label: ResourceManager.getString("plugin_customizedmodeling_label_modeling_type"),
        items: [{

                id: "plugin_customizedmodeling_edit_type",
                parentId: "plugin_customizedmodeling_type",
                type: HSFPConstants.PropertyBarType.LabelButton,
                data: {

                    title: ResourceManager.getString(o),
                    text: ResourceManager.getString("plugin_customizedmodeling_edit_type"),
                    onClick: function() {

                        t.app.userTrackLogger.push("editCustomizedModelType", {

                            description: "修改自由造型类型",
                            group: HSFPConstants.LogGroupTypes.ContentOperation,
                            type: "diy2.0"
                        }, {

                        triggerType: "start"
                    }), p.CmdEditCustomizedPModelType.edit()
            }
    }
}]
}), n
}
}]);
var n,
a
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CustomizedPm, D)
}
