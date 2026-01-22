/**
 * Module: CmdMoveNGWall
 * Original ID: 346661
 * Exports: CmdMoveNGWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveNGWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(704904),
d = n(313424),
p = n(635589),
g = n(518193),
h = n(105693),
f = n(522201);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdMoveNGWall = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = m(this, t, [e])).wall = void 0,
        i.position = void 0,
        i.gizmo = void 0,
        i.hasShowDlg = void 0,
        i._request = void 0,
        i._session = void 0,
        i.moveBeginPosition = void 0,
        i._fromPointConstraint = void 0,
        i._toPointConstraint = void 0,
        i._perfLog = log.logger(h.PerformanceLogCategory.Operation),
        i.wall = e,
        i.position = n,
        assert(i.wall, "unknown wall!"),
        i.gizmo = void 0,
        i.hasShowDlg = !1,
        e.setFlagOn(p.HSCore.Model.WallFlagEnum.dragOn),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this.gizmo = new u.MoveWall(e.context, e.displayLayers.temp, this, this.position), t.addGizmo(this.gizmo)
        }
}, {

key: "onExecute",
value: function(e) {

    var t = g.HSApp.PaintPluginHelper.Util.MixPaintUtil;
    t  &&  !t.disconnectFaceGroupWithPrompt([this.wall], void 0, this._executeCmd.bind(this), e)  &&  this._executeCmd(e)
}
}, {

key: "_executeCmd",
value: function(e) {

    if (this.wall  &&  (this._session = this.context.transManager.startSession(), this._computeConstraints(), this.canMove())) {

        this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.MoveTGWall, [this.wall]), e  &&  e.position ? this.moveBeginPosition = {

            x: Array.isArray(e.position) ? e.position[0] : e.position.x,
            y: Array.isArray(e.position) ? e.position[1] : e.position.y
        } : (console.assert(!1, "MoveWall Command should have the Model position for beginning moving"), this.moveBeginPosition = this.wall.middle);
    var t = this.context.app.selectionManager;
    g.HSApp.Util.Selection.hasOnlySelected(this.wall)  ||  (t.unselectAll(!1), t.select(this.wall, void 0, !1)), this.showGizmo  &&  this.createGizmo()
}
}
}, {

key: "_calConstraintLine",
value: function(e, t) {

    var n, i, a, o = this;
    if (t.forEach((function(e) {

        var t = p.HSCore.Util.Math.lineLineAngle(e.from, e.to, o.wall.from, o.wall.to);
        if (!(t < 20)) {

            var a = Math.abs(t - 90);
            (!n  ||  a < n)  &&  (i = e, n = a)
        }
})), i) a = [{

    x: i.from.x,
    y: i.from.y
}, {

x: i.to.x,
y: i.to.y
}];
else {

    var r = new p.HSCore.Util.Math.Vec2(this.wall.from.x - this.wall.to.x, this.wall.from.y - this.wall.to.y).rotate(p.HSCore.Util.Math.toRadians(90));
    a = [{

            x: e.x,
            y: e.y
        }, {

        x: r.x + e.x,
        y: r.y + e.y
    }]
}
return a
}
}, {

key: "getConstraintInfo",
value: function(e) {

    var t, n = this,
    i = p.HSCore.Util.Point.getParentWalls(e).filter((function(e) {

        return e  ! ==   n.wall
    })),
a = void 0,
o = g.HSApp.App.getApp().associationManager.getEntityByTarget(e);
o  &&  o.instanceOf(HSConstants.ModelClass.NgWall)  &&  (a = o);
var r = !1,
l = !1;
if (a) t = [{

        x: a.from.x,
        y: a.from.y
    }, {

    x: a.to.x,
    y: a.to.y
}], i.length > 0  &&  (r = !0);
else {

    var s = new p.HSCore.Util.Math.Vec2(this.wall.from.x - this.wall.to.x, this.wall.from.y - this.wall.to.y).rotate(p.HSCore.Util.Math.toRadians(90));
    2   == =  i.length ? p.HSCore.Util.Math.isParallel(i[0].from, i[0].to, i[1].from, i[1].to) ? t = [{

            x: i[0].from.x,
            y: i[0].from.y
        }, {

        x: i[0].to.x,
        y: i[0].to.y
    }] : (t = this._calConstraintLine(e, i), l = !0) : 1   == =  i.length ? p.HSCore.Util.Math.lineLineAngle(i[0].from, i[0].to, this.wall.from, this.wall.to) < 20 ? (t = [{

    x: e.x,
    y: e.y
}, {

x: s.x + e.x,
y: s.y + e.y
}], l = !0) : t = [{

x: i[0].from.x,
y: i[0].from.y
}, {

x: i[0].to.x,
y: i[0].to.y
}] : (i.length > 2  &&  (l = !0), t = this._calConstraintLine(e, i))
}
return {

    connectedWalls: i,
    associatedWall: a,
    isNeedSplitPoint: r,
    isNeedCreateWall: l,
    constraintLine: t
}
}
}, {

key: "canMove",
value: function() {

    return !(this._fromPointConstraint  &&  !this._fromPointConstraint.constraintLine)  &&  !(this._toPointConstraint  &&  !this._toPointConstraint.constraintLine)
}
}, {

key: "_computeConstraints",
value: function() {

    var e = this.getConstraintInfo(this.wall.from),
    t = this.getConstraintInfo(this.wall.to);

    function n(e) {

        return e.connectedWalls.length > 0  ||  e.associatedWall
    }(n(e)  ||  n(t))  &&  (this._fromPointConstraint = e, this._toPointConstraint = t)
}
}, {

key: "_onComplete",
value: function() {

    var e = this;
    if (this._request) {

        this._perfLog.time(h.PerformanceOperationTypes.WallMoveCompleted);
        var t = this.context.transManager.commit(this._request);
        g.HSApp.Util.LoggerUtil.actionTrackStart("start.executeWallEditHook", "改变墙体的联动操作开始", !1);
        var n = this.context.app.cmdManager;
        n.freezeProcess(), d.WallEditHook.getInstance().onWallEditComplete({

            changedWalls: t
        }).then((function() {

        n.unfreezeProcess(), e._session  &&  e._session.commit(), e.mgr.complete(), g.HSApp.App.getApp().appSettings.isSingleRoomMode  &&  (g.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), HSDevice.Mouse.mouseAux2d  &&  HSDevice.Mouse.mouseAux2d.reset()), e._perfLog.timeEnd(h.PerformanceOperationTypes.WallMoveCompleted, !0), g.HSApp.Util.LoggerUtil.actionTrackEnd("end.executeWallEditHook", "改变墙体的联动操作结束", !1)
    })).catch((function(e) {

    n.unfreezeProcess(), g.HSApp.App.getApp().errorLogger.push("WallEditHook on failure", {

        errorStack: e.stack,
        description: "WallEditHook on failure",
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/walledit/command/cmdmovewall.js",
                functionName: "_onComplete()"
            }
    }
}, {
})
}))
}
}
}, {

key: "_onCancel",
value: function() {

    this._request  &&  (this.context.transManager.abort(this._request), this._request = void 0), this._session  &&  this._session.abort(), this.mgr.cancel()
}
}, {

key: "onCleanup",
value: function() {

    this.gizmo  &&  (this.gizmo.cleanup(), this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo));
    this.wall.setFlagOff(p.HSCore.Model.WallFlagEnum.dragOn)
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, c, u, d;
    switch (e) {

        case "gizmo.mousedown":
        return !1;
        case "gizmo.mousemove":
        return !(null   == =  (i = this._request)  ||  void 0   == =  i  ||  !i.receive("move", {

            offset: n.offset
        }));
    case "gizmo.mouseup":
    case "dragend":
    return !!this.moveBeginPosition  &&  (n.position  &&  p.HSCore.Util.Math.isSamePoint(this.moveBeginPosition, n.position)  ||  !this._request.isChangedWallsValid() ? this._onCancel() : this._handleCeilingGeoChanged(), !0);
    case "move":
    return !(null   == =  (a = this._request)  ||  void 0   == =  a  ||  !a.receive("move", {

        offset: n.offset
    }));
case "keydown":
return (27   == =  n.keyCode  ||  9   == =  n.keyCode)  &&  (this._onCancel(), !0);
default:
return log("move wall command: " + e), (o = t, r = "onReceive", c = this, u = 3, d = (0, s.default)((0, l.default)(1 & u ? o.prototype : o), r, c), 2 & u  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(c, e)
} : d)([e, n])
}
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_handleCeilingGeoChanged",
value: function() {

    var e = this,
    t = g.HSApp.App.getApp().geometryManager,
    n = t.getWallRoomsInfo(e.wall),
    i = !1;
    n.forEach((function(e) {

        e.ceilingFace  &&  e.ceilingFace.divideInfo  &&  e.ceilingFace.divideInfo.length > 0  &&  (i = !0)
    })), i ? (!this.hasShowDlg  &&  (0, f.showCeilingGeoChangeDiag)((function(n) {

    0   == =  n ? (e._onComplete(), t.getWallRoomsInfo(e.wall).forEach((function(e) {

        e.ceilingFace  &&  e.ceilingFace.divideInfo  &&  (e.ceilingFace.divideInfo = void 0)
    }))) : e._onCancel(), e.context.app.selectionManager.unselectAll()
})), this.hasShowDlg = !0) : e._onComplete()
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "moveWall",
            name: "拖动墙体位置"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "移动墙体"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "canSuspend",
value: function() {

    return !0
}
}])
}(g.HSApp.Cmd.Command)
}
