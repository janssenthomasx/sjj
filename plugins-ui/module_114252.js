/**
 * Module: module_114252
 * Original ID: 114252
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    c = n(518193),
    u = i(n(167063)),
    d = n(3333),
    p = i(n(725995)),
    h = i(n(290415)),
    f = i(n(951379)),
    g = i(n(750583)),
    m = i(n(390715)),
    v = n(556558);

    function y(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = HSFPConstants.PluginType,
C = c.HSApp.View.SVG.LinearDimension,
k = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = y(this, t, [{

                name: "gizmo plugin",
                description: "process gizmo plugin",
                dependencies: []
            }]))._handler = new u.default,
    e._app = c.HSApp.App.getApp(),
    e._registerCommands(e._app.cmdManager),
    e._registerRequests(e._app.transManager),
    e
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "_registerCommands",
value: function(e) {

    var t = HSFPConstants.CommandType;
    e.register([
        [t.CmdChangeComponentPosition, p.default],
        [t.CmdChangeDrawerPosition, h.default]
    ])
}
}, {

key: "_registerRequests",
value: function(e) {

    var t = HSFPConstants.RequestType;
    e.register([
        [t.ChangeComponentPositionRequest, f.default],
        [t.ChangeDrawerPositionRequest, g.default]
    ])
}
}, {

key: "create2DDimension",
value: function(e, t, n, i) {

    return new C(e, t, n, i)
}
}, {

key: "isDimensionInput",
value: function(e) {

    return C.isDimensionInput(e)
}
}, {

key: "createPointMarker",
value: function(e, t, n, i) {

    return new m.default(e, t, n, i)
}
}, {

key: "createLinearDimension",
value: function(e, t, n, i, o, a, r, s) {

    return new c.HSApp.View.T3d.LinearDimension(e, t, n, i, o, a, r, s)
}
}, {

key: "createCoordAix",
value: function(e, t, n) {

    return new v.ThreedmeasureAxis(e, t, n)
}
}, {

key: "registerGizmoFactory",
value: function(e) {

    this._handler._initSVGView(e)
}
}, {

key: "enableSVGGizmo",
value: function() {

    this._handler.enableSVGGizmo()
}
}, {

key: "disableSVGGizmo",
value: function() {

    this._handler.disableSVGGizmo()
}
}, {

key: "getCutMoldingDimensionGizmo",
value: function(e, t, n, i) {

    return new d.CutMoldingDimension(e, t, n, i)
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(_.Gizmo, k)
}
