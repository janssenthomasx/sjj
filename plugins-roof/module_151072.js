/**
 * Module: module_151072
 * Original ID: 151072
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(518193),
    c = a(n(927831)),
    d = n(709452);

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t, [{

                name: "Customized parametric roof plugin",
                description: "support Customized parametric roof",
                dependencies: [HSFPConstants.PluginType.ViewSwitch, HSFPConstants.PluginType.StatusBar, HSFPConstants.PluginType.LayerEdit, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.Persistence, HSFPConstants.PluginType.Feedback]
            }])).handler = void 0,
    e.handler = new c.default,
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler.uninit()
}
}, {

key: "generateRoofRegionProperty",
value: function(e) {

    return this.handler.propertyBarHandler.generatePropertyByRoofRegion(e)
}
}, {

key: "generateRoofProperty",
value: function(e) {

    return this.handler.propertyBarHandler.generatePropertyByRoof(e)
}
}, {

key: "refreshViewController",
value: function(e) {

    this.handler.refreshViewController(e)
}
}, {

key: "getPlaneRoofMetaInfo",
value: function() {

    return this.handler.getResource().roofMetaList.find((function(e) {

        return e.roofType   == =  d.ENParamRoofType.Plane
    }))
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ParametricRoof, g)
}
