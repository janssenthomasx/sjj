/**
 * Module: CmdCutWall
 * Original ID: 264423
 * Exports: CmdCutWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCutWall = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(815362),
g = n(518193),
h = n(31649);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdCutWall = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t))._wall = e,
        n._gizmo = void 0,
        n._app = void 0,
        n._app = g.HSApp.App.getApp(),
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this._gizmo = new h.CutWall(e.context, e.displayLayers.temp, this), t.addGizmo(this._gizmo)
        }
}, {

key: "destroyGizmo",
value: function() {

    this._gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this._gizmo), this._gizmo.clear(), this._gizmo = void 0)
}
}, {

key: "onExecute",
value: function() {

    this.createGizmo(), this._app.hotkey.registerHotkey("esc", this.onESC.bind(this), this.type), this._updateViewCursor("cursor: url(".concat(d.HSConstants.Resources.svgs.cut_wall, ") 0 0, auto;
    "))
}
}, {

key: "onReceive",
value: function(e, n) {

    var i = !0;
    switch (e) {

        case "gizmo.cutwall":
        this._cutWall(n.position, n.selectNewWall);
        break;
        case "click":
        if (0   == =  n.event.button) {

            if (this._gizmo) {

                var a = this._gizmo.getParam();
                a  &&  (this._cutWall(a.position, a.selectNewWall), this._gizmo.refreshWallData())
            }
        return !1
    }
return 2   == =  n.event.button  &&  (this.onESC(), !1);
default:
i = !! function(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}(t, "onReceive", this, 3)([e, n])
}
return i
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this._app.hotkey.unregisterHotkey("esc", this.onESC), this._updateViewCursor(g.HSApp.View.CursorEnum.default)
}
}, {

key: "_cutWall",
value: function(e, t) {

    var n = this,
    i = (0, a.default)(Object.values(this._wall.openings)).some((function(t) {

        return n._wall.curve.getProjectedPtBy({

            x: t.x,
            y: t.y
        }).distanceTo(e) < t.XSize / 2
})),
o = (0, a.default)(this._wall.parametricOpenings.values()).some((function(t) {

    return p.MathAlg.PositionJudge.ptToPolygon(e, new p.Polygon(new p.Loop(t.pathSegments)))  ! ==   p.MathAlg.PtLoopPositonType.OUT
}));
if (i  ||  o) {

    var r = ResourceManager.getString("livehint_split_wall_warning"),
    l = {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    };
LiveHint.show(r, 4500, void 0, l)
} else {

var s = this.context.transManager,
c = s.commit(s.createRequest(HSFPConstants.RequestType.CutWall, [this._wall, e]));
if (t) {

    var u = g.HSApp.Selection.Manager;
    if (u.unselectAll(!1), !c) return void this.mgr.cancel(this);
    u.select(c, {
    }), this._wall = c
}
}
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this._app.getActive2DView();
    t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "wall",
get: function() {

    return this._wall
}
}, {

key: "onESC",
value: function() {

    this.mgr.cancel()
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "cutWall",
            name: "拆分墙"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "切割墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(g.HSApp.Cmd.Command)
}
