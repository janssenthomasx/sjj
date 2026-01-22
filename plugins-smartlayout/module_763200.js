/**
 * Module: module_763200
 * Original ID: 763200
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(965687);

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

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                dependencies: []
            }]))._handler = void 0,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            var t = e.app;
            this._handler = new c.Handler(t), this._handler.init()
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "getHandler",
value: function() {

    return this._handler
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.StoreSmartLayout, p)
}
