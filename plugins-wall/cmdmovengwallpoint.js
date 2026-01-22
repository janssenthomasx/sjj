/**
 * Module: CmdMoveNGWallPoint
 * Original ID: 416421
 * Exports: CmdMoveNGWallPoint
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveNGWallPoint = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(659580),
d = n(762374),
p = n(313424);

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
t.CmdMoveNGWallPoint = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = g(this, t)).wall = e.wall,
        n.pointType = e.pointType,
        n.moveRule = e.moveRule,
        n.showGizmo = void 0   == =  e.showGizmo  ||  e.showGizmo,
        n.moveBeginPosition = {

            x: n.point.x,
            y: n.point.y
        },
    e.position  &&  (n.mouseBeginPosition = {

        x: e.position[0],
        y: e.position[1]
    });
var i = HSApp.App.getApp().floorplan;
return n.layer = i.scene.activeLayer,
n.gizmo = void 0,
e.wall.setFlagOn(HSCore.Model.WallFlagEnum.dragOn),
n.point.setFlagOn(HSCore.Model.PointFlagEnum.dragOn, !0),
n.dragPoint = e.dragPoint,
e.dragPoint  &&  (HSApp.App.getApp().selectionManager.unselectAll(), HSApp.App.getApp().selectionManager.select(n.point)),
n
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "point",
        get: function() {

            return this.pointType   == =  HSCore.Model.JointPointType.from ? this.wall.fromPoint : this.pointType   == =  HSCore.Model.JointPointType.to ? this.wall.toPoint : this.wall.midPoint
        }
}, {

key: "createGizmo",
value: function() {

    var e = this.context.app.getActive2DView(),
    t = e.gizmoManager;
    this.gizmo = new u.MovePoint(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
}
}, {

key: "destroyGizmo",
value: function() {

    this.gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.cleanup(), this.gizmo = void 0)
}
}, {

key: "onExecute",
value: function() {

    this._session = this.context.transManager.startSession(), this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.MoveTGWallPoint, [this.wall, this.pointType, this.dragPoint]), this.showGizmo  &&  this.createGizmo(), this.context.app.getActive2DView().gizmoManager.getTypeGizmo(d.WallDimension).forEach((function(e) {

        return e.setVisible(!1)
    }))
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this._request  &&  (this.context.transManager.abort(this._request), this._request = null), this.wall.setFlagOff(HSCore.Model.WallFlagEnum.dragOn), this.point.setFlagOff(HSCore.Model.PointFlagEnum.dragOn, !0), this.point.setFlagOff(HSCore.Model.PointFlagEnum.snap), this.point.dirty(), this.context.app.getActive2DView().gizmoManager.getTypeGizmo(d.WallDimension).forEach((function(e) {

        return e.setVisible(!0)
    }))
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, c, u = this;
    switch (e) {

        case "gizmo.mousemove":
        n.snap ? this.point.setFlagOn(HSCore.Model.PointFlagEnum.snap) : this.point.setFlagOff(HSCore.Model.PointFlagEnum.snap), this._request.receive("gizmo.mousemove", n);
        break;
        case "gizmo.mouseup":
        var d = HSCore.Util.Math.isSamePoint(this.point, this.moveBeginPosition, 1e-6),
        g = void 0;
        this.pointType   == =  HSCore.Model.JointPointType.from ? g = this.wall.toPoint : this.pointType   == =  HSCore.Model.JointPointType.to  &&  (g = this.wall.fromPoint);
        var h = HSCore.Util.Math.isSamePoint(this.point, g, .001);
        if (d  ||  h) this.context.transManager.abort(this._request), this._request = null, this._session  &&  this._session.abort(), this.mgr.cancel();
        else {

            var f = this.context.transManager.commit(this._request);
            HSApp.Util.LoggerUtil.actionTrackStart("start.executeWallEditHook", "改变墙体的联动操作开始", !1);
            var m = this.context.app.cmdManager;
            m.freezeProcess(), p.WallEditHook.getInstance().onWallEditComplete({

                changedWalls: f
            }).then((function() {

            m.unfreezeProcess(), u._session  &&  u._session.commit(), u._request = null, u.mgr.complete(), HSApp.Util.LoggerUtil.actionTrackEnd("end.executeWallEditHook", "改变墙体的联动操作结束", !1)
        })).catch((function(e) {

        m.unfreezeProcess(), HSApp.App.getApp().errorLogger.push("WallEditHook on failure", {

            errorStack: e.stack,
            description: "WallEditHook on failure",
            errorInfo: {

                info: e,
                path: {

                    file: "homestyler-tools-web/web/plugin/walledit/command/cmdmovewallpoint.js",
                    functionName: "onReceive()"
                }
        }
})
}))
}
break;
default:
return (i = t, a = "onReceive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(o, e)
} : c)([e, n])
}
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "moveWallPoint",
            name: "拖动墙体端点"
        }
}
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "通过墙体连接点移动墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
