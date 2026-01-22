/**
 * Module: module_348734
 * Original ID: 348734
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.default = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this.templateEntity = t;
        var n = HSApp.App.getApp();
        this.cmdMgr = n.cmdManager
    }), [{

        key: "applyStyle",
        value: function(e) {

            this.cmdMgr.cancel(), this.onApplyStyle(e)
        }
}, {

key: "onApplyStyle",
value: function(e) {

    assert(!1)
}
}, {

key: "cleanUp",
value: function() {

    this.templateEntity = void 0, this.cmdMgr = void 0
}
}])
}()
}
