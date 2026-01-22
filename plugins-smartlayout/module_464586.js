/**
 * Module: module_464586
 * Original ID: 464586
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(788573)),
    u = o(n(739615));

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, [{

                name: "ai recommend accessories model plugin",
                description: "Choose anchor content to recommend correlation accessories",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.CmdAddRecommendAccessories, u.default]
            ]), this._handler = new c.default(e.app, t), this.signalRecommendAccessoriesToLog = this._handler.signalRecommendAccessoriesToLog, this._handler.init()
    }
}, {

key: "startRecommendProcess",
value: function(e) {

    this._handler.startRecommendProcess(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.RecommendAccessories, g)
}
