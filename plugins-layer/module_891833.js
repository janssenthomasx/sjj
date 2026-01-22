/**
 * Module: module_891833
 * Original ID: 891833
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(796219)),
r = i(n(751224)),
o = i(n(684190)),
s = i(n(999944)),
l = n(635589);
t.default = function() {

    return (0, s.default)((function e(t, n) {

        (0, o.default)(this, e), this.app = void 0, this.modules = void 0, this.signalHook = void 0, this._signalUserOperationEvent = void 0, this.utrackArgs = void 0, this.app = t, this.modules = n, this.signalHook = new l.HSCore.Util.SignalHook(this), this.utrackArgs = new Map, this.init()
    }), [{

        key: "init",
        value: function() {

            var e = this;
            this.modules.forEach((function(t) {

                var n = t.getListenSignal  &&  t.getListenSignal(e.app);
                n  &&  e.signalHook.listen(n, function() {

                    var n = (0, r.default)(a.default.mark((function n(i) {

                        var r;
                        return a.default.wrap((function(n) {

                            for (;;) switch (n.prev = n.next) {

                                case 0:
                                return n.next = 1, t.listen(i, e);
                                case 1:
                                (r = n.sent)  &&  e.pushLog(r);
                                case 2:
                                case "end":
                                return n.stop()
                            }
                    }), n)
            })));
        return function(e) {

            return n.apply(this, arguments)
        }
}())
}))
}
}])
}()
}
