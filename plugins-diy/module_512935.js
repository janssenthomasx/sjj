/**
 * Module: module_512935
 * Original ID: 512935
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(131630)),
    d = a(n(948664));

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
n(835330);
var g = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = u(this, t, [{

                name: "Corner Window plugin",
                description: "Corner Window plugin",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.PropertyBar]
            }]))._handler = new c.default,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init_(e, t), HSCatalog.Builder.addMetaProcessor(d.default.process)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler = null
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CornerWindow, g)
}
