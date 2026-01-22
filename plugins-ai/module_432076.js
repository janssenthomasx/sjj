/**
 * Module: module_432076
 * Original ID: 432076
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = n(518193),
    u = n(403893);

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

                dependencies: ["hsw.plugin.persistence.Plugin"]
            }])).handle = void 0,
    e.handle = new u.CollaborateEditHandle,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = t["hsw.plugin.persistence.Plugin"];
            this.handle.init(n)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "isCollaborate",
value: function() {

    return this.handle.isCollaborate
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CollaborateEdit, g)
}
