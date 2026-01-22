/**
 * Module: Operation
 * Original ID: 365379
 * Exports: Operation
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Operation = void 0;
var a,
r = i(n(684190)),
o = i(n(999944)),
s = function(e) {

    return e.saveDesign = "saveDesign",
    e
}(s  ||  {
}),
l = log.logger("HSApp.Plugin.Metrics.Performance.Operation");
l.silence = !0;
var u = [{

        type: s.saveDesign,
        getStartSignal: function(e) {

            var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
            return null  ==  t ? void 0 : t.signalSaveStart
        },
    getEndSignal: function(e) {

        var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
        return null  ==  t ? void 0 : t.signalSaveSucceeded
    }
}],
c = t.Operation = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "active",
        value: function(e) {

            var t = this;
            u.forEach((function(n) {

                var i = n.type,
                a = n.getStartSignal(e),
                r = n.getEndSignal(e);
                a  &&  r  &&  (t._signalHook.listen(a, (function() {

                    l.time(i)
                })), t._signalHook.listen(r, (function() {

                l.timeEnd(i, !0)
            })))
    }))
}
}, {

key: "clear",
value: function() {

    this._signalHook.unlistenAll()
}
}])
}();
a = c,
c._signalHook = new HSCore.Util.SignalHook(a)
}
