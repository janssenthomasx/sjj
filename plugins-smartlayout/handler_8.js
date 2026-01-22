/**
 * Module: Handler
 * Original ID: 607266
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(827085);
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.messageCenter = void 0, this.messageCenter = r.messageCenter
    }), [{

        key: "getConnectSignal",
        value: function() {

            return this.messageCenter.connectSignal
        }
}, {

key: "listen",
value: function(e, t) {

    return this.messageCenter.listen(e, t)
}
}, {

key: "unlisten",
value: function(e, t) {

    return this.messageCenter.unlisten(e, t)
}
}])
}()
}
