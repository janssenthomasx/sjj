/**
 * Module: module_302217
 * Original ID: 302217
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944));
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this._commitCallbackFunc = t, this._dataMap = new Map
    }), [{

        key: "addData",
        value: function(e, t) {

            this._dataMap.set(e, t)
        }
}, {

key: "getData",
value: function(e) {

    return this._dataMap.get(e)
}
}, {

key: "commit",
value: function() {

    if (this._commitCallbackFunc) {

        var e = this._commitCallbackFunc;
        this._commitCallbackFunc = void 0, e(this)
    }
this.destroy()
}
}, {

key: "destroy",
value: function() {

    this._commitCallbackFunc = void 0, this._dataMap.clear()
}
}])
}()
}
