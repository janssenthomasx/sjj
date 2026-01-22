/**
 * Module: module_460731
 * Original ID: 460731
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
    d = n(518193),
    u = n(262734);

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var f = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "EditStatus plugin",
                description: "provide design edit status plugin",
                dependencies: [HSFPConstants.PluginType.MessageCenter]
            }]))._handler = void 0,
    e._handler = new u.Handler,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n]), this._handler.init(e.app, n)
    }
}])
}(d.HSApp.Plugin.IPlugin);
d.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.EmergencyNoticePlugin, f, (function() {

    return Promise.resolve()
}))
}
