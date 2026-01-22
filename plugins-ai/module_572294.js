/**
 * Module: module_572294
 * Original ID: 572294
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    u = a(n(711277));

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var g = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "Content Styler Plugin",
                description: "quick reuse content style to others",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.LeftMenu, "hsw.plugin.resizewidget.Plugin", HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.ViewSwitch]
            }])).handler = new u.default,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e]), this.handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "applyStyle",
value: function(e, t) {

    this.handler.setTemplateEntity(e), this.handler.applyStyle(t)
}
}, {

key: "startStyler",
value: function(e) {

    HSApp.App.getApp().selectionManager.unselect(e), this.handler.setTemplateEntity(e), this.handler.startStyler()
}
}, {

key: "exitStyler",
value: function() {

    this.handler.exitStyler()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ContentStyler, g)
}
