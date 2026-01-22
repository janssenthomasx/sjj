/**
 * Module: Frame
 * Original ID: 346
 * Exports: Frame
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
o = this  &&  this.__read  ||  function(e, t) {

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
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__values  ||  function(e) {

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
l = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Frame = void 0;
var h,
c = l(n(0)),
u = n(4),
p = n(8),
d = n(82),
f = n(7),
g = n(11),
y = n(5),
m = n(10),
v = n(2),
w = n(13),
b = n(1);
h = b.Shape,
i(S, h),
S.prototype.updatePullingHeightLabels = function() {

    var e = this
    ,
    t = this.pullingHeightLabels.splice(this.mulManager.splitter.pullingHeights.length);
    this.mulManager.splitter.pullingHeights.forEach((function(t, n) {

        e.pullingHeightLabels[n]  ||  (e.pullingHeightLabels[n] = new b.Label(e, c.default.point(), ""));
        var r = e.pullingHeightLabels[n];
        r.fontSize = p.DrawParams.Ins.dimFontSize,
        r.text = "△" + t.height.toString(),
        n = e.mulManager.splitter.subs.find((function(e) {

            return !e.IsMullion  &&  e.polyId.equalTo(t.polyId)
        }
)).polygon.box.center,
n = c.default.segment(n, n.translate(c.default.vector(0, 999999))),
n = e.polygon.boundary.intersect(n)[0],
r.position = n,
r.position = r.position.translate(c.default.vector(0, r.fontSize / 2 - 20)),
r.hidden = 0   == =  t.height,
r.updatePoly()
}
)),
t.forEach((function(e) {

    e.remove(),
    e.recycle()
}
))
}
,
S.prototype.updateLabel = function() {

    this.polygon.isEmpty  ||  (this.label.hidden = !this.turned,
    this.label.position = this.polygon.box.low.translate(c.default.vector(30, -this.label.fontSize / 2 - 10)),
    this.label.updatePoly())
}
,
Object.defineProperty(S.prototype, "defaultSashAssignWay", {

    get: function() {

        return this.openToward   == =  w.OpenToward.Inward ? b.PushSashAssignWay.InwardLeft : b.PushSashAssignWay.OutwardLeft
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(S.prototype, "groundLine", {

    get: function() {

        var e = this
        , t = this.polygon.box;
        return this.view.shapeManager.walls.forEach((function(n) {

            (n.polygon.isSibling(e.polygon)  ||  n.isBackground)  &&  (t = t.merge(n.polygon.box))
        }
)),
c.default.line(c.default.point(0, t.ymax), c.default.vector(0, 1))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(S.prototype, "dragModify", {

    get: function() {

        return p.DrawParams.Ins.dragModifyOnFrame
    },
enumerable: !1,
configurable: !0
}),
S.prototype.getIDimInfo = function(e) {

    var t = [];
    return (e = void 0  ! ==   e  &&  e) ? t.push.apply(t, a(this.dim.diMgr.allDims)) : t.push.apply(t, a(this.dim.diMgr.visualDims)),
    t.push.apply(t, a(this.extraDimManager.extraDims)),
    t.push.apply(t, a(this.sashManager.dims)),
    t
}
,
S.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    h.prototype.recycle.call(this, !0),
    this.gshape  &&  ((e = this.gshape).moveTo(e.getLayer()),
    e.hide(),
    this.gshape = void 0)
}
,
S.prototype.addMullion = function(e) {

    return this.sashManager.addMullion(e) ? (this.updateFrame(!0),
    !0) : (e = this.mulManager.addMullion(e),
    e  &&  this.updateFrame(!0),
    e)
}
,
S.prototype.addDecorationBar = function(e, t) {

    var n = this.sashManager.addDecorationBar(e, t);
    return n   == =  w.addDecorationBarRet.notInArea ? this.mulManager.addDecorationBar(e, t)   == =  w.addDecorationBarRet.create : n   == =  w.addDecorationBarRet.create
}
,
S.prototype.drag = function(e, t, n) {

    return void 0   == =  n  &&  (n = c.default.point()),
    n = this.dragFrame(e, t, n),
    t = this.dragMullion(e, t),
    n  ||  t
}
,
S.prototype.dragInner = function(e, t, n) {

    return e.where   == =  b.ShapeType.SashMullion  ||  e.where   == =  b.ShapeType.ScreenMullion ? this.sashManager.dragInnerMullion(e, t, n) : e.parentId   == =  this.id  &&  (this.mulManager.hasSplitBar  &&  this.frameManager.recreateBars(),
    this.mulManager.dragInnerMullion(e, t, n),
    this.sashManager.recreate(this.mulManager.findPoly),
    this.dim.updatePoly(this.polygon),
    this.extraDimManager.updatePoly(this.polygon),
    !0)
}
,
S.prototype.dragMullion = function(e, t) {

    return e.where   == =  b.ShapeType.SashMullion  ||  e.where   == =  b.ShapeType.ScreenMullion  ||  e.where   == =  b.ShapeType.KfcWaist  ||  e.where   == =  b.ShapeType.ShadePushSashMullion ? this.sashManager.dragMullion(e, t) : e.where   == =  b.ShapeType.FrameMullion  &&  e.parentId   == =  this.id  &&  (this.mulManager.hasSplitBar  &&  this.frameManager.recreateBars(),
    this.mulManager.dragMullion(e, t),
    this.dim.updatePoly(this.polygon),
    this.updatePullingHeightLabels(),
    this.sashManager.recreate(this.mulManager.findPoly),
    this.topView.updatePoly(this.polygon),
    this.extraDimManager.updatePoly(this.polygon),
    !0)
}
,
S.prototype.dragFrame = function(e, t, n) {

    return void 0   == =  n  &&  (n = c.default.point()),
    e.where   == =  b.ShapeType.Frame  &&  !!this.frameManager.dragFrame(e, t, n)  &&  (this.updateFrame(),
    !0)
}
,
S.prototype.addSash = function(e, t) {

    void 0   == =  t  &&  (t = b.ShapeType.Sash);
    var n = this.mulManager.hitTest(e);
    return void 0  ! ==   n  &&  (e = this.sashManager.addSash(n, t),
    e  &&  this.mulManager.removeFiller(n.polyId),
    this.topView.updatePoly(),
    t = this.sashManager.thefts.find((function(e) {

        return e.polyId.equalTo(n.polyId)
    }
)),
t  &&  (t.updatePoly(t.polygon),
t.draw(this.view)),
e)
}
,
S.prototype.addKfcSash = function(e, t) {

    return void 0   == =  t  &&  (t = b.ShapeType.Sash),
    e = this.mulManager.hitTest(e),
    void 0  ! ==   e  &&  (t = this.sashManager.addKfcSash(e, t),
    t  &&  this.mulManager.removeFiller(e.polyId),
    this.topView.updatePoly(),
    t)
}
,
S.prototype.addDoubleKfcSash = function(e) {

    var t = this.mulManager.hitTest(e);
    return void 0  ! ==   t  &&  (e = this.sashManager.addDoubleKfcSash(t),
    e  &&  this.mulManager.removeFiller(t.polyId),
    this.topView.updatePoly(),
    e)
}
,
S.prototype.addDoubleSash = function(e, t) {

    return void 0   == =  t  &&  (t = b.ShapeType.DoubleSash),
    e = this.mulManager.hitTest(e),
    void 0  ! ==   e  &&  (t = this.sashManager.addDoubleSash(e, t),
    t  &&  this.mulManager.removeFiller(e.polyId),
    this.topView.updatePoly(),
    t)
}
,
S.prototype.addShutter = function(e) {

    var t = this.mulManager.hitTest(e);
    return void 0  ! ==   t  &&  (e = this.sashManager.addShutter(t),
    e  &&  this.mulManager.removeFiller(t.polyId),
    e)
}
,
S.prototype.addFold = function(e, t) {

    return void 0   == =  t  &&  (t = b.ShapeType.FoldSash),
    e = this.mulManager.hitTest(e),
    void 0  ! ==   e  &&  (t = this.sashManager.addFold(e, t),
    t  &&  this.mulManager.removeFiller(e.polyId),
    this.topView.updatePoly(),
    t)
}
,
S.prototype.addShadePushSash = function(e) {

    var t = this.mulManager.hitTest(e);
    return void 0  ! ==   t  &&  (e = this.sashManager.addShadePushSash(t),
    e  &&  this.mulManager.removeFiller(t.polyId),
    this.topView.updatePoly(),
    e)
}
,
S.prototype.addDoubleShadePushSash = function(e) {

    var t = this.mulManager.hitTest(e);
    return void 0  ! ==   t  &&  (e = this.sashManager.addDoubleShadePushSash(t),
    e  &&  this.mulManager.removeFiller(t.polyId),
    this.topView.updatePoly(),
    e)
}
,
S.prototype.addExtraDim = function(e) {

    this.extraDimManager.addExtraDim(e)
}
,
S.prototype.deleteExtraDim = function(e) {

    this.extraDimManager.extraDims.delete(e)
}
,
S.prototype.addSlide = function(e, t) {

    var n = this;
    e = this.mulManager.hitTest(e);
    return void 0  ! ==   e  &&  (t = this.sashManager.addSlide(e, t),
    t  &&  (this.polygon.isRectangle()  &&  this.polygon.vertices.forEach((function(e, t) {

        return n.frameManager.setJointWay(t, p.DrawParams.Ins.slideFrameEdgeJointWay, n.view)
    }
)),
e.isRectangle()  &&  this.adjustSlideDim(),
this.mulManager.removeFiller(e.polyId)),
this.topView.updatePoly(),
t)
}
,
S.prototype.adjustSlideDim = function() {

    var e = this;
    this.mulManager.bars.forEach((function(t) {

        var n, r, i, o, a, s, l;
        t.polygon.mulShape instanceof c.default.Segment  &&  v.Utils.isSegHorizontal(t.polygon.mulShape)  &&  (n = t,
        i = g.EdgeFinder.Instance.find(g.Direction.Down, n.polygon.edges, n.polygon.orientation),
        o = e.sashManager.slides.find((function(e) {

            return v.Utils.polyConcideSeg(e.polygon, i)
        }
)),
a = g.EdgeFinder.Instance.find(g.Direction.Up, n.polygon.edges, n.polygon.orientation),
s = e.sashManager.slides.find((function(e) {

    return v.Utils.polyConcideSeg(e.polygon, a)
}
)),
(l = e.mulManager.dockMgr.getDockEdge(n.polyId, e))  &&  l instanceof c.default.Segment  &&  v.Utils.isSegVertical(l)  &&  (t = l.start.y < l.end.y ? d.AlignTypeEnum.right : d.AlignTypeEnum.left,
l = l.start.y < l.end.y ? d.AlignTypeEnum.left : d.AlignTypeEnum.right,
r = void 0   == =  o  &&  void 0   == =  s  ||  o  &&  s ? d.AlignTypeEnum.center : o ? t : l,
n.dimAlignment = l = r,
e.mulManager.splitter.lines[n.polyId.idx].alignType = l,
w.MullionManager.allBarsAlignedWith(n).forEach((function(e) {

    e.bar.dimAlignment = r,
    e.iHost.mulManager.splitter.lines[e.bar.polyId.idx].alignType = r
}
))))
}
)),
this.dim.updatePoly()
}
,
S.prototype.translate = function(e) {

    this.frameManager.translate(e),
    this.mulManager.translate(e),
    this.sashManager.translate(e),
    this.dim.translate(e),
    this.topView.translate(e),
    this.extraDimManager.translate(e),
    this.serial.translate(e)
}
,
S.prototype.toJSON = function() {

    return {

        uid: this.uid,
        type: this.type,
        ps: this.profileSizeManager.toJSON(),
        polygon: this.polygon.toJSON(),
        fm: this.frameManager.toJSON(),
        mm: this.mulManager.toJSON(),
        sm: this.sashManager.toJSON(),
        cm: this.colorManager.toJSON(),
        tv: this.topView.toJSON(),
        dm: this.dim.toJSON(),
        edm: this.extraDimManager.toJSON(),
        lds: this.lockDragSize,
        ser: this.serial.toJSON(),
        tn: this.turned,
        esr: this.equalSplitRatios,
        ies: this.ignoreEqualSplit.map((function(e) {

            return e.toJSON()
        }
)),
ot: this.openToward
}
}
,
S.prototype.deserialize = function(e, t) {

    var n = this;
    this.uid = e.uid  ||  0,
    this.profileSizeManager.deserialize(e.ps),
    this.colorManager.deserialize(e.cm, t, (function(e) {

        e  &&  (n.draw(e),
        e.activeLayer.draw())
    }
));
var r = b.PolyParser.parse(e.polygon);
this.mulManager.deserialize(e.mm),
e.mm  &&  e.mm.dbs  &&  this.mulManager.decorationBarManager.deserialize(e.mm.dbs),
this.sashManager.deserialize(e.sm),
this.frameManager.deserialize(e.fm),
this.topView.deserialize(e.tv),
this.extraDimManager.deserialize(e.edm),
this.dim.polygon = r,
this.dim.deserialize(e.dm),
this.frameManager.recreated(r, t),
this.lockDragSize = !!e.lds,
e.ser  &&  this.serial.deserialize(e.ser, t),
this.turned = !!e.tn  &&  e.tn,
this.equalSplitRatios = e.esr  ||  [],
e.ies  &&  (this.ignoreEqualSplit = e.ies.map((function(e) {

    return v.PolyId.createByJson(e)
}
))),
e.ot  &&  (this.openToward = e.ot),
p.DrawParams.Ins.pullingHeightMigrate  &&  this.polygon.pullingHeightMigration(this.mulManager, this.frameManager)
}
,
S.prototype.hitBar = function(e, t) {

    var n = this.frameManager
    ,
    r = n.hitBar(e, t);
    r   == =  v.HitResult.All  &&  this.polygon.raiseFrameEvent(this),
    void 0  ! ==   n.activeBarIndex  &&  t.eventBus.emit({

        type: f.EventType.frame_bar_dim,
        payload: new f.FrameBarDim(n.bars[n.activeBarIndex], t)
    });
var i = this.sashManager.hitBar(e, t);
n = v.HitResult.None;
return (n = i ? n : this.mulManager.hitBar(e, t))  ! ==   v.HitResult.None  &&  (this.frameManager.hideAssist(),
this.frameManager.highlight(!1)),
t = this.dim.hitBar(e, t),
r  ! ==   v.HitResult.None  ||  i  ||  n  ! ==   v.HitResult.None  ||  t
}
,
S.prototype.updateFrame = function(e) {

    (e = void 0  ! ==   e  &&  e)  &&  this.frameManager.recreateBars(),
    this.mulManager.updatePoly(),
    this.sashManager.recreate(this.mulManager.findPoly),
    this.dim.updatePoly(this.polygon),
    this.add(this.dim),
    this.topView.updatePoly(this.polygon),
    this.add(this.topView),
    this.extraDimManager.updatePoly(this.polygon),
    this.serial.updatePoly(),
    this.add(this.serial),
    this.updateLabel(),
    this.add(this.label),
    this.polygon.updatePullingHeightLabel(this.pullingHeightLabel),
    this.updatePullingHeightLabels(),
    this.add(this.pullingHeightLabel),
    this.add(this.borders),
    this.borders.updatePoly()
}
,
S.prototype.showExtraDimAngle = function(e) {

    var t = this;
    (e = void 0   == =  e  ||  e)  &&  this.extraDimManager.extraDims.forEach((function(e) {

        e instanceof b.ExtraDimAngle  &&  e.remove()
    }
));
var n = this.polygon.edges.length;
this.polygon.edges.forEach((function(e, r) {

    var i = t.polygon.edges[(r - 1 + n) % n];
    t.polygon.edges[r]instanceof c.default.Segment  &&  i instanceof c.default.Segment  &&  (r = new b.ExtraDimAngle(t.polygon.polygon.vertices[v.Utils.getNextIdx(r, n)], t),
    v.Utils.isZero(r.value)  ||  v.Utils.isZero(r.value - 90)  ||  r.host.addExtraDim(r))
}
))
}
,
S.prototype.updatePoly = function(e) {

    this.updateFrame(!0)
}
,
S.prototype.hideAssist = function() {

    this.frameManager.hideAssist(),
    this.sashManager.hideAssist(),
    this.mulManager.hideAssist()
}
,
S.prototype.snapVertex = function(e, t) {

    if (t  ! ==   this.id)
    return this.frameManager.snapVertex(e)
}
,
S.prototype.snapEdge = function(e, t, n) {

    var r,
    i;
    if (!(n instanceof S  &&  n.id   == =  this.id))
    try {

        for (var o = s([this.frameManager, this.mulManager, this.sashManager]), a = o.next(); !a.done; a = o.next()) {

            var l = a.value.snapEdge(e, t, n);
            if (l)
            return l
        }
} catch (e) {

r = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (r)
throw r.error
}
}
}
,
S.prototype.delete = function(e) {

    var t = this;
    return this.selected ? (this.hideAssist(),
    this.remove(),
    !0) : (this.extraDimManager.extraDims.forEach((function(e) {

        e.delete(t.view)
    }
)),
this.mulManager.delete(e, this.sashManager),
this.frameManager.recreateBars(),
this.sashManager.delete(this.mulManager.addFiller, e),
this.dim.updatePoly(),
this.topView.updatePoly(),
this.adjustSlideDim(),
this.updatePoly(),
this.draw(e),
!1)
}
,
Object.defineProperty(S.prototype, "usedPoly", {

    get: function() {

        return this.sashManager ? this.sashManager.usedPoly : []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(S.prototype, "avaiablePoly", {

    get: function() {

        return this.mulManager ? this.mulManager.splitter.avaiablePoly : this.frameManager.innerPoly.map((function(e) {

            return e.clone()
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(S.prototype, "selected", {

    get: function() {

        return this.frameManager.selected
    },
enumerable: !1,
configurable: !0
}),
S.prototype.boxWithoutTransform = function(e) {

    void 0   == =  e  &&  (e = 0);
    var t = new b.WinPolygon(this.polygon.box.toSegments())
    ,
    n = (t = 0 < e ? t.parallelPoly(e, !1) : t).box;
    return this.sashManager.sashes.forEach((function(e) {

        var t = e.box();
        isNaN(t.xmax)  ||  (n = n.merge(e.box()))
    }
)),
t = this.dim.box,
n = isNaN(t.xmax) ? n : n.merge(t),
this.extraDimManager.extraDims.forEach((function(e) {

    var t = e.hitPolygon().box;
    void 0   == =  t  ||  isNaN(t.xmin)  ||  isNaN(t.xmax)  ||  isNaN(t.ymin)  ||  isNaN(t.ymax)  ||  (n = n.merge(e.hitPolygon().box))
}
)),
n
}
,
Object.defineProperty(S.prototype, "box", {

    get: function() {

        var e = this.boxWithoutTransform(300)
        , t = this.getParentMatrices();
        e = new b.WinPolygon(e.toSegments()).clone().transform(v.Utils.applyMatrixMultiply(t)).box;
        return this.topView.box.merge(e)
    },
enumerable: !1,
configurable: !0
}),
S.prototype.changePolygon = function(e, t) {

    this.frameManager.recreated(this.polygon.genPolygon(e), t)
}
,
S.prototype.getPointPosition = function(e, t) {

    function n(t, n) {

        var r,
        i = !1;
        return t.polygon.vertices.forEach((function(t, o) {

            i  ||  t.equalTo(e)  &&  (i = !0,
            (r = new b.FrameRelationData(b.FrameRelationEnum.frame, o)).frameIdx = n)
        }
)),
i ? r : (t = t.mulManager.dockMgr.findPt(e)) ? ((r = new b.FrameRelationData(b.FrameRelationEnum.dock, t.pid.idx)).dock = {

    dockId: t.pid,
    polyId: t.dd.idx.clone()
},
r.frameIdx = n,
r) : void 0
}
var r = this;
if (t = void 0  ! ==   t  &&  t) {

    if (t = this.view.shapeManager.shapem.indexOf(this),
    o = n(this, a = -1   == =  t ? this.view.shapeManager.shapem.length : t))
    return o
} else {

var i = this.view.shapeManager.shapem.map((function(e) {

    return e
}
));
i.find((function(e) {

    return e.id   == =  r.id
}
))  ||  i.push(this);
for (var o, a = 0; a < i.length; a++)
if (o = n(i[a], a))
return o
}
}
,
S.prototype.tweakCouple = function(e, t, n, r, i, a) {

    var s,
    l,
    h,
    u,
    p,
    d,
    f = t.contains(r.start),
    g = t.contains(r.end);
    (f  ||  g)  &&  (p = function(e, t, n, r, i, o) {

        return e = n.distanceTo(e.start)[0] / e.length,
        e = c.default.vector(t.start, t.end).multiply(e),
        e = c.default.point(t.start.x + e.x, t.start.y + e.y),
        [c.default.vector(n, e), i ? v.Utils.getPrevIdx(r, o) : v.Utils.getNextIdx(r, o)]
    }
,
d = a.polygon.edges.length,
f  &&  g ? (s = (h = o(p(t, n, r.start, i, !0, d), 2))[0],
l = h[1],
h = (u = o(p(t, n, r.end, i, !1, d), 2))[0],
u = u[1],
0 < c.default.vector(r.end, r.start).dot(e) ? (a.dragLength(l, s),
a.dragLength(u, h)) : (a.dragLength(u, h),
a.dragLength(l, s))) : f ? (s = (f = o(p(t, n, r.start, i, !0, d), 2))[0],
l = f[1],
a.dragLength(l, s)) : g  &&  (h = (d = o(p(t, n, r.end, i, !1, d), 2))[0],
u = d[1],
a.dragLength(u, h)))
}
,
S.prototype.tweakCoupleHelper = function(e, t, n, r, i) {

    var o = this;
    n.forEach((function(n, a) {

        a  ! ==   r  &&  n instanceof c.default.Segment  &&  e.shapeManager.couples.forEach((function(r) {

            var s = g.EdgeFinder.Instance.findConnectedEdge(n, [r]);
            s.bar  &&  r.length   == =  n.length  &&  (o.tweakCouple(t, n, i[a], r.polygon.edges[s.edgeIndex], s.edgeIndex, r),
            r.updatePoly(),
            r.draw(e))
        }
))
}
))
}
,
S.prototype.handleWall = function(e, t, n, r) {

    var i = this
    ,
    o = [];
    return r.shapeManager.walls.forEach((function(r) {

        var a = !1
        , s = r.snapToFrame(i);
        s  &&  (v.Utils.segCoincide(s, e) ? (r.translate(n.subtract(n.projectionOn(c.default.vector(s.start, s.end)))),
        a = !0) : v.Utils.isSegHorizontal(e)  &&  v.Utils.isSegVertical(s) ? (r.onEditHeight((r.polygon.box.ymax - r.polygon.box.ymin) * t),
        a = !0) : v.Utils.isSegVertical(e)  &&  v.Utils.isSegHorizontal(s)  &&  (r.onEditWidth((r.polygon.box.xmax - r.polygon.box.xmin) * t),
        a = !0),
        a  &&  o.push(r))
    }
)),
o
}
,
S.prototype.handlePolygon = function(e, t, n, r, i) {

    void 0   == =  i  &&  (i = !0);
    var o,
    a,
    s = this.polygon.box.xmax - this.polygon.box.xmin,
    l = this.polygon.box.ymax - this.polygon.box.ymin;
    !this.polygon.isRectangle()  ||  this.polygon instanceof b.TrapezoidPoly ? this.polygon = this.polygon.editDim(e, n, r) : v.Utils.isSegHorizontal(t) ? (this.resize(s, l * n, i),
    o = this.polygon.edge(e),
    a = c.default.vector(0, o.middle().y - t.middle().y),
    this.translate(a)) : v.Utils.isSegVertical(t) ? (this.resize(s * n, l, i),
    o = this.polygon.edge(e),
    a = c.default.vector(o.middle().x - t.middle().x, 0),
    this.translate(a)) : this.polygon = this.polygon.editDim(e, n, r)
}
,
S.prototype.handleConnectedComponent = function(e, t, n, r, i, o) {

    var a,
    s = this.polygon.edge(i);
    s instanceof c.default.Segment  &&  v.Utils.isParallel(c.default.line(s.start, s.end), c.default.line(e.start, e.end))  &&  (this.tweakCoupleHelper(r, n, o, i, this.polygon.edges),
    a = v.Utils.getParallelVec(c.default.line(e.start, e.end), c.default.line(s.start, s.end)),
    t.forEach((function(e) {

        e.translate(a),
        e instanceof S  &&  e.sashManager.sashes.forEach((function(e) {

            e.opened  &&  e.draw(r)
        }
))
}
)),
t.filter((function(e) {

    return e instanceof b.CornerJoiner
}
)).forEach((function(e) {

    e.skewFrame(r)
}
)),
new g.FrameUtil(r).getFrameConnectedComponents(this).filter((function(e) {

    return e instanceof S
}
)).forEach((function(e) {

    e.extraDimManager.extraDims.forEach((function(t) {

        t.updatePoly(e.polygon),
        t.draw(r)
    }
))
}
)))
}
,
S.prototype.editDimInfo = function(e, t, n, r) {

    var i,
    o,
    a,
    s,
    l,
    h = e.targetBar,
    u = e.dir,
    p = this.polygon.controlDimFlag,
    d = t / n;
    p ? this.editDim(h.polygon.polyId.idx, d, u.multiply(i = t - n), this.view) : (l = !1,
    a = (o = e.isReverse(r)) ? v.Utils.getPrevIdx(h.polygon.polyId.idx, this.polygon.vertices.length) : h.polygon.polyId.idx,
    e = (s = this.polygon.edges)[(a + s.length - 1) % s.length],
    r = s[a],
    e instanceof c.default.Segment  &&  r instanceof c.default.Segment  &&  (s = c.default.vector(e.start.x - e.end.x, e.start.y - e.end.y),
    e = c.default.vector(r.end.x - e.end.x, r.end.y - e.end.y),
    v.Utils.isZero(s.dot(e))  &&  (l = !0)),
    i = o ? n - t : t - n,
    l ? (l = void 0,
    l = !p  &&  o ? v.Utils.getPrevIdx(h.polygon.polyId.idx, this.polygon.vertices.length, 2) : h.polygon.polyId.idx,
    this.editDim(l, d, u.multiply(i), this.view)) : this.editDimVertex(a, u.multiply(i)))
}
,
S.prototype.editDim = function(e, t, n, r, i) {

    void 0   == =  i  &&  (i = !0);
    var o,
    a = this.polygon.edge(e),
    s = this.polygon.edges,
    l = new g.FrameUtil(r).getFrameEdgeConnectedComponents(this, e);
    a  &&  a instanceof c.default.Segment ? (o = this.handleWall(a, t, n, r),
    l = l.filter((function(e) {

        return o.every((function(t) {

            return t  ! ==   e
        }
))
}
)),
this.handlePolygon(e, a, t, n, i),
y.EditSplitterTool.handleExtraDim(this, r),
this.handleConnectedComponent(a, l, n, r, e, s)) : this.polygon = this.polygon.editDim(e, t, n)
}
,
S.prototype.editDimVertex = function(e, t) {

    var n = new b.DescriptivePolygonPoints(this.polygon);
    n.vertexes[e] = n.vertexes[e].translate(t),
    n = n.buildWinEdges(),
    this.polygon = this.polygon.cloneWith(n)
}
,
S.prototype.editArcDim = function(e, t) {

    var n = this.polygon.edges
    ,
    r = n[e]
    ,
    i = r.start
    ,
    o = r.end
    ,
    a = c.default.segment(i, o).middle();
    r = c.default.segment(a, r.middle()),
    a = v.Utils.lineDirPt(r, t, a),
    a = m.ArcUtils.CreateArcFrom3Points(i, o, a);
    !(n[e] = a).counterClockwise  &&  c.default.Utils.EQ_0(a.startAngle - 2 * Math.PI)  &&  (a = c.default.arc(a.center, a.r.valueOf(), a.startAngle - 2 * Math.PI, a.endAngle, a.counterClockwise),
    n[e] = a),
    this.polygon = this.polygon.cloneWith(n)
}
,
S.prototype.editChordDim = function(e, t) {

    var n = this.polygon.edges
    ,
    r = n[e]
    ,
    i = r.start;
    r = r.end,
    r = c.default.segment(i, r),
    t = v.Utils.lineDirPt(r, t, i),
    i = new b.DescriptivePolygonPoints(this.polygon);
    i.vertexes[(e + 1) % n.length] = t,
    this.polygon = this.polygon.cloneWith(i.buildWinEdges())
}
,
S.prototype.resize = function(e, t, n) {

    void 0   == =  n  &&  (n = !0);
    var r = this.recordMullionPosition(this)
    ,
    i = this.polygon.box
    ,
    o = i.center.clone()
    ,
    a = c.default.vector(o, c.default.point())
    ,
    s = (o = i.xmax - i.xmin,
    i = i.ymax - i.ymin,
    (new c.default.Matrix).scale(e ? e / o : 1, t ? t / i : 1));
    return this.polygon.translate(a).transform(s).translate(a.invert()),
    n ? 0 < r.length  &&  (this.frameManager.recreateBars(),
    this.recoveryMullionPosition(this, r)) : this.mulManager.splitter.lines.forEach((function(e) {

        var t, n = e.line;
        n  &&  !(n instanceof m.CutLine  ||  n instanceof c.default.Arc  ||  n instanceof c.default.Segment)  &&  (t = n.intersect(c.default.line(c.default.point(), n.norm.rotate90CCW()))[0].translate(a).transform(s).translate(a.invert()),
        e.line = c.default.line(n.norm, t))
    }
)),
this
}
,
S.prototype.recoveryMullionPosition = function(e, t) {

    var n = this;
    t.forEach((function(t) {

        var r, i, o = e.frameManager.bars.find((function(e) {

            return e.polyId.equalTo(t.framePolyId)
        }
)), a = e.mulManager.bars.find((function(e) {

    return e.polyId.equalTo(t.mulPolyId)
}
));
o  &&  a  &&  (r = n.barDistance(a, o))  &&  (o = t.distance[1].tangentInStart(),
e.mulManager.splitter.lines[a.polyId.idx].line instanceof c.default.Line  &&  (r = r[0] - t.distance[0],
i = o.multiply(r),
e.mulManager.splitter.dragLine(t.mulPolyId.idx, i, a),
t.aligns.forEach((function(t) {

    return e.mulManager.dragMullion(t, i)
}
))))
}
))
}
,
S.prototype.getMulShape = function(e) {

    if (e  &&  (e = e.polygon.mulShape,
    e  &&  !(e instanceof m.SimpleLine  ||  e instanceof c.default.Arc)))
    return e
}
,
S.prototype.barDistance = function(e, t) {

    if (e = this.getMulShape(e),
    t = this.getMulShape(t),
    e  &&  t  &&  v.Utils.isParallel(e, t))
    return e.middle().distanceTo(c.default.line(t.start, t.end))
}
,
S.prototype.recordMullionPosition = function(e) {

    var t = this
    ,
    n = []
    ,
    r = [];
    return e.sashManager.sashes.forEach((function(i) {

        var o;
        r.some((function(e) {

            return i.polyId.equalTo(e)
        }
))  ||  (r.push(i.polyId),
[[(o = i.polygon.edDock.docks)[0], o[2]], [o[1], o[3]]].forEach((function(r) {

    var i = r.find((function(e) {

        return e.type   == =  v.DockType.Frame
    }
))
, o = r.find((function(e) {

    return e.type   == =  v.DockType.Mullion
}
));
if (i  &&  o) {

    var a = i.dockBar(e);
    r = o.dockBar(e);
    if (!a)
    throw new Error("no frame bar found");
    if (!r)
    throw new Error("no frame bar found");
    i = t.barDistance(r, a),
    i  &&  (o = w.MullionManager.allBarsAlignedWith(r).filter((function(t) {

        return t.iHost   == =  e
    }
)).map((function(e) {

    return e.bar
}
)),
n.push({

    mulPolyId: r.polyId,
    framePolyId: a.polyId,
    distance: i,
    aligns: o
}))
}
}
)))
}
)),
n
}
,
S.prototype.findBarByPolyId = function(e) {

    return a(this.frameManager.bars, this.mulManager.bars).find((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
S.prototype.isCornerJoinerRoot = function() {

    var e = this
    ,
    t = !1
    ,
    n = !1;
    return this.view.shapeManager.cornerJoiners.forEach((function(r) {

        var i = r.hostFrame;
        i  &&  (i.id   == =  e.id  &&  (t = !0),
        new g.FrameUtil(e.view).getCoupleEdgeConnectedComponents(r, r.cornerEdge).find((function(t) {

            return t.id   == =  e.id
        }
))  &&  i.id  ! ==   e.id  &&  (n = !0))
}
)),
!!t  &&  !n
}
,
S.prototype.connectWalls = function() {

    var e = this
    ,
    t = [];
    return this.view.shapeManager.walls.forEach((function(n) {

        g.EdgeFinder.Instance.isPolygonConnected(e.polygon, n.polygon)  &&  t.push(n)
    }
)),
t
}
,
Object.defineProperty(S.prototype, "serialString", {

    set: function(e) {

        this.serial.text = e,
        this.serial.updatePoly(),
        this.serial.draw(this.view)
    },
enumerable: !1,
configurable: !0
}),
S.prototype.setBarDimAlign = function(e) {

    var t,
    n,
    r = this.mulManager.bars.find((function(t) {

        return t.polyId.equalTo(e.polyId)
    }
));
if (!r) {

    var i = this.sashManager.allSashes;
    try {

        for (var o = s(i), a = o.next(); !a.done; a = o.next()) {

            var l = a.value;
            if (l.id   == =  e.parentId) {

                r = l.mulManager.bars[e.polyId.idx];
                break
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
}
r  &&  r.setBarDimAlign(this.view, this.mulManager, !1)
}
,
Object.defineProperty(S.prototype, "tCornerConnector", {

    get: function() {

        var e = this;
        return this.view.shapeManager.connectors.find((function(t) {

            return v.Utils.polyConcideSeg(e.polygon, t.tCornerEdge)
        }
))
},
enumerable: !1,
configurable: !0
}),
S.prototype.clearCornerStyle = function() {

    this.atTCorner = !1;
    var e = this.gshape
    ,
    t = this.topView.gshape;
    e.clearCache(),
    e._clearTransform(),
    t.clearCache(),
    t._clearTransform()
}
,
S.prototype.tCornerStyle = function() {

    this.atTCorner = !0;
    var e = this.topView
    ,
    t = this.gshape
    ,
    n = this.topView.gshape
    ,
    r = this.polygon.box.xmin
    ,
    i = Math.atan(1)
    ,
    o = Math.cos(i);
    i = r * (1 - o),
    r  *=  -1,
    o = (new u.Transform).skew(0, 1).translate(0, r).translate(i, 0).scale(o, 1);
    t.clearCache(),
    t.getTransform().multiply(o),
    t.moveToTop(),
    t = e.defaultOffset.add(e.offset),
    e = e.bound.xmin,
    t = t.y,
    t = (new u.Transform).translate(e, t).rotate(Math.PI / 2).translate(-e, -t),
    n.moveTo(this.view.activeLayer),
    n.clearCache(),
    n.getTransform().multiply(t)
}
,
i = S;
function S(e, t, n) {

    return void 0   == =  n  &&  (n = !1),
    e = h.call(this, b.ShapeType.Frame, e)  ||  this,
    e.view = t,
    e.uid = 0,
    e.innerPoly = [],
    e.offvec = c.default.vector(),
    e.lockDragSize = !1,
    e.turned = !1,
    e.equalSplitRatios = [],
    e.ignoreEqualSplit = [],
    e.atTCorner = !1,
    e.borders = new b.Border(e),
    e.openToward = w.OpenToward.Inward,
    e.pullingHeightLabels = [],
    e.uid = e.view.shapeManager.generateUID(),
    e.profileSizeManager = new w.ProfileSizeManager(e, t),
    e.frameManager = new w.FrameManager(e),
    e.mulManager = new w.MullionManager(e),
    e.sashManager = new w.SashManager(e, !n),
    e.colorManager = new w.ColorManager,
    e.dim = new b.Dim(e),
    e.extraDimManager = new w.ExtraDimManager(e),
    e.topView = new b.TopView(e),
    e.label = new b.Label(e, c.default.point(), "框翻转", p.DrawParams.Ins.dimFontSize / 2),
    e.label.align = b.TextAlign.Left,
    e.label.hidden = !0,
    e.updateLabel(),
    e.pullingHeightLabel = new b.Label(e, c.default.point(), "", p.DrawParams.Ins.dimFontSize),
    e.polygon.updatePullingHeightLabel(e.pullingHeightLabel),
    n = c.default.point(e.polygon.box.center.x  ||  0, (e.polygon.box.ymin  ||  0) - p.DrawParams.Ins.labelFontSize),
    e.serial = new b.Note("", n, n),
    e.serial.hidden = !p.DrawParams.Ins.frameSerialShown,
    e.borders.updatePoly(),
    e
}
t.Frame = i
}
