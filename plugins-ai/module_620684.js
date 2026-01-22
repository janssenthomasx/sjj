/**
 * Module: module_620684
 * Original ID: 620684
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
    u = n(518193),
    p = n(997961);

    function d(e, t, n) {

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
        (e = d(this, t, [{

                name: "Compass Plugin",
                description: "provide compass for floorplan",
                dependencies: []
            }])).handler = void 0,
    e.handler = new p.Handler,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n]), this.handler.init({

            app: e.app
        })
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "show",
value: function() {

    this.handler.show()
}
}, {

key: "hide",
value: function() {

    this.handler.hide()
}
}, {

key: "setAutoShowHide",
value: function(e) {

    this.handler.setAutoShowHide(e)
}
}, {

key: "getDegree",
value: function() {

    return this.handler.getDegree()
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Compass, f)
}
