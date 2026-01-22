/**
 * Module: module_599073
 * Original ID: 599073
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(713688)),
    s = n(a(690294)),
    u = a(518193),
    d = a(768916);

    function p(e, t, a) {

        return t = (0, l.default)(t),
        (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t, [{

                name: "AIDA Plugin",
                description: "ai design award",
                dependencies: []
            }])).handler = void 0,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, a) {

            var n, r, o, i, s;
            (n = t, r = "onActive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

                return s.apply(o, e)
            } : s)([e, a]), this.handler = new d.Handler, this.handler.init()
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "showAIDAEntry",
value: function() {

    this.handler.showAIDAEntry()
}
}, {

key: "hideAIDAEntry",
value: function() {

    this.handler.hideAIDAEntry()
}
}, {

key: "openAIDA",
value: function(e) {

    return this.handler.openAIDA(e)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.AIDA, m)
}
