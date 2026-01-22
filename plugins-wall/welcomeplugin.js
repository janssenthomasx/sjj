/**
 * Module: WelcomePlugin
 * Original ID: 695524
 * Exports: WelcomePlugin
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WelcomePlugin = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(518193),
d = n(636209),
p = n(635589);

function g(e, t, n) {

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
var f = t.WelcomePlugin = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = g(this, t, [{

                name: "welcome plugin",
                description: "provide welcome component",
                dependencies: ["hsw.plugin.switchlanguage.Plugin", "hsw.plugin.signin.Plugin", HSFPConstants.PluginType.Persistence]
            }])).handler = void 0,
    e.signalStatusChanged = void 0,
    e.handler = new d.Handler,
    e.signalStatusChanged = new p.HSCore.Util.Signal(e),
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, o, r, c;
            (i = t, a = "onActive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(o, e)
            } : c)([e, n]), this.handler.init(e, n)
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "pause",
value: function() {

    this.handler.pause()
}
}, {

key: "resume",
value: function() {

    this.handler.resume()
}
}, {

key: "showWelcome",
value: function() {

    this.handler.showWelcome()
}
}, {

key: "showOpenDesign",
value: function() {

    this.handler.showOpenDesign()
}
}, {

key: "close",
value: function() {

    this.handler.close()
}
}, {

key: "reopen",
value: function() {

    this.handler.reopen()
}
}, {

key: "disableWalkthrough",
value: function() {

    this.handler.disableWalkthrough()
}
}, {

key: "showWalkthrough",
value: function(e) {

    this.handler.showWalkthrough(e)
}
}, {

key: "setShowWelcome",
value: function(e) {

    this.handler.setShowWelcome(e)
}
}, {

key: "openSurveyUrl",
value: function() {
}
}, {

key: "updateStatus",
value: function(e) {

    this.signalStatusChanged.dispatch({

        status: e
    })
}
}, {

key: "showQuestionnaire",
value: function() {

    this.handler.showQuestionnaire()
}
}, {

key: "showWelcomeTemplate",
value: function() {

    this.handler.showWelcomeTemplate()
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Welcome, f)
}
