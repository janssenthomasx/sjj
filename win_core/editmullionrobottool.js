/**
 * Module: EditMullionRobotTool
 * Original ID: 155
 * Exports: EditMullionRobotTool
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
t.EditMullionRobotTool = void 0;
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
    this.vshape = e.target;
    var t = this.vshape.attrs.robData;
    t.arc  ||  (e = s.default.vector(t.cpt, t.pt).normalize(),
    t = s.default.vector(t.cpt, this.curPt).normalize(),
    this.offag = Math.atan2(e.cross(t), e.dot(t)))
}
,
d.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    void 0  ! ==   this.vshape  &&  requestAnimationFrame((function() {

        t.doTask()
    }
))
}
,
d.prototype.mousedone = function(e) {

    void 0  ! ==   this.vshape  &&  (this.doTask(!0),
    this.view.mometoManager.checkPoint(),
    c.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.vshape = void 0,
    u.ShapeActor.emitStructureChanged(this.view),
    a.prototype.mousedone.call(this, e))
}
,
d.prototype.doTask = function(e) {

    var t,
    n,
    r,
    i,
    o,
    a,
    l,
    u,
    d;
    void 0   == =  e  &&  (e = !1),
    void 0  ! ==   this.vshape  &&  (t = this.curPt,
    n = s.default.vector(this.prevPt, t),
    void 0  ! ==   (r = (d = this.vshape).attrs.robot)  &&  (u = d.attrs.robData.arc,
    i = d.attrs.robData.innerEdgeIndex,
    o = d.attrs.robData.idx,
    u ? r.drag(n, o, i, s.default.point(), s.default.vector(), !e) : (a = d.attrs.robData.cpt,
    l = s.default.vector(a, this.curPt).slope,
    u = s.default.vector(a, this.prevPt).slope,
    d = this.showSnap(a, e),
    e  &&  void 0  ! ==   d  &&  (l = d + this.offag,
    n = s.default.vector(this.prevPt, c.Utils.slopeDirPt(a, a.distanceTo(this.curPt)[0], d)),
    r.hide()),
    r.drag(l - u, o, i, this.prevPt, n, !e)),
    this.prevPt = t,
    r.mm.bars[o]  &&  r.mm.bars[o].parent  &&  p.EditSplitterTool.handleExtraDim(r.mm.bars[o].topFrame, this.view),
    this.view.eventBus.emit({

        type: h.EventType.drag_finished,
        payload: {

            moving: e
        }
})))
}
,
d.prototype.showSnap = function(e, t) {

    function n(e) {

        return e * Math.PI / 180
    }
this.hideSnaps();
var r = s.default.vector(e, this.curPt).slope
,
i = [0,
    n(45),
    n(90),
    n(135),
    n(180),
    n(225),
    n(270),
    n(315)].find((function(e) {

    return Math.abs(e - r) < n(5)
}
));
if (void 0  ! ==   i) {

    if (t)
    return i;
    i = c.Utils.slopeDirPt(e, e.distanceTo(this.curPt)[0], i),
    this.displaySnap(e, i)
}
}
,
i = d;
function d(e) {

    var t = a.call(this, l.ToolType.editMullionRobot, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t.offag = 0,
    t
}
t.EditMullionRobotTool = i
}
