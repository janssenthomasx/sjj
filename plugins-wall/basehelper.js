/**
 * Module: BaseHelper
 * Original ID: 142235
 * Exports: BaseHelper
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseHelper = void 0;
var a = i(n(999944)),
o = i(n(684190));
t.BaseHelper = (0, a.default)((function e() {

    var t = this;
    (0, o.default)(this, e), this._configs = [], this.addConfig = function(e) {

        e.key  &&  (t.getConfig(e.key)  &&  t.removeConfig(e.key));
        t._configs.push(e)
    }, this.removeConfig = function(e) {

    t._configs = t._configs.filter((function(t) {

        return t.key   == =  e
    }))
}, this.getConfigs = function() {

return t._configs.slice()
}, this.getConfig = function(e) {

return t._configs.find((function(t) {

    return t.key   == =  e
}))
}
}))
}
