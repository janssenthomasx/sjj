/**
 * Module: module_980894
 * Original ID: 980894
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(910233);

    function c(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = c(this, t, [{

                name: "Property Bar Plugin",
                description: "property bar",
                dependencies: []
            }])).handler = new u.Handler,
    e.signalPopulatePropertyBar = e.handler.signalPopulatePropertyBar,
    e.signalPopulatePropertyBarTeminated = e.handler.signalPopulatePropertyBarTeminated,
    e.signalSwitchPropertyBarTab = e.handler.signalSwitchPropertyBarTab,
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler.init({

                app: e.app,
                dependencies: t
            })
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "show",
value: function() {

    this.handler.show()
}
}, {

key: "hide",
value: function() {

    this.handler.hide()
}
}, {

key: "update",
value: function() {

    this.handler.update()
}
}, {

key: "showProperty",
value: function(e) {

    this.handler.showProperty(e)
}
}, {

key: "setPropertyBarReadonlyMode",
value: function() {

    this.handler.setPropertyBarReadonlyMode()
}
}, {

key: "setPropertyBarEditMode",
value: function() {

    this.handler.setPropertyBarEditMode()
}
}, {

key: "enableAutoUpdate",
value: function() {

    this.handler.enableAutoUpdate()
}
}, {

key: "disableAutoUpate",
value: function() {

    this.handler.disableAutoUpate()
}
}, {

key: "createDefaultPropertyBarNode",
value: function() {

    return this.handler.createDefaultPropertyBarNode()
}
}, {

key: "getWidgetsByType",
value: function(e) {

    return this.handler.getWidgetsByType(e)
}
}, {

key: "switchPropertyBarTab",
value: function(e) {

    this.handler.switchPropertyBarTab(e)
}
}, {

key: "foldPropertybar",
value: function() {

    this.handler.foldPropertybar()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.PropertyBar, p)
}
