/**
 * Module: Action
 * Original ID: 536544
 * Exports: Action
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Action = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.Action = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.manager = void 0
    }), [{

        key: "onExecute",
        value: function(e) {
        }
}, {

key: "onComplete",
value: function() {

    this.onDestroy()
}
}, {

key: "onCancel",
value: function() {

    this.onDestroy()
}
}, {

key: "onDestroy",
value: function() {
}
}])
}()
}
