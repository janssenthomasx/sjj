/**
 * Module: module_921105
 * Original ID: 921105
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = n(452218);

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "Material Brush plugin",
                description: "Apply material of a face on another face",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.Ngmmixpaint, HSFPConstants.PluginType.PropertyBar]
            }]))._handler = new c.Handler,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, r, o, u;
            (i = t, a = "onActive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "execute",
value: function(e) {

    this._handler.execute(e)
}
}, {

key: "enterMaterialBrush",
value: function() {

    this._handler.enterMaterialBrush()
}
}, {

key: "registerStrategy",
value: function(e) {

    this._handler.registerStrategy(e)
}
}, {

key: "unregisterStrategy",
value: function(e) {

    this._handler.unregisterStrategy(e)
}
}, {

key: "suckMaterialFromMesh",
value: function(e) {

    return this._handler.suckMaterialFromMesh(e)
}
}, {

key: "getBenefitAmount",
value: function() {

    return this._handler.getBenefitAmount()
}
}, {

key: "showMarketModal",
value: function() {

    return this._handler.showMarketModal()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.MaterialBrush, f)
}
