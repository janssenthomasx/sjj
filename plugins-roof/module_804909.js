/**
 * Module: module_804909
 * Original ID: 804909
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(518193),
    c = a(n(317480));

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = d(this, t, [{

                name: "Customized stair plugin",
                description: "support Customized stair",
                dependencies: [HSFPConstants.PluginType.PropertyBar, "hsw.brand.ezhome.firstlogin.Plugin"]
            }])).handler = void 0,
    e.handler = new c.default,
    e.handler.fetchStairTypes(),
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this.handler.uninit()
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ParametricStair, f)
}
