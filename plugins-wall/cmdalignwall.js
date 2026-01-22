/**
 * Module: CmdAlignWall
 * Original ID: 868250
 * Exports: CmdAlignWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdAlignWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(238568);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.CmdAlignWall = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t))._wall = e,
        n._gizmo = void 0,
        n._app = void 0,
        n._app = d.HSApp.App.getApp(),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this._gizmo = new p.AlignWall(e.context, e.displayLayers.temp, this, this._wall), t.addGizmo(this._gizmo)
        }
}, {

key: "destroyGizmo",
value: function() {

    this._gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this._gizmo), this._gizmo.clear(), this._gizmo = void 0)
}
}, {

key: "onExecute",
value: function() {

    this.createGizmo(), this._app.hotkey.registerHotkey("esc", this.onESC.bind(this), this.type), this._updateViewCursor("cursor: url(".concat(u.HSConstants.Resources.svgs.align_wall, ") 0 0, auto;
    "))
}
}, {

key: "onReceive",
value: function(e, n) {

    return "gizmo.alignwall"  ! ==   e ? !!(i = t, a = "onReceive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(o, e)
    } : c)([e, n]) : (this._alignWall(n.offset, n.wall), !0);
var i, a, o, r, c
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this._app.hotkey.unregisterHotkey("esc", this.onESC), this._updateViewCursor(d.HSApp.View.CursorEnum.default)
}
}, {

key: "onESC",
value: function() {

    this.mgr.cancel()
}
}, {

key: "_alignWall",
value: function(e, t) {

    var n = this.context.transManager,
    i = n.startSession(),
    a = this.context.transManager.createRequest(HSFPConstants.RequestType.MoveTGWall, [this._wall]);
    if (a.receive("move", {

        offset: e
    }), n.commit(a), t) {

    var o = n.createRequest(HSFPConstants.RequestType.MergeWall, [this._wall, t]);
    n.commit(o)
}
i.commit()
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this._app.getActive2DView();
    t  &&  t.context.cursorStatus.setCurrentStatus(e)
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

            id: "alignWall",
            name: "对齐墙"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "对齐墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(d.HSApp.Cmd.Command)
}
