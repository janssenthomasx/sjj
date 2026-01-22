/**
 * Module: module_307097
 * Original ID: 307097
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(420799)),
    i = o(n(684190)),
    r = o(n(999944)),
    l = o(n(126007)),
    s = o(n(474653)),
    c = o(n(713688)),
    u = o(n(690294)),
    d = n(165404),
    p = n(518193);

    function g(e, t, n) {

        return t = (0, s.default)(t),
        (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function h(e, t, n, o) {

    var a = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var f = function(e) {

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = g(this, t, [{

                name: "StartUpAction Plugin",
                description: "",
                dependencies: [HSFPConstants.PluginType.Welcome].concat((0, a.default)("fp"   == =  p.HSApp.Config.TENANT ? [HSFPConstants.PluginType.DesignTemplates] : []), [HSFPConstants.PluginType.UnderlayImg, HSFPConstants.PluginType.WallAutoBuilder])
            }]))._handler = void 0,
    e._handler = new d.Handler,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            h(t, "onActive", this, 3)([e, n]), this._handler.onActive(e, n)
        }
}, {

key: "onDeactive",
value: function(e) {

    h(t, "onDeactive", this, 3)([e]), this._handler.onDeactive(e)
}
}, {

key: "executeAction",
value: function(e, t) {

    this._handler.executeAction(e, t)
}
}, {

key: "completeAction",
value: function() {

    this._handler.completeAction()
}
}, {

key: "cancelAction",
value: function() {

    this._handler.cancelAction()
}
}])
}(p.HSApp.Plugin.IPlugin);
p.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.StartUpAction, f)
}
