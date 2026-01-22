/**
 * Module: module_866116
 * Original ID: 866116
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    c = n(518193),
    u = i(n(916305));

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = d(this, t, [{

                name: "HomeGPT",
                description: "Your Home Design AI Assistant",
                dependencies: []
            }])).handler = void 0,
    e.handler = new u.default,
    e
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e) {

            this.handler.init(e)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler.uninit()
}
}, {

key: "getSignalHook",
value: function() {

    return this.handler.getSignalHook()
}
}, {

key: "queryTerminate",
value: function() {

    return this.handler.queryTerminate()
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.HomeGPT, h)
}
