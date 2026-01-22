/**
 * Module: module_831545
 * Original ID: 831545
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = n(518193),
    d = n(750796);

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "LayoutMode Plugin",
                description: "",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PageHeader, "hsw.brand.ezhome.firstlogin.Plugin", HSFPConstants.PluginType.ResizeWidget]
            }])).handler = void 0,
    e.handler = new d.Handler,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, r, o, u;
            (i = t, a = "onActive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e, n]), this.handler.init(n)
    }
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.LayoutMode, h)
}
