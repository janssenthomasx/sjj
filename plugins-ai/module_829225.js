/**
 * Module: module_829225
 * Original ID: 829225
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

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.listeners = void 0, this.listeners = {
        }
}), [{

    key: "emit",
    value: function(e) {

        for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) n[a - 1] = arguments[a];
        this.listeners[e]  &&  this.listeners[e].forEach((function(e) {

            e.apply(void 0, n)
        }))
}
}, {

key: "on",
value: function(e, t) {

    this.listeners[e]  ||  (this.listeners[e] = []), this.listeners[e].push(t)
}
}, {

key: "off",
value: function(e, t) {

    this.listeners[e]  &&  (this.listeners[e] = this.listeners[e].filter((function(e) {

        return e  ! ==   t
    })))
}
}])
}()
}
