/**
 * Module: module_473363
 * Original ID: 473363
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
i = a(n(986671)),
s = a(n(444226));
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "init",
        value: function(e) {

            this._suckedMoldingData = void 0, this._dependencies = e.dependencies, this._app = e.app, this._cmdMgr = this._app.cmdManager, this._transMgr = this._app.transManager, this._toolbarPlugin = this._dependencies[HSFPConstants.PluginType.Toolbar], this._contextualToolsPlugin = this._dependencies[HSFPConstants.PluginType.ContextualTools], this._leftMenuPlugin = this._dependencies[HSFPConstants.PluginType.LeftMenu], this._signalHook = new HSCore.Util.SignalHook(this), this._cmdMgr.register(HSFPConstants.CommandType.MoldingBrush, i.default), this._app.transManager.register(HSFPConstants.RequestType.MoldingBrush, s.default), this._signalHook.listen(this._cmdMgr.signalCommandStarted, this._onCmdStart).listen(this._cmdMgr.signalCommandTerminating, this._onCmdEnd).listen(this._transMgr.signalUndoing, this._cancelMoldingBrushCmd).listen(this._transMgr.signalRedoing, this._cancelMoldingBrushCmd).listen(this._contextualToolsPlugin.signalPopulateCommandStatusBar, this._onPopulateStatusBarByCmd), this._strategies = []
        }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "enterMoldingBrush",
value: function() {

    if (this._cmdMgr.current instanceof i.default) this._cmdMgr.complete();
    else {

        var e = [HSFPConstants.CommandType.AddCatalogMolding, HSFPConstants.CommandType.AddCustomizedLightSlot, "hsw.cmd.customizemodel.CmdChangeMoldingTexture", "hsw.cmd.customizemodel.CmdChangeSmartMoldingTexture", "hsw.cmd.customizemodel.CmdChangeMoldingType", "hsw.cmd.customizemodel.CmdChangeSmartMoldingType", HSFPConstants.CommandType.CmdCopyMolding, HSFPConstants.CommandType.CmdDuplicateCustomizedLightSlot];
        this._cmdMgr.current  &&  e.includes(this._cmdMgr.current.type)  &&  this._cmdMgr.cancel(), this._app.switchTo3DView(), this._leftMenuPlugin.hideLeftMenu();
        var t = HSApp.Util.EventTrack.instance(),
        n = this._app.activeEnvironmentId;
        t.track(HSApp.Util.EventGroupEnum.Toolbar, "customizedmodel_molding_brush_event", {

            IF_env: n
        });
    var a = this._cmdMgr.createCommand(HSFPConstants.CommandType.MoldingBrush, [this._dependencies, this]);
    this._cmdMgr.execute(a)
}
}
}, {

key: "_onCmdStart",
value: function(e) {

    var t = e.data.cmd;
    t instanceof i.default  &&  this._signalHook.listen(t.signalSuckedMoldingChanged, this._onSuckedMoldingChanged)
}
}, {

key: "_onCmdEnd",
value: function(e) {

    var t = e.data.cmd;
    t instanceof i.default  &&  this._signalHook.unlisten(t.signalSuckedMoldingChanged, this._onSuckedMoldingChanged)
}
}, {

key: "_onSuckedMoldingChanged",
value: function(e) {

    if (this._contextualToolsPlugin  &&  this._cmdMgr.current instanceof i.default) {

        var t = this._initPropertyBarMoldingItems(e.data);
        this._contextualToolsPlugin.update(t), this._contextualToolsPlugin.refresh()
    }
}
}, {

key: "_initPropertyBarMoldingItems",
value: function(e) {

    return []
}
}, {

key: "_cancelMoldingBrushCmd",
value: function() {

    this._cmdMgr.current instanceof i.default  &&  this._cmdMgr.cancel()
}
}, {

key: "setSuckedMoldingData",
value: function(e) {

    this._suckedMoldingData = e
}
}, {

key: "getSuckedMoldingData",
value: function() {

    return this._suckedMoldingData
}
}, {

key: "clearSuckedMoldingData",
value: function() {

    this._suckedMoldingData = void 0
}
}, {

key: "registerStrategy",
value: function(e) {

    this._strategies.push(e)
}
}, {

key: "unregisterStrategy",
value: function(e) {

    this._strategies.splice(this._strategies.indexOf(e), 1)
}
}, {

key: "getStrategies",
value: function() {

    return this._strategies
}
}])
}()
}
