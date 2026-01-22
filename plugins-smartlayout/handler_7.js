/**
 * Module: Handler
 * Original ID: 165404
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
r = n(565501),
l = n(457433);
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this._app = void 0, this._actionManger = void 0
    }), [{

        key: "onActive",
        value: function(e, t) {

            this._app = e.app, this._registeCommands()
        }
}, {

key: "onDeactive",
value: function(e) {
}
}, {

key: "_registeCommands",
value: function() {

    this._app.cmdManager.register([
        [HSFPConstants.CommandType.StartUpAction.InspirationAction, r.CmdInspirationAction]
    ])
}
}, {

key: "executeAction",
value: function(e, t) {

    this._actionManger  ||  (this._actionManger = new l.ActionManager), this._actionManger.execute(e, t)
}
}, {

key: "completeAction",
value: function() {

    var e;
    null   == =  (e = this._actionManger)  ||  void 0   == =  e  ||  e.complete()
}
}, {

key: "cancelAction",
value: function() {

    var e;
    null   == =  (e = this._actionManger)  ||  void 0   == =  e  ||  e.cancel()
}
}])
}()
}
