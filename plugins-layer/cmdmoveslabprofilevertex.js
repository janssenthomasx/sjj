/**
 * Module: CmdMoveSlabProfileVertex
 * Original ID: 135824
 * Exports: CmdMoveSlabProfileVertex
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdMoveSlabProfileVertex = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(148972);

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
t.CmdMoveSlabProfileVertex = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).vertex = e,
        n.moveBeginPosition = {

            x: n.vertex.x,
            y: n.vertex.y
        },
    n.gizmo = void 0,
    n.slab = HSCore.Util.Slab.isSlabProfileVertex(e),
    n.modelLayer = n.slab.getBaseLayer(),
    n
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.app;
            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.MoveSlabProfileVertex, [this.vertex, this.modelLayer]);
            var t = e.selectionManager;
            HSApp.Util.Selection.hasOnlySelected(this.vertex)  &&  t.unselectAll(), this._createGizmo(), this._setCursor()
        }
}, {

key: "onCleanup",
value: function() {

    this.vertex  &&  this.vertex.getUniqueParent()  &&  this.context.app.selectionManager.select(this.vertex);
    this._releaseCursor(), this._destroyGizmo()
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "gizmo.mousedown":
        case "move":
        return;
        case "gizmo.mousemove":
        return this._request.receive("move", {

            offset: n.offset
        }), !0;
    case "dragmove":
    return this.gizmo  &&  this.gizmo.onMouseMove(n.event, n.event.clientX, n.event.clientY), !0;
    case "gizmo.mouseup":
    case "dragend":
    return this._onDragEnd(), !0;
    default:
    return log("move profile vertex command: " + e), (i = t, a = "onReceive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

        return u.apply(r, e)
    } : u)([e, n])
}
var i, a, r, o, u
}
}, {

key: "_onDragEnd",
value: function() {

    HSCore.Util.Math.isSamePoint(this.vertex, this.moveBeginPosition) ? this._onCancel() : this._onComplete()
}
}, {

key: "_onCancel",
value: function() {

    this.mgr.cancel(), this._request = void 0
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete(), this.context.transManager.commit(this._request), this._request = void 0
}
}, {

key: "_setCursor",
value: function() {

    var e = this.context.app.getActive2DView().context.cursorStatus,
    t = HSApp.View.CursorEnum.move;
    e.holdingStatus(t)
}
}, {

key: "_releaseCursor",
value: function() {

    this.context.app.getActive2DView().context.cursorStatus.releaseStatus()
}
}, {

key: "_createGizmo",
value: function() {

    var e = this.context.app.getActive2DView(),
    t = e.gizmoManager;
    this.gizmo = new c.MoveSlabProfileVertex(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
}
}, {

key: "_destroyGizmo",
value: function() {

    this.gizmo  &&  (this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0)
}
}, {

key: "getDescription",
value: function() {

    return "移动楼板端点"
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

            id: "moveSlabProfileVertex",
            name: "移动楼板端点"
        }
}
}
}])
}(HSApp.Cmd.Command)
}
