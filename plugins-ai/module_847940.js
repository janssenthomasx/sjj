/**
 * Module: module_847940
 * Original ID: 847940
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
    u = a(n(971839));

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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var f = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "reset material plugin",
                description: "support reset material",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.LeftMenu, "hsw.plugin.viewswitch.Plugin", "hsw.plugin.resizewidget.Plugin", HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.PropertyBar]
            }])).handler = new u.default,
    e.signalContentMeshSelected = new HSCore.Util.Signal(e),
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            g(t, "onActive", this, 3)([e]), this.handler.init({

                app: e.app,
                dependencies: n,
                context: e,
                signalContentMeshSelected: this.signalContentMeshSelected
            })
    }
}, {

key: "onDeactive",
value: function(e) {

    g(t, "onDeactive", this, 3)([e]), this.handler.dispose()
}
}, {

key: "startStyler",
value: function(e) {

    this.handler.setSelectedEntity(e), this.handler.startStyler()
}
}, {

key: "exitStyler",
value: function() {

    this.handler.exitStyler()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ContentMaterialReplace, f)
}
