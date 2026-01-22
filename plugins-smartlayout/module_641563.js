/**
 * Module: module_641563
 * Original ID: 641563
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(74730),
    u = o(n(392213));

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "toolbar plugin",
                description: "wrapper for toolbar.",
                dependencies: [HSFPConstants.PluginType.UserInput, HSFPConstants.PluginType.Login]
            }]))._updateToolbarByPermission = function() {

        var t;
        adskUser.exportPicColorOffline  &&  (e.removeItem("toolBar_export/toolBar_export_pic_color", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_export/toolbar_export_divider1", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_export/toolbar_export_divider2", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_export/toolBar_export_pic_no_furniture", u.default.DEFAULT_TOOLBAR_ID)),
        null  ! ==   (t = adskUser.checkBenefit("whiteLabel", "hidePriceFunction"))  &&  void 0  ! ==   t  &&  t.useful  &&  (e.removeItem("toolBar_ai_tools", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_root_divider2", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_export", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_view_render_results", u.default.DEFAULT_TOOLBAR_ID), e.removeItem("toolBar_snapshot_render", u.default.DEFAULT_TOOLBAR_ID))
    },
e._handler = new c.Handler,
e.ToolbarIdEnum = u.default,
e.signalToolbarChanging = new HSCore.Util.Signal(e),
e.signalToolbarChanged = new HSCore.Util.Signal(e),
e.signalToolbarHover = new HSCore.Util.Signal(e),
e.toolTipSignalHook = new HSCore.Util.Signal(e),
e.signalHook = new HSCore.Util.SignalHook(e),
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = null  ==  t ? void 0 : t[HSFPConstants.PluginType.Login];
            n  &&  this.signalHook.listen(n.signalCheckPermissionsCompleted, this._updateToolbarByPermission);
            var o = e.app;
            HSApp.UI = HSApp.UI  ||  {
            }, HSApp.UI.ToolbarIdEnum = u.default, this._handler.init_(o, {

            dependencies: t,
            signalToolbarChanging: this.signalToolbarChanging,
            signalToolbarChanged: this.signalToolbarChanged,
            signalToolbarHover: this.signalToolbarHover,
            toolTipSignalHook: this.toolTipSignalHook
        })
}
}, {

key: "onDeactive",
value: function(e) {

    this.signalHook.unlistenAll()
}
}, {

key: "getItem",
value: function(e, t) {

    return this._handler.getItem_(e, t)
}
}, {

key: "getItemBySettingKey",
value: function(e, t) {

    return this._handler.getItemBySettingKey(e, t)
}
}, {

key: "addItem",
value: function(e, t, n) {

    return this._handler.addItem_(e, t, n)
}
}, {

key: "removeItem",
value: function(e, t) {

    this._handler.removeItem_(e, t)
}
}, {

key: "updateItems",
value: function(e, t, n) {

    this._handler.updateItems_(e, t, n)
}
}, {

key: "hide",
value: function(e) {

    return this._handler.hide_(e)
}
}, {

key: "show",
value: function(e) {

    return this._handler.show_(e)
}
}, {

key: "addToolbar",
value: function(e, t) {

    this._handler.addToolbar_(e, t)
}
}, {

key: "updateToolbar",
value: function(e, t) {

    this._handler.updateToolbar_(e, t)
}
}, {

key: "activateToolbar",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this._handler.activateToolbar_(e, t)
}
}, {

key: "getActiveToolbarId",
value: function() {

    return this._handler.getActiveToolbarId_()
}
}, {

key: "addLinkedToolbar",
value: function(e, t, n) {

    this._handler.addLinkedToolbar_(e, t, n)
}
}, {

key: "disableItem",
value: function(e, t) {

    t ? this._handler.getItem_(e, t).disable() : this._handler._getItemOnDefaultToolbar(e).disable()
}
}, {

key: "enableItem",
value: function(e, t) {

    t ? this._handler.getItem_(e, t).enable() : this._handler._getItemOnDefaultToolbar(e).enable()
}
}, {

key: "setViewOptionStatus",
value: function(e, t) {

    this._handler.setViewOptionStatus(e, t)
}
}, {

key: "setViewOptionsStatus",
value: function(e) {

    this._handler.setViewOptionsStatus(e)
}
}, {

key: "updateItemsByOptions",
value: function(e, t) {

    this._handler.updateItemsByOptions_(e, t)
}
}, {

key: "setToolbarItemisPressed",
value: function(e) {

    this._handler._setToolbarItemisPressed(e)
}
}, {

key: "clearAllHiddenModels",
value: function(e) {

    this._handler.transactionHandler.clearAllHiddenModels(e)
}
}, {

key: "addHiddenModels",
value: function(e) {

    this._handler.transactionHandler.addHiddenModels(e)
}
}, {

key: "updateHiddenModels",
value: function(e) {

    this._handler.transactionHandler.updateHiddenModels(e)
}
}, {

key: "showSecondToolbar",
value: function(e) {

    this._handler.showSecondToolbar(e)
}
}, {

key: "getToolbarHeight",
value: function() {

    return this._handler.getToolbarHeight()
}
}, {

key: "setToolbarReadonlyModel",
value: function() {

    this._handler.setToolbarReadonlyModel()
}
}, {

key: "setToolbarViewerModel",
value: function() {

    this._handler.setToolbarViewerModel()
}
}, {

key: "setToolbarEditModel",
value: function() {

    this._handler.setToolbarEditModel()
}
}, {

key: "setBadgeCount",
value: function(e, t, n) {

    this._handler.setBadgeCount(e, t, n)
}
}, {

key: "setItemData",
value: function(e, t, n) {

    this._handler.setItemData(e, t, n)
}
}, {

key: "getChildItem",
value: function(e, t) {

    return this._handler.getChildItem(e, t)
}
}, {

key: "getChildrenItems",
value: function(e, t) {

    return this._handler.getChildrenItems(e, t)
}
}, {

key: "getToolbarsInDefaultEnv",
value: function() {

    return this._handler._getToolbarsInDefaultEnv()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Toolbar, g)
}
