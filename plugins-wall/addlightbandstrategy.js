/**
 * Module: AddLightBandStrategy
 * Original ID: 298621
 * Exports: AddLightBandStrategy
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddLightBandStrategy = void 0;
var a = i(n(684190)),
o = i(n(999944));
t.AddLightBandStrategy = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e), this.app = void 0, this.iconImg = void 0, this.app = HSApp.App.getApp()
    }), [{

        key: "init",
        value: function(e) {

            this.iconImg = e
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
