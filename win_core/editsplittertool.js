/**
 * Module: EditSplitterTool
 * Original ID: 106
 * Exports: EditSplitterTool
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
o = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditSplitterTool = void 0;
var s,
l = a(n(0)),
h = n(5),
c = n(7),
u = n(11),
p = n(2),
d = n(13),
f = n(1);
s = h.Tool,
i(g, s),
Object.defineProperty(g.prototype, "bar", {

    get: function() {

        return this.vshape.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
g.prototype.dragstart = function(e) {

    s.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.prevPt = this.curPt,
    this.frame = this.bar.top,
    this.bar.where   == =  f.ShapeType.Frame  &&  this.bar.topFrame.lockDragSize ? this.vshape.draggable(!1) : (this.bar.where   == =  f.ShapeType.Frame  &&  (this.barEdgeIdx = this.bar.polygon.polyId.idx),
    (e = this.bar.polygon.spLine.line)instanceof l.default.Line  &&  (e = this.curPt.projectionOn(e),
    this.initOffset = l.default.vector(this.curPt, e)))
}
,
g.prototype.dragmove = function(e) {

    var t = this;
    s.prototype.dragmove.call(this, e),
    requestAnimationFrame((function() {

        void 0  ! ==   t.vshape  &&  (t.magneticPoint = t.detectSnaps(t.bar.polygon.mulShape, t.bar),
        t.doTask())
    }
))
}
,
g.prototype.mousedone = function(e) {

    void 0  ! ==   this.vshape  &&  (this.magneticPoint  &&  (this.hideSnaps(),
    this.curPt = this.magneticPoint),
    this.doTask(!0),
    this.view.mometoManager.checkPoint(),
    p.ShapeHelper.restoreShapeMatrix(this.vshape),
    this.vshape = void 0,
    d.ShapeActor.emitStructureChanged(this.view),
    s.prototype.mousedone.call(this, e))
}
,
g.prototype.doTask = function(t) {

    (t = void 0  ! ==   t  &&  t)  &&  this.magneticPoint ? (this.dragOffset = l.default.vector(this.prevPt, this.magneticPoint),
    this.dragOffset = this.dragOffset.subtract(this.initOffset)) : this.roundDragOffset();
    try {

        this.view.shapeManager.drag(this.bar, this.dragOffset, this.prevPt, !t),
        g.handleExtraDim(this.frame, this.view),
        this.handleCornerJoiner(t),
        this.prevPt = this.curPt,
        this.view.eventBus.emit({

            type: c.EventType.drag_finished,
            payload: {

                moving: t
            }
    })
} catch (e) {

if (p.Utils.isFlattenError(e))
return void (t  &&  (this.view.mometoManager.checkPoint(),
this.view.mometoManager.undo(!0)));
throw e
}
}
,
g.prototype.roundDragOffset = function() {

    this.frame.polygon instanceof f.CirclePoly  &&  this.bar.where   == =  f.ShapeType.Frame ? this.roundDragOffsetForCircle() : this.roundDragOffsetForNormal()
}
,
g.prototype.roundDragOffsetForNormal = function() {

    this.dragOffset = l.default.vector(this.prevPt, this.curPt),
    this.dragOffset = l.default.vector(Math.round(this.dragOffset.x), Math.round(this.dragOffset.y)),
    this.curPt = this.prevPt.translate(this.dragOffset)
}
,
g.prototype.roundDragOffsetForCircle = function() {

    var e = this.frame.polygon
    ,
    t = e.cpt
    ,
    n = l.default.vector(t, this.curPt)
    ,
    r = Math.round(2 * n.length - 2 * e.radius);
    this.dragOffset = n.normalize().multiply(r / 2),
    this.prevPt = t.translate(n.normalize().multiply(e.radius)),
    this.curPt = this.prevPt.translate(this.dragOffset)
}
,
g.handleExtraDim = function(e, t) {

    var n;
    void 0  ! ==   e  &&  (n = e.view.shapeManager.shapem.findIndex((function(t) {

        return t.id   == =  e.id
    }
)),
e.view.shapeManager.shapem.forEach((function(e, r) {

    var i, a;
    if (r  ! ==   n) {

        var s = [];
        try {

            for (var l = o(e.extraDimManager.extraDims), h = l.next(); !h.done; h = l.next()) {

                var c = h.value;
                2   == =  c.frameRelation.length  &&  c.frameRelation[0].frameIdx  ! ==   c.frameRelation[1].frameIdx  &&  (c.frameRelation[0].frameIdx   == =  n  &&  c.frameRelation[1].frameIdx   == =  r  ||  c.frameRelation[0].frameIdx   == =  r  &&  c.frameRelation[1].frameIdx   == =  n)  &&  s.push(c)
            }
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    h  &&  !h.done  &&  (a = l.return)  &&  a.call(l)
} finally {

if (i)
throw i.error
}
}
s.forEach((function(n) {

    n.updatePoly(e.polygon),
    n.draw(t)
}
))
}
}
)))
}
,
g.prototype.handleCornerJoiner = function(e) {

    if (e  &&  this.frame) {

        var t = this.viewUtil.getOneCoincidedCornerJoiner(this.frame);
        if (t)
        return t.draw(this.view),
        void t.skewFrame(this.view);
        e = this.frame.gshape.parent,
        !e  ||  (t = e.getAttr("data"))  &&  t.hasOwnProperty("cornerJoiner")  &&  (e = t.cornerJoiner.topViewGShape)  &&  e.getAttr("data")  &&  (p.ShapeHelper.restoreShapeMatrix(e),
        e.children.forEach((function(e) {

            var t = e.getAttr("data");
            t  &&  t.parent  &&  t.parent.gshape  &&  e.moveTo(t.parent.gshape)
        }
)),
t.cornerJoiner.draw(this.view),
t.cornerJoiner.skewFrame(this.view))
}
}
,
i = g;
function g(e) {

    var t = s.call(this, h.ToolType.editSplitter, e)  ||  this;
    return t.view = e,
    t.prevPt = new l.default.Point,
    t.dragOffset = l.default.vector(),
    t.initOffset = l.default.vector(),
    t.barEdgeIdx = -1,
    t.viewUtil = new u.FrameUtil(e),
    t
}
t.EditSplitterTool = i
}
