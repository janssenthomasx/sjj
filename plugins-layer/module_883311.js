/**
 * Module: module_883311
 * Original ID: 883311
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(971992));
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this._commandMap = void 0, this._signalHook = void 0, this._logger = void 0, this._timer = void 0, this._commandMap = new Map, this._signalHook = new HSCore.Util.SignalHook(this), this._logger = new o.default(t)
    }), [{

        key: "init",
        value: function() {

            var e = this,
            t = HSApp.App.getApp().cmdManager;
            this._signalHook.listen(t.signalCommandStarted, this._onCommandStarted), this._timer = setInterval(function() {

                e._commandMap.size  &&  (e._logger.logCommand(e._commandMap), e.reset())
            }.bind(this), 1e4)
    }
}, {

key: "clear",
value: function() {

    this.reset(), this._signalHook.unlistenAll(), this._timer  &&  clearInterval(this._timer)
}
}, {

key: "reset",
value: function() {

    this._commandMap.clear()
}
}, {

key: "_onCommandStarted",
value: function(e) {

    if (e.data.cmd) {

        var t = e.data.cmd.type;
        if (this._commandMap.has(t)) {

            var n = this._commandMap.get(t);
            this._commandMap.set(t, ++n)
        } else this._commandMap.set(t, 1)
}
}
}])
}()
}
