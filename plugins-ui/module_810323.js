/**
 * Module: module_810323
 * Original ID: 810323
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    c = i(n(165932));

    function u(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
        return (0, o.default)(this, t),
        (e = u(this, t, [{

                dependencies: [HSFPConstants.PluginType.PageHeader]
            }])).handle = void 0,
    e.showModel = e.showModel.bind(e),
    e.closeModel = e.closeModel.bind(e),
    e.handle = new c.default,
    e
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function() {

            var e = this;
            this.init(), HSApp.App.getApp().environmentManager.signalEnvironmentActivated.listen((function() {

                e.closeModel()
            }))
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "init",
value: function() {

    this.handle.init()
}
}, {

key: "showModel",
value: function(e, t) {

    this.handle.showModel(e, t)
}
}, {

key: "closeModel",
value: function() {

    this.handle.closeModel()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.hotkeyModel, p)
}
