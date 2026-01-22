/**
 * Module: module_665765
 * Original ID: 665765
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(129567));

    function u(e, t, n) {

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
var d = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = u(this, t, [{

                name: "contextual tools plugin",
                description: "show contextual tools UI for floorplan",
                dependencies: [HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.UserInput, HSFPConstants.PluginType.StatusBar]
            }])).signalPopulateStatusBar = new HSCore.Util.Signal(e),
    e.signalPopulateCommandStatusBar = new HSCore.Util.Signal(e),
    e.signalRetiringStatusBar = new HSCore.Util.Signal(e),
    e.signalCanvasChanging = new HSCore.Util.Signal(e),
    e._handler = new c.default,
    e.signalContralPopup = new HSCore.Util.Signal(e),
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            this._handler.init_(n, this, t), n.signalContextualtoolRefresh.listen(this.onRefresh, this)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit_()
}
}, {

key: "showStatusBar",
value: function() {

    this._handler.show_()
}
}, {

key: "hideStatusBar",
value: function(e) {

    this._handler.hide_(e)
}
}, {

key: "getStatusBarControlById",
value: function(e) {

    return this._handler.getStatusBarControlById_(e)
}
}, {

key: "update",
value: function(e) {

    this._handler.update_(e)
}
}, {

key: "debugGetStatusBarShowingItems",
value: function() {

    return this._handler.debugGetStatusBarShowingItems_()
}
}, {

key: "refresh",
value: function(e, t) {

    this._handler._refresh(e, t)
}
}, {

key: "onRefresh",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = e.data;
    if (t.selectionManager.count > 0  ||  n  &&  n.forceUpdate) {

        var a = n ? n.refreshStatusBar : void 0,
        o = {

            refreshStatusBar: void 0   == =  a  ||  a,
            updateHeight: !1
        };
    this.refresh(void 0, o)
}
}
}, {

key: "willShowPropertyBarItemsForWeb",
value: function() {

    return this._handler.willShowPropertyBarItemsForWeb_()
}
}, {

key: "showStatusBarItemsForWeb",
value: function() {

    this._handler.showStatusBarItemsForWeb_()
}
}, {

key: "hideStatusBarItemsForWeb",
value: function() {

    this._handler.hideStatusBarItemsForWeb_()
}
}, {

key: "willShowStatusBarItemsForWeb",
value: function() {

    return this._handler.willShowStatusBarItemsForWeb_()
}
}, {

key: "disableAllHookups",
value: function() {

    return this._handler.disableAllHookups()
}
}, {

key: "enableAllHookups",
value: function() {

    return this._handler.enableAllHookups()
}
}, {

key: "onCustomizedModelingEnvironmentChanged",
value: function(e) {

    this._handler.onCustomizedModelingEnvironmentChanged(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ContextualTools, d)
}
