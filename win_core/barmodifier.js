/**
 * Module: BarModifier
 * Original ID: 129
 * Exports: BarModifier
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
t.BarModifier = void 0;
var i = r(n(0))
,
o = n(13)
,
a = n(2)
,
s = n(1)
,
l = n(10);
Object.defineProperty(h.prototype, "split", {

    get: function() {

        var e = this.mm.splitter.lines[this.polyId.idx];
        return e.start.split  ! ==   e.end.split ? a.EndpointSplitWay.None : e.start.split
    },
set: function(e) {

    var t = this.mm.splitter.lines[this.polyId.idx];
    t.start.split = t.end.split = e;
    var n = t.line instanceof i.default.Line  &&  i.default.Utils.EQ_0(t.line.norm.x);
    t = s.AlignTypeEnum.center;
    n ? e   == =  a.EndpointSplitWay.LeftOrTopJoin ? t = s.AlignTypeEnum.left : e   == =  a.EndpointSplitWay.RightOrBottomJoin  &&  (t = s.AlignTypeEnum.right) : e   == =  a.EndpointSplitWay.LeftOrTopJoin ? t = s.AlignTypeEnum.right : e   == =  a.EndpointSplitWay.RightOrBottomJoin  &&  (t = s.AlignTypeEnum.left),
    this.mm.splitter.lines[this.idx].alignType = t,
    this.mm.hideAssist(),
    this.mm.updatePoly(),
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "idx", {

    get: function() {

        return this.polyId.idx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isArc", {

    get: function() {

        var e = this
        , t = this.mm.bars.find((function(t) {

            return t.polyId.equalTo(e.polyId)
        }
));
return !!t  &&  t.polygon.mulShape instanceof i.default.Arc
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "chordHeightDimShow", {

    get: function() {

        var e = this.mm.host;
        return e instanceof s.Frame  &&  (e = e.dim.diMgr.findMulChordHeightDim(this.polyId),
        !!e  &&  e.dimShow)
    },
set: function(e) {

    var t, n = this.mm.host;
    n instanceof s.Frame  &&  ((n = (t = n.dim).diMgr.findMulChordHeightDim(this.polyId))  ||  (n = new s.MulChordHeightDimInfo(this.polyId),
    t.diMgr.add(n)),
    n.dimShow = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "profileSize", {

    get: function() {

        return this.mm.splitter.lineProfileSizes[this.idx]
    },
set: function(e) {

    this.mm.setEdgeWidth(this.idx, e, this.view)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "type", {

    get: function() {

        return this.cutLine ? this.cutLine.type : "bar"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "equalSplit", {

    get: function() {

        return !(this.idx  >=  this.mm.splitter.lines.length)  &&  this.mm.splitter.lines[this.idx].equalSplit  ! ==   a.EqualSplitType.None
    },
set: function(e) {

    e  ! ==   this.equalSplit  &&  (this.mm.splitter.lines[this.idx].equalSplit = e ? a.EqualSplitType.Outter : a.EqualSplitType.None,
    (e = this.mm.host)instanceof s.Sash  &&  (e.dim.diMgr.clear(),
    e.dim.updatePoly(),
    e.dim.draw(this.view)),
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "equalSplitSide", {

    get: function() {

        return this.idx  >=  this.mm.splitter.lines.length ? a.EqualSplitSide.Both : this.mm.splitter.lines[this.idx].equalSplitSide
    },
set: function(e) {

    e  ! ==   this.equalSplitSide  &&  (this.mm.splitter.lines[this.idx].equalSplitSide = e,
    (e = this.mm.host)instanceof s.Sash  &&  (e.dim.diMgr.clear(),
    e.dim.updatePoly(),
    e.dim.draw(this.view)),
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isVertical", {

    get: function() {

        var e = this.angle;
        return 45 < e  &&  e < 135  ||  225 < e  &&  e < 315
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "angle", {

    get: function() {

        if (this.idx  >=  this.mm.splitter.lines.length)
        return 0;
        var e = this.mm.splitter.lines[this.idx].angle;
        return Math.round(180 * e / Math.PI)
    },
set: function(e) {

    i.default.Utils.LT(Math.abs(this.angle - e), .5)  ||  (e = e * Math.PI / 180,
    e = [i.default.point(e, 0), this.cpt],
    this.mm.splitter.tweak(this.idx, e, i.default.vector(), !1, -1),
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "width", {

    get: function() {

        return this.cutLine instanceof l.SpinLine  ||  this.cutLine instanceof l.SemiSegmentPro ? Math.round(this.cutLine.width) : 0
    },
set: function(e) {

    this.cutLine instanceof l.SpinLine ? i.default.Utils.LT(Math.abs(this.width - e), .5)  ||  (this.cutLine.width = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint()) : this.cutLine instanceof l.SemiSegmentPro  &&  (this.cutLine.width = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "height", {

    get: function() {

        return this.cutLine instanceof l.SpinLine ? Math.round(this.cutLine.height) : this.cutLine instanceof l.SemiSegmentPro ? this.cutLine.height : 0
    },
set: function(e) {

    this.cutLine instanceof l.SpinLine ? i.default.Utils.LT(Math.abs(this.height - e), .5)  ||  (this.cutLine.height = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint()) : this.cutLine instanceof l.SemiSegmentPro  &&  (this.cutLine.height = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "orien", {

    get: function() {

        return this.cutLine instanceof l.SpinLine  &&  this.cutLine.orien   == =  i.default.ORIENTATION.CCW
    },
set: function(e) {

    this.orien  ! ==   e  &&  this.cutLine instanceof l.SpinLine  &&  (e = e ? i.default.ORIENTATION.CCW : i.default.ORIENTATION.CW,
    this.cutLine.orien = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "side", {

    get: function() {

        return this.cutLine instanceof l.SpinLine  ||  this.cutLine instanceof l.CompoundLineCircle ? this.cutLine.side : 0
    },
set: function(e) {

    this.side  ! ==   e  &&  (this.cutLine instanceof l.SpinLine  ||  this.cutLine instanceof l.CompoundLineCircle)  &&  (this.cutLine.side = e,
    this.mm.refresh(this.view),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "cutLine", {

    get: function() {

        if (!(this.idx  >=  this.mm.splitter.lines.length)  &&  this.mm.splitter.lines[this.idx].line instanceof l.CutLine)
        return this.mm.splitter.lines[this.idx].line
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "simpleInnerArcWidth", {

    get: function() {

        return this.cutLine instanceof l.SimpleInnerArc ? this.cutLine.width : -1
    },
set: function(e) {

    if (this.simpleInnerArcWidth  ! ==   e  &&  !(e  <=  0))
    try {

        this.cutLine.width = e,
        this.mm.refresh(this.view),
        this.view.mometoManager.checkPoint()
    } catch (e) {

    console.warn(e.toString())
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "simpleInnerArcHeight", {

    get: function() {

        return this.cutLine instanceof l.SimpleInnerArc ? this.cutLine.height : -1
    },
set: function(e) {

    if (this.simpleInnerArcHeight  ! ==   e  &&  !(e  <=  0))
    try {

        this.cutLine.height = e,
        this.mm.refresh(this.view),
        this.view.mometoManager.checkPoint()
    } catch (e) {

    console.warn(e.toString())
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "alignType", {

    get: function() {

        return this.idx  >=  this.mm.splitter.lines.length ? s.AlignTypeEnum.center : this.mm.splitter.lines[this.idx].alignType
    },
set: function(e) {

    var t = this
    , n = this.mm.bars[this.idx];
    n.dimAlignment = e,
    this.mm.splitter.lines[this.idx].alignType = e,
    n.topFrame.dim.ensureAlignment();
    var r = [];
    o.MullionManager.allBarsAlignedWith(n).forEach((function(t) {

        t.bar.dimAlignment = e,
        t.iHost.mulManager.splitter.lines[t.bar.polyId.idx].alignType = e,
        t.iHost instanceof s.Frame  &&  t.iHost.id  ! ==   n.topFrame.id  &&  r.push(t.iHost)
    }
)),
r.forEach((function(e) {

    e.dim.updatePoly(),
    e.dim.draw(t.view)
}
)),
n.topFrame.dim.updatePoly(),
n.topFrame.dim.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "sameWithOuterArcCenter", {

    get: function() {

        return (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc)  &&  this.cutLine.sameWithOuterArcCenter
    },
set: function(e) {

    (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc)  &&  (this.cutLine.sameWithOuterArcCenter = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "chordLength", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc ? Math.round(10 * this.cutLine.chordLength) / 10 : -1
    },
set: function(e) {

    !e  ||  isNaN(e)  ||  e < 250  ||  (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc)  &&  (this.cutLine.chordLength = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "chordHeight", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc ? Math.round(10 * this.cutLine.chordHeight) / 10 : -1
    },
set: function(e) {

    !e  ||  isNaN(e)  ||  e < 100  ||  (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc)  &&  (this.cutLine.chordHeight = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "offsetOfArcs", {

    get: function() {

        if (this.cutLine instanceof l.SemiArcPro)
        return this.cutLine.offsetOfArcs
    },
set: function(e) {

    this.cutLine instanceof l.SemiArcPro  &&  (this.cutLine.offsetOfArcs = e = "string"  ==  typeof e ? void 0 : e,
    this.mm.refresh(this.view),
    this.mm.hideAssist(),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "sideCrosstiesHidden", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  &&  this.cutLine.sideCrosstiesHidden
    },
set: function(e) {

    (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiSegmentPro)  &&  (this.cutLine.sideCrosstiesHidden = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "horizontallySideCrossties", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  &&  this.cutLine.horizontallySideCrossties
    },
set: function(e) {

    this.cutLine instanceof l.SemiArcPro  &&  (this.cutLine.horizontallySideCrossties = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "middleCrosstiesCount", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc  ||  this.cutLine instanceof l.HalfWheel  ||  this.cutLine instanceof l.SemiSegmentPro ? this.cutLine.middleCrosstiesCount : -1
    },
set: function(e) {

    (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc  ||  this.cutLine instanceof l.HalfWheel  ||  this.cutLine instanceof l.SemiSegmentPro)  &&  (null  ==  e  ||  isNaN(e)  ||  e < (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiArc ? 0 : 1)  ||  (this.cutLine.middleCrosstiesCount = e,
    this.mm.updatePoly(!0),
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "middleCrosstiesRatio", {

    get: function() {

        return this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiSegmentPro ? this.cutLine.middleCrosstiesRatio.join("-") : ""
    },
set: function(e) {

    (this.cutLine instanceof l.SemiArcPro  ||  this.cutLine instanceof l.SemiSegmentPro)  &&  (e = e.split("-").map((function(e) {

        return parseFloat(e)
    }
)),
this.cutLine.middleCrosstiesRatio = e.some((function(e) {

    return isNaN(e)
}
)) ? [] : e,
this.mm.updatePoly(!0),
this.mm.refresh(this.view),
s.Glass.calcSerial(this.view.shapeManager.shapem),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "centerIntersectType", {

    get: function() {

        return this.cutLine instanceof l.HalfWheel ? this.cutLine.intersectType : l.CenterIntersectType.Separated
    },
set: function(e) {

    this.cutLine instanceof l.HalfWheel  &&  (this.cutLine.intersectType = e,
    this.mm.refresh(this.view),
    s.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "lineWidth", {

    get: function() {

        return this.mm.splitter.lineProfileSizes[this.idx]
    },
set: function(e) {

    this.lineWidth  ! ==   e  &&  (this.mm.splitter.lineProfileSizes[this.idx] = e,
    this.mm.refresh(this.view))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "reinforced", {

    get: function() {

        return this.mm.splitter.lines[this.idx].reinforced
    },
set: function(e) {

    this.reinforced  ! ==   e  &&  (this.mm.splitter.lines[this.idx].reinforced = e,
    this.lineWidth = e ? this.mm.host.profileSizeManager.reinforcedFrameMullion : this.mm.host.profileSizeManager.frameMullion,
    this.mm.refresh(this.view))
},
enumerable: !1,
configurable: !0
}),
n = h;
function h(e, t, n, r) {

    this.mm = e,
    this.polyId = t,
    this.cpt = n,
    this.view = r
}
t.BarModifier = n
}
