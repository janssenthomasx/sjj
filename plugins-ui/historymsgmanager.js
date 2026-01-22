/**
 * Module: HistoryMsgManager
 * Original ID: 231063
 * Exports: HistoryMsgManager
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HistoryMsgManager = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = t.HistoryMsgManager = function() {

    function e() {

        (0, o.default)(this, e),
        this.historyMsg = void 0,
        this.historyMsg = new Map
    }
return (0, a.default)(e, [{

        key: "setHistoryMsg",
        value: function(e, t) {

            this.historyMsg.set(e, t)
        }
}, {

key: "getHistoryMsg",
value: function(e) {

    return this.historyMsg.get(e)
}
}, {

key: "clearHistoryMsg",
value: function() {

    this.historyMsg.clear()
}
}], [{

key: "getInstance",
value: function() {

    return e.instance  ||  (e.instance = new e), e.instance
}
}])
}();
r.instance = void 0
}
