/**
 * Module: module_791158
 * Original ID: 791158
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294));
    n(816476);
    var c = a(n(37487)),
    d = n(312629),
    u = a(n(254406)),
    p = a(n(918893)),
    g = a(n(605307)),
    f = n(714962),
    h = n(805360),
    m = n(649050),
    y = n(651680);

    function _(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
n(732327),
n(638881),
n(321312),
n(928235),
n(365641),
n(156253),
n(509531),
n(799819),
n(335985),
n(658155),
n(677377),
n(560355),
n(731648),
n(835537),
n(82639),
n(940932);
var C = "hsw.plugin.customizedmodeling",
b = HSApp.Util.Core.define(C),
S = HSApp.Util.Core.define(C + ".cmd"),
w = function(e) {

    function t() {

        return (0, o.default)(this, t),
        _(this, t, [{

                name: "Customized modeling plugin",
                description: "support Customized modeling",
                dependencies: ["hsw.plugin.contextmenu.Plugin", HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.SingleRoom, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader, "hsw.plugin.userguide.Plugin"]
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            this.app = n, this.cmdMgr = n.cmdManager, this.transMgr = n.transManager, this.catalogMgr = n.catalogManager, this.toolbarPlugin = t[HSFPConstants.PluginType.Toolbar];
            var a = t[HSFPConstants.PluginType.Catalog];
            if (this.dependencies = t, HSCatalog.Builder.addMetaProcessor(b.MetaProcess.process), a.addMiniMetaProcessor(b.MetaProcess.miniProcess), this._freezedContents = [], this._unselectedContents = [], HSApp.Config.ENABLE_CUSTOMIZED_MODELING) {

                this.cmdMgr.register(HSFPConstants.CommandType.CreateWallAttachedCustomizedModel, S.CmdCreateWallAttachedCustomizedModel), this.cmdMgr.register(HSFPConstants.CommandType.CreateRoomAttachedCustomizedModel, S.CmdCreateRoomAttachedCustomizedModel), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedModel, S.CmdEditCustomizedModel), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedModelType, S.CmdEditCustomizedModelType), this.cmdMgr.register(HSFPConstants.CommandType.EditParametricCeiling, S.CmdEditParametricCeiling), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedMolding, S.CmdEditCustomizedMolding), this.cmdMgr.register(HSFPConstants.CommandType.AddCustomizedModelMolding, S.CmdAddCustomizedModelMolding), this.cmdMgr.register(HSFPConstants.CommandType.DeleteCustomizedModelMolding, S.CmdDeleteCustomizedModelMolding), this.cmdMgr.register(HSFPConstants.CommandType.AddCustomizedModelLightSlot, S.CmdAddCustomizedModelLightSlot), this.cmdMgr.register(HSFPConstants.CommandType.DeleteCustomizedModelLightSlot, S.CmdDeleteCustomizedModelLightSlot), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedModelLightSlot, S.CmdEditCustomizedModelLightSlot), this.cmdMgr.register(HSFPConstants.CommandType.EditCustomizedModelLightBand, c.default), this.cmdMgr.register(HSFPConstants.CommandType.EditNCustomizedModelLightBand, d.CmdEditNCustomizedModelLightBand), this.cmdMgr.register(HSFPConstants.CommandType.EditNCustomizedModelLightSlot, u.default), this.cmdMgr.register(HSFPConstants.CommandType.ToggleSelfHostLightBand, p.default), this.cmdMgr.register(HSFPConstants.CommandType.DeleteCustomizedModelLightBand, S.CmdDeleteCustomizedModelLightBand), this.cmdMgr.register(HSFPConstants.CommandType.NEditParametricCeiling, g.default), this.cmdMgr.register(HSFPConstants.CommandType.EditNCPBackgroundWallBase, f.CmdEditNCPBackgroundWallBase), this.cmdMgr.register(HSFPConstants.CommandType.EditNCPBackgroundWallUnitSelfMolding, m.CmdEditNCPBackgroundWallUnitSelfMolding), this.cmdMgr.register(HSFPConstants.CommandType.ReplaceNCPBackgroundWallUnitSelfMolding, HSFPConstants.CommandType.OpenIndependentPanel, h.ReplaceNCPBackgroundWallUnitSelfMoldingAdapter), this.cmdMgr.register(HSFPConstants.CommandType.EditParametricContentBase, y.CmdEditParametricContentBase), b.ModelingMsgHandler.init(), this.transMgr.signalCommitted.listen(this.onReqCommitted, this);
                var o = n.getMain2DView();
                o  &&  o.registerGizmoFactory(new b.GizmoFactory(o, e));
                var i = n.getAux2DView();
                i  &&  i.registerGizmoFactory(new b.GizmoFactory(i, e)), this.init()
            }
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "init",
value: function() {

    HSApp.Config.ENABLE_CUSTOMIZED_MODELING  &&  b.Handler.init(this.cmdMgr, this.transMgr, this.catalogMgr, this.dependencies)
}
}, {

key: "uninit",
value: function() {

    b.Handler.uninit()
}
}, {

key: "uploadCustomizedContent",
value: function(e) {

    b.Handler.uploadCustomizedContent(e)
}
}, {

key: "modifyModelType",
value: function() {

    b.Handler.onUIEditTypeBtnClk()
}
}, {

key: "onReqCommitted",
value: function(e) {

    var t = e.data.request,
    n = !1;
    if (t  &&  t.type   == =  HSFPConstants.RequestType.AddProduct) {

        var a = t.result;
        (a.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.GypsumCeiling)  ||  a.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCeiling)  ||  a.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling))  &&  (n = !0)
    }
n  &&  b.UI.showCeilingTooltip()
}
}, {

key: "enterCustomizedModel",
value: function(e) {

    var t = HSApp.App.getApp();
    t.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), t.selectionManager.unselectAll(), this.cmdMgr.cancel(), t.switchTo2DView();
    var n = HSFPConstants.CommandType.CreateRoomAttachedCustomizedModel,
    a = this.cmdMgr.createCommand(n, [e]);
    a  &&  this.cmdMgr.execute(a)
}
}, {

key: "onUIAddMaterialBtnClk",
value: function(e) {

    b.Handler.onUIAddMaterialBtnClk(e)
}
}, {

key: "onUIEditBtnClk",
value: function() {

    b.Handler.onUIEditBtnClk()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CustomizedModeling, w)
}
