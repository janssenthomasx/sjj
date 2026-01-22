/**
 * Module: module_477332
 * Original ID: 477332
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(496655);

    function u(e, t, n) {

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
var p = function(e) {

    function t() {

        return (0, a.default)(this, t),
        u(this, t, [{

                name: "WindowPlugin",
                description: "window plugin",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.ContentStyler, HSFPConstants.PluginType.Ngmmixpaint]
            }])
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler = new c.Handler, this.handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler  &&  this.handler.uninit(), this.handler = null
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.Window.Plugin", p)
}
