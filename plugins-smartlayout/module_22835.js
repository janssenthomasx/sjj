/**
 * Module: module_22835
 * Original ID: 22835
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(409255),
    u = o(n(738396)),
    d = n(42642),
    p = n(518193),
    g = n(55766);

    function m(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = m(this, t, [{

                dependencies: [HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.LeftMenu]
            }])).handle = void 0,
    e.logger = void 0,
    e.showModel = e.showModel.bind(e),
    e.closeModel = e.closeModel.bind(e),
    e.handle = new u.default,
    e.logger = new d.Logger,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = this,
            o = p.HSApp.App.getApp(),
            a = t[HSFPConstants.PluginType.PageHeader];
            (0, g.isHXRR)()  ||  a.addItem(new c.TeachingAbilityButtonOptions({

                showModel: function() {

                    var e = o.pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
                    e  &&  e.unmountGuideTip(), n.showModel({

                        module: o.activeEnvironmentId
                    })
            },
        closeModel: this.closeModel
    }), "right", "TeachingAbilityButton"), this.init(), o.environmentManager.signalEnvironmentActivated.listen(this.closeModel, this), this.logger.onActive()
}
}, {

key: "onDeactive",
value: function() {

    this.logger.onDeactive()
}
}, {

key: "init",
value: function() {

    this.handle.init()
}
}, {

key: "getTeachingAbilityButton",
value: function(e) {

    var t = e.buttonTheme,
    n = e.theme,
    o = e.module,
    a = e.className;
    return (0, g.isHXRR)() ? null : this.handle.getTeachingAbilityButton({

        buttonTheme: t,
        theme: n,
        module: o,
        className: a
    })
}
}, {

key: "getTeachingAbilityButtonOptions",
value: function() {

    return c.TeachingAbilityButtonOptions
}
}, {

key: "showModel",
value: function(e) {

    this.handle.showModel(e)
}
}, {

key: "closeModel",
value: function() {

    this.handle.closeModel()
}
}, {

key: "showRemind",
value: function(e) {

    this.handle.showRemind(e)
}
}, {

key: "closeRemind",
value: function(e) {

    this.handle.closeRemind(e)
}
}, {

key: "resetPlugin",
value: function() {

    var e = this,
    t = p.HSApp.App.getApp();
    t.environmentManager.signalEnvironmentActivated.unlisten(this.closeModel, this), t.pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).addItem(new c.TeachingAbilityButtonOptions({

        showModel: function() {

            var n = t.pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
            n  &&  n.unmountGuideTip(), e.showModel({

                module: t.activeEnvironmentId
            })
    },
closeModel: this.closeModel
}), "right", "TeachingAbilityButton"), this.init(), t.environmentManager.signalEnvironmentActivated.listen(this.closeModel, this), this.logger.onActive()
}
}, {

key: "registerEnvConfig",
value: function(e, t) {

    this.handle.registerEnvConfig(e, t)
}
}])
}(p.HSApp.Plugin.IPlugin);
p.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.TeachingAbility, f)
}
