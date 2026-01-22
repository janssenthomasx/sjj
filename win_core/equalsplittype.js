/**
 * Module: EqualSplitType
 * Original ID: 112
 * Exports: LineSide, SplitterObj, EpObj, EndpointSplitWay, EqualSplitSide, EqualSplitType, None, Left, On, Right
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
t.LineSide = t.SplitterObj = t.EpObj = t.EndpointSplitWay = t.EqualSplitSide = t.EqualSplitType = void 0;
var i,
o,
a,
s = r(n(0)),
l = n(113),
h = n(107),
c = n(8),
u = n(10),
p = n(1);
function d() {

    this.steel = c.DrawParams.Ins.drawPolyType   == =  p.DrawPolyType.steelPlastic,
    this.split = 0,
    this.fixed = !1
}
function f() {

    this.polyId = new h.PolyId,
    this.start = new d,
    this.end = new d,
    this.equalSplit = i.None,
    this.equalSplitSide = 0,
    this.equalSplitMaxCount = -1,
    this.drawPolyType = p.DrawPolyType.standard,
    this.alignType = p.AlignTypeEnum.center,
    this.reinforced = !1
}
(n = i = t.EqualSplitType  ||  (t.EqualSplitType = {
}))[n.None = 0] = "None",
n[n.Outter = 1] = "Outter",
n[n.Inner = 2] = "Inner",
(n = o = t.EqualSplitSide  ||  (t.EqualSplitSide = {
}))[n.Both = 0] = "Both",
n[n.LeftOrTop = 1] = "LeftOrTop",
n[n.RightOrBottom = 2] = "RightOrBottom",
(n = a = t.EndpointSplitWay  ||  (t.EndpointSplitWay = {
}))[n.None = 0] = "None",
n[n.Through = 1] = "Through",
n[n.LeftOrTopJoin = 2] = "LeftOrTopJoin",
n[n.RightOrBottomJoin = 3] = "RightOrBottomJoin",
t.EpObj = d,
Object.defineProperty(f.prototype, "split", {

    get: function() {

        return this.start.split  ! ==   a.None  ||  this.end.split  ! ==   a.None
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "steel", {

    get: function() {

        return this.start.steel  ||  this.end.steel
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "steelsCount", {

    get: function() {

        var e = 0;
        return this.start.steel  &&  e++,
        this.end.steel  &&  e++,
        e
    },
enumerable: !1,
configurable: !0
}),
f.prototype.translate = function(e) {

    void 0  ! ==   this.line  &&  (this.line instanceof s.default.Line ? this.line.pt = this.line.pt.translate(e) : this.line instanceof s.default.Arc ? this.line = this.line.translate(e) : this.line.translate(e))
}
,
Object.defineProperty(f.prototype, "position", {

    get: function() {

        return this.line instanceof s.default.Line ? this.line.pt : this.line instanceof s.default.Arc ? this.line.middle() : this.line instanceof u.CutLine ? this.line.pt : s.default.point()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "generateDockDataForDim", {

    get: function() {

        return !(this.line instanceof u.CutLine)  ||  this.line.generateDockDataForDim
    },
enumerable: !1,
configurable: !0
}),
f.prototype.drag = function(e, t, n) {

    void 0  ! ==   this.line  &&  (this.line instanceof s.default.Line  ||  this.line instanceof s.default.Segment  ||  this.line instanceof s.default.Arc ? this.translate(t) : this.line.drag(e, t, n))
}
,
f.prototype.clone = function() {

    var e = new f;
    return e.polyId = this.polyId.clone(),
    e.start.split = this.start.split,
    e.end.split = this.end.split,
    e.equalSplit = this.equalSplit,
    e.start.fixed = this.start.fixed,
    e.end.fixed = this.end.fixed,
    e.start.steel = this.start.steel,
    e.end.steel = this.end.steel,
    e.line = void 0   == =  this.line ? void 0 : this.line.clone(),
    e.alignType = this.alignType,
    e
}
,
f.prototype.toJSON = function() {

    var e = this.line ? this.line.toJSON() : void 0;
    return {

        polyId: this.polyId.toJSON(),
        sts: this.start.split,
        eds: this.end.split,
        equalSplit: this.equalSplit,
        ess: this.equalSplitSide,
        ss: this.start.steel,
        es: this.end.steel,
        sFd: this.start.fixed,
        eFd: this.end.fixed,
        line: e,
        alignType: this.alignType,
        reinforced: this.reinforced
    }
}
,
f.deserialize = function(e) {

    var t = new f;
    return t.polyId.deserialize(e.polyId),
    t.start.split = e.sts,
    t.end.split = e.eds,
    !0   == =  e.startSplit  ||  1   == =  e.startSplit ? t.start.split = a.Through : !1  ! ==   e.startSplit  &&  0  ! ==   e.startSplit  ||  (t.start.split = a.None),
    !0   == =  e.endSplit  ||  1   == =  e.endSplit ? t.end.split = a.Through : !1  ! ==   e.endSplit  &&  0  ! ==   e.endSplit  ||  (t.end.split = a.None),
    t.equalSplit = e.equalSplit  ||  i.None,
    t.equalSplitSide = e.ess  ||  o.Both,
    t.start.fixed = !!e.sFd  &&  e.sFd,
    t.end.fixed = !!e.eFd  &&  e.eFd,
    t.start.steel = e.ss,
    t.end.steel = e.es,
    t.alignType = void 0   == =  e.alignType ? p.AlignTypeEnum.center : e.alignType,
    t.reinforced = !!e.reinforced  &&  e.reinforced,
    e.line.name   == =  u.CutLineType.line ? t.line = l.Utils.parseLine(e.line) : e.line.name   == =  u.CutLineType.arc ? t.line = l.Utils.parseArc(e.line) : e.line.name   == =  u.CutLineType.compoundLine ? t.line = u.CutLine.parseCompoundLine(e.line) : e.line.name   == =  u.CutLineType.compoundLineCircle ? t.line = u.CutLine.parseCompoundLineCircle(e.line) : e.line.name   == =  u.CutLineType.simpleLine ? t.line = u.CutLine.parseSimpleLine(e.line) : e.line.name   == =  u.CutLineType.simpleInnerArc ? t.line = u.CutLine.parseSimpleInnerArc(e.line) : e.line.name   == =  u.CutLineType.spinLine ? t.line = u.CutLine.parseSpinLine(e.line) : e.line.name   == =  u.CutLineType.simpleHexagon ? t.line = u.CutLine.parseHalfHexagon(e.line) : e.line.name   == =  u.CutLineType.compoundDoubleOctagon ? t.line = u.CutLine.parseDoubleOctagon(e.line) : e.line.name   == =  u.CutLineType.simpleWave ? t.line = u.CutLine.parseSimpleArc(e.line) : e.line.name   == =  u.CutLineType.compoundLongOctagon ? t.line = u.CutLine.parseLongOctagon(e.line) : e.line.name   == =  u.CutLineType.semiArcPro ? t.line = u.CutLine.parseSemiArcPro(e.line) : e.line.name   == =  u.CutLineType.semiArcPro2 ? t.line = u.CutLine.parseSemiArcPro2(e.line) : e.line.name   == =  u.CutLineType.semiArc ? t.line = u.CutLine.parseSemiArc(e.line) : e.line.name   == =  u.CutLineType.halfWheel ? t.line = u.CutLine.parseHalfWheel(e.line) : e.line.name   == =  u.CutLineType.semiSegmentPro  &&  (t.line = u.CutLine.parseSemiSegmentPro(e.line)),
    t
}
,
Object.defineProperty(f.prototype, "angle", {

    get: function() {

        if (!this.line)
        return 0;
        var e = (this.line instanceof s.default.Line ? this.line : s.default.line(this.line.start, this.line.end)).slope;
        return f.angleToWorld(e)
    },
enumerable: !1,
configurable: !0
}),
f.prototype.rotateTo = function(e, t) {

    if (!this.line)
    return 0;
    if (e = f.angleToScreen(e),
    this.line instanceof s.default.Line) {

        if (e  -=  this.line.slope,
        s.default.Utils.EQ_0(e))
        return 0;
        this.line = s.default.line(this.line.pt.rotate(e, t), this.line.norm.rotate(e))
    } else {

    if (e  -=  s.default.line(this.line.start, this.line.end).slope,
    s.default.Utils.EQ_0(e))
    return 0;
    this.line = this.line.rotate(e, t)
}
return e
}
,
f.prototype.rotate = function(e, t) {

    s.default.Utils.EQ_0(e)  ||  this.line  &&  (this.line instanceof s.default.Line ? this.line = s.default.line(this.line.pt.rotate(e, t), this.line.norm.rotate(e)) : this.line = this.line.rotate(e, t))
}
,
f.angleToWorld = function(e) {

    return e > Math.PI  &&  (e  -=  2 * Math.PI),
    (e = -e) < 0 ? 2 * Math.PI + e : e
}
,
f.angleToScreen = function(e) {

    return e > Math.PI  &&  (e  -=  2 * Math.PI),
    -e
}
,
n = f,
t.SplitterObj = n,
(t = t.LineSide  ||  (t.LineSide = {
}))[t.None = 0] = "None",
t[t.Left = 1] = "Left",
t[t.On = 2] = "On",
t[t.Right = 3] = "Right"
}
