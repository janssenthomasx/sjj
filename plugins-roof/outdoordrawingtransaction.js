/**
 * Module: OutdoorDrawingTransaction
 * Original ID: 860310
 * Exports: OutdoorDrawingTransaction
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OutdoorDrawingTransaction = void 0;
var r = a(n(684190)),
o = a(n(999944));
t.OutdoorDrawingTransaction = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._internalSession = void 0
    }), [{

        key: "enter",
        value: function() {

            var e = HSApp.App.getApp();
            this._internalSession = e.transManager.startSession({

                maxUndoStep: 100,
                toRequestFilter: this._sessionToRequestFilter.bind(this)
            })
    }
}, {

key: "recover",
value: function() {

    var e;
    null   == =  (e = this._internalSession)  ||  void 0   == =  e  ||  e.abort(), this.enter()
}
}, {

key: "abort",
value: function() {

    var e;
    null   == =  (e = this._internalSession)  ||  void 0   == =  e  ||  e.abort()
}
}, {

key: "exit",
value: function() {

    HSApp.App.getApp().transManager.canUndo() ? this._internalSession.commit() : this._internalSession.end(), this._internalSession = void 0
}
}, {

key: "_sessionToRequestFilter",
value: function(e) {

    return !0
}
}])
}()
}
