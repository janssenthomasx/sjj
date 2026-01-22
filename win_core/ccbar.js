/**
 * Module: CcBar
 * Original ID: 275
 * Exports: CcBar, LineType
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__assign  ||  function() {

        return (r = Object.assign  ||  function(e) {

            for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var i in t = arguments[n])
            Object.prototype.hasOwnProperty.call(t, i)  &&  (e[i] = t[i]);
            return e
        }
).apply(this, arguments)
}
,
i = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
}
,
a = this  &&  this.__values  ||  function(e) {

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
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.CcBar = t.slideJoinType = t.sizeTypeEnum = t.LineType = t.ccTypeEnum = void 0;
var l,
h,
c,
u = s(n(0)),
p = n(10),
d = n(8),
f = n(13),
g = n(2),
y = n(11),
m = n(1);
function v(e) {

    var t = this;
    this.shapeManager = e,
    this.frames = [],
    this.reflections = [],
    this.option = {

        withHoleSegments: !1,
        cutAngleSort: !1,
        equalSplitGlass: !1,
        sashBarsCutAngleSort: !1
    },
e.shapem.forEach((function(e) {

    e = t.cloneFrame(e),
    e.sashManager.resetOffvec(),
    e.sashManager.allSashes.filter((function(e) {

        return e instanceof m.PushSash  ||  e instanceof m.SlideSash
    }
)).forEach((function(e) {

    (e instanceof m.PushSash ? [e.hardwareManager.handle] : e.locks).forEach((function(e) {

        e.hidden  ||  (e.dimToSash.hidden = !1,
        e.dimToSash.updatePoly(),
        e.lockDimToSash = !e.autoOffset)
    }
))
}
)),
t.frames.push(e)
}
)),
this.slideCCBar = new y.SlideCCBar(this.frames, e.cornerJoiners),
this.foldCCBar = new y.FoldCCBar(this.frames),
this.pushSlideCCBar = new y.PushSlideCCBar(this.frames),
this.frameCCBar = new y.FrameCCBar(this.frames),
m.Area.calcSerial(this.frames, !0),
y.BarUID.Ins.generate(this.frames, this.shapeManager.subFrames),
this.equalSplitGlassOptimizer = new y.EqualSplitGlassOptimizer(this.shapeManager, this),
this.reverseTowardRegions = this.frames.map((function(e) {

    return {

        frameId: e.id,
        region: t.computeReverseTowardRegion(e)
    }
}
))
}
(n = l = t.ccTypeEnum  ||  (t.ccTypeEnum = {
})).frame = "frame",
n.subFrame = "subFrame",
n.mullion = "mullion",
n.steelLiner = "steelLiner",
n.cornerJoiner = "cornerJoiner",
n.connector = "connector",
n.fixedBead = "fixedBead",
n.fixedNetBead = "fixedNetBead",
n.fixedPanelBead = "fixedPanelBead",
n.glass = "glass",
n.fixedGlass = "fixedGlass",
n.panel = "panel",
n.fixedPanel = "fixedPanel",
n.net = "net",
n.fixedNet = "fixedNet",
n.shade = "shade",
n.fixedShade = "fixedShade",
n.sashShade = "sashShade",
n.shadeMullion = "shadeMullion",
n.sashMullion = "sashMullion",
n.sashGlass = "sashGlass",
n.sashPanel = "sashPanel",
n.sashBead = "sashBead",
n.screenMullion = "screenMullion",
n.screenNet = "screenNet",
n.screenBead = "screenBead",
n.panelBead = "panelBead",
n.fixedShadeBead = "fixedShadeBead",
n.decorationBar = "decorationBar",
n.shadeSashMullion = "shadeSashMullion",
n.shadeSashBead = "shadeSashBead",
n.doubleSashMullion = "doubleSashMullion",
n.doubleSashGlass = "doubleSashGlass",
n.doubleSashPanel = "doubleSashPanel",
n.doubleSashBead = "doubleSashBead",
n.doubleScreenMullion = "doubleScreenMullion",
n.doubleScreenNet = "doubleScreenNet",
n.doubleScreenBead = "doubleScreenBead",
n.foldSashMullion = "foldSashMullion",
n.foldSashGlass = "foldSashGlass",
n.foldSashPanel = "foldSashPanel",
n.foldSashBead = "foldSashBead",
n.foldScreenMullion = "foldScreenMullion",
n.foldScreenNet = "foldScreenNet",
n.foldScreenBead = "foldScreenBead",
n.slideSashMullion = "slideSashMullion",
n.slideSashGlass = "slideSashGlass",
n.slideSashPanel = "slideSashPanel",
n.slideSashBead = "slideSashBead",
n.trackBar = "trackBar",
n.turningFrame = "turningFrame",
n.sashTurningFrame = "sashTurningFrame",
n.screenFrame = "screenFrame",
n.sideTrackFixed = "sideTrackFixed",
n.sideTrackThroughFixed = "sideTrackThroughFixed",
n.sideTrackSlide = "sideTrackSlide",
n.sideTrackSlideEmbedded = "sideTrackSlideEmbedded",
n.sideTrackCouple = "sideTrackCouple",
n.sideTrackThroughCouple = "sideTrackThroughCouple",
n.antitheftMullion = "antitheftMullion",
n.frameCornerBrace = "frameCornerBrace",
n.fixedTurningFrameCornerBrace = "fixedTurningFrameCornerBrace",
n.sashCornerBrace = "sashCornerBrace",
n.screenCornerBrace = "screenCornerBrace",
n.sashTurningFrameCornerBrace = "sashTurningFrameCornerBrace",
n.mullionConnector = "mullionConnector",
n.Sash = "Sash",
n.Screen = "Screen",
n.ShadePushSash = "ShadePushSash",
n.GuardSash = "GuardSash",
n.AntiTheft = "AntiTheft",
n.Slide = "Slide",
n.UpTrack = "UpTrack",
n.FixedUpTrack = "FixedUpTrack",
n.DownTrack = "DownTrack",
n.FixedDownTrack = "FixedDownTrack",
n.UpDownTrack = "UpDownTrack",
n.SideTrack = "SideTrack",
n.DoubleSideTrack = "DoubleSideTrack",
n.SlideSashUpBar = "SlideSashUpBar",
n.SlideSashDownBar = "SlideSashDownBar",
n.SlideSashCollisionLeftBar = "SlideSashCollisionLeftBar",
n.SlideSashCollisionRightBar = "SlideSashCollisionRightBar",
n.SlideSashEdgeBar = "SlideSashEdgeBar",
n.SlideSashSingleBar = "SlideSashSingleBar",
n.SlideSashDoubleBar = "SlideSashDoubleBar",
n.SlideSashNoneBar = "SlideSashNoneBar",
n.KfcSashUpBar = "KfcSashUpBar",
n.KfcSashDownBar = "KfcSashDownBar",
n.KfcSashLeftBar = "KfcSashLeftBar",
n.KfcSashRightBar = "KfcSashRightBar",
(n = h = t.LineType  ||  (t.LineType = {
})).Seg = "Seg",
n.Arc = "Arc",
(n = c = t.sizeTypeEnum  ||  (t.sizeTypeEnum = {
}))[n.width = 0] = "width",
n[n.height = 1] = "height",
n[n.any = 2] = "any",
(n = t.slideJoinType  ||  (t.slideJoinType = {
}))[n.none = 0] = "none",
n[n.edge = 1] = "edge",
n[n.collision = 2] = "collision",
n[n.overlap = 3] = "overlap",
v.prototype.freshICcBar = function() {

    var e = this.shapeManager.ccBar;
    return e  &&  (e.reflections = this.reflections,
    e.option = this.option),
    e
}
,
Object.defineProperty(v.prototype, "unit", {

    get: function() {

        return d.DrawParams.Ins.unit
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "defaultGlassSpec", {

    get: function() {

        return d.DrawParams.Ins.glassSpec.clone()
    },
enumerable: !1,
configurable: !0
}),
v.prototype.optimizeEqualSplitGlass = function(e) {

    return this.equalSplitGlassOptimizer.optimize(e)
}
,
v.prototype.resetFrames = function() {

    var e,
    t = this.shapeManager.shapem;
    0  ! ==   t.length  &&  (e = t[0].view,
    t.forEach((function(t) {

        t.updatePoly(),
        t.draw(e)
    }
)),
m.Glass.calcSerial(t))
}
,
v.prototype.markGlassesSpec = function(e) {

    var t = this.shapeManager.shapem[0].view;
    this.shapeManager.shapem.map((function(e) {

        var t = e.mulManager.glasses;
        e = e.sashManager.allSashes.map((function(e) {

            return e.mulManager.glasses
        }
)).flat();
return o(t, e)
}
)).flat().forEach((function(n) {

    var r = e.get(n.serial.text);
    r  &&  (n.spec.text = r,
    n.updatePoly(),
    n.draw(t))
}
))
}
,
v.prototype.getDrawingInfo = function() {

    return new y.DrawingInfo(this.shapeManager, this.frames).frameVariables
}
,
v.prototype.getCcBars = function(e, t) {

    var n = this
    ,
    r = [];
    void 0  ! ==   e  &&  0  ! ==   e.length  ||  r.push.apply(r, o(this.getHoleCCBars(), this.getFrameConnectCCBars(), this.getCoupleBars(), this.getSubFrameCCBars()));
    var i = this.getFrameCCBars(e, t)
    ,
    a = this.getMullionCCBars(e, t);
    return r.push.apply(r, o(i.all, a, this.getFrameGlasses(e, t), this.getFrameBeads(e, t), this.getPushSashBars(e, t), this.getISashBars(e, t), this.getAntitheftBars(e, t))),
    r.push.apply(r, o(this.getSteelLinerCCBars(i.origin, a))),
    this.fetchFrames(e, t).forEach((function(e) {

        r.push.apply(r, o(n.getFrmCornerBraces(l.frameCornerBrace, e.frameManager)))
    }
)),
r.push.apply(r, o(this.getMulConnectors(a))),
this.slideCCBar.parseSlideAux(r),
r.forEach((function(e) {

    return n.convertUnit(e)
}
)),
this.toFixed(r),
this.frameCCBar.addFrameSerial(r),
r
}
,
v.prototype.getMulConnectors = function(e) {

    var t = [];
    return e.forEach((function(e) {

        if ("number"  ==  typeof e.connectCount)
        for (var n = 0; n < e.connectCount; n++)
        t.push({

            shapeId: -1,
            frameId: e.frameId,
            type: l.mullionConnector,
            cc: 1,
            aa: 1,
            sizeType: c.any,
            posType: g.BarPositionType.NoneNone,
            cutAngle: "90-90",
            lineType: h.Seg,
            isReinforced: e.isReinforced
        })
}
)),
t
}
,
v.prototype.getHoleCCBars = function() {

    var e = this
    ,
    t = this.shapeManager.couples.map((function(e) {

        return e.polygon
    }
))
,
n = t.map((function(e) {

    return e.edges
}
)).flat()
,
r = this.frames.map((function(e) {

    return e.polygon
}
)).filter((function(t) {

    return !e.shouldExcludePolygon(t)
}
)).map((function(e) {

    return e.boundary
}
))
,
i = (t = o(r, t).sort((function(e, t) {

    return e.box.center.x - t.box.center.x
}
)).map((function(e) {

    return e.orientation   == =  u.default.ORIENTATION.CCW ? e.polygon.clone().reverse() : e.polygon.clone()
}
)),
new u.default.Polygon);
t.forEach((function(e) {

    return i = u.default.BooleanOperations.unify(i, e)
}
));
t = Array.from(i.edges).map((function(e) {

    return e.shape
}
));
var a = i.box.center;
return t.filter((function(e) {

    return !n.some((function(t) {

        return g.Utils.isSameEdge(e, t)
    }
))
}
)).map((function(e) {

    var t = e instanceof u.default.Segment  &&  g.Utils.isSegVertical(e)
    , n = t ? u.default.line(a, u.default.vector(1, 0)) : u.default.line(a, u.default.vector(0, 1));
    n = e.middle().leftTo(n),
    n = t ? n ? y.Direction.Right : y.Direction.Left : n ? y.Direction.Down : y.Direction.Up;
    return {

        cc: e.length,
        aa: e.length,
        type: "holeAddon",
        position: n
    }
}
))
}
,
v.prototype.getFrameConnectCCBars = function() {

    var e = this.frames.map((function(e) {

        return e.polygon
    }
)).map((function(e) {

    return e.edges.filter((function(e) {

        return e instanceof u.default.Segment
    }
))
}
)).flat()
,
t = [];
e.forEach((function(n, r) {

    var i = e.slice();
    i.splice(r, 1),
    i.forEach((function(e) {

        e = n.intersect(e),
        2   == =  e.length  &&  t.push(u.default.segment(e[0], e[1]))
    }
))
}
));
var n = [];
return t.forEach((function(e) {

    n.some((function(t) {

        return t.middle().equalTo(e.middle())  &&  u.default.Utils.EQ_0(t.length - e.length)
    }
))  ||  n.push(e)
}
)),
n.map((function(e) {

    return {

        cc: e.length,
        aa: e.length,
        type: "frameConnectAddon"
    }
}
))
}
,
v.prototype.getInnerGlassPolyes = function(e, t) {

    var n = this
    ,
    i = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.profileSizeManager.glassGap;
        e.mulManager.glasses.filter((function(e) {

            return e instanceof m.Glass  &&  !e.polygon.isRectangle()
        }
)).forEach((function(o) {

    var a = n.getDetailAreaType(o.type, l.fixedGlass)
    , s = o.polygon.parallelPoly(t, !0)
    , h = s.box;
    i.push(r(r({

        frameId: e.id,
        oriPoly: o.polygon.toJSON(),
        innerPoly: s.toJSON(),
        svg: s.toSvgWithDim(300, o.glassSpec.spec),
        svgRaw: s.toSvgRaw(),
        type: a,
        serial: o.serial.text,
        area: d.UnitConvertion.Ins.area(s.area),
        perimeter: s.perimeter,
        originArea: s.boxArea,
        width: h.xmax - h.xmin,
        height: h.ymax - h.ymin,
        name: o.glassSpec.name,
        spec: o.fixedSpecDesc,
        specs: o.fixedSpecDesc,
        mainSpec: o.glassSpec.spec,
        thickness: o.glassSpec.thickness
    }, o.glassSpec.customAttrs), {

    withTurningFrame: o.withTurningFrame
}))
}
))
}
)),
i
}
,
v.prototype.getSashCcBars = function(e) {

    var t = this;
    if (0   == =  e.length)
    return [];
    var n = [];
    return e.forEach((function(e) {

        var r = d.UnitConvertion.Ins.unitlessLength(e.width)
        , a = d.UnitConvertion.Ins.unitlessLength(e.height)
        , s = t.getSashById(e.id);
        s  &&  (t.adjustSash(s, r, a),
        s instanceof m.Sash ? (n.push.apply(n, o(function(e, n, r) {

            var a = [];
            a.push.apply(a, o(t.getOneSashBars(e, n, r)));
            var s = i(t.getDetailItemType(e.type), 3)
            , h = s[0]
            , c = s[1]
            , u = s[2];
            s = e.topFrame.profileSizeManager;
            return a.push.apply(a, o(t.getSashMullionBars(e, s, h))),
            a.push.apply(a, o(t.getSashGlasses(e, s, c))),
            a.push.apply(a, o(t.getSashBeads(e, s, u))),
            a.push.apply(a, o(t.getFrmCornerBraces(e.type   == =  m.ShapeType.Screen ? l.screenCornerBrace : l.sashCornerBrace, e.frameManager))),
            e.hardwareManager.handle.hidden  ||  ((r = t.getPushHandle(e, n, r)).isashId = e.id,
            a.push(r)),
            a.forEach((function(t) {

                t.sashAssignWay = e.sashAssignWay,
                t.isDoor = e.isDoor,
                t.withTurningFrame = e.withTurningFrame
            }
    )),
    a
}(s, r, a))),
t.collectMulDimReflections(s),
t.collectDimToSashReflections(s)) : ((a = t.getOneISashBars(s, r, a)).forEach((function(e) {

    e.allFixedWidth = 0,
    e.fixedSashesCount = 0,
    (s instanceof m.Slide  ||  s instanceof m.DoubleSash)  &&  (e.allFixedWidth = s.fixedWidth,
    e.fixedSashesCount = s.fixedColumnsCount)
}
)),
n.push.apply(n, o(a))))
}
)),
n.forEach((function(e) {

    return t.convertUnit(e)
}
)),
this.toFixed(n),
this.slideCCBar.parseBead(n),
this.frameCCBar.addFrameSerial(n),
n
}
,
v.prototype.getAntitheftCcBars = function(e) {

    var t = this;
    if (0   == =  e.length)
    return [];
    var n = [];
    return e.forEach((function(e) {

        var r = d.UnitConvertion.Ins.unitlessLength(e.width)
        , a = d.UnitConvertion.Ins.unitlessLength(e.height);
        e = t.getAntitheftById(e.id);
        e  &&  (t.adjustSash(e, r, a),
        n.push.apply(n, o(function(e) {

            var n = [];
            n.push.apply(n, o(t.getOneSashBars(e, r, a)));
            var s = i(t.getDetailItemType(e.type), 3)
            , l = s[0];
            s[1],
            s[2],
            s = e.topFrame.profileSizeManager;
            return n.push.apply(n, o(t.getAntitheftMullionBars(e, s, l))),
            n.forEach((function(t) {

                t.openable = e.openable,
                t.withSash = e.withSash
            }
    )),
    n
}(e))))
}
)),
n.forEach((function(e) {

    return t.convertUnit(e)
}
)),
this.toFixed(n),
this.slideCCBar.parseBead(n),
this.frameCCBar.addFrameSerial(n),
n
}
,
v.prototype.getSlideDockOfSize = function(e) {

    function t(t) {

        var n = e.find((function(e) {

            return e.position   == =  t
        }
));
return n ? n.slidePosition : y.SlidePosition.none
}
return {

    width: [t(y.Direction.Left),
        t(y.Direction.Right)],
    height: [t(y.Direction.Up),
        t(y.Direction.Down)]
}
}
,
v.prototype.getInnerSashCcBars = function(e) {

    var t = this;
    if (0   == =  e.length)
    return [];
    var n = [];
    return e.forEach((function(e) {

        var r = d.UnitConvertion.Ins.unitlessLength(e.width)
        , a = d.UnitConvertion.Ins.unitlessLength(e.height)
        , s = t.getSashById(e.id);
        if (s) {

            if (s instanceof m.Sash)
            throw new Error("sash type not support1");
            if (!s)
            throw new Error("sash type not support2");
            var h = s.sashes;
            e.sashNumber  <=  0  ||  e.sashNumber > h.length  ||  (h = s.sashes.find((function(t) {

                return t.sashNumber   == =  e.sashNumber
            }
    )),
    n.push.apply(n, o(function(e, n, r, a, s) {

        var h = [];
        t.adjustSash(n, a, s);
        var c = t.getOneSashBars(n, a, s, !0)
        , u = t.getSlideDockOfSize(c);
        h.push.apply(h, o(c));
        var p = i(t.getDetailItemType(n.type), 3)
        , d = p[0]
        , f = p[1];
        c = p[2],
        p = n.topFrame.profileSizeManager;
        h.push.apply(h, o(t.getSashMullionBars(n, p, d, !0))),
        f = t.getSashGlasses(n, p, f),
        f.forEach((function(e) {

            return e.slidePosType = u
        }
)),
h.push.apply(h, o(f)),
h.push.apply(h, o(t.getSashBeads(n, p, c))),
h.push.apply(h, o(t.getFrmCornerBraces(n.type   == =  m.ShapeType.Screen ? l.screenCornerBrace : l.sashCornerBrace, n.frameManager))),
n instanceof m.SlideSash  &&  h.push.apply(h, o(t.getSlideLocks(n, a, s))),
n instanceof m.PushSash  &&  !n.hardwareManager.handle.hidden  &&  h.push(t.getPushHandle(n, a, s));
var g = (e instanceof m.DoubleSash ? n : e).sashAssignWay;
return h.map((function(t) {

    return t.isashId = e.id,
    t.sashNumber = r,
    t.sashCount = e.sashCount,
    t.columnCount = e.columnCount,
    t.sashAssignWay = g,
    t.isDoor = e.isDoor,
    n instanceof m.SlideSash  &&  (t.trackNo = n.trackNo,
    t.width = a,
    t.height = s,
    t.isFixed = n.isFixed),
    t
}
)),
t.collectDimToInnerSashReflections(n, e, r),
h
}(s, h, e.sashNumber, r, a))))
}
}
)),
n.forEach((function(e) {

    return t.convertUnit(e)
}
)),
this.toFixed(n),
this.slideCCBar.parseBead(n),
this.frameCCBar.addFrameSerial(n),
n
}
,
v.prototype.getPushHandle = function(e, t, n) {

    var r = e.hardwareManager.handle
    ,
    i = r instanceof m.Handle ? y.EdgeFinder.Instance.findDirection(e.polygon, r.edgeIndex, !0) : void 0;
    return {

        shapeId: -1,
        frameId: e.topFrame.id,
        type: "pushHandleAddon",
        cc: 1,
        aa: 1,
        isScreen: e.type   == =  m.ShapeType.Screen,
        direction: i,
        distanceToSash: r.dimToSash.value,
        width: t,
        height: n
    }
}
,
v.prototype.getSlideLocks = function(e, t, n) {

    var r = [];
    return e.locks.forEach((function(i) {

        i.hidden  ||  r.push({

            shapeId: -1,
            frameId: e.topFrame.id,
            type: "slideLockAddon",
            cc: 1,
            aa: 1,
            isCrescentLock: i.hardwareShape   == =  m.HardwareShape.Lock2,
            isScreen: e.type   == =  m.ShapeType.Screen,
            direction: y.EdgeFinder.Instance.findDirection(e.polygon, i.edgeIndex, !0),
            code: e.attrs.lockCode,
            name: e.attrs.lockName,
            decorationLock: e.attrs.decorationLock  ||  !1,
            distanceToSash: i.dimToSash.value,
            width: t,
            height: n
        })
}
)),
r
}
,
v.prototype.toFixed = function(e, t) {

    void 0   == =  t  &&  (t = 4),
    e.forEach((function(e) {

        e.cc.width ? (e.cc.width = +e.cc.width.toFixed(t),
        e.cc.height = +e.cc.height.toFixed(t)) : e.cc = +e.cc.toFixed(t),
        e.aa.width ? (e.aa.width = +e.aa.width.toFixed(t),
        e.aa.height = +e.aa.height.toFixed(t)) : e.aa = +e.aa.toFixed(t)
    }
))
}
,
v.prototype.getAntitheftById = function(e) {

    var t,
    n,
    r,
    i;
    try {

        for (var o = a(this.frames), s = o.next(); !s.done; s = o.next()) {

            var l = s.value;
            try {

                for (var h = (r = void 0,
                a(l.sashManager.thefts)), c = h.next(); !c.done; c = h.next()) {

                    var u = c.value;
                    if (u.id   == =  e)
                    return u
                }
        } catch (e) {

        r = {

            error: e
        }
} finally {

try {

    c  &&  !c.done  &&  (i = h.return)  &&  i.call(h)
} finally {

if (r)
throw r.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
}
,
v.prototype.getSashById = function(e) {

    var t,
    n,
    r,
    i,
    o,
    s,
    l,
    h,
    c,
    u,
    p,
    d,
    f,
    g,
    y,
    m;
    try {

        for (var v = a(this.frames), w = v.next(); !w.done; w = v.next()) {

            var b = w.value;
            try {

                for (var S = (r = void 0,
                a(b.sashManager.sashes)), _ = S.next(); !_.done; _ = S.next())
                if ((j = _.value).id   == =  e)
                return j
            } catch (e) {

            r = {

                error: e
            }
    } finally {

    try {

        _  &&  !_.done  &&  (i = S.return)  &&  i.call(S)
    } finally {

    if (r)
    throw r.error
}
}
try {

    for (var P = (o = void 0,
    a(b.sashManager.kfcSashes)), x = P.next(); !x.done; x = P.next())
    if ((j = x.value).id   == =  e)
    return j
} catch (e) {

o = {

    error: e
}
} finally {

try {

    x  &&  !x.done  &&  (s = P.return)  &&  s.call(P)
} finally {

if (o)
throw o.error
}
}
try {

    for (var D = (l = void 0,
    a(b.sashManager.shadePushSashes)), T = D.next(); !T.done; T = D.next())
    if ((j = T.value).id   == =  e)
    return j
} catch (e) {

l = {

    error: e
}
} finally {

try {

    T  &&  !T.done  &&  (h = D.return)  &&  h.call(D)
} finally {

if (l)
throw l.error
}
}
try {

    for (var O = (c = void 0,
    a(b.sashManager.doubleSashes)), M = O.next(); !M.done; M = O.next())
    if ((j = M.value).id   == =  e)
    return j
} catch (e) {

c = {

    error: e
}
} finally {

try {

    M  &&  !M.done  &&  (u = O.return)  &&  u.call(O)
} finally {

if (c)
throw c.error
}
}
try {

    for (var E = (p = void 0,
    a(b.sashManager.doubleKfcSashes)), I = E.next(); !I.done; I = E.next())
    if ((j = I.value).id   == =  e)
    return j
} catch (e) {

p = {

    error: e
}
} finally {

try {

    I  &&  !I.done  &&  (d = E.return)  &&  d.call(E)
} finally {

if (p)
throw p.error
}
}
try {

    for (var C = (f = void 0,
    a(b.sashManager.slides)), k = C.next(); !k.done; k = C.next())
    if ((j = k.value).id   == =  e)
    return j
} catch (e) {

f = {

    error: e
}
} finally {

try {

    k  &&  !k.done  &&  (g = C.return)  &&  g.call(C)
} finally {

if (f)
throw f.error
}
}
try {

    for (var j, F = (y = void 0,
    a(b.sashManager.folds)), A = F.next(); !A.done; A = F.next())
    if ((j = A.value).id   == =  e)
    return j
} catch (e) {

y = {

    error: e
}
} finally {

try {

    A  &&  !A.done  &&  (m = F.return)  &&  m.call(F)
} finally {

if (y)
throw y.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    w  &&  !w.done  &&  (n = v.return)  &&  n.call(v)
} finally {

if (t)
throw t.error
}
}
}
,
v.prototype.checkStandardSeg = function(e, t) {

    var n = e.polygon.mulShape;
    if (!(n instanceof u.default.Segment))
    return !1;
    if (e.polygon.epDock.stDock.type  ! ==   g.DockType.None) {

        var r = e.polygon.epDock.stDock.dockBar(t);
        if (r) {

            if (!((i = r.polygon.mulShape)instanceof u.default.Segment))
            return !1;
            if (!g.Utils.isZero(n.tangentInEnd().dot(i.tangentInEnd())))
            return !1
        }
}
if (e.polygon.epDock.etDock.type  ! ==   g.DockType.None) {

    var i;
    t = e.polygon.epDock.etDock.dockBar(t);
    if (t) {

        if (!((i = t.polygon.mulShape)instanceof u.default.Segment))
        return !1;
        if (!g.Utils.isZero(n.tangentInEnd().dot(i.tangentInEnd())))
        return !1
    }
}
return !0
}
,
v.prototype.adjustSash = function(e, t, n) {

    var r,
    i,
    o,
    a,
    s,
    l = e.polygon.edges;
    e.polygon.isRectangle()  &&  (g.Utils.isSegHorizontal(l[0]) ? (r = l[0].length,
    s = l[1].length) : (s = l[0].length,
    r = l[1].length),
    i = t / r,
    o = n / s,
    a = e.polygon.box.center,
    l.forEach((function(e, t) {

        l[t] = e.translate(-a.x, -a.y).transform(u.default.matrix(i, 0, 0, o, 0, 0)).translate(a.x, a.y)
    }
)),
s = e.polygon.cloneWith(l),
e.updatePoly(s),
m.Area.calcSerial(this.frames, !0))
}
,
v.prototype.getMullionCCBars = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = n.truncateBars(e).mullions
        , i = e.profileSizeManager
        , a = e.mulManager.bars
        , s = n.getFrameMullionBarData(a, i, l.mullion, void 0, e);
        r.push.apply(r, o(s)),
        s.forEach((function(e) {

            var t = e.epDock.stDock.type   == =  g.DockType.None ? 2 : 1;
            t  +=  e.epDock.etDock.type   == =  g.DockType.None ? 2 : 1;
            var n = e.epDock.stDock.type   == =  g.DockType.Mullion ? 1 : 0;
            n  +=  e.epDock.etDock.type   == =  g.DockType.Mullion ? 1 : 0,
            delete e.epDock,
            e.connectCount = t,
            e.mulDockCount = n
        }
)),
n.pushSlideCCBar.parseScreenSlide(e, s, a);
i = e.sashManager.glassSashes.shift();
var h = i  &&  !n.partialReverseTowardExists(e.id) ? i.sashAssignWay : e.defaultSashAssignWay;
s.forEach((function(r) {

    var i = a.find((function(e) {

        return e.id   == =  r.shapeId
    }
));
r.belongsToSash = n.belongsToSash(i, e);
var o = t.find((function(e) {

    return e.bar   == =  i
}
));
r.truncate = !!o,
r.truncateEdgeMul = !!o  &&  o.frameDockOnly,
r.hasTruncation = !1,
r.sashAssignWay = h,
n.inReverseTowardRegion(i.polygon.box.center, e.id)  &&  n.reverseToward(r)
}
))
}
)),
r
}
,
v.prototype.getSteelLinerCCBars = function(e, t) {

    return o(e, t).filter((function(e) {

        return e.lineType   == =  h.Seg
    }
)).map((function(e) {

    return e = Object.assign({
    }, e),
e.installPosition = e.type,
e.type = l.steelLiner,
e
}
))
}
,
v.prototype.getSizeType = function(e) {

    var t = c.any;
    e = e.polygon.mulShape;
    return e instanceof u.default.Segment  &&  (g.Utils.isSegHorizontal(e) ? t = c.width : g.Utils.isSegVertical(e)  &&  (t = c.height)),
    t
}
,
v.prototype.dockCount = function(e) {

    var t,
    n,
    r,
    i = o(this.shapeManager.couples, this.frames),
    a = e.polygon.epDock,
    s = 0;
    return a.stDock.type  ! ==   g.DockType.None ? s++ : u.default.Utils.EQ_0(e.stAngle - 90)  &&  (t = e.polygon.stIdx,
    n = e.polygon.edge(t),
    0  <=  i.findIndex((function(t) {

        return t  ! ==   e.topFrame  &&  u.default.Utils.EQ_0(t.polygon.polygon.distanceTo(n.middle())[0])
    }
))  &&  s++),
a.etDock.type  ! ==   g.DockType.None ? s++ : u.default.Utils.EQ_0(e.etAngle - 90)  &&  (a = e.polygon.etIdx,
r = e.polygon.edge(a),
0  <=  i.findIndex((function(t) {

    return t  ! ==   e.topFrame  &&  u.default.Utils.EQ_0(t.polygon.polygon.distanceTo(r.middle())[0])
}
))  &&  s++),
s
}
,
v.prototype.belongsToCj = function(e) {

    return this.shapeManager.couples.filter((function(e) {

        return e instanceof m.CornerJoiner  &&  e.type   == =  m.ShapeType.CornerJoiner
    }
)).find((function(t) {

    return g.Utils.polyCoincide(t.polygon, e.polygon)
}
))
}
,
v.prototype.belongsToSash = function(e, t) {

    var n = o(t.sashManager.sashes, t.sashManager.doubleSashes).find((function(t) {

        return y.EdgeFinder.Instance.isPolygonConnected(e.polygon, t.polygon)
    }
));
if (n)
return t = y.EdgeFinder.Instance.connectedEdgeIndex(n.polygon, e.polygon),
t = y.EdgeFinder.Instance.findDirection(n.polygon, t),
t   == =  y.Direction.Up ? t = y.Direction.Down : t   == =  y.Direction.Down  &&  (t = y.Direction.Up),
t
}
,
v.prototype.belongsToFixedSlideSash = function(e, t) {

    return t.sashManager.slides.map((function(e) {

        return e.sashes.filter((function(e) {

            return e.isFixed
        }
))
}
)).flat().some((function(t) {

    return y.EdgeFinder.Instance.isPolygonConnected(e.polygon, t.polygon)
}
))
}
,
v.prototype.fixLength = function(e, t, n) {

    var r,
    i;
    e.cc = m.Bar.getLongestLength(t.polygon),
    t.polygon.epDock.stDock.type  ! ==   g.DockType.None  &&  !(r = t.polygon.epDock.stDock.dockBar(n))  ||  t.polygon.epDock.etDock.type  ! ==   g.DockType.None  &&  !(i = t.polygon.epDock.etDock.dockBar(n))  ||  (e.cc = this.adjustInsertLength(n.profileSizeManager.millingFrame, t.polygon, r, i),
    r  &&  (e.cc  +=  t.polygon.epDock.stDock.type   == =  g.DockType.Frame ? r.width : r.width / 2),
    i  &&  (e.cc  +=  t.polygon.epDock.etDock.type   == =  g.DockType.Frame ? i.width : i.width / 2))
}
,
v.prototype.getFrameCCBars = function(e, t) {

    var n = this
    ,
    r = []
    ,
    i = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        if (!n.shouldExcludePolygon(e.polygon)) {

            if (e.polygon.circlePolygon()) {

                var t = n.getCircleFrameData(e);
                return r.push.apply(r, o(t)),
                void i.push.apply(i, o(t))
            }
        var a, s = 0 < e.sashManager.truncateSashes.length;
        t = n.getCommonFrameData(e);
        s ? (a = n.getTruncateFrameData(e),
        r.push.apply(r, o(a))) : r.push.apply(r, o(t)),
        t.forEach((function(e) {

            e.hasTruncation = void 0  ! ==   a  &&  0 < a.length  &&  1 < a.filter((function(t) {

                return t.shapeId   == =  e.shapeId
            }
    )).length
}
)),
i.push.apply(i, o(t))
}
}
)),
{

    all: r,
    origin: i
}
}
,
v.prototype.fetchFrames = function(e, t) {

    var n = this.frames;
    return e  &&  0 < e.length  &&  (n = n.filter((function(t) {

        return e.some((function(e) {

            return e   == =  t.uid
        }
))
}
))),
t  &&  0 < t.length ? n.filter((function(e) {

    return !t.some((function(t) {

        return t   == =  e.uid
    }
))
}
)) : n
}
,
v.prototype.getCircleFrameData = function(e) {

    var t = e.frameManager.bars[0]
    ,
    n = t.polygon.mulShape
    ,
    r = n.middle();
    return n.split(r).map((function(n, r) {

        return {

            shapeId: t.id,
            frameId: e.id,
            type: l.frame,
            cc: n.length,
            aa: n.length,
            posType: g.BarPositionType.NoneNone,
            position: 0   == =  r ? y.Direction.Up : y.Direction.Down,
            sizeType: c.any,
            belongsToCJ: !1,
            cutAngle: "90-90",
            dockCount: 0,
            lineType: h.Arc
        }
}
))
}
,
v.prototype.getFrmCornerBraces = function(e, t) {

    var n = []
    ,
    r = {

        shapeId: -1,
        frameId: t.host.topFrame.id,
        type: e,
        cc: 1,
        aa: 1,
        sizeType: c.any,
        posType: g.BarPositionType.NoneNone,
        cutAngle: "90-90",
        lineType: h.Seg
    };
return t.bars.forEach((function(e) {

    u.default.Utils.EQ_0(e.stAngle - 45) ? n.push(Object.assign({

        braceType: "斜"
    }, r)) : u.default.Utils.EQ_0(e.stAngle - 90)  &&  n.push(Object.assign({

    braceType: "横竖"
}, r))
}
)),
t.ejw.forEach((function(e) {

    e   == =  g.EdgeJointWay.Separated  &&  n.push(Object.assign({

        braceType: "空"
    }, r))
}
)),
n
}
,
v.prototype.getTFCornerBraces = function(e, t) {

    for (var n = [], r = 0; r < 4; r++)
    n.push({

        shapeId: -1,
        frameId: t,
        type: e,
        cc: 1,
        aa: 1,
        sizeType: c.any,
        posType: g.BarPositionType.NoneNone,
        cutAngle: "90-90",
        lineType: h.Seg
    });
return n
}
,
v.prototype.cutAngleTowards = function(e) {

    var t = e.polygon.edges
    ,
    n = t.length
    ,
    r = e.polygon.orientation
    ,
    i = (e = e.frameManager.bars,
    []);
    return t.forEach((function(e, o) {

        o = t[(o - 1 + n) % n];
        (o = new m.WinPolygon([o, e, u.default.segment(e.end, o.start)]).orientation)  ! ==   u.default.ORIENTATION.NOT_ORIENTABLE  &&  o  ! ==   r  &&  i.push(e.start)
    }
)),
e.map((function(e, t) {

    var n = e.polygon.mulShape
    , r = -1  ! ==   i.findIndex((function(e) {

        return e.equalTo(n.start)
    }
))
, o = -1  ! ==   i.findIndex((function(e) {

    return e.equalTo(n.end)
}
));
return {

    id: e.id,
    st: r,
    et: o
}
}
))
}
,
v.prototype.partialReverseTowardExists = function(e) {

    return void 0  ! ==   this.reverseTowardRegions.find((function(t) {

        return t.frameId   == =  e
    }
)).region
}
,
v.prototype.inReverseTowardRegion = function(e, t) {

    var n = this.reverseTowardRegions.find((function(e) {

        return e.frameId   == =  t
    }
));
if (void 0   == =  n.region)
return !1;
var r = n.region.baseLine
,
i = u.default.line(e, r.norm.rotate90CW()).intersect(r)[0].distanceTo(n.region.from)[0];
return -1  ! ==   n.region.validRanges.findIndex((function(e) {

    return e.from  <=  i  &&  i  <=  e.to
}
))
}
,
v.prototype.reverseToward = function(e) {

    e.sashAssignWay  &&  (-1  ! ==   e.sashAssignWay.indexOf("I") ? e.sashAssignWay = e.sashAssignWay.replace("I", "O") : -1  ! ==   e.sashAssignWay.indexOf("O")  &&  (e.sashAssignWay = e.sashAssignWay.replace("O", "I")))
}
,
v.prototype.getCommonFrameData = function(e) {

    var t = this
    ,
    n = []
    ,
    r = this.cutAngleTowards(e);
    return e.frameManager.bars.forEach((function(i, o) {

        o = r[o],
        o = t.getCommonFrameBarData(i, e, o),
        t.inReverseTowardRegion(i.polygon.box.center, e.id)  &&  t.reverseToward(o),
        n.push(o)
    }
)),
e.polygon.fixFrameCCBars(n),
this.pushSlideCCBar.parseScreenSlide(e, n, e.frameManager.bars),
n
}
,
v.prototype.getCommonFrameBarData = function(e, t, n) {

    var r,
    i,
    o,
    a,
    s,
    h,
    c,
    p = this,
    d = e.polygon,
    f = d.mulShape,
    v = e.polygon.edges,
    w = this.getSizeType(e),
    b = this.getPosition(u.default.segment(f.start, f.end), t.polygon.box),
    S = this.belongsToCj(e),
    _ = S  &&  S.attrs ? S.attrs.code : void 0,
    P = this.fillLineType(f),
    x = this.belongsToSash(e, t),
    D = this.belongsToFixedSlideSash(e, t),
    T = this.isDoubleSideFrame(e, t),
    O = t.sashManager.glassSashes.shift(),
    M = O  &&  !this.partialReverseTowardExists(t.id) ? O.sashAssignWay : t.defaultSashAssignWay,
    E = !!O  &&  O.isDoor,
    I = f.length,
    C = new y.DockParam,
    k = v.find((function(e) {

        return f.contains(e.middle())
    }
));
k  &&  k instanceof u.default.Segment  &&  (h = k.tangentInStart(),
O = f.tangentInStart(),
k = u.default.Utils.EQ_0(h.dot(O) - 1) ? k : k.reverse(),
-1   == =  (C = this.getDimParam1(e.epDock, k, t)).a  &&  -1   == =  C.b  ||  (c = t.profileSizeManager,
I = this.getAdjustedLength(k.length, e.epDock, c.frame, c.frameMullion, C, t))),
f instanceof u.default.Segment  &&  t instanceof m.ThreedArcFrame  &&  (c = t.shortArcDim ? t.depthStruct.frame : 0,
I = this.fixDepthPosition(f, t.arcInTopView.r.valueOf(), I, c)),
this.option.cutAngleSort  &&  t.polygon.orientation   == =  u.default.ORIENTATION.CCW  ||  !this.option.cutAngleSort  &&  t.polygon.orientation   == =  u.default.ORIENTATION.CW ? (r = e.stAngle,
i = e.etAngle,
o = n.st,
a = n.et,
s = e.epDock.stDock.type   == =  g.DockType.Mullion,
j = e.epDock.etDock.type   == =  g.DockType.Mullion) : (this.option.cutAngleSort  &&  t.polygon.orientation  ! ==   u.default.ORIENTATION.CCW  ||  !this.option.cutAngleSort  &&  t.polygon.orientation  ! ==   u.default.ORIENTATION.CW)  &&  (r = e.etAngle,
i = e.stAngle,
o = n.et,
a = n.st,
s = e.epDock.etDock.type   == =  g.DockType.Mullion,
j = e.epDock.stDock.type   == =  g.DockType.Mullion);
var j = {

    serial: e.serial,
    shapeId: e.id,
    frameId: t.id,
    type: this.slideCCBar.isSlideProfile(e.type) ? e.type : l.frame,
    cc: I,
    aa: m.Bar.getLongestLength(d),
    posType: e.epDock.posType(e.topFrame),
    position: b,
    sizeType: w,
    belongsToCJ: !!S,
    cjCode: _  ||  "",
    cutAngle: e.cutAngle,
    dockCount: this.dockCount(e),
    lineType: P,
    truncate: !1,
    belongsToSash: x,
    belongsToFixedSlideSash: D,
    isDoubleSideFrame: T,
    epDock: e.epDock,
    separatedJointsCount: this.separatedJointsCount(e, t),
    stAngle: r,
    stAngleOppositeToward: o,
    etAngle: i,
    etAngleOppositeToward: a,
    sashAssignWay: M,
    isDoor: E,
    splitAtStart: s,
    splitAtEnd: j
};
if (-1  ! ==   C.a  &&  (j.a = C.a),
-1  ! ==   C.b  &&  (j.b = C.b),
!this.checkStandardSeg(e, t)  ||  !this.checkConvex(e, t)) {

    if (4  ! ==   v.length)
    return;
    this.fixLength(j, e, t)
}
return this.option.withHoleSegments  &&  (e = this.barSegments(e, t),
t.polygon.orientation   == =  u.default.ORIENTATION.CW  &&  e.forEach((function(e) {

    p.reverseSegments(e.segments),
    e.dockBars.reverse()
}
)),
j.segments = e),
j
}
,
v.prototype.isDoubleSideFrame = function(e, t) {

    var n = 0 < this.frames.map((function(e) {

        return o(e.sashManager.slides, e.sashManager.folds)
    }
)).flat().length;
if (this.frames.length < 2  ||  n)
return !1;
var r = this.frames.filter((function(e) {

    return e  ! ==   t
}
)).map((function(e) {

    return o(e.sashManager.sashes, e.sashManager.doubleSashes, e.mulManager.glasses)
}
)).flat();
return 0 < e.polygon.edges.filter((function(e) {

    return e instanceof u.default.Segment  &&  r.some((function(t) {

        return g.Utils.polyConcideSeg(t.polygon, e)
    }
))
}
)).length
}
,
v.prototype.barSegments = function(e, t) {

    var n,
    r = this,
    i = e.sideEdgesWithDirection.map((function(n) {

        var i = r.dockMuls(e, n.edge, t);
        return {

            side: n.direction,
            segments: r.barSegmentsOnSide(e, n.edge, i, t),
            dockBars: r.dockBarsOnSide(e, i, t)
        }
}
));
return [m.ShapeType.Frame,
    m.ShapeType.Sash].some((function(t) {

    return t   == =  e.where
}
)) ? (n = i.find((function(e) {

    return e.segments.some((function(e) {

        return e.dock.dockType
    }
))
}
))) ? [n] : [] : i
}
,
v.prototype.reverseSegments = function(e) {

    e.forEach((function(e) {

        var t = e.startProfileSize;
        e.startProfileSize = e.endProfileSize,
        e.endProfileSize = t,
        t = e.startProfileType,
        e.startProfileType = e.endProfileType,
        e.endProfileType = t
    }
)),
e.reverse()
}
,
v.prototype.dockMuls = function(e, t, n) {

    var r = e.polygon.mulShape
    ,
    i = u.default.line(r.start, r.end);
    n = n.mulManager.bars.filter((function(t) {

        return t  ! ==   e
    }
)).filter((function(e) {

    return e.polygon.mulShape instanceof u.default.Segment
}
)).filter((function(e) {

    return g.Utils.polyConcideSeg(e.polygon, t)
}
));
return n.sort((function(e, t) {

    return e = e.polygon.mulShape.middle().projectionOn(i),
    t = t.polygon.mulShape.middle().projectionOn(i),
    r.start.distanceTo(e)[0] - r.start.distanceTo(t)[0]
}
)),
n
}
,
v.prototype.dockBarsOnSide = function(e, t, n) {

    return e.polygon.mulShape,
    t.map((function(e) {

        return {

            reinforcedMullion: e.where   == =  m.ShapeType.FrameMullion  &&  n instanceof m.Frame  &&  n.mulManager.splitter.lines[e.polyId.idx].reinforced
        }
}
))
}
,
v.prototype.distinctSashesByPolyId = function(e) {

    var t = []
    ,
    n = [];
    return e.forEach((function(e) {

        t.some((function(t) {

            return e.polyId.equalTo(t)
        }
))  ||  (t.push(e.polyId),
n.push(e))
}
)),
n
}
,
v.prototype.barSegmentsOnSide = function(e, t, n, r) {

    var i = e.polygon.mulShape
    ,
    a = e.polygon.epDock
    ,
    s = r.polygon.edges.length;
    e.where   == =  m.ShapeType.Frame  &&  (y = (f = function(e) {

        var t = e.dockBar(r);
        return e.type   == =  g.DockType.Frame ? t.width : e.type   == =  g.DockType.Mullion ? t.width / 2 : 0
    }
)(a.stDock),
d = f(a.etDock),
i = u.default.segment(i.start.translate(i.tangentInStart().multiply(y)), i.end.translate(i.tangentInEnd().multiply(d))));
var h = u.default.line(i.start, i.end)
,
c = n.map((function(e) {

    return e.polygon.mulShape.middle().projectionOn(h)
}
))
,
p = [];
c.sort((function(e, t) {

    return t = i.start.distanceTo(e)[0] - i.start.distanceTo(t)[0],
    p.push(t),
    t
}
));
var d,
f = 0,
y = 0;
e.where   == =  m.ShapeType.Frame  &&  (d = function(e) {

    return e.type  ! ==   g.DockType.Frame  &&  e.type  ! ==   g.DockType.Mullion
}
,
v = (e.polyId.idx - 1 + s) % s,
f = d(a.stDock) ? r.frameManager.getEdgeWidth(v) : 0,
v = (e.polyId.idx + 1) % s,
y = d(a.etDock) ? r.frameManager.getEdgeWidth(v) : 0),
n.sort((function() {

    return p.shift()
}
));
var v = n.map((function(e) {

    return e.width / 2
}
))
,
w = o([f], v, [y])
,
b = (y = a.stDock.type   == =  g.DockType.Mullion ? l.mullion : l.frame,
a = a.etDock.type   == =  g.DockType.Mullion ? l.mullion : l.frame,
o([y], n.map((function() {

    return l.mullion
}
)), [a]))
,
S = (n = r.mulManager.glasses.filter((function(e) {

    return e instanceof m.Glass
}
)),
a = r instanceof m.Frame ? this.distinctSashesByPolyId(o(r.sashManager.sashes, r.sashManager.doubleSashes)) : [],
o(n, a).filter((function(e) {

    return g.Utils.polyConcideSeg(e.polygon, t)
}
)));
S.sort((function(e, t) {

    return e = e.polygon.box.center,
    t = t.polygon.box.center,
    e = e.projectionOn(h),
    t = t.projectionOn(h),
    i.start.distanceTo(e)[0] - i.start.distanceTo(t)[0]
}
));
var _ = [];
return c.unshift(i.start),
c.push(i.end),
c.forEach((function(e, t) {

    t  ! ==   c.length - 1  &&  (t = c[t + 1],
    _.push(t.distanceTo(e)[0]))
}
)),
_.map((function(e, t) {

    var n = S[t];
    return {

        length: e,
        dock: {

            dockType: n ? n.type : void 0,
            sashAssignWay: n  &&  n instanceof m.PushSash ? n.sashAssignWay : void 0
        },
    startProfileSize: w[t],
    endProfileSize: w[t + 1],
    startProfileType: b[t],
    endProfileType: b[t + 1]
}
}
))
}
,
v.prototype.computeReverseTowardRegion = function(e) {

    var t = []
    ,
    n = []
    ,
    r = [];
    if (e.sashManager.sashes.forEach((function(i) {

        var o;
        i.openToward  ! ==   e.openToward  &&  (o = !1,
        i.polygon.edDock.docks.forEach((function(r) {

            var i = r.dockBar(e);
            !i  ||  t.some((function(e) {

                return e   == =  i
            }
    ))  ||  i.where  ! ==   m.ShapeType.FrameMullion  ||  (r = e.mulManager.splitter.lines[i.polyId.idx]).line instanceof u.default.Line  &&  r.start.split  &&  r.end.split  &&  (o = !0,
    n.push(r.line),
    t.push(i))
}
)),
o  &&  r.push(i))
}
)),
0  ! ==   n.length) {

    var i = u.default.line(u.default.point(), n[0].norm.rotate90CW())
    ,
    o = e.polygon.box.low.projectionOn(i)
    ,
    a = e.polygon.box.high.projectionOn(i).distanceTo(o)[0]
    ,
    s = n.map((function(e) {

        return e.intersect(i)[0].distanceTo(o)[0]
    }
)).sort((function(e, t) {

    return e - t
}
))
,
l = [];
l.push({

    from: 0,
    to: s[0]
}),
s.forEach((function(e, t) {

    t = t   == =  s.length - 1 ? a : s[t + 1],
    l.push({

        from: e,
        to: t
    })
}
));
var h = r.map((function(e) {

    return e.polygon.box.center.projectionOn(i).distanceTo(o)[0]
}
))
,
c = l.filter((function(e) {

    return h.some((function(t) {

        return e.from < t  &&  t < e.to
    }
))
}
));
return {

    from: o,
    baseLine: i,
    validRanges: c
}
}
}
,
v.prototype.splitMuls = function(e) {

    var t = [];
    return e.sashManager.sashes.forEach((function(n) {

        n.openToward  ! ==   e.openToward  &&  n.polygon.edDock.docks.forEach((function(r) {

            var i = r.dockBar(e);
            !i  ||  i.where  ! ==   m.ShapeType.FrameMullion  ||  (r = e.mulManager.splitter.lines[i.polyId.idx]).line instanceof u.default.Line  &&  r.start.split  &&  r.end.split  &&  t.push({

                bar: i,
                sash: n
            })
    }
))
}
)),
t
}
,
v.prototype.truncateBars = function(e) {

    var t = []
    ,
    n = [];
    return e.sashManager.truncateSashes.forEach((function(r) {

        r.polygon.edDock.docks.forEach((function(i) {

            var o = i.dockBar(e);
            o.where   == =  m.ShapeType.FrameMullion ? ((i = o.polygon.mulShape)instanceof u.default.Segment  ||  i instanceof u.default.Arc)  &&  (n.some((function(e) {

                return e.bar   == =  o
            }
    ))  ||  (i = o.epDock.stDock.type   == =  g.DockType.Frame  &&  o.epDock.etDock.type   == =  g.DockType.Frame,
    n.push({

        bar: o,
        sashPosition: r.polygon.box.center,
        frameDockOnly: i
    }))) : o.where   == =  m.ShapeType.Frame  &&  (t.some((function(e) {

    return e   == =  o
}
))  ||  t.push(o))
}
))
}
)),
{

    mullions: n,
    frames: t
}
}
,
v.prototype.getTruncateFrameData = function(e) {

    var t = this
    ,
    n = []
    ,
    r = this.truncateBars(e)
    ,
    i = this.cutAngleTowards(e);
    return e.frameManager.bars.forEach((function(o, a) {

        a = i[a];
        var s = o.polygon
        , l = s.mulShape
        , h = t.getCommonFrameBarData(o, e, a)
        , c = r.mullions.filter((function(e) {

            return !!e.frameDockOnly  &&  e.bar.endpointEdges.filter((function(e) {

                return e instanceof u.default.Segment
            }
    )).some((function(e) {

        return g.Utils.polyConcideSeg(s, e)
    }
))
}
));
if (0 < c.length) {

    var p = c.map((function(e) {

        return e.sashPosition
    }
));
c.sort((function(e, t) {

    return e = e.bar.polygon.mulShape,
    e = u.default.line(e.start, e.end).intersect(l).pop(),
    t = t.bar.polygon.mulShape,
    t = u.default.line(t.start, t.end).intersect(l).pop(),
    l.start.distanceTo(e)[0] - l.start.distanceTo(t)[0]
}
));
for (var d = l.start, f = 0; f  <=  c.length; f++)
!function(t) {

    var r = u.default.point();
    r = t < c.length ? (f = c[t].bar.polygon.mulShape,
    u.default.line(f.start, f.end).intersect(l).pop()) : l.end;
    var i = Object.assign({
    }, h)
, a = u.default.segment(d, r);
i.cc = a.length,
i.aa = a.length;
var s = 0   == =  t ? o.polygon.epDock.stDock : g.Dock.None()
, f = t   == =  c.length ? o.polygon.epDock.etDock : g.Dock.None();
i.posType = new g.EndpointDock(s, f).posType(e),
f = 0   == =  t ? o.stAngle : "90",
t = t   == =  c.length ? o.etAngle : "90",
i.cutAngle = [f, t].sort().join("-"),
i.dockCount = 0,
t = p.some((function(e) {

    return e.projectionOn(u.default.line(l.start, l.end)).on(a)
}
)),
i.truncate = t,
n.push(i),
d = r
}(f)
} else
r.frames.some((function(e) {

    return e   == =  o
}
))  &&  (h.truncate = !0),
n.push(h)
}
)),
n
}
,
v.prototype.checkConvex = function(e, t) {

    if (e.parent  &&  e.parent.polygon.isRectangle())
    return !0;
    var n = t.polygon;
    if (n.isRectangle())
    return !0;
    var r = e.polygon.mulShape;
    if (!(r instanceof u.default.Segment))
    return !1;
    var i = t.polygon.edges;
    t = g.Utils.getPrevIdx(e.polyId.idx, i.length),
    e = g.Utils.getNextIdx(e.polyId.idx, i.length),
    t = i[t],
    e = i[e];
    if (void 0   == =  t  ||  void 0   == =  e)
    throw new Error("no edge");
    return t = u.default.vector(t.start, t.end).cross(u.default.vector(r.start, r.end)),
    e = u.default.vector(r.start, r.end).cross(u.default.vector(e.start, e.end)),
    n.orientation   == =  u.default.ORIENTATION.CCW ? u.default.Utils.GE(t, 0)  &&  u.default.Utils.GE(e, 0) : u.default.Utils.LT(t, 0)  &&  u.default.Utils.LT(e, 0)
}
,
v.prototype.separatedJointsCount = function(e, t) {

    var n = t.frameManager.ejw
    ,
    r = n[e.polyId.idx]   == =  g.EdgeJointWay.Separated;
    t = t.polygon.edges.length;
    return (r ? 1 : 0) + (n[(e.polyId.idx + 1) % t]   == =  g.EdgeJointWay.Separated ? 1 : 0)
}
,
v.prototype.getPosition = function(e, t) {

    var n,
    r;
    return g.Utils.isSegVertical(e) ? g.Utils.isZero(e.start.x - t.xmin) ? r = y.Direction.Left : g.Utils.isZero(e.start.x - t.xmax)  &&  (r = y.Direction.Right) : g.Utils.isSegHorizontal(e) ? g.Utils.isZero(e.start.y - t.ymin) ? r = y.Direction.Up : g.Utils.isZero(e.start.y - t.ymax)  &&  (r = y.Direction.Down) : (t = (n = e instanceof u.default.Segment  &&  g.Utils.isSegVertical(e)) ? u.default.line(t.center, u.default.vector(1, 0)) : u.default.line(t.center, u.default.vector(0, 1)),
    t = e.middle().leftTo(t),
    r = n ? t ? y.Direction.Right : y.Direction.Left : t ? y.Direction.Down : y.Direction.Up),
    r
}
,
v.prototype.shouldExcludePolygon = function(e) {

    return e instanceof m.Ear2Polygon  ||  e instanceof m.PointedEarPolygon  ||  e instanceof m.Kfc3Polygon
}
,
v.prototype.getCoupleBars = function() {

    var e = this
    ,
    t = [];
    return this.shapeManager.couples.forEach((function(n) {

        var r, i, o, a;
        n instanceof m.WallCornerJoiner  ||  n instanceof m.PanoramicCornerJoiner  ||  (r = n.polygon.mulShape,
        i = e.getSizeType(n),
        o = e.fillLineType(r),
        a = n.cutAngle,
        a = {

            type: n.type,
            cc: r.length,
            aa: r.length,
            posType: g.BarPositionType.NoneNone,
            sizeType: i,
            lineType: o,
            cutAngle: a,
            attrs: n.attrs,
            profileSize: n.profileSize,
            screwTimes: n.screwTimes
        },
    t.push(a),
    n instanceof m.CornerJoiner  &&  (a.angle = n.skewAngle))
}
)),
t
}
,
v.prototype.getSubFrameCCBars = function() {

    var e = this;
    return this.shapeManager.subFrames.map((function(t) {

        return t.parts.map((function(t) {

            return t.bars.map((function(n) {

                return i = (r = n).polygon.mulShape,
                o = e.getPosition(i, t.polygon.box),
                a = e.getSizeType(r),
                s = e.fillLineType(i),
                h = r.epDock.posType(void 0),
                n = 0,
                r.epDock.stDock.type  ! ==   g.DockType.None  &&  n++,
                r.epDock.etDock.type  ! ==   g.DockType.None  &&  n++,
                {

                    serial: r.serial,
                    cc: i.length,
                    aa: m.Bar.getLongestLength(r.polygon),
                    type: l.subFrame,
                    cutAngle: r.cutAngle,
                    posType: h,
                    sizeType: a,
                    lineType: s,
                    position: o,
                    dockCount: n
                };
            var r, i, o, a, s, h
        }
))
}
))
}
)).flat().flat()
}
,
v.prototype.getPushSashBars = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.profileSizeManager
        , i = t.frame
        , a = t.frameMullion
        , s = []
        , h = [];
        e = o(e.sashManager.sashes, e.sashManager.shadePushSashes, e.sashManager.kfcSashes);
        e.sort((function(e, t) {

            return e.type   == =  m.ShapeType.Sash ? -1 : 0
        }
)),
e.forEach((function(e) {

    var t, c, p;
    e.polygon.isRectangle()  &&  (p = n.getStandardBarData(e.frameManager.bars.filter((function(e) {

        return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
    }
)), i, a, e.type, e.polygon.box, e.topFrame, !1),
t = e.mulManager.glasses.find((function(e) {

    return e.serial.text
}
)),
p.forEach((function(r) {

    r.id = e.id,
    r.sashAssignWay = e.sashAssignWay,
    r.isDoor = e.isDoor,
    r.isSlide = e.slide  ! ==   f.OpenDirection.None,
    r.serial = t ? t.serial.text : void 0,
    r.distanceToSash = e.hardwareManager.handle.dimToSash.value,
    r.lockPosition = n.lockPosition(e),
    r.withTurningFrame = e.withTurningFrame,
    r.multiLockPoints = e.hardwareManager.multiLockPoints,
    r.hingeCount = e.hardwareManager.hingeCount,
    r.openDegree = e.openDegree
}
)),
r.push.apply(r, o(p)),
s.every((function(t) {

    return !t.equalTo(e.polyId)
}
))  &&  e.withTurningFrame  &&  (s.push(e.polyId),
c = p.map((function(e) {

    return e = Object.assign({
    }, e),
e.type = l.sashTurningFrame,
e
}
)),
r.push.apply(r, o(c)),
r.push.apply(r, o(n.getTFCornerBraces(l.sashTurningFrameCornerBrace, e.topFrame.id)))),
h.every((function(t) {

    return !t.equalTo(e.polyId)
}
))  &&  e.type   == =  m.ShapeType.Screen  &&  (h.push(e.polyId),
p = p.map((function(e) {

    return e = Object.assign({
    }, e),
e.type = l.screenFrame,
e
}
)),
r.push.apply(r, o(p))))
}
))
}
)),
r
}
,
v.prototype.lockPosition = function(e) {

    var t = e.hardwareManager.handleEdge;
    if (t  &&  t instanceof u.default.Segment  &&  !e.hardwareManager.handle.hidden)
    return this.getPosition(t, e.polygon.box)
}
,
v.prototype.getAntitheftBars = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.profileSizeManager
        , i = t.frame
        , a = t.frameMullion;
        e.sashManager.thefts.forEach((function(e) {

            var t = n.getStandardBarData(e.frameManager.bars.filter((function(e) {

                return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
            }
    )), i, a, e.type, e.polygon.box, e.topFrame, !1);
    t.forEach((function(t) {

        t.id = e.id,
        t.openable = e.openable,
        t.withSash = e.withSash
    }
)),
r.push.apply(r, o(t))
}
))
}
)),
r
}
,
v.prototype.getOneSashBars = function(e, t, n, r) {

    var i = this;
    void 0   == =  r  &&  (r = !1);
    var o = e.topFrame.profileSizeManager
    ,
    a = o.frame
    ,
    s = (o = o.frameMullion,
    []);
    if (!e.polygon.isRectangle())
    return [];
    var l = e.frameManager.bars.filter((function(e) {

        return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
    }
));
return this.getStandardBarData(l, a, o, e.type, e.polygon.box, e, !1, r).forEach((function(r, o) {

    if (r.id = e.id,
    r.isashId = e.id,
    r.sizeType   == =  c.width)
    r.cc = t,
    r.aa = t;
    else {

        if (r.sizeType  ! ==   c.height)
        return;
        r.cc = n,
        r.aa = n
    }
var a, h = l[o];
i.option.withHoleSegments  &&  e instanceof m.Sash  &&  (a = i.barSegments(h, e),
e.polygon.orientation   == =  u.default.ORIENTATION.CW  &&  a.forEach((function(e) {

    i.reverseSegments(e.segments),
    e.dockBars.reverse()
}
)),
r.segments = a),
e instanceof m.PushSash  &&  (a = o = void 0,
i.option.sashBarsCutAngleSort  &&  h.polygon.orientation   == =  u.default.ORIENTATION.CCW  ||  !i.option.sashBarsCutAngleSort  &&  h.polygon.orientation   == =  u.default.ORIENTATION.CW ? (o = h.stAngle,
a = h.etAngle) : (i.option.sashBarsCutAngleSort  &&  h.polygon.orientation  ! ==   u.default.ORIENTATION.CCW  ||  !i.option.sashBarsCutAngleSort  &&  h.polygon.orientation  ! ==   u.default.ORIENTATION.CW)  &&  (o = h.etAngle,
a = h.stAngle),
r.stAngle = o,
r.etAngle = a),
s.push(r)
}
)),
e instanceof m.SlideSash  &&  this.slideCCBar.addSlideInfo(s, e),
s
}
,
v.prototype.getOneISashBars = function(e, t, n) {

    var r,
    i,
    o,
    a,
    s,
    l,
    h = this,
    p = e.topFrame.profileSizeManager,
    d = p.frame,
    f = p.frameMullion,
    y = [];
    return e.sashes.forEach((function(r) {

        var i, o;
        r.polygon.isRectangle()  &&  (i = h.getStandardBarData(r.frameManager.bars.filter((function(e) {

            return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
        }
)), d, f, r.type, r.polygon.box, r, !1),
o = r instanceof m.PushSash ? r.hardwareManager.handle.dimToSash.value : 0,
i.forEach((function(i) {

    if (i.id = e.id,
    i.sashNumber = r.sashNumber,
    i.sashCount = e.sashCount,
    i.columnCount = e.columnCount,
    i.expandHorizontally = e.expandHorizontally,
    i.barOverlapsCount = e.barOverlapsCount,
    i.sashGapsCount = e.sashGapsCount,
    e instanceof m.Fold  &&  (i.connectGapsCount = e.connectGapsCount,
    i.touchGapsCount = e.touchGapsCount,
    i.sideTouchGapsCount = e.sideTouchGapsCount),
    i.sizeType   == =  c.width)
    i.cc = t,
    i.aa = t;
    else {

        if (i.sizeType  ! ==   c.height)
        return;
        i.cc = n,
        i.aa = n
    }
var a, s;
i.sashAssignWay = e.sashAssignWay,
e instanceof m.DoubleSash  &&  (i.sashAssignWay = r.sashAssignWay,
s = (a = r).mulManager.glasses.find((function(e) {

    return e.serial.text
}
)),
i.serial = s ? s.serial.text : void 0,
i.lockPosition = h.lockPosition(a)),
i.isDoor = e.isDoor,
(r instanceof m.SlideSash  ||  r instanceof m.PushSash)  &&  (-1  ! ==   r.fixedWidth  &&  (i.fixedWidth = r.fixedWidth),
r instanceof m.PushSash  &&  (i.distanceToSash = o,
i.multiLockPoints = r.hardwareManager.multiLockPoints,
i.hingeCount = r.hardwareManager.hingeCount),
r instanceof m.SlideSash  &&  (i.isFixed = r.isFixed,
i.trackIndex = r.trackNo,
i.trackCount = r.host.realTracksCount,
i.screenTracksCount = r.host.screenTracksCount)),
y.push(i)
}
)))
}
)),
e instanceof m.Slide  &&  e.topFrame instanceof m.ThreedArcFrame  &&  (i = (r = e.topFrame.depthStruct).sash,
2   == =  (p = e.appliedOption.tracksCount)  &&  p   == =  i.length  &&  (p = e.topFrame.arcInTopView,
o = e.topFrame.shortArcDim ? p.r.valueOf() + r.frame : p.r.valueOf(),
a = i.map((function(e) {

    return o - e
}
)),
s = g.Utils.totalAngleOfArc(p) * t / p.length,
l = a.map((function(e, t) {

    return t = a[(t + 1) % a.length],
    s * t / (e + t) * 2 * e
}
)),
y.forEach((function(e) {

    e.sizeType   == =  c.width  &&  (e.cc = l[e.trackIndex - 1])
}
)))),
y
}
,
v.prototype.getISashBars = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.profileSizeManager
        , i = t.frame
        , a = t.frameMullion;
        t = e.sashManager.doubleSashes;
        t.sort((function(e, t) {

            return e.type   == =  m.ShapeType.DoubleSash ? -1 : 0
        }
));
t = o(t, e.sashManager.doubleKfcSashes, e.sashManager.folds, e.sashManager.slides);
var s = [];
t.forEach((function(t) {

    var h, p, d, f, v, w, b, S, _, P, x = [], D = t.polygon.edges;
    t.polygon.isRectangle()  &&  (h = new g.EndpointDock,
    p = new g.EndpointDock,
    w = t.polygon.edDock.docks,
    d = {

        wseg: u.default.segment(),
        hseg: u.default.segment()
    },
g.Utils.isSegVertical(D[0]) ? (d.wseg = D[1],
d.hseg = D[0],
w[0].dockBar(t.topFrame),
D[0].contains(d.wseg.start) ? (h.stDock = w[0],
h.etDock = w[2]) : (h.stDock = w[2],
h.etDock = w[0]),
w[3].dockBar(t.topFrame),
D[3].contains(d.hseg.start) ? (p.stDock = w[3],
p.etDock = w[1]) : (p.stDock = w[1],
p.etDock = w[3])) : (d.wseg = D[0],
d.hseg = D[1],
w[3].dockBar(t.topFrame),
D[3].contains(d.wseg.start) ? (h.stDock = w[3],
h.etDock = w[1]) : (h.stDock = w[1],
h.etDock = w[3]),
w[0].dockBar(t.topFrame),
D[0].contains(d.hseg.start) ? (p.stDock = w[0],
p.etDock = w[2]) : (p.stDock = w[2],
p.etDock = w[0])),
D = t.polygon.box,
f = D.xmax - D.xmin,
v = D.ymax - D.ymin,
D = (w = t.sashes[0]).frameManager.bars,
b = n.getDimParam1(h, d.wseg, t.topFrame),
S = n.getAdjustedLength(f, h, i, a, b, e),
_ = n.getDimParam1(p, d.hseg, t.topFrame),
P = n.getAdjustedLength(v, p, i, a, _, e),
n.getStandardBarData(D.filter((function(e) {

    return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
}
)), i, a, t.type, w.polygon.box, w, !1).forEach((function(i, o) {

    if (i.id = t.id,
    i.serial = t.serial,
    i.sashAssignWay = t.sashAssignWay,
    i.sashNumber = 0,
    i.sashCount = t.sashCount,
    i.columnCount = t.columnCount,
    i.isDoor = t.isDoor,
    i.barOverlapsCount = t.barOverlapsCount,
    i.sashGapsCount = t.sashGapsCount,
    t instanceof m.DoubleSash  &&  (i.withTurningFrame = t.withTurningFrame),
    i.sizeType   == =  c.width)
    i.cc = S,
    i.aa = f,
    i.posType = h.posType(e),
    i.reinforcedDockCount = n.getReinforcedDockCount(h, e),
    -1  ! ==   b.a  &&  (i.a = b.a),
    -1  ! ==   b.b  &&  (i.b = b.b);
    else {

        if (i.sizeType  ! ==   c.height)
        return;
        i.cc = P,
        i.aa = v,
        i.posType = p.posType(e),
        i.reinforcedDockCount = n.getReinforcedDockCount(p, e),
        -1  ! ==   _.a  &&  (i.a = _.a),
        -1  ! ==   _.b  &&  (i.b = _.b)
    }
var a;
if (r.push(i),
t instanceof m.DoubleSash)
t.withTurningFrame  &&  ((a = Object.assign({
}, i)).type = l.sashTurningFrame,
x.push(a)),
t.type   == =  m.ShapeType.DoubleScreen  &&  ((a = Object.assign({
}, i)).type = l.screenFrame,
r.push(a));
else if (t instanceof m.Slide  &&  (i.screenTracksCount = t.screenTracksCount,
t.expandHorizontally  &&  i.sizeType   == =  c.width  &&  i.position   == =  y.Direction.Down  ||  !t.expandHorizontally  &&  i.sizeType   == =  c.height  &&  i.position   == =  y.Direction.Left))
for (var s = 0; s < t.appliedOption.tracksCount; s++) {

    var u = Object.assign({
    }, i);
u.type = l.trackBar,
u.trackNo = t.trackIndexToNo(s),
r.push(u)
}
}
)),
s.some((function(e) {

    return e.equalTo(t.polyId)
}
))  ||  (r.push.apply(r, o(x)),
t instanceof m.DoubleSash  &&  t.withTurningFrame  &&  r.push.apply(r, o(n.getTFCornerBraces(l.sashTurningFrameCornerBrace, t.topFrame.id)))),
s.push(t.polyId))
}
))
}
)),
r
}
,
v.prototype.getReinforcedDockCount = function(e, t) {

    var n = e.stDock.dockBar(t)
    ,
    r = e.etDock.dockBar(t)
    ,
    i = 0;
    return t instanceof m.Frame  &&  (e.stDock.type   == =  g.DockType.Mullion  &&  n  &&  (i  +=  t.mulManager.splitter.lines[n.polyId.idx].reinforced ? 1 : 0),
    e.etDock.type   == =  g.DockType.Mullion  &&  r  &&  (i  +=  t.mulManager.splitter.lines[r.polyId.idx].reinforced ? 1 : 0)),
    i
}
,
v.prototype.getPushSlideMulCount = function(e, t) {

    if (!(t instanceof m.Frame))
    return 0;
    var n = t.sashManager.sashes.filter((function(e) {

        return e.slide  ! ==   f.OpenDirection.None
    }
));
if (0   == =  n.length)
return 0;
var r = e.stDock.dockBar(t);
e = e.etDock.dockBar(t),
t = function(e) {

    if (!e)
    return !1;
    for (var t = new Map([[f.OpenDirection.Left, y.Direction.Left], [f.OpenDirection.Right, y.Direction.Right], [f.OpenDirection.Up, y.Direction.Down], [f.OpenDirection.Down, y.Direction.Up]]), r = n.map((function(e) {

        return y.EdgeFinder.Instance.findIndex(t.get(e.slide), e.polygon)
    }
)), i = 0; i < n.length; i++)
for (var o = n[i].polygon.edges, a = 0; a < o.length; a++) {

    var s = o[a];
    if (s instanceof u.default.Segment  &&  g.Utils.polyConcideSeg(e.polygon, s)  &&  r[i]   == =  a)
    return !0
}
return !1
}
;
return (t(r) ? 1 : 0) + (t(e) ? 1 : 0)
}
,
v.prototype.betweenPushTrack = function(e, t) {

    if (!(t instanceof m.Frame))
    return 0;
    var n = t.sashManager.sashes.filter((function(e) {

        return e.slide   == =  f.OpenDirection.Left  ||  e.slide   == =  f.OpenDirection.Right
    }
));
if (0   == =  n.length)
return 0;
var r = e.stDock.dockBar(t)
,
i = e.etDock.dockBar(t);
e = function(e) {

    var r,
    i;
    if (!e)
    return !1;
    try {

        for (var o = a(n), s = o.next(); !s.done; s = o.next()) {

            var l = s.value
            ,
            h = y.EdgeFinder.Instance.findIndex(y.Direction.Up, l.polygon)
            ,
            c = y.EdgeFinder.Instance.findIndex(y.Direction.Down, l.polygon)
            ,
            u = l.polygon.edDock.docks[h].dockBar(t)
            ,
            p = l.polygon.edDock.docks[c].dockBar(t);
            if (!u  ||  !p)
            return !1;
            if (u.id   == =  e.id  ||  p.id   == =  e.id)
            return !0
        }
} catch (e) {

r = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (r)
throw r.error
}
}
return !1
}
;
return e(r)  &&  e(i) ? 1 : 0
}
,
v.prototype.getAdjustedLength = function(e, t, n, r, i, o) {

    var a,
    s;
    return t.stDock.type   == =  g.DockType.Frame ? (a = t.stDock.dockBar(o))  &&  0 < a.width ? e  +=  a.width : e  +=  n : t.stDock.type   == =  g.DockType.Mullion  &&  ((a = t.stDock.dockBar(o))  &&  0 < a.width ? e  +=  i.co_st * a.width : e  +=  i.co_st * r),
    t.etDock.type   == =  g.DockType.Frame ? (s = t.etDock.dockBar(o))  &&  0 < s.width ? e  +=  s.width : e  +=  n : t.etDock.type   == =  g.DockType.Mullion  &&  ((s = t.etDock.dockBar(o))  &&  0 < s.width ? e  +=  i.co_et * s.width : e  +=  i.co_et * r),
    e
}
,
v.prototype.getShadeCcBars = function(e) {

    var t = this
    ,
    n = []
    ,
    r = this.frames.map((function(e) {

        return e.mulManager.shades
    }
)).flat()
,
i = this.frames.map((function(e) {

    return e.sashManager.allSashes.map((function(e) {

        return e.mulManager.shades
    }
)).flat()
}
)).flat()
,
a = o(r, i);
return e.forEach((function(e) {

    var r = a.find((function(t) {

        return t.id   == =  e.id
    }
));
r  &&  (t.adjustSash(r, e.width, e.height),
r.withBead = !1,
r.mulManager.updatePoly(),
t.collectShadeReflections(r),
r.mulManager.bars.forEach((function(t) {

    n.push({

        shapeId: r.id,
        frameId: r.topFrame.id,
        type: l.shadeMullion,
        cc: e.width,
        aa: e.width,
        posType: t.epDock.posType(void 0),
        epDock: t.epDock,
        sizeType: c.width,
        position: void 0,
        cutAngle: t.cutAngle,
        lineType: h.Seg,
        attrs: r.attrs
    })
}
)))
}
)),
n
}
,
v.prototype.getFrameGlasses = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.profileSizeManager
        , i = t.frame;
        t = t.frameMullion;
        r.push.apply(r, o(n.getGlassData(e.mulManager.glasses, i, t, l.fixedGlass, e)))
    }
)),
r
}
,
v.prototype.matchBeadType = function(e, t) {

    return t ? e instanceof m.ScreenFiller ? l.screenBead : e instanceof m.Panel ? l.panelBead : e instanceof m.Shade ? l.shadeSashBead : l.sashBead : e instanceof m.ScreenFiller ? l.fixedNetBead : e instanceof m.Panel ? l.fixedPanelBead : e instanceof m.Shade ? l.fixedShadeBead : l.fixedBead
}
,
v.prototype.getFrameBeads = function(e, t) {

    var n = this
    ,
    r = [];
    return this.fetchFrames(e, t).forEach((function(e) {

        var t = e.sashManager.glassSashes.shift()
        , i = t  &&  !n.partialReverseTowardExists(e.id) ? t.sashAssignWay : e.defaultSashAssignWay;
        e.mulManager.glasses.forEach((function(t) {

            var a;
            t.bead  &&  ((a = n.getBeadBarData(t.bead.frameManager.bars, e.profileSizeManager, n.matchBeadType(t, !1), t.bead.polygon.box, t.parent, !0, !1, t.serial.text)).forEach((function(r) {

                r.sashAssignWay = i,
                n.inReverseTowardRegion(t.polygon.box.center, e.id)  &&  n.reverseToward(r),
                r.withTurningFrame = t.withTurningFrame,
                t instanceof m.Glass  &&  (r.withTheft = t.withTheft)
            }
    )),
    r.push.apply(r, o(a)))
}
)),
e.mulManager.glasses.forEach((function(t) {

    var a, s;
    t.bead  &&  t.withTurningFrame  &&  (s = t.bead.polygon.edges,
    t.bead.frameManager.ejw = s.map((function() {

        return g.EdgeJointWay.Default
    }
)),
t.bead.frameManager.recreateBars(),
(s = n.getBeadBarData(t.bead.frameManager.bars, e.profileSizeManager, n.matchBeadType(t, !1), t.bead.polygon.box, t.parent, !0, !1, t.serial.text)).forEach((function(e) {

    e.sashAssignWay = i,
    e.withTurningFrame = t.withTurningFrame,
    t instanceof m.Glass  &&  (e.withTheft = t.withTheft)
}
)),
a = n.cutAngleTowards(t.bead),
s = s.map((function(r, o) {

    var s = Object.assign({
    }, r);
s.type = l.turningFrame,
s.sashAssignWay = i,
n.inReverseTowardRegion(t.polygon.box.center, e.id)  &&  n.reverseToward(s),
r.ii  &&  (s.aa = r.ii,
delete r.ii,
delete s.ii);
var h = a.find((function(e) {

    return e.id   == =  r.shapeId
}
))
, c = r.stAngle
, p = r.etAngle
, d = h.st
, f = h.et
, g = c
, y = p
, m = d;
h = f;
return (n.option.cutAngleSort  &&  e.polygon.orientation  ! ==   u.default.ORIENTATION.CCW  ||  !n.option.cutAngleSort  &&  e.polygon.orientation  ! ==   u.default.ORIENTATION.CW)  &&  (g = p,
y = c,
m = f,
h = d),
s.stAngle = g,
s.etAngle = y,
s.stAngleOppositeToward = m,
s.etAngleOppositeToward = h,
s
}
)),
r.push.apply(r, o(s)),
r.push.apply(r, o(n.getTFCornerBraces(l.fixedTurningFrameCornerBrace, t.topFrame.id))))
}
))
}
)),
r
}
,
v.prototype.adjustInsertLength = function(e, t, n, r) {

    var o = 0
    ,
    a = m.Bar.getLongestLength(t)
    ,
    s = m.Bar.getCenterMulshape(t)
    ,
    l = t.epDock
    ,
    h = t.edges
    ,
    c = h.findIndex((function(e) {

        return g.Utils.isParallelOrSameCenter(e, s)
    }
));
if (-1   == =  c)
return a;
n = i(this.getInsertLine(s, n, r), 4);
var u = n[0]
,
d = (r = n[1],
n[2]);
n = n[3];
if (void 0  ! ==   u)
if (l.stDock.type   == =  g.DockType.Frame  ||  l.stDock.type   == =  g.DockType.Mullion) {

    var f = h.findIndex((function(e) {

        return g.Utils.isParallelOrSameCenter(u, e)  &&  g.Utils.isZero(u.distanceTo(e)[0])
    }
));
-1  ! ==   f  &&  (r = g.Utils.getMovedEdge(h[f], r, e),
h[f] = r,
p.Frametify.edgeIntersection(h, (f - 1 + h.length) % h.length),
p.Frametify.edgeIntersection(h, f),
o  +=  e)
} else if (l.stDock.type  ! ==   g.DockType.None)
throw new Error("stDock type not implemented");
if (void 0  ! ==   d)
if (l.etDock.type   == =  g.DockType.Frame  ||  l.etDock.type   == =  g.DockType.Mullion)
f = h.findIndex((function(e) {

    return g.Utils.isParallelOrSameCenter(d, e)  &&  g.Utils.isZero(d.distanceTo(e)[0])
}
)),
-1  ! ==   f  &&  (n = g.Utils.getMovedEdge(h[f], n, e),
h[f] = n,
p.Frametify.edgeIntersection(h, (f - 1 + h.length) % h.length),
p.Frametify.edgeIntersection(h, f),
o  +=  e);
else if (l.etDock.type  ! ==   g.DockType.None)
throw new Error("etDock type not implemented");
return l = new m.WinPolygon(h),
l.mulShape = h[c],
l.equalTo(t) ? a : m.Bar.getLongestLength(l) - o
}
,
v.prototype.getInsertBar = function(e, t) {

    var n,
    r = e.polygon.mulShape;
    if (void 0   == =  r)
    return [void 0,
        void 0];
    if (e = i(t.mulManager.dockMgr.getDockBars(e.polyId, t), 2),
    t = e[0],
    e = e[1],
    void 0   == =  t  &&  void 0   == =  e)
    return [void 0,
        void 0];
    if (void 0   == =  t) {

        if (!(e.polygon.mulShape instanceof u.default.Segment  ||  e.polygon.mulShape instanceof u.default.Arc))
        return [void 0,
            void 0];
        r.start.distanceTo(e.polygon.mulShape)[0] < r.end.distanceTo(e.polygon.mulShape)[0]  &&  (t = (n = i([e, t], 2))[0],
        e = n[1])
    } else if (void 0   == =  e) {

    if (!(t.polygon.mulShape instanceof u.default.Segment  ||  t.polygon.mulShape instanceof u.default.Arc))
    return [void 0,
        void 0];
    r.start.distanceTo(t.polygon.mulShape)[0] > r.end.distanceTo(t.polygon.mulShape)[0]  &&  (t = (n = i([e, t], 2))[0],
    e = n[1])
} else {

if (!(t.polygon.mulShape instanceof u.default.Segment  ||  t.polygon.mulShape instanceof u.default.Arc))
return [void 0,
    void 0];
if (!(e.polygon.mulShape instanceof u.default.Segment  ||  e.polygon.mulShape instanceof u.default.Arc))
return [void 0,
    void 0];
r.start.distanceTo(t.polygon.mulShape)[0] > r.end.distanceTo(t.polygon.mulShape)[0]  &&  (t = (r = i([e, t], 2))[0],
e = r[1])
}
return [t,
    e]
}
,
v.prototype.getInsertLine = function(e, t, n) {

    var r,
    i;
    if (t) {

        var o = t.polygon.edges;
        if (void 0   == =  (r = o.find((function(n) {

            return n.contains(e.start)  &&  g.Utils.isParallelOrSameCenter(n, t.polygon.mulShape)
        }
))))
return [void 0,
    void 0,
    void 0,
    void 0];
if (void 0   == =  (o = o.find((function(e) {

    return e  ! ==   r  &&  g.Utils.isParallelOrSameCenter(e, r)
}
))))
return [void 0,
    void 0,
    void 0,
    void 0]
}
if (n) {

    var a = n.polygon.edges;
    if (void 0   == =  (i = a.find((function(t) {

        return t.contains(e.end)  &&  g.Utils.isParallelOrSameCenter(t, n.polygon.mulShape)
    }
))))
return [void 0,
    void 0,
    void 0,
    void 0];
if (void 0   == =  (a = a.find((function(e) {

    return e  ! ==   i  &&  g.Utils.isParallelOrSameCenter(e, i)
}
))))
return [void 0,
    void 0,
    void 0,
    void 0]
}
return [r,
    o,
    i,
    a]
}
,
v.prototype.getFrameMullionBarData = function(e, t, n, r, i, a) {

    var s = this;
    if (void 0   == =  a  &&  (a = !1),
    0   == =  e.length)
    return [];
    var l = i.topFrame.id
    ,
    h = []
    ,
    u = []
    ,
    p = [];
    e.forEach((function(e) {

        (s.checkStandardSeg(e, i) ? u : p).push(e)
    }
));
var d = t.frame
,
f = t.frameMullion;
return a  &&  (d = i.type   == =  m.ShapeType.Screen ? t.screen : t.sash,
f = t.sashMullion),
(h = o(this.getStandardBarData(u, d, f, n, r, i, !0))).forEach((function(e) {

    var t, n = u.find((function(t) {

        return t.id   == =  e.shapeId
    }
));
n.parent instanceof m.Frame  &&  (t = n.parent.mulManager.splitter.lines[n.polyId.idx].steelsCount,
e.steelsCount = t,
s.option.withHoleSegments  &&  n  &&  (t = s.barSegments(n, i),
n = n.polygon.mulShape,
(e.sizeType   == =  c.height  &&  n.start.y > n.end.y  ||  e.sizeType   == =  c.width  &&  n.start.x > n.end.x)  &&  t.forEach((function(e) {

    s.reverseSegments(e.segments),
    e.dockBars.reverse()
}
)),
e.segments = t))
}
)),
p.forEach((function(e) {

    var r, o, a, c, u, p, g, y = e.polygon.mulShape;
    4   == =  e.polygon.edges.length  &&  (r = e.parent instanceof m.Frame ? e.parent.mulManager.splitter.lines[e.polyId.idx].steelsCount : 0,
    o = s.getSizeType(e),
    a = s.getReinforcedDockCount(e.polygon.epDock, i),
    g = i.mulManager.splitter.lines[e.polyId.idx].reinforced,
    c = s.properNonstardardMulSize(e.polygon, t, i),
    u = s.getDimParam(e),
    p = s.getAdjustedLength(c, e.epDock, d, f, u, i),
    g = {

        shapeId: e.id,
        frameId: l,
        type: s.slideCCBar.isSlideProfile(e.type) ? e.type : n,
        cc: p,
        aa: c,
        posType: e.epDock.posType(i),
        epDock: e.epDock,
        sizeType: o,
        position: "",
        cutAngle: e.cutAngle,
        lineType: s.fillLineType(y),
        steelsCount: r,
        dockCount: 2,
        reinforcedDockCount: a,
        isReinforced: g
    },
-1  ! ==   u.a  &&  (g.a = u.a),
-1  ! ==   u.b  &&  (g.b = u.b),
h.push(g))
}
)),
h
}
,
v.prototype.properNonstardardMulSize = function(e, t, n) {

    var r = e.mulShape
    ,
    i = e.edges
    ,
    o = [];
    i.forEach((function(e, t) {

        e.contains(r.start)  ||  e.contains(r.end)  ||  o.push(t)
    }
));
var a = e.orientation   == =  u.default.ORIENTATION.CW;
i = this.nonstardardMulSize(e, n, t.millingFrame);
return t.frameMullion  >=  t.frameMullionLg ? i : (a = this.lgFaceSizeSelf(e, o, a, t),
t = this.nonstardardMulSize(a, n, t.millingFrame),
i < t ? t : i)
}
,
v.prototype.lgFaceSizeSelf = function(e, t, n, r) {

    var i = (r.frameMullionLg - r.frameMullion) / 2
    ,
    o = e.edges;
    return t.forEach((function(e) {

        o[e] = g.Utils.sideMirror(o[e], i, n),
        p.Frametify.edgeIntersection(o, (e - 1 + o.length) % o.length),
        p.Frametify.edgeIntersection(o, e)
    }
)),
e.cloneWith(o)
}
,
v.prototype.nonstardardMulSize = function(e, t, n) {

    var r = m.Bar.getLongestLength(e)
    ,
    i = e.epDock.stDock
    ,
    o = e.epDock.etDock;
    return i.type   == =  g.DockType.None  &&  o.type   == =  g.DockType.None  ||  (i = i.dockBar(t),
    t = o.dockBar(t),
    r = this.adjustInsertLength(n, e, i, t)),
    r
}
,
v.prototype.getBeadBarData = function(e, t, n, r, i, o, a, s) {

    var p = this;
    void 0   == =  o  &&  (o = !0),
    void 0   == =  a  &&  (a = !1);
    var d = i.topFrame
    ,
    v = d instanceof m.ThreedArcFrame
    ,
    w = []
    ,
    b = [];
    e.forEach((function(e, t) {

        (p.checkStandardSeg(e, i)  &&  p.checkConvex(e, i) ? w : b).push(e)
    }
));
var S = i.topFrame.id
,
_ = []
,
P = t.frame
,
x = t.frameMullion;
return a  &&  (P = i.type   == =  m.ShapeType.Screen ? t.screen : t.sash,
x = t.sashMullion),
w.forEach((function(e, t) {

    var a = e.polygon.mulShape
    , h = p.getDimParam(e)
    , u = p.getAdjustedLength(a.length, e.epDock, P, x, h, i);
    v  &&  (D = 0,
    d.shortArcDim ? n   == =  l.fixedBead ? D = d.depthStruct.fixedBead : n   == =  l.sashBead  &&  (D = -d.depthStruct.sashGlass) : n   == =  l.fixedBead ? D = -(d.depthStruct.frame - d.depthStruct.fixedBead) : n   == =  l.sashBead  &&  (D = -d.depthStruct.sashGlass),
    u = p.fixDepthPosition(a, d.arcInTopView.r.valueOf(), u, D));
    var y = g.Utils.isSegHorizontal(a) ? c.width : c.height
    , w = r ? p.getPosition(a, r) : ""
    , b = 0;
    e.polygon.contains(a.start)  ||  b++,
    e.polygon.contains(a.end)  ||  b++;
    var D = p.isSashSideOfMul(e, i);
    D = {

        shapeId: e.id,
        frameId: S,
        type: p.slideCCBar.isSlideProfile(e.type) ? e.type : n,
        cc: u,
        aa: m.Bar.getLongestLength(e.polygon),
        ii: a.length,
        posType: o ? e.epDock.posType(i) : e.epDock.posType(void 0),
        epDock: e.epDock,
        sizeType: y,
        position: w,
        cutAngle: e.cutAngle,
        stAngle: e.stAngle,
        stAngleOppositeToward: !1,
        etAngle: e.etAngle,
        etAngleOppositeToward: !1,
        dockCount: b,
        lineType: p.fillLineType(a, v),
        serial: s,
        reinforcedDockCount: p.getReinforcedDockCount(e.epDock, i),
        pushSlideMulCount: p.getPushSlideMulCount(e.epDock, i),
        betweenPushTrack: p.betweenPushTrack(e.epDock, i),
        isSashSideOfMul: D
    };
-1  ! ==   h.a  &&  (D.a = h.a),
-1  ! ==   h.b  &&  (D.b = h.b),
i instanceof m.PushSash  &&  (D.pushSlide = i.slide,
D.isSlide = i.slide  ! ==   f.OpenDirection.None),
_.push(D)
}
)),
b.forEach((function(t, a) {

    var l = t.polygon.ringPolygon();
    if (l) {

        var d = {

            shapeId: t.id,
            frameId: S,
            type: n,
            cc: i.polygon.edge(0).length / 2,
            aa: Math.PI * l.or,
            posType: g.BarPositionType.NoneNone,
            epDock: t.epDock,
            sizeType: c.width,
            cutAngle: "90-90",
            dockCount: 0,
            lineType: h.Arc,
            serial: s
        };
    return _.push(Object.assign({

        position: y.Direction.Up
    }, d)),
_.push(Object.assign({

    position: y.Direction.Down
}, d)),
_
}
var f = t.polygon.mulShape;
if (4   == =  t.polygon.edges.length) {

    var v = p.getSizeType(t)
    , w = m.Bar.getLongestLength(t.polygon);
    l = 0;
    if (!t.polygon.contains(f.start)) {

        if (!(O = e.find((function(e) {

            return e.polyId.equalTo(t.polyId)
        }
))))
return;
var b = g.Utils.getPrevIdx(O.polyId.idx, e.length);
d = e.find((function(e) {

    return e.polyId.equalTo(new g.PolyId(b, -1))
}
));
if (!d)
return;
w  +=  d.width,
l++
}
if (!t.polygon.contains(f.end)) {

    if (!(O = e.find((function(e) {

        return e.polyId.equalTo(t.polyId)
    }
))))
return;
var D = g.Utils.getNextIdx(O.polyId.idx, e.length)
, T = e.find((function(e) {

    return e.polyId.equalTo(new g.PolyId(D, -1))
}
));
if (!T)
return;
w  +=  T.width,
l++
}
var O = p.getDimParam(t);
w = p.getAdjustedLength(w, t.epDock, P, x, O, i),
T = r ? p.getPosition(u.default.segment(f.start, f.end), r) : "",
f = {

    shapeId: t.id,
    frameId: S,
    type: p.slideCCBar.isSlideProfile(t.type) ? t.type : n,
    cc: w,
    aa: f.length,
    posType: o ? t.epDock.posType(i) : t.epDock.posType(void 0),
    epDock: t.epDock,
    sizeType: v,
    position: T,
    cutAngle: t.cutAngle,
    stAngle: t.stAngle,
    stAngleOppositeToward: !1,
    etAngle: t.etAngle,
    etAngleOppositeToward: !1,
    dockCount: l,
    lineType: p.fillLineType(f),
    serial: s,
    reinforcedDockCount: p.getReinforcedDockCount(t.epDock, i)
};
-1  ! ==   O.a  &&  (f.a = O.a),
-1  ! ==   O.b  &&  (f.b = O.b),
_.push(f)
}
}
)),
_
}
,
v.prototype.isSashSideOfMul = function(e, t) {

    if (!(t instanceof m.Frame))
    return !1;
    var n = o(t.mulManager.bars, t.frameManager.bars)
    ,
    r = t.sashManager.sashes
    ,
    i = e.polygon.mulShape;
    return n.some((function(e) {

        var t = e.polygon.edges;
        e = t.findIndex((function(e) {

            return e instanceof u.default.Segment  &&  g.Utils.segCoincide(e, i)
        }
));
if (-1   == =  e)
return !1;
var n = t[e];
return r.some((function(e) {

    return g.Utils.polyConcideSeg(e.polygon, n)
}
))
}
))
}
,
v.prototype.fixDepthPosition = function(e, t, n, r) {

    return (r = void 0   == =  r ? 0 : r)  &&  g.Utils.isSegHorizontal(e) ? n * (t + r) / t : n
}
,
v.prototype.getStandardBarData = function(e, t, n, r, i, o, a, s) {

    var h = this;
    void 0   == =  a  &&  (a = !0),
    void 0   == =  s  &&  (s = !1),
    r   == =  m.ShapeType.KfcSash ? r = m.ShapeType.Sash : r   == =  m.ShapeType.DoubleKfcSash  &&  (r = m.ShapeType.DoubleSash);
    var u = o.topFrame
    ,
    p = u instanceof m.ThreedArcFrame
    ,
    d = u.id
    ,
    v = [];
    return e.forEach((function(e) {

        var w = e.polygon.mulShape
        , b = h.getDimParam(e)
        , S = h.getAdjustedLength(w.length, e.epDock, t, n, b, o);
        p  &&  (x = 0,
        u.shortArcDim ? r   == =  l.mullion ? x = u.depthStruct.frame : r   == =  m.ShapeType.Sash  &&  (P = u.depthStruct.sash[0],
        o instanceof m.SlideSash  &&  (P = u.depthStruct.sash[o.trackNo - 1]),
        x = u.depthStruct.frame - P) : r   == =  m.ShapeType.Sash  &&  (x = -u.depthStruct.sash),
        s  ||  (S = h.fixDepthPosition(w, u.arcInTopView.r.valueOf(), S, x)));
        var _, P = g.Utils.isSegHorizontal(w) ? c.width : c.height, x = i ? h.getPosition(w, i) : "";
        x = {

            serial: e.serial,
            shapeId: e.id,
            frameId: d,
            frameUid: o.topFrame.uid,
            type: h.slideCCBar.isSlideProfile(e.type) ? e.type : r,
            cc: S,
            aa: w.length,
            posType: a ? e.epDock.posType(o) : e.epDock.posType(void 0),
            epDock: e.epDock,
            sizeType: P,
            position: x,
            cutAngle: e.cutAngle,
            lineType: h.fillLineType(w, p)
        };
    r  ! ==   l.mullion  &&  r  ! ==   l.Sash  &&  r  ! ==   l.Screen  &&  r  ! ==   l.ShadePushSash  ||  (x.reinforcedDockCount = h.getReinforcedDockCount(e.polygon.epDock, o),
    x.isReinforced = e.where   == =  m.ShapeType.FrameMullion  &&  o instanceof m.Frame  &&  o.mulManager.splitter.lines[e.polyId.idx].reinforced),
    -1  ! ==   b.a  &&  (x.a = b.a),
    -1  ! ==   b.b  &&  (x.b = b.b),
    o instanceof m.PushSash  &&  (o.slide   == =  x.position ? x.pushSlide = o.slide : x.pushSlide = "none",
    x.isSlide = o.slide  ! ==   f.OpenDirection.None,
    x.belongsToDownFrame = !1,
    x.position   == =  y.Direction.Down  &&  (_ = y.EdgeFinder.Instance.findIndex(y.Direction.Up, o.polygon),
    o.polygon.edDock.docks[_].dockBar(u)  &&  (x.belongsToDownFrame = !0)),
    r   == =  l.sashMullion  &&  (x.steelsCount = o.mulManager.splitter.lines[e.polyId.idx].steelsCount)),
    o instanceof m.Sash  &&  (_ = 0,
    e.polygon.contains(w.start)  ||  _++,
    e.polygon.contains(w.end)  ||  _++,
    x.dockCount = _,
    x.serial = o.serial),
    r   == =  l.mullion  &&  (x.dockCount = h.dockCount(e)),
    v.push(x)
}
)),
v
}
,
v.prototype.getDimParam = function(e) {

    if (e.where   == =  m.ShapeType.AntiTheftMullion)
    return new y.DockParam;
    if (e.where   == =  m.ShapeType.SashMullion  ||  e.where   == =  m.ShapeType.ScreenMullion  ||  e.where   == =  m.ShapeType.KfcWaist)
    return new y.DockParam;
    if (e.where   == =  m.ShapeType.ShadePushSashMullion)
    return new y.DockParam;
    if (e.where   == =  m.ShapeType.Bead  &&  (e.parent.parent.parent.type   == =  m.ShapeType.Sash  ||  e.parent.parent.parent.type   == =  m.ShapeType.KfcSash  ||  e.parent.parent.parent.type   == =  m.ShapeType.Screen))
    return new y.DockParam;
    var t = e.polygon.mulShape;
    t = this.getDimParam1(e.epDock, t, e.topFrame);
    return this.reverseDimParam(t, e.epDock, e.topFrame),
    t
}
,
v.prototype.reverseDimParam = function(e, t, n) {

    var r = t.stDock.dockBar(n)
    ,
    i = t.etDock.dockBar(n);
    t.stDock.type   == =  g.DockType.Mullion  &&  t.etDock.type   == =  g.DockType.Mullion  &&  r.type  ! ==   i.type  &&  (this.slideCCBar.isSlideProfile(r.type),
    (t = [m.ShapeType.Bar, m.ShapeType.FixedUpTrack, m.ShapeType.FixedDownTrack, m.ShapeType.SideTrack, m.ShapeType.DoubleSideTrack, m.ShapeType.UpDownTrack]).findIndex((function(e) {

        return e   == =  r.type
    }
)) < t.findIndex((function(e) {

    return e   == =  i.type
}
))  ||  e.reverse())
}
,
v.prototype.getDimParam1 = function(e, t, n) {

    function r(e, r) {

        var o,
        a;
        e.type   == =  g.DockType.Mullion  &&  ((e = (o = e.dockBar(n)).polygon.mulShape)instanceof u.default.Segment ? g.Utils.isSegVertical(e) ? (a = (r ? t.start : t.end).x,
        u.default.Utils.GE(a, e.start.x) ? o.dimAlignment   == =  m.AlignTypeEnum.center ? i.setParam(r, .5) : o.dimAlignment   == =  m.AlignTypeEnum.left ? i.setParam(r, 1) : o.dimAlignment   == =  m.AlignTypeEnum.right  &&  i.setParam(r, 0) : o.dimAlignment   == =  m.AlignTypeEnum.center ? i.setParam(r, .5) : o.dimAlignment   == =  m.AlignTypeEnum.left ? i.setParam(r, 0) : o.dimAlignment   == =  m.AlignTypeEnum.right  &&  i.setParam(r, 1)) : (a = (r ? t.start : t.end).y,
        u.default.Utils.GE(a, e.start.y) ? o.dimAlignment   == =  m.AlignTypeEnum.center ? i.setParam(r, .5) : o.dimAlignment   == =  m.AlignTypeEnum.left ? i.setParam(r, 1) : o.dimAlignment   == =  m.AlignTypeEnum.right  &&  i.setParam(r, 0) : o.dimAlignment   == =  m.AlignTypeEnum.center ? i.setParam(r, .5) : o.dimAlignment   == =  m.AlignTypeEnum.left ? i.setParam(r, 0) : o.dimAlignment   == =  m.AlignTypeEnum.right  &&  i.setParam(r, 1)) : i.setParam(r, .5))
    }
var i = new y.DockParam;
return r(e.stDock, !0),
r(e.etDock, !1),
i
}
,
v.prototype.getGlassData = function(e, t, n, r, o) {

    var a = this
    ,
    s = o.topFrame
    ,
    h = s instanceof m.ThreedArcFrame
    ,
    c = (h  &&  s.arcInTopView,
    (o instanceof m.Frame ? o : o.topFrame).id)
    ,
    p = [];
    return e.filter((function(e) {

        return e.polygon.isRectangle()
    }
)).forEach((function(e) {

    var d = 0
    , f = 0;
    h  &&  ((k = s).shortArcDim ? r   == =  l.fixedGlass ? d = k.depthStruct.frame - k.depthStruct.fixed : r   == =  l.sashGlass  &&  (d = -k.depthStruct.sashGlass) : r   == =  l.fixedGlass ? d = -k.depthStruct.fixed : r   == =  l.sashGlass  &&  (d = -k.depthStruct.sashGlass),
    f = k.arcInTopView.r.valueOf(),
    r   == =  l.sashGlass  &&  (j = k.depthStruct.sash[0],
    o instanceof m.SlideSash  &&  (j = k.depthStruct.sash[o.trackNo - 1]),
    k.shortArcDim ? f  +=  k.depthStruct.frame - j : f  -=  j));
    var v = a.getDetailAreaType(e.type, r)
    , w = e.polygon.edges
    , b = 0;
    g.Utils.isSegHorizontal(w[b])  ||  (b = 1);
    var S = function(r) {

        var i = w[r]
        , s = i.length
        , l = g.Utils.getPrevIdx(r, w.length)
        , c = g.Utils.getNextIdx(r, w.length)
        , p = e.polygon.edDock.docks[l]
        , v = e.polygon.edDock.docks[c]
        , b = new g.EndpointDock;
        return b.stDock = p,
        b.etDock = v,
        l = a.getReinforcedDockCount(b, o),
        c = a.getPushSlideMulCount(b, o),
        p = a.betweenPushTrack(b, o),
        v = new y.DockParam,
        o instanceof m.Frame  &&  (v = a.getDimParam1(b, w[r], e.topFrame),
        a.reverseDimParam(v, b, o)),
        r = a.getAdjustedLength(s, b, t, n, v, o),
        [r = i instanceof u.default.Segment  &&  h ? a.fixDepthPosition(i, f, r, d) : r, s, b, v, l, c, p]
    }
, _ = i(S(b), 7)
, P = _[0]
, x = _[1]
, D = _[2]
, T = _[3]
, O = _[4]
, M = _[5]
, E = _[6]
, I = g.Utils.getNextIdx(b, w.length)
, C = i(S(I), 7)
, k = C[0]
, j = C[1];
_ = C[2],
b = C[3],
S = C[4],
I = C[5],
C = C[6],
E = {

    id: e.id,
    isashId: o.id,
    frameId: c,
    frameUid: o.topFrame.uid,
    type: v,
    cc: {

        width: P,
        height: k
    },
aa: {

    width: x,
    height: j
},
posType: {

    width: D.posType(o),
    height: _.posType(o)
},
serial: e.serial.text,
withShade: e instanceof m.Glass  &&  e.withShade,
withTurningFrame: o instanceof m.Frame  &&  e.withTurningFrame,
reinforcedDockCount: {

    width: O,
    height: S
},
pushSlideMulCount: {

    width: M,
    height: I
},
betweenPushTrack: {

    width: E,
    height: C
}
};
o instanceof m.PushSash ? (E.sashAssignWay = o.sashAssignWay,
E.isDoor = o.isDoor) : o instanceof m.Frame ? (C = (C = o.sashManager.glassSashes.shift())  &&  !a.partialReverseTowardExists(o.id) ? C.sashAssignWay : o.defaultSashAssignWay,
E.sashAssignWay = C,
a.inReverseTowardRegion(e.polygon.box.center, o.id)  &&  a.reverseToward(E)) : E.sashAssignWay = "",
e.scriptBasedSpec  ||  Object.assign(E, {

    spec: e.fixedSpecDesc,
    mainSpec: e.glassSpec.spec,
    additionMargin: {

        width: e.glassSpec.techMargin.width,
        height: e.glassSpec.techMargin.height
    },
name: e.glassSpec.name,
thickness: e.glassSpec.thickness,
originMeterWeight: e.glassSpec.meterWeight,
bom_id: e.glassSpec.id,
customAttrs: e.glassSpec.customAttrs
}),
E.dim = {

    width: {
    },
height: {
}
},
-1  ! ==   T.a  &&  (E.dim.width.a = T.a),
-1  ! ==   T.b  &&  (E.dim.width.b = T.b),
-1  ! ==   b.a  &&  (E.dim.height.a = b.a),
-1  ! ==   b.b  &&  (E.dim.height.b = b.b),
e instanceof m.Panel  &&  (E.cutStyle = e.cutStyle),
h  &&  (E.threedArcRadius = f + d),
p.push(E),
e.host.mulManager.decorationBarManager.getDecorationBar(e.polygon.polyId)  &&  ((E = Object.assign({
}, E)).type = l.decorationBar,
p.push(E))
}
)),
p
}
,
v.prototype.threedArcGlassSvg = function(e, t, n, r) {

    var i = e / n
    ,
    o = u.default.arc(u.default.point(), n, 0, i)
    ,
    a = o.chordHeight()
    ,
    s = o.start.distanceTo(o.end)[0]
    ,
    l = u.default.point()
    ,
    h = l.translate(s, 0)
    ,
    c = h.translate(0, t);
    i = c.translate(-s, 0),
    o = p.ArcUtils.CreateArcFrom3Points(l, h, u.default.segment(l, h).middle().translate(0, -a)),
    h = u.default.segment(h, c),
    c = p.ArcUtils.CreateArcFrom3Points(c, i, u.default.segment(c, i).middle().translate(0, -a)),
    l = u.default.segment(i, l),
    o = new m.WinPolygon([o, h, c, l]),
    h = o.box,
    c = Math.max(h.xmax - h.xmin, h.ymax - h.ymin),
    l = o.scale(200 / c),
    h = l.box.low;
    l.translate(u.default.vector(h, u.default.point(50, 55)));
    o = l.edges,
    c = o[3].translate(-15, 0),
    h = o[2].translate(0, 15),
    h = u.default.segment(h.start, h.end);
    var f = 1;
    return l.orientation   == =  u.default.ORIENTATION.CCW  &&  (f = -1),
    o = function(e, t) {

        var n = e.svg({

            stroke: "red"
        })
    ,
    r = u.default.circle(e.start, 4).svg({

        stroke: "red",
        fill: "red"
    }) + u.default.circle(e.end, 4).svg({

    stroke: "red",
    fill: "red"
})
,
i = u.default.line(e.start, e.end)
,
o = i.slope
,
a = 180 * i.slope / Math.PI;
return (o  >=  3 * Math.PI / 4  &&  o  <=  5 * Math.PI / 4  ||  o > Math.PI / 4  &&  o < 3 * Math.PI / 4)  &&  (a  -=  180),
i = e.middle().translate(i.norm.multiply(17 * f)),
n + r + '<text x="' + i.x + '" y="' + i.y + '" fill="blue" transform="rotate(' + a + " " + i.x + ", " + i.y + ')" text-anchor="middle" alignment-baseline="middle">' + t + "</text>"
}
,
c = o(h, d.UnitConvertion.Ins.lengthForOutput(s).toString()) + o(c, d.UnitConvertion.Ins.lengthForOutput(t).toString()),
t = l.polygon.svg(),
n = "立体圆弧半径：" + d.UnitConvertion.Ins.lengthForOutput(n),
n = '<text x="' + l.box.center.x + '" y="20" fill="blue" text-anchor="middle" alignment-baseline="middle">' + n + "</text>",
e = "弧长：" + d.UnitConvertion.Ins.lengthForOutput(e) + "&nbsp;
&nbsp;
&nbsp;
&nbsp;
拱高：" + d.UnitConvertion.Ins.lengthForOutput(a),
a = "",
t + c + n + '<text x="' + l.box.center.x + '" y="40" fill="blue" text-anchor="middle" alignment-baseline="middle">' + e + "</text>" + (r ? '\n <text x="' + l.box.center.x + '" y="' + l.box.center.y + '" fill="blue" text-anchor="middle" alignment-baseline="middle">' + r + "</text>\n " : a)
}
,
v.prototype.getAntitheftMullionBars = function(e, t, n) {

    var r = t.antiTheft;
    t = t.antiTheftMullion;
    return this.getStandardBarData(e.shutManager.bars.filter((function(e) {

        return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
    }
)), r, t, n, void 0, e, !1)
}
,
v.prototype.getSashMullionBars = function(e, t, n, r) {

    void 0   == =  r  &&  (r = !1);
    var i = e.type   == =  m.ShapeType.Screen ? t.screen : t.sash;
    t = t.sashMullion;
    return this.getStandardBarData(e.mulManager.bars.filter((function(e) {

        return e.polygon.mulShape instanceof u.default.Segment  &&  g.Utils.isHorizOrVer(e.polygon.mulShape)
    }
)), i, t, n, void 0, e, !1, r)
}
,
v.prototype.getSashGlasses = function(e, t, n) {

    var r = e.type   == =  m.ShapeType.Screen ? t.screen : t.sash;
    t = t.sashMullion,
    n = this.getGlassData(e.mulManager.glasses, r, t, n, e);
    return e instanceof m.SlideSash  &&  n.forEach((function(t) {

        t.trackNo = e.trackNo,
        t.isFixed = e.isFixed
    }
)),
e instanceof m.PushSash  &&  n.forEach((function(t) {

    return t.isSlide = e.slide  ! ==   f.OpenDirection.None
}
)),
n
}
,
v.prototype.getSashBeads = function(e, t, n) {

    var r = this
    ,
    i = [];
    return e.mulManager.glasses.forEach((function(e) {

        e.bead  &&  i.push.apply(i, o(r.getBeadBarData(e.bead.frameManager.bars, t, r.matchBeadType(e, !0), e.bead.polygon.box, e.parent, !0, !0, e.serial.text)))
    }
)),
i
}
,
v.prototype.cloneFrame = function(e) {

    var t;
    return (t = new (e instanceof m.ThreedArcFrame ? m.ThreedArcFrame : m.Frame)(e.polygon, e.view, !0)).id = -1,
    t.deserialize(e.toJSON()),
    t.id = e.id,
    t instanceof m.ThreedArcFrame  &&  t.resetArc(),
    t
}
,
v.prototype.getDetailItemType = function(e) {

    if (e   == =  m.ShapeType.Sash  ||  e   == =  m.ShapeType.KfcSash)
    return [l.sashMullion,
        l.sashGlass,
        l.sashBead];
    if (e   == =  m.ShapeType.Screen)
    return [l.screenMullion,
        l.screenNet,
        l.screenBead];
    if (e   == =  m.ShapeType.ShadePushSash)
    return [l.shadeSashMullion,
        l.sashShade,
        l.shadeSashBead];
    if (e   == =  m.ShapeType.DoubleSash  ||  e   == =  m.ShapeType.DoubleKfcSash)
    return [l.doubleSashMullion,
        l.doubleSashGlass,
        l.doubleSashBead];
    if (e   == =  m.ShapeType.DoubleScreen)
    return [l.doubleScreenMullion,
        l.doubleScreenNet,
        l.doubleScreenBead];
    if (e   == =  m.ShapeType.Slide)
    return [l.slideSashMullion,
        l.slideSashGlass,
        l.slideSashBead];
    if (e   == =  m.ShapeType.FoldSash)
    return [l.foldSashMullion,
        l.foldSashGlass,
        l.foldSashBead];
    if (e   == =  m.ShapeType.FoldScreen)
    return [l.foldScreenMullion,
        l.foldScreenNet,
        l.foldScreenBead];
    if (e   == =  m.ShapeType.AntiTheft)
    return [l.antitheftMullion,
        l.antitheftMullion,
        l.antitheftMullion];
    throw new Error("detail type not support")
}
,
v.prototype.getDetailAreaType = function(e, t) {

    var n = t;
    return e   == =  m.ShapeType.Panel  &&  (t   == =  l.fixedGlass ? n = l.fixedPanel : t   == =  l.sashGlass  &&  (n = l.sashPanel)),
    e   == =  m.ShapeType.Screen  &&  t   == =  l.fixedGlass  &&  (n = l.fixedNet),
    e   == =  m.ShapeType.Shade  &&  (t   == =  l.fixedGlass ? n = l.fixedShade : t   == =  l.sashGlass  &&  (n = l.sashShade)),
    n
}
,
v.prototype.convertUnit = function(e) {

    e.cc  &&  (isNaN(e.cc) ? (e.cc.width = d.UnitConvertion.Ins.length(e.cc.width),
    e.cc.height = d.UnitConvertion.Ins.length(e.cc.height)) : e.cc = d.UnitConvertion.Ins.length(e.cc)),
    e.aa  &&  (isNaN(e.aa) ? (e.aa.width = d.UnitConvertion.Ins.length(e.aa.width),
    e.aa.height = d.UnitConvertion.Ins.length(e.aa.height)) : e.aa = d.UnitConvertion.Ins.length(e.aa))
}
,
v.prototype.fillLineType = function(e, t) {

    if (void 0   == =  t  &&  (t = !1),
    e instanceof u.default.Segment)
    return t  &&  g.Utils.isSegHorizontal(e) ? h.Arc : h.Seg;
    if (e instanceof u.default.Arc)
    return h.Arc;
    throw new Error("not support line type")
}
,
v.prototype.getSashBarsForTest = function(e) {

    var t = new Map;
    e.map((function(e) {

        var n, r;
        "Sash"  ! ==   e.type  &&  "Screen"  ! ==   e.type  ||  (n = e.id,
        r = t.get(n),
        0   == =  e.sizeType ? r ? r.width = e.cc : r = {

            width: e.cc,
            height: 0
        } : r ? r.height = e.cc : r = {

        width: 0,
        height: e.cc
    },
t.set(n, r))
}
));
var n = [];
return t.forEach((function(e, t) {

    n.push({

        id: t,
        width: e.width,
        height: e.height
    })
}
)),
this.getSashCcBars(n)
}
,
v.prototype.collectMulDimReflections = function(e) {

    var t = this;
    e.dim.diMgr.visualDims.forEach((function(n) {

        n = {

            target: "mulDim",
            frameId: e.topFrame.id,
            edgeIdx: n.edgeIdx,
            mulDimIdx: n.mulDimIdx,
            mulStart: n.mulStart,
            type: n.type,
            value: n.value
        },
    e instanceof m.PushSash  &&  (n.sashPolyId = e.polyId,
    n.sashType = e.type),
    t.reflections.push(n)
}
))
}
,
v.prototype.collectDimToSashReflections = function(e) {

    var t = e.hardwareManager.handle;
    t.autoOffset  &&  (t = t.dimToSash,
    this.reflections.push({

        target: "dimToSash",
        frameId: e.topFrame.id,
        sashPolyId: e.polyId,
        sashType: e.type,
        value: t.value
    }))
}
,
v.prototype.collectDimToInnerSashReflections = function(e, t, n) {

    var r;
    e instanceof m.PushSash ? r = e.hardwareManager.handle : e instanceof m.SlideSash ? r = o(e.hardwareManager.locks, e.hardwareManager.lock2s).find((function(e) {

        return !e.hidden  &&  !e.dimToSash.hidden
    }
)) : e instanceof m.FoldSash  &&  (r = e.hardwareManager.handle),
r  &&  r.autoOffset  &&  !r.hidden  &&  !r.dimToSash.hidden  &&  (r = r.dimToSash,
this.reflections.push({

    target: "dimToInnerSash",
    frameId: t.topFrame.id,
    iSashPolyId: t.polyId,
    sashNumber: n,
    value: r.value
}))
}
,
v.prototype.collectShadeReflections = function(e) {

    this.reflections.push({

        target: "shade",
        frameId: e.topFrame.id,
        shadePolyId: e.polygon.polyId,
        sashPolyId: e.parent instanceof m.Sash ? e.parent.polyId : void 0,
        padding: e.padding,
        gap: e.gap
    })
}
,
v.prototype.reflect = function() {

    var e = this
    ,
    t = this.shapeManager.shapem[0].view;
    this.reflections.forEach((function(n) {

        var r, i, a, s, l;
        "mulDim"   == =  n.target ? (l = e.shapeManager.shapem.find((function(e) {

            return e.id   == =  n.frameId
        }
)),
(r = (i = n.sashPolyId ? l.sashManager.sashes.find((function(e) {

    return e.type   == =  n.sashType  &&  e.polyId.equalTo(n.sashPolyId)
}
)) : l).dim.diMgr.visualDims.find((function(e) {

    return e.edgeIdx   == =  n.edgeIdx  &&  e.mulDimIdx   == =  n.mulDimIdx  &&  e.mulStart   == =  n.mulStart  &&  e.type   == =  n.type
}
)))  &&  (r.displayLength = n.value,
i.dim.draw(t, !0))) : "shade"   == =  n.target ? (l = e.shapeManager.shapem.find((function(e) {

    return e.id   == =  n.frameId
}
)),
(a = (i = n.sashPolyId ? l.sashManager.shadePushSashes.find((function(e) {

    return e.polyId.equalTo(n.sashPolyId)
}
)) : l).mulManager.shades.find((function(e) {

    return e.polygon.polyId.equalTo(n.shadePolyId)
}
))).paddingLabel.text = a.paddingDesc(n.padding),
a.paddingLabel.updatePoly(),
a.paddingLabel.draw(t),
a.gapLabel.text = a.gapDesc(n.gap),
a.gapLabel.updatePoly(),
a.gapLabel.draw(t)) : "dimToSash"   == =  n.target ? (a = (l = e.shapeManager.shapem.find((function(e) {

    return e.id   == =  n.frameId
}
))).sashManager.sashes.find((function(e) {

    return e.type   == =  n.sashType  &&  e.polyId.equalTo(n.sashPolyId)
}
)))  &&  ((s = a.hardwareManager.handle.dimToSash).displayLength = n.value,
s.draw(t, !0)) : "dimToInnerSash"   == =  n.target  &&  (l = e.shapeManager.shapem.find((function(e) {

    return e.id   == =  n.frameId
}
)),
(s = o(l.sashManager.doubleSashes, l.sashManager.slides, l.sashManager.folds).find((function(e) {

    return e.polyId.equalTo(n.iSashPolyId)
}
)))  &&  (l = void 0,
(s = s.sashes.find((function(e) {

    return e.sashNumber   == =  n.sashNumber
}
)))instanceof m.PushSash ? l = s.hardwareManager.handle : s instanceof m.SlideSash ? l = o(s.hardwareManager.locks, s.hardwareManager.lock2s).find((function(e) {

    return !e.hidden  &&  !e.dimToSash.hidden
}
)) : s instanceof m.FoldSash  &&  (l = s.hardwareManager.handle),
l  &&  (l.dimToSash.displayLength = n.value,
l.dimToSash.draw(t, !0))))
}
)),
t.refresh()
}
,
v.prototype.mockTargetsForOfferPrice = function() {

    var e = this.shapeManager.shapem
    ,
    t = this.shapeManager.couples
    ,
    n = e.map((function(e) {

        return e.sashManager.allSashes
    }
)).flat()
,
r = n.filter((function(e) {

    return e.type   == =  m.ShapeType.Sash  ||  e.type   == =  m.ShapeType.KfcSash
}
))
,
i = [];
d.DrawParams.Ins.fixedSashToFixedGlass  &&  (i = r.filter((function(e) {

    return e instanceof m.SlideSash  &&  e.isFixed
}
)),
r = r.filter((function(e) {

    return !(e instanceof m.SlideSash  &&  e.isFixed)
}
)));
var a = n.filter((function(e) {

    return e.type   == =  m.ShapeType.Screen
}
))
,
s = n.filter((function(e) {

    return e.type   == =  m.ShapeType.ShadePushSash
}
))
,
l = e.map((function(e) {

    return e.sashManager.doubleSashes
}
)).flat()
,
h = e.map((function(e) {

    return e.sashManager.doubleKfcSashes
}
)).flat()
,
c = e.map((function(e) {

    return e.sashManager.thefts
}
)).flat()
,
u = e.map((function(e) {

    return e.mulManager.glasses.filter((function(e) {

        return e.type   == =  m.ShapeType.Glass
    }
))
}
)).flat();
function p(e) {

    return e.parent instanceof m.Fold ? "fold" : e.parent instanceof m.DoubleSash ? "doubleSash" : "sash"
}
function g(e) {

    return e instanceof m.PushSash ? e.sashAssignWay : ""
}
function y(e) {

    return e instanceof m.PushSash  &&  e.isDoor
}
function v(e) {

    return e instanceof m.PushSash  &&  e.slide  ! ==   f.OpenDirection.None
}
d.DrawParams.Ins.fixedSashToFixedGlass  &&  (w = i.map((function(e) {

    return e.mulManager.glasses.filter((function(e) {

        return e.type   == =  m.ShapeType.Glass
    }
))
}
)).flat(),
u.push.apply(u, o(w)));
n = e.map((function(e) {

    return e.mulManager.glasses.filter((function(e) {

        return e.type   == =  m.ShapeType.Shade
    }
))
}
)).flat(),
i = r.map((function(e) {

    return e.mulManager.glasses.filter((function(e) {

        return e.type   == =  m.ShapeType.Glass
    }
))
}
)).flat();
var w = t.filter((function(e) {

    return e.type   == =  m.ShapeType.CornerJoiner
}
));
t = t.filter((function(e) {

    return e.type   == =  m.ShapeType.Connector
}
)),
e = e.map((function(e) {

    return {

        type: "frame",
        innerPoly: !0,
        originArea: e.polygon.area,
        rectArea: e.polygon.rectArea,
        arcBoxArea: e.polygon.arcBoxArea,
        frameId: e.topFrame.id
    }
}
)),
r = r.map((function(e) {

    return {

        type: "sash",
        innerPoly: !0,
        originArea: e.polygon.area,
        frameId: e.topFrame.id,
        hostType: p(e),
        sashAssignWay: g(e),
        isDoor: y(e),
        isSlide: v(e),
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        mulsCount: e.mulManager.bars.length,
        mulHeight: e.mulHeight,
        inScreenSashGroup: e.inScreenSashGroup,
        distanceToSash: e instanceof m.PushSash  &&  e.handleHeight
    }
}
)),
a = a.map((function(e) {

    return {

        type: "screen",
        innerPoly: !0,
        originArea: e.polygon.area,
        frameId: e.topFrame.id,
        hostType: p(e),
        sashAssignWay: g(e),
        isDoor: y(e),
        isSlide: v(e),
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        mulsCount: e.mulManager.bars.length,
        mulHeight: e.mulHeight,
        inScreenSashGroup: e.inScreenSashGroup,
        distanceToSash: e instanceof m.PushSash  &&  e.handleHeight
    }
}
)),
s = s.map((function(e) {

    return {

        type: "sashShade",
        innerPoly: !0,
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id
    }
}
)),
h = o(l, h).map((function(e) {

    return {

        type: "doubleSash",
        innerPoly: !0,
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id,
        sashAssignWay: e.sashAssignWay,
        isDoor: e.isDoor
    }
}
)),
c = c.map((function(e) {

    return {

        type: "antiTheft",
        innerPoly: !0,
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id
    }
}
)),
u = u.map((function(e) {

    return {

        type: "fixedGlass",
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id,
        specs: e.glassSpec.spec,
        thickness: e.glassSpec.thickness,
        innerPoly: !e.polygon.isRectangle(),
        serial: e.serial.text
    }
}
)),
n = n.map((function(e) {

    return {

        type: "fixedShade",
        innerPoly: !0,
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id
    }
}
)),
i = i.map((function(e) {

    return {

        type: "sashGlass",
        originArea: e.polygon.area,
        width: e.polygon.boxWidth,
        height: e.polygon.boxHeight,
        frameId: e.topFrame.id,
        specs: e.glassSpec.spec,
        thickness: e.glassSpec.thickness,
        innerPoly: !e.polygon.isRectangle()
    }
}
)),
w = w.map((function(e) {

    return {

        type: "cornerJoiner",
        length: e.length,
        target: {

            profileSize: e.profileSize,
            origin_angle: e.skewAngle
        }
}
}
)),
t = t.map((function(e) {

    return {

        type: "connector",
        length: e.length,
        profileSize: e.profileSize
    }
}
));
return o(e, r, a, s, h, c, u, n, i, w, t)
}
,
n = v,
t.CcBar = n
}
