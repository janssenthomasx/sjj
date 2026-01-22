/**
 * Module: module_612839
 * Original ID: 612839
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(635589),
l = n(250687),
s = [];
l.keys().forEach((function(e) {

    var t = l(e).default;
    t  &&  (s = s.concat(t))
}));
var c = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.modules = void 0, this.signalHook = void 0, this.isInit = !1, this.modules = s, this.signalHook = new r.HSCore.Util.SignalHook
    }), [{

        key: "init",
        value: function() {

            var e = this;
            this.isInit  ||  (this.isInit = !0, this.modules.forEach((function(t) {

                (new t).getRemindSignalList().forEach((function(t) {

                    var n = t.getSignal();
                    n  &&  e.signalHook.listen(n, (function(e) {

                        var n, o = HSApp.App.getApp(),
                        a = t.listen(e);
                        a  &&  (null  ==  o  ||  null   == =  (n = o.signalCustomFunctionStart)  ||  void 0   == =  n  ||  n.dispatch(a))
                    }))
            }))
    })))
}
}, {

key: "uninit",
value: function() {

    this.isInit = !1, this.signalHook.unlistenAll()
}
}])
}();
t.default = new c
}
