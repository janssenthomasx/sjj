/**
 * Module: EditWallEdgeRobotTool
 * Original ID: 154
 * Exports: EditWallEdgeRobotTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditWallEdgeRobotTool = void 0;
var o,
a = n(7),
s = n(5),
l = n(2);
o = s.Tool,
i(h, o),
Object.defineProperty(h.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "robot", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "edge", {

    get: function() {

        var e = this.attrs.robData.idx;
        return this.robot.wall.polygon.edges[e]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isVertex", {

    get: function() {

        return this.attrs.robData.vertexControl
    },
enumerable: !1,
configurable: !0
}),
h.prototype.dragstart = function(e) {

    o.prototype.dragstart.call(this, e),
    this.vshape = e.target
}
,
h.prototype.dragmove = function(e) {

    var t = this;
    o.prototype.dragmove.call(this, e),
    requestAnimationFrame((function() {

        void 0  ! ==   t.vshape  &&  (t.isVertex ? t.detectVertexSnaps() : t.detectEdgeSnaps(),
        t.doTask())
    }
))
}
,
h.prototype.mousedone = function(e) {

    void 0  ! ==   this.vshape  &&  (this.magneticPoint  &&  (this.hideSnaps(),
    this.curPt = this.magneticPoint),
    this.doTask(),
    this.view.mometoManager.checkPoint(),
    l.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.vshape = void 0,
    o.prototype.mousedone.call(this, e))
}
,
h.prototype.detectVertexSnaps = function() {

    this.hideSnaps(),
    this.magneticPoint = void 0;
    var e = this.view.shapeManager.snapVertex(this.curPt, this.attrs.robData.hid);
    e  &&  (this.displayCircleSnap(e),
    this.magneticPoint = e)
}
,
h.prototype.detectEdgeSnaps = function() {

    this.magneticPoint = this.detectSnaps(this.edge, this.robot.wall)
}
,
h.prototype.doTask = function() {

    void 0  ! ==   this.vshape  &&  (this.robot.dragTo(this.curPt, this.attrs.robData.idx, this.attrs.robData.vertexControl, !!this.magneticPoint),
    this.wallShapeChanged())
}
,
h.prototype.wallShapeChanged = function() {

    this.view.eventBus.emit({

        type: a.EventType.wall_shape_change,
        payload: {

            view: this.view
        }
})
}
,
i = h;
function h(e) {

    var t = o.call(this, s.ToolType.editWallEdgeRobot, e)  ||  this;
    return t.view = e,
    t
}
t.EditWallEdgeRobotTool = i
}
