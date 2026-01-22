/**
 * Module: module_951454
 * Original ID: 951454
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(518193),
    c = n(635589),
    d = a(n(936665)),
    p = a(n(544707)),
    f = n(169399),
    g = a(n(879234)),
    h = a(n(906072)),
    v = a(n(998515)),
    m = n(249287),
    y = n(60345),
    S = n(992586),
    b = n(88182),
    _ = a(n(294974)),
    C = a(n(377092)),
    k = n(125591),
    P = n(149269),
    w = n(127273);

    function M(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, x() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function x() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (x = function() {

    return !!e
})()
}
var H = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = M(this, t, [{

                name: "Customized parametric modeling plugin",
                description: "support Customized parametric modeling",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.DoorStone, "hsw.plugin.userguide.Plugin", "hsw.brand.ezhome.feedback.Plugin"]
            }])).signalHook = void 0,
    e.propertyBarPlugin = void 0,
    e.handler = void 0,
    e.signalHook = new c.HSCore.Util.SignalHook(e),
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            this.handler = new d.default(e), this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar], this.signalHook.listen(this.propertyBarPlugin.signalPopulatePropertyBar, this.onPopulatePropertyBar), n.cmdManager.register([
                [HSFPConstants.CommandType.MoveOpening, p.default],
                [HSFPConstants.CommandType.EditParametricOpening, g.default],
                ["hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta", HSFPConstants.CommandType.OpenIndependentPanel, m.ChangeParametricOpeningMetaAdapter],
                [S.ParametricopeingCommandType.CmdEditParametricopeningHole, C.default],
                [HSFPConstants.CommandType.RotateHole, k.CmdRotateHole]
            ]), n.transManager.register([
            [HSFPConstants.RequestType.MoveRoofOpening, w.MoveRoofOpeningRequest],
            [HSFPConstants.RequestType.MoveOpening, f.MoveOpeningRequest],
            [HSFPConstants.RequestType.AddOpening, y.AddOpeningRequest],
            [HSFPConstants.RequestType.EditParametricOpening, h.default],
            [HSFPConstants.RequestType.AddParametricOpening, v.default],
            [b.ParametricopeingRequestType.EditParametricOpeningHoleRequest, _.default],
            [HSFPConstants.RequestType.RotateHole, P.RotateHoleRequest]
        ])
}
}, {

key: "onPopulatePropertyBar",
value: function(e) {

    this.handler.onPopulatePropertyBar(e)
}
}, {

key: "onDeactive",
value: function() {

    this.signalHook.unlisten(this.propertyBarPlugin.signalPopulatePropertyBar, this.onPopulatePropertyBar)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ParametricOpening, H)
}
