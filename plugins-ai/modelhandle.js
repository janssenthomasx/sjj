/**
 * Module: ModelHandle
 * Original ID: 280387
 * Exports: ModelHandle
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ModelHandle = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.ModelHandle = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.isHeartbeat = void 0, this.lock = void 0, this.map = void 0, this.ignoreHeartbeat = void 0, this.isHeartbeat = !1, this.lock = !1, this.ignoreHeartbeat = !1, this.map = this.initChangeToMap()
    }), [{

        key: "initChangeToMap",
        value: function() {

            return {
            }
    }
}, {

key: "changeTo",
value: function(e) {

    var t = this.map[e.to];
    return t ? t(e) : Promise.resolve({

        state: "keep"
    })
}
}, {

key: "onUserChange",
value: function(e) {
}
}, {

key: "init",
value: function(e, t) {

    return {

        cancel: !1
    }
}
}])
}()
}
