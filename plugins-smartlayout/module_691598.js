/**
 * Module: module_691598
 * Original ID: 691598
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.default = function() {

    return (0, i.default)((function e(t, n, o, i) {

        (0, a.default)(this, e), this.data = t, this.type = n, this._handler = o, this.position = t.position  ||  i  ||  "left"
    }), [{

        key: "update",
        value: function(e) {

            e  &&  (Object.assign(this.data, e), this._handler.show())
        }
}])
}()
}
