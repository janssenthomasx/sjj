/**
 * Module: EditTopViewDragRobotTool
 * Original ID: 152
 * Exports: EditTopViewDragRobotTool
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
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditTopViewDragRobotTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5);
a = h.Tool,
i(c, a),
Object.defineProperty(c.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "robot", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
c.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.prevPt = this.curPt
}
,
c.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    this.vshape  &&  l.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        var e;
        t.vshape  &&  (e = s.default.vector(t.prevPt, t.curPt).projectionOn(s.default.vector(0, 1)),
        t.robot.offset = t.robot.offset.add(e),
        t.robot.refreshCornerPresent(),
        t.robot.updatePoly(),
        t.robot.draw(t.view),
        t.prevPt = t.curPt)
    }
))
}
,
c.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e)
}
,
i = c;
function c(e) {

    var t = a.call(this, h.ToolType.editTopViewDragRobot, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditTopViewDragRobotTool = i
}
