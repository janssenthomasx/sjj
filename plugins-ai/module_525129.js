/**
 * Module: module_525129
 * Original ID: 525129
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = n(275156);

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

                name: "Content Tag plugin",
                description: "Content Tag functions",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.CommonUI]
            }]))._handler = new c.Handler,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "initFloorplan",
value: function(e, t, n) {

    this._handler.initFloorplan(e, t, n)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ContentTag, d)
}
