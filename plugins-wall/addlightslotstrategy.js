/**
 * Module: AddLightSlotStrategy
 * Original ID: 174913
 * Exports: AddLightSlotStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddLightSlotStrategy = void 0;
var a = i(n(684190)),
o = i(n(999944));
t.AddLightSlotStrategy = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e), this.app = void 0, this.duplicateLightSlotParameters = void 0, this.app = HSApp.App.getApp()
    }), [{

        key: "init",
        value: function(e) {

            this.duplicateLightSlotParameters = e
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "stringFace",
value: function(e) {
}
}, {

key: "onReceive",
value: function(e, t) {

    return !1
}
}])
}()
}
