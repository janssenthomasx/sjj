/**
 * Module: CmdMoveSlabProfileEdge
 * Original ID: 271887
 * Exports: CmdMoveSlabProfileEdge
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveSlabProfileEdge = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(779563);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.CmdMoveSlabProfileEdge = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).entity = e,
        n.slab = HSCore.Util.Slab.isSlabProfileCoEdge(n.entity),
        n.modelLayer = HSCore.Util.Layer.getEntityLayer(n.slab),
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function(e) {

            if (this.entity  &&  this.slab) {

                var t = this.context.transManager;
                this._request = t.createRequest(HSFPConstants.RequestType.MoveSlabProfileEdge, [this.entity, this.modelLayer]), e  &&  e.position ? this.moveBeginPosition = {

                    x: Array.isArray(e.position) ? e.position[0] : e.position.x,
                    y: Array.isArray(e.position) ? e.position[1] : e.position.y
                } : this.moveBeginPosition = this.entity.middle, this.dataFrom = {

                x: this.entity.from.x,
                y: this.entity.from.y
            }, this.dataTo = {

            x: this.entity.to.x,
            y: this.entity.to.y
        }, this._computeConstraintDirection(), this.createGizmo(), this.setCursor()
}
}
}, {

key: "onCleanup",
value: function() {

    this.releaseCursor(), this.destroyGizmo()
}
}, {

key: "_onCancel",
value: function() {

    this._request  &&  (this.context.transManager.abort(this._request), this._request = void 0), this.mgr.cancel()
}
}, {

key: "_onComplete",
value: function() {

    this.context.transManager.commit(this._request), this._request = void 0, this.mgr.complete()
}
}, {

key: "onDragEnd",
value: function(e) {

    null  !=  this.moveBeginPosition  &&  null  !=  e  &&  (HSCore.Util.Math.isSamePoint(this.moveBeginPosition, e) ? this._onCancel() : this._onComplete())
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "gizmo.mousedown":
        return;
        case "gizmo.mousemove":
        case "move":
        return this._request.receive("move", {

            offset: n.offset
        }), !0;
    case "dragmove":
    return this.gizmo  &&  this.gizmo.onMouseMove(n.event, n.event.clientX, n.event.clientY), !0;
    case "gizmo.mouseup":
    case "dragend":
    return this.onDragEnd(n.position), !0;
    default:
    return log("move profile edge command: " + e), (i = t, a = "onReceive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(r, e)
    } : u)([e, n])
}
var i, a, r, o, u
}
}, {

key: "setCursor",
value: function() {

    var e = this.context.app.getActive2DView().context.cursorStatus,
    t = e.calEdgeCursorStatus(this.entity);
    e.holdingStatus(t)
}
}, {

key: "releaseCursor",
value: function() {

    this.context.app.getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "createGizmo",
value: function() {

    var e = this.context.app.getActive2DView(),
    t = e.gizmoManager;
    this.gizmo = new c.MoveSlabProfileEdge(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
}
}, {

key: "destroyGizmo",
value: function() {

    var e = this.context.app.getActive2DView().gizmoManager;
    this.gizmo  &&  (e.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "_getConstraintInfo",
value: function(e) {

    var t = [];
    for (var n in e.parents) {

        var i = e.parents[n];
        i  ! ==   this.entity.edge  &&  t.push(i)
    }
var a, r, o = !1;
return 2   == =  t.length ? HSCore.Util.Math.isParallel(t[0].from, t[0].to, t[1].from, t[1].to) ? (r = [{

        x: t[0].from.x,
        y: t[0].from.y
    }, {

    x: t[0].to.x,
    y: t[0].to.y
}], o = !0) : (a = new HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}], o = !0) : 1   == =  t.length ? HSCore.Util.Math.lineLineAngle(t[0].from, t[0].to, this.entity.from, this.entity.to) < 20 ? (a = new HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}], o = !0) : r = [{

x: t[0].from.x,
y: t[0].from.y
}, {

x: t[0].to.x,
y: t[0].to.y
}] : (t.length > 2  &&  (o = !0), a = new HSCore.Util.Math.Vec2(this.entity.from.x - this.entity.to.x, this.entity.from.y - this.entity.to.y).rotate(HSCore.Util.Math.toRadians(90)), r = [{

x: e.x,
y: e.y
}, {

x: a.x + e.x,
y: a.y + e.y
}]), {

constraintLine: r,
isNeedInsertNewEdge: o
}
}
}, {

key: "_computeConstraintDirection",
value: function() {

    this._fromPointConstraintInfo = this._getConstraintInfo(this.entity.from), this._toPointConstraintInfo = this._getConstraintInfo(this.entity.to)
}
}, {

key: "getDescription",
value: function() {

    return "移动楼板边"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.SlabOperation,
        clicksRatio: {

            id: "moveSlabProfileEdge",
            name: "移动楼板边"
        }
}
}
}])
}(HSApp.Cmd.Command)
}
