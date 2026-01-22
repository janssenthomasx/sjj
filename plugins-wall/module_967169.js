/**
 * Module: module_967169
 * Original ID: 967169
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944));
t.default = function() {

    return (0, o.default)((function e() {

        (0, a.default)(this, e), this.app = void 0, this.productMeta = void 0, this.moldingType = void 0, this.duplicateMolding = void 0, this.app = HSApp.App.getApp(), this.productMeta = void 0, this.moldingType = void 0, this.duplicateMolding = void 0
    }), [{

        key: "init",
        value: function(e, t, n) {

            this.productMeta = e, this.moldingType = t, this.duplicateMolding = n
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "stringFace",
value: function(e, t) {
}
}, {

key: "onReceive",
value: function(e, t) {

    return !1
}
}])
}()
}
