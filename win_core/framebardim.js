/**
 * Module: FrameBarDim
 * Original ID: 476
 * Exports: FrameBarDim
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FrameBarDim = void 0;
var i = r(n(0))
,
o = n(2)
,
a = n(1);
Object.defineProperty(s.prototype, "target", {

    get: function() {

        return this.bar
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "isArc", {

    get: function() {

        var e = this.bar.polygon.polyId.idx
        , t = this.bar.parent;
        return !!t  &&  t.polygon.edge(e)instanceof i.default.Arc
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "isThreedArcFrame", {

    get: function() {

        return this.bar.topFrame instanceof a.ThreedArcFrame
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "dimShow", {

    get: function() {

        var e = this.dimInfo();
        return !!e  &&  e.dimShow
    },
set: function(e) {

    var t = this.dimInfo();
    t  &&  (t.dimShow = e,
    (e = this.bar.parent.dim).updatePoly(),
    e.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "chordDimShow", {

    get: function() {

        var e = this.dimInfo(!0);
        return !!e  &&  e.dimShow
    },
set: function(e) {

    var t = this.dimInfo(!0)
    , n = this.bar.parent;
    if (!t) {

        if (!n)
        return;
        var r = n.dim.diMgr;
        t = new a.ChordDimInfo(this.bar.polygon.polyId.idx);
        r.add(t)
    }
t.dimShow = e,
n = n.dim,
n.updatePoly(),
n.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
s.prototype.makeChordBar = function() {

    var e,
    t,
    n;
    this.bar.polygon.mulShape instanceof i.default.Arc  &&  (e = this.bar.topFrame,
    n = this.bar.polygon.edges.filter((function(e) {

        return e instanceof i.default.Arc
    }
)).sort((function(e, t) {

    return e.r.valueOf() - t.r.valueOf()
}
))[0],
t = i.default.segment(n.start, n.end),
n = i.default.vector(n.middle(), t.middle()).normalize(),
n = t.translate(n.multiply(e.profileSizeManager.frameMullion / 2)),
e.mulManager.addMullion(i.default.line(n.start, n.end)),
e.draw(this.view),
this.view.refresh(),
this.view.mometoManager.checkPoint())
}
,
s.prototype.dimInfo = function(e) {

    void 0   == =  e  &&  (e = !1);
    var t = this.bar.polygon.polyId.idx
    ,
    n = this.bar.parent;
    if (n)
    return n = n.dim.diMgr,
    e ? n.findChordDim(t) : n.findFrameDim(t)
}
,
Object.defineProperty(s.prototype, "virtual", {

    get: function() {

        return this.bar.virtual
    },
set: function(e) {

    var t, n = this;
    this.virtual  ! ==   e  &&  (e ? (t = this.bar.topFrame,
    this.tmpFrame = t,
    this.bar.virtual = e,
    t.frameManager.setVirtual(this.bar.polyId, !0),
    this.tmpFrameBarPolyId = this.bar.polyId,
    (e = t.mulManager.splitter.subs.filter((function(e) {

        return !e.IsMullion
    }
)).find((function(e) {

    return o.Utils.polyCoincide(n.bar.polygon, e)
}
)))  &&  t.mulManager.splitter.setPullingHeight(e.polyId, 0),
this.setSideBarToVJoint(t),
t.updateFrame(),
t.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()) : this.tmpFrame  &&  this.tmpFrameBarPolyId  &&  (this.tmpFrame.frameManager.setVirtual(this.tmpFrameBarPolyId, !1),
this.tmpFrame.updateFrame(),
this.tmpFrame.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "allowVirtualSet", {

    get: function() {

        var e = this
        , t = this.bar.topFrame
        , n = t.polygon;
        return !(n instanceof a.KfcPolygon  ||  n instanceof a.Kfc2Polygon  ||  n instanceof a.Kfc3Polygon  ||  n instanceof a.Kfc4Polygon  ||  n instanceof a.HalfKfcPolygon  ||  n instanceof a.HalfKfc2Polygon)  &&  t.polygon.bottomEdgeIndexes.some((function(t) {

            return t   == =  e.bar.polyId.idx
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "edgeWidth", {

    get: function() {

        if (void 0   == =  this.bar  ||  void 0   == =  this.bar.parent)
        return 0;
        var e = this.bar.parent
        , t = this.bar.polygon.polyId.idx;
        return e.frameManager._edgeWidth[t]
    },
set: function(e) {

    var t, n = this.bar.parent;
    void 0  ! ==   n  &&  (t = this.bar.polygon.polyId.idx,
    this.edgeWidth  ! ==   e  &&  (n.frameManager.setEdgeWidth(t, e, this.view),
    n instanceof a.Sash  &&  ((e = n).hardwareManager.updatePoly(),
    e.draw(this.view),
    this.view.activeLayer.batchDraw()),
    this.bar = n.frameManager.allBars[t]))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "hasEqualSplit", {

    get: function() {

        var e = this.bar.parent;
        return e instanceof a.Frame  &&  e.mulManager.splitter.lines.some((function(e) {

            return e.equalSplit  ! ==   o.EqualSplitType.None
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "ignoreEqualSplit", {

    get: function() {

        var e = this;
        return this.bar.parent.ignoreEqualSplit.some((function(t) {

            return t.equalTo(e.bar.polyId)
        }
))
},
set: function(e) {

    var t = this
    , n = this.bar.parent
    , r = n.ignoreEqualSplit.findIndex((function(e) {

        return e.equalTo(t.bar.polyId)
    }
));
e ? -1   == =  r  &&  n.ignoreEqualSplit.push(this.bar.polyId) : -1  ! ==   r  &&  n.ignoreEqualSplit.splice(r, 1),
n.mulManager.refresh(this.view),
a.Glass.calcSerial(this.view.shapeManager.shapem),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
s.prototype.setSideBarToVJoint = function(e) {

    var t = this;
    e.frameManager.bars.filter((function(e) {

        var n = e.polygon.mulShape;
        return e  ! ==   t.bar  &&  n instanceof i.default.Segment  &&  o.Utils.isSegVertical(n)
    }
)).forEach((function(n) {

    var r = t.diagonalJointPosition(n.polygon, t.bar.polygon)
    , i = e.frameManager.ejw
    , a = e.polygon.edges.length;
    r.start  &&  (i[n.polyId.idx] = o.EdgeJointWay.Vertical),
    r.end  &&  (i[(n.polyId.idx + 1 + a) % a] = o.EdgeJointWay.Vertical)
}
)),
e.mulManager.bars.filter((function(e) {

    return e = e.polygon.mulShape,
    e instanceof i.default.Segment  &&  o.Utils.isSegVertical(e)
}
)).forEach((function(n) {

    var r = t.diagonalJointPosition(n.polygon, t.bar.polygon);
    n = e.mulManager.splitter.lines[n.polyId.idx];
    r.start  &&  (n.start.split = o.EndpointSplitWay.Through),
    r.end  &&  (n.end.split = o.EndpointSplitWay.Through)
}
))
}
,
s.prototype.diagonalJointPosition = function(e, t) {

    var n = [t.stIdx,
        t.etIdx].map((function(e) {

        return t.edge(e)
    }
))
,
r = e.edge(e.stIdx)
,
a = n.some((function(e) {

    return e instanceof i.default.Segment  &&  r instanceof i.default.Segment  &&  o.Utils.segCoincide(e, r)
}
))
,
s = e.edge(e.etIdx);
return {

    start: a,
    end: n.some((function(e) {

        return e instanceof i.default.Segment  &&  s instanceof i.default.Segment  &&  o.Utils.segCoincide(e, s)
    }
))
}
}
,
n = s;
function s(e, t) {

    this.bar = e,
    this.view = t
}
t.FrameBarDim = n
}
