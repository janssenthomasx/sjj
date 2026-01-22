/**
 * Module: Handler
 * Original ID: 566334
 * Exports: Handler
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(804991);
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.ui = void 0, this.init()
    }), [{

        key: "init",
        value: function() {

            this.ui = new i.UI({
            })
    }
}, {

key: "show",
value: function(e) {

    this.ui.show(e)
}
}])
}()
}
