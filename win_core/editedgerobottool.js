/**
 * Module: EditEdgeRobotTool
 * Original ID: 153
 * Exports: EditEdgeRobotTool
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
t.EditEdgeRobotTool = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(7),
c = n(2),
u = n(13),
p = n(106);
a = l.Tool,
i(d, a),
d.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target,
    e = this.vshape.attrs.robData.vertex,
    this.offvec = s.default.vector(this.curPt.x - e.x, this.curPt.y - e.y)
}
,
d.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    void 0  ! ==   this.vshape  &&  requestAnimationFrame((function() {

        t.doTask(e.evt.shiftKey)
    }
))
}
,
d.prototype.mousedone = function(e) {

    void 0  ! ==   this.vshape  &&  (this.doTask(e.shiftKey, !0),
    this.view.mometoManager.checkPoint(),
    c.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.vshape = void 0,
    u.ShapeActor.emitStructureChanged(this.view),
    a.prototype.mousedone.call(this, e))
}
,
d.prototype.doTask = function(e, t) {

    var n,
    r,
    i,
    o;
    void 0   == =  t  &&  (t = !1),
    void 0  ! ==   this.vshape  &&  (o = this.curPt,
    n = s.default.vector(o.x - this.prevPt.x, o.y - this.prevPt.y),
    this.prevPt = o,
    (r = this.vshape).attrs.robData.vertex = r.attrs.robData.vertex.translate(n),
    void 0  ! ==   (i = r.attrs.robot)  &&  (o = this.showSnap(r.attrs.robData.hid, r.attrs.robData.vertex, t),
    t  &&  o  &&  (n = o,
    i.hide()),
    i.drag(n, r.attrs.robData.idx, r.attrs.robData.arc, e, this.prevPt),
    p.EditSplitterTool.handleExtraDim(i.fm.host.topFrame, this.view),
    this.view.eventBus.emit({

        type: h.EventType.drag_finished,
        payload: {

            moving: t
        }
})))
}
,
d.prototype.showSnap = function(e, t, n) {

    if (this.hideSnaps(),
    e = this.view.shapeManager.snapVertex(t, e),
    e)
    return n ? s.default.vector(e.x - this.prevPt.x, e.y - this.prevPt.y).add(this.offvec) : void this.displayCircleSnap(e)
}
,
i = d;
function d(e) {

    var t = a.call(this, l.ToolType.editEdgeRobot, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t.offvec = s.default.vector(),
    t
}
t.EditEdgeRobotTool = i
}
