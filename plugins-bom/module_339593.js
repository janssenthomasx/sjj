/**
 * Module: module_339593
 * Original ID: 339593
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(190883));
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._signalHook = new HSCore.Util.SignalHook(this), this._contextSignalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app, this.popup = new i.default, this._bindEvents(this._app)
        }
}, {

key: "_bindEvents",
value: function(e) {

    this._signalHook.listen(e.signalDocumentClosing, this._unbindDocEvents).listen(e.signalDocumentOpened, this._bindDocEvents)
}
}, {

key: "_unbindDocEvents",
value: function() {

    this._contextSignalHook.unlistenAll()
}
}, {

key: "_bindDocEvents",
value: function() {

    this._unbindDocEvents();
    var e = this._app.floorplan;
    this._contextSignalHook.listen(e.signalUnderlayChanged, this.popup.onShowBackgroundToggleSetChecked)
}
}, {

key: "toggle",
value: function(e) {

    this.popup.toggle(e)
}
}])
}()
}
