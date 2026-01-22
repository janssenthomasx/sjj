/**
 * Module: EditDimTool
 * Original ID: 212
 * Exports: ExpandDirection, EditDimTool, LeftOrUp, RightOrDown, BothSide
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
t.ExpandDirection = t.EditDimTool = void 0;
var a,
s,
l = o(n(0)),
h = n(7),
c = n(13),
u = n(8),
p = n(5),
d = n(2),
f = n(1);
s = p.Tool,
i(g, s),
Object.defineProperty(g.prototype, "curDimInfo", {

    get: function() {

        return this.vshape.attrs.data.dimInfo
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "frame", {

    get: function() {

        return this.vshape.attrs.robot.topFrame
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "allDimInfos", {

    get: function() {

        return this.frame.dim.diMgr.allDims
    },
enumerable: !1,
configurable: !0
}),
g.prototype.dragstart = function(e) {

    s.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.vshape = e.target
}
,
g.prototype.dragmove = function(e) {

    s.prototype.dragmove.call(this, e);
    var t = this.curPt
    ,
    n = l.default.vector(t.x - this.prevPt.x, t.y - this.prevPt.y)
    ,
    r = this.vshape.attrs.data.dimInfo;
    e = this.vshape.attrs.robot;
    d.ShapeHelper.restoreShapeMatrix(this.vshape),
    e  &&  (n = n.projectionOn(r.dir.rotate90CW()),
    r.offvec = r.offvec.add(n),
    e.draw(this.view),
    this.view.refresh(),
    this.prevPt = t)
}
,
g.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    s.prototype.mousedone.call(this, e)
}
,
g.prototype.dbclick = function(e) {

    var t,
    n,
    r,
    i = this;
    s.prototype.dbclick.call(this, e),
    this.vshape = e.target,
    this.view.dimManager.mode  ! ==   c.dimModeEnum.calculate ? this.frame instanceof f.ThreedArcFrame  &&  this.curDimInfo.type   == =  f.DimType.Line  &&  [1,
        3].some((function(e) {

        return i.curDimInfo.edgeIdx   == =  e
    }
))  ||  (t = this.isMiddleDim(this.curDimInfo),
r = this.findEdgeOn(this.curDimInfo),
n = this.isVertical(r),
r = p.EditorStyle.Normal,
this.curDimInfo.frameDim  &&  !this.frame.polygon.controlDimFlag  &&  (r = p.EditorStyle.Direction),
t  &&  (r = p.EditorStyle.DirectionWithBoth),
u.DrawParams.Ins.customDimEditor  &&  d.SystemParam.isMobileDevice ? this.emitDimEdit(e.evt, r, n) : this.showNumberEditor(e, u.UnitConvertion.Ins.length(this.curDimInfo.value), this.onConfirm.bind(this), r, n)) : this.editDimName(this.curDimInfo, e)
}
,
g.prototype.editDimName = function(e, t) {

    var n = this;
    this.showEditor(t.evt.pageX, t.evt.pageY, e.name, (function(r) {

        r.length < 1  ||  (e.name = r,
        n.view.dimManager.updateDimByName(r, e.value),
        n.view.refresh(),
        n.view.mometoManager.checkPoint(),
        n.view.eventBus.emit({

            type: h.EventType.dim_name_modified,
            payload: t
        }))
}
))
}
,
g.prototype.emitDimEdit = function(e, t, n) {

    void 0   == =  t  &&  (t = p.EditorStyle.Normal),
    this.view.eventBus.emit({

        type: h.EventType.dim_edit,
        payload: {

            event: e,
            initValue: u.UnitConvertion.Ins.length(this.curDimInfo.value),
            onConfirm: this.onConfirm.bind(this),
            style: t,
            isVertical: n
        }
})
}
,
g.prototype.onConfirm = function(e, t, n) {

    e = u.UnitConvertion.Ins.unitlessLength(e),
    t = u.UnitConvertion.Ins.unitlessLength(t);
    try {

        this.isMiddleDim(this.curDimInfo) ? this.expandMullionDim(this.curDimInfo, e - t, n, this.findEdgeOn(this.curDimInfo)) : this.curDimInfo.frameDim ? (this.curDimInfo.applyFrame(e, n),
        this.updateTotalSizeDim(),
        this.view.shapeManager.refreshWalls(),
        f.TopView.optimize(this.view.shapeManager.shapem)) : this.curDimInfo.applyDiff(e, this.prevPt),
        this.view.mometoManager.checkPoint()
    } catch (e) {

    if (d.Utils.isFlattenError(e))
    return void this.view.mometoManager.recoverLast();
    throw e
}
}
,
g.prototype.findEdgeOn = function(e) {

    return e.type   == =  f.DimType.InnerMullion ? this.frame.mulManager.bars[e.edgeIdx].polygon.mulShape : this.frame.polygon.edge(e.edgeIdx)
}
,
g.prototype.isMiddleDim = function(e) {

    if (e.type  ! ==   f.DimType.Mullion  &&  e.type  ! ==   f.DimType.InnerMullion)
    return !1;
    var t = this.countDimsOnEdge(e.edgeIdx, e.type);
    return 0 < e.mulDimIdx  &&  e.mulDimIdx < t - 1
}
,
g.prototype.countDimsOnEdge = function(e, t) {

    return this.allDimInfos.filter((function(n) {

        return n.edgeIdx   == =  e  &&  n.type   == =  t
    }
)).length
}
,
g.prototype.expandMullionDim = function(e, t, n, r) {

    var i = this
    ,
    o = n   == =  a.BothSide ? [a.LeftOrUp,
        a.RightOrDown] : [n]
    ,
    s = n   == =  a.BothSide ? t / 2 : t;
    o.forEach((function(t) {

        e.isReverse(t) ? (t = i.fetchMullionDimInfo(e, t, r))  &&  t.applyDiff(t.value - s, i.prevPt) : e.applyDiff(e.value + s, i.prevPt)
    }
))
}
,
g.prototype.fetchMullionDimInfo = function(e, t, n) {

    t = this.reverseMulDimIdxRequired(n, t   == =  a.RightOrDown) ? -1 : 1;
    var r = e.mulDimIdx + t;
    return this.allDimInfos.find((function(t) {

        return t.mulDimIdx   == =  r  &&  t.edgeIdx   == =  e.edgeIdx  &&  t.type   == =  e.type
    }
))
}
,
g.prototype.isVertical = function(e) {

    return e = Math.round(180 * e.tangentInStart().slope / Math.PI),
    45 < e  &&  e < 135  ||  225 < e  &&  e < 315
}
,
g.prototype.reverseMulDimIdxRequired = function(e, t) {

    var n = e.tangentInStart();
    return this.isVertical(e) ? 0 < n.y  &&  !t  ||  n.y < 0  &&  t : 0 < n.x  &&  !t  ||  n.x < 0  &&  t
}
,
g.prototype.updateTotalSizeDim = function() {

    this.view.shapeManager.updateTotalWidth(),
    this.view.shapeManager.updateTotalHeight()
}
,
i = g;
function g(e) {

    var t = s.call(this, p.ToolType.editDim, e)  ||  this;
    return t.view = e,
    t.prevPt = new l.default.Point,
    t
}
t.EditDimTool = i,
(t = a = t.ExpandDirection  ||  (t.ExpandDirection = {
}))[t.LeftOrUp = 1] = "LeftOrUp",
t[t.RightOrDown = 2] = "RightOrDown",
t[t.BothSide = 3] = "BothSide"
}
