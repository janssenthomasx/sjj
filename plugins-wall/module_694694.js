/**
 * Module: module_694694
 * Original ID: 694694
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(796219)),
    o = i(n(751224)),
    r = i(n(684190)),
    l = i(n(999944)),
    s = i(n(126007)),
    c = i(n(474653)),
    u = i(n(690294)),
    d = i(n(127115)),
    p = i(n(901793)),
    g = i(n(840815)),
    h = i(n(558378)),
    f = n(635589);

    function m(e, t, n) {

        return t = (0, c.default)(t),
        (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
    }

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var y = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = m(this, t, [{

                name: "Wall Auto builder plugin",
                description: "auto build wall from dwg import.",
                dependencies: []
            }])).signalStatusChanged = void 0,
    e.signalStatusChanged = new f.HSCore.Util.Signal(e),
    e
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.cmdMgr = e.app.cmdManager, this.cmdMgr.register(p.default.AssignOpeningToHost, h.default), this.cmdMgr.register(p.default.AddOpeningToWall, HSFPConstants.CommandType.Sequence, g.default)
        }
}, {

key: "findWallLayer",
value: function(e) {

    var t = this,
    n = e.map((function(e) {

        var n = t._createHandler().parseLayerInfo(e.parallelLines, e.cadPoints, e.layer);
        return {

            layer: e.layer,
            walls: n
        }
}));
if ((n = n.filter((function(e) {

    return e.walls
}))).length) {

var i = 0,
a = 0;
return n.forEach((function(e, t) {

    e.walls.length > a  &&  (i = t, a = e.walls.length)
})), n[i].layer
}
}
}, {

key: "buildWall",
value: function(e, t, n, i) {

    HSApp.App.getApp().switchTo2DView(), this._createHandler().buildWall(e, t, n)
}
}, {

key: "buildWallWithCADSettingDialog",
value: function(e, t, n, i, a) {

    HSApp.App.getApp().switchTo2DView(), this._createHandler(a).buildWallWithCADSettingDialog(e, t, n)
}
}, {

key: "buildLayout",
value: (n = (0, o.default)(a.default.mark((function e(t, n, i, o, r) {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return HSApp.App.getApp().switchTo2DView(), e.next = 1, this._createHandler(r).buildLayout(t, n, i, o);
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e, t, i, a, o) {

return n.apply(this, arguments)
})
}, {

key: "_createHandler",
value: function(e) {

    var t = new d.default;
    return t.init(e), t
}
}, {

key: "updateStatus",
value: function(e) {

    this.signalStatusChanged.dispatch({

        status: e
    })
}
}]);
var n
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.WallAutoBuilder, y)
}
