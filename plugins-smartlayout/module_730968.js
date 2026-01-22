/**
 * Module: module_730968
 * Original ID: 730968
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(815362),
    u = n(736202),
    d = n(573727),
    p = n(858038);

    function g(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
n(450910);
var h = function(e) {

    function t() {

        return (0, a.default)(this, t),
        g(this, t, [{

                name: "tgwall editing",
                description: "Process wall edit commands and its gizmos.",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.CreateTgWall, u.CmdCreateTgWall],
                [HSFPConstants.CommandType.CreateRectTgWall, u.CmdCreateRectTgWall],
                [HSFPConstants.CommandType.CreatePolygonTgWall, d.CmdCreatePolygonTgWall]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.CreateTgWall, p.CreateTgWallRequest],
            [HSFPConstants.RequestType.SwitchArcWall, p.SwitchArcWallRequest]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "getConvexPath",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 5,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 5,
    n = [{

            x: e / 2,
            y: -t / 2
        }, {

        x: e / 2,
        y: 0
    }, {

    x: e / 4,
    y: 0
}, {

x: e / 4,
y: t / 2
}, {

x: -e / 4,
y: t / 2
}, {

x: -e / 4,
y: 0
}, {

x: -e / 2,
y: 0
}, {

x: -e / 2,
y: -t / 2
}];
return new c.Loop(n).getAllCurves()
}
}, {

key: "getLPath",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 5,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 5,
    n = [{

            x: e / 2,
            y: -t / 2
        }, {

        x: e / 2,
        y: 0
    }, {

    x: 0,
    y: 0
}, {

x: 0,
y: t / 2
}, {

x: -e / 2,
y: t / 2
}, {

x: -e / 2,
y: -t / 2
}];
return new c.Loop(n).getAllCurves()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.TgWall, h)
}
