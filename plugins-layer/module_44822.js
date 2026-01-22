/**
 * Module: module_44822
 * Original ID: 44822
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = n(518193),
    d = n(856699);

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "MarkingSystem Plugin",
                description: "marking system for toolbar",
                dependencies: [HSFPConstants.PluginType.Persistence]
            }]))._handler = void 0,
    e._signalHook = void 0,
    e._app = void 0,
    e.signalMarkingToLog = void 0,
    e.handleSaveSuccess = function() {

        var t = e._app.environmentManager.activeEnvironmentId,
        n = new c.HSApp.Util.Storage(HSFPConstants.PluginType.MarkingSystem),
        i = new Date(n.get("Last_Marking_Time"));
        i  &&  !(new Date(Date.now()) > i)  ||  t  ! ==   HSFPConstants.Environment.TPZZ  &&  t  ! ==   HSFPConstants.Environment.TPZZCabinet  ||  e.openMarkingSystemPanel()
    },
e._handler = new d.Handler,
e.signalMarkingToLog = e._handler.signalMarkingToLog,
e._signalHook = new HSCore.Util.SignalHook(e),
e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, r, o, u;
            (i = t, a = "onActive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e, n]), this._app = e.app, this._handler.init({

            app: this._app,
            dependencies: n
        });
    var c = e.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
    this._signalHook.listen(c.signalSaveSucceeded, this.handleSaveSuccess)
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "addMarkingHistory",
value: function(e) {

    this._handler.addMarkingHistory(e)
}
}, {

key: "getMarkingHistory",
value: function() {

    return this._handler.getMarkingHistory()
}
}, {

key: "openMarkingSystemPanel",
value: function() {

    this._handler.renderCaseEntry()
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.MarkingSystem, h, (function() {
}))
}
