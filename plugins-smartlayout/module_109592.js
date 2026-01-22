/**
 * Module: module_109592
 * Original ID: 109592
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(631685));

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

                name: "Room Property plugin",
                description: "Room properties",
                dependencies: [HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar]
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler = new c.default(e, t), this._handler.init()
        }
}, {

key: "onDeactive",
value: function() {

    this._handler._uninit()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.RoomProperty, p)
}
