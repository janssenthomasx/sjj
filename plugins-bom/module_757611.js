/**
 * Module: module_757611
 * Original ID: 757611
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(690294)),
    s = n(a(705722)),
    u = n(a(220208)),
    d = n(a(404736));

    function p(e, t, a) {

        return t = (0, l.default)(t),
        (0, i.default)(e, f() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t, [{

                name: "AutoRecommend plugin",
                description: "recommend contents for user",
                dependencies: [HSFPConstants.PluginType.Catalog, "hsw.plugin.loadingfeedback.Plugin"]
            }]))._handler = new s.default,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init({

                app: e.app,
                dependencies: t
            }), this.signalRecommendModelToLog = this._handler.signalRecommendModelToLog, e.app.cmdManager.register([
            [HSFPConstants.CommandType.AddRecommendContents, u.default],
            [HSFPConstants.CommandType.CmdSelectRoomForAutoRecommend, d.default]
        ])
}
}, {

key: "onDeactive",
value: function() {

    this._handler.dispose()
}
}, {

key: "handler",
value: function() {

    return this._handler
}
}, {

key: "startRecommendFromToolbar",
value: function(e) {

    this._handler.startRecommendFromToolbar(e)
}
}, {

key: "startRecommendFromRecommendPopup",
value: function(e, t) {

    this._handler.startRecommendFromRecommendPopup(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.AutoRecommend, m)
}
