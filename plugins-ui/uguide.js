/**
 * Module: UGuide
 * Original ID: 879036
 * Exports: UGuide
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UGuide = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(941387);

function h(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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

function g(e, t, n, i) {

    var o = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
n(90329);
var m = t.UGuide = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = h(this, t, [{

                name: "Guide Plugin",
                description: "provide Guide for floorplan",
                dependencies: ["hsw.plugin.signin.Plugin"]
            }]))._handler = void 0,
    e.signalGuideToLog = void 0,
    e._signinPlugin = void 0,
    e._handler = new p.Handler,
    e.signalGuideToLog = e._handler.signalGuideToLog,
    e
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            g(t, "onActive", this, 3)([e, void 0]), this._handler.init({

                app: e.app,
                dependencies: n
            }), this._handler.setUserGuideTimer(void 0), this._signinPlugin = n["hsw.plugin.signin.Plugin"], this._signinPlugin.signals.signalSigninSucceeded.listen(this.restartGuide, this)
    }
}, {

key: "onDeactive",
value: function(e) {

    g(t, "onDeactive", this, 3)([e]), this._handler.setDisableGuide(!0), this._signinPlugin.signals.signalSigninSucceeded.unlisten(this.restartGuide, this)
}
}, {

key: "showGuide",
value: function() {

    return this._handler.showGuide()
}
}, {

key: "getStarted",
value: function() {

    return this._handler.getStarted()
}
}, {

key: "copyDesign",
value: (i = (0, a.default)(o.default.mark((function e() {

    var t, n, i = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = i.length > 0  &&  void 0  ! ==   i[0]  &&  i[0], e.next = 1, this._handler.copyDesign(t);
            case 1:
            return n = e.sent, e.abrupt("return", n);
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "startGuide",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
this._handler.startGuide(e)
}
}, {

key: "startCustomGuide",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
this._handler.startCustomGuide(e)
}
}, {

key: "restartGuide",
value: function() {

    this._handler.restartGuide()
}
}, {

key: "exitGuide",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    return this._handler.exitGuide(e)
}
}, {

key: "isInCustomGuide",
get: function() {

    return this._handler.isInCustomGuide
}
}, {

key: "getNewUserDesignId",
value: function() {

    return this._handler.getNewUserDesignId()
}
}, {

key: "setHasGotDesign",
value: function(e) {

    this._handler.setHasGotDesign(e)
}
}, {

key: "isNewbie",
value: (n = (0, a.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this._handler.isNewbie();
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "updateGuide",
value: function(e, t) {

    this._handler.updateGuide(e, t)
}
}, {

key: "unmountGuideTip",
value: function() {

    var e, t;
    null   == =  (e = this._handler)  ||  void 0   == =  e  ||  null   == =  (t = e.unmountGuideTip)  ||  void 0   == =  t  ||  t.call(e)
}
}, {

key: "exitRenderAndNewDoc",
value: function() {

    this._handler.exitRenderAndNewDoc()
}
}, {

key: "handler",
get: function() {

    return this._handler
}
}, {

key: "getCurrentStepOptions",
value: function() {

    return this._handler.getCurrentStepOptions()
}
}]);
var n,
i
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Guide, m, (function() {
}))
}
