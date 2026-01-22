/**
 * Module: module_354638
 * Original ID: 354638
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(684190)),
    o = n(a(999944)),
    i = n(a(126007)),
    l = n(a(474653)),
    c = n(a(690294)),
    s = a(635589),
    u = a(581310),
    d = a(44419);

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

                name: "Auxiliary line plugin",
                description: "auxiliary line handler",
                dependencies: [HSFPConstants.PluginType.Toolbar]
            }]))._signalHook = void 0,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.CreateAuxiliaryLine, u.CmdCreateAuxiliaryLine],
                [HSFPConstants.CommandType.RemoveAuxiliaryLines, u.CmdRemoveAuxiliaryLines]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.CreateAuxiliaryLine, d.CreateAuxiliaryLineRequest],
            [HSFPConstants.RequestType.RemoveAuxiliaryLines, d.RemoveAuxiliaryLinesRequest]
        ]), this._signalHook = new s.HSCore.Util.SignalHook(this), this._signalHook.listen(e.app.signalEnvironmentActivated, (function(t) {

        Object.values(e.app.floorplan.scene.activeLayer.auxiliaryLines).forEach((function(e) {

            t.data.newEnvironmentId   == =  HSFPConstants.Environment.Default ? e.setFlagOff(s.HSCore.Model.EntityFlagEnum.hidden) : e.setFlagOn(s.HSCore.Model.EntityFlagEnum.hidden), e.dirty()
        }))
}))
}
}, {

key: "onDeactive",
value: function() {

    this._signalHook.unlistenAll()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.AuxiliaryLine, m, (function() {
}))
}
