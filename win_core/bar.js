/**
 * Module: Bar
 * Original ID: 341
 * Exports: Bar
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
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Bar = void 0;
var l,
h = s(n(0)),
c = n(13),
u = n(8),
p = n(82),
d = n(11),
f = n(1),
g = n(2);
l = f.Shape,
i(y, l),
Object.defineProperty(y.prototype, "polyId", {

    get: function() {

        return this.polygon.polyId
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "epDock", {

    get: function() {

        return this.polygon.epDock
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "isReinforcedMul", {

    get: function() {

        return this.where   == =  f.ShapeType.FrameMullion  &&  this.parent.mulManager.splitter.lines[this.polyId.idx].reinforced
    },
enumerable: !1,
configurable: !0
}),
y.prototype.draw = function(e) {

    var t,
    n,
    r,
    i;
    this._virtual  ||  (l.prototype.draw.call(this, e),
    t = this.getDrawPoly(),
    0   == =  this.vshapes.length  &&  (this.vshapes[0] = u.Artisan.recycleShape(t, e),
    this.addToGroup(this.vshapes)),
    i = d.BarDragger.Ins.canDrag(this.where),
    r = g.ShapeColor.barNormal,
    (n = this.top)instanceof f.Frame ? (e = n.colorManager,
    r = this.where   == =  f.ShapeType.Bead ? e.beadNormal : e.barNormal) : n instanceof f.PartialSubFrame  &&  (r = n.subFrame.colorManager.barNormal),
    this.vshapes[0].setAttr("data", {

        poly: t,
        fcolor: r,
        drag: i,
        stroke: g.ShapeColor.windowStrokeColor,
        strokeWidth: u.DrawParams.Ins.windowStrokeWidth
    }),
this.vshapes[0].setAttr("robot", this),
i  &&  (i = this.polygon.editTool  ||  d.BarDragger.Ins.getTool(this.where),
this.vshapes[0].setAttr("tool", i)))
}
,
y.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e)
}
,
y.prototype.highlight = function(e) {

    this.vshapes.forEach((function(t) {

        return g.DisplayUtils.highlight(e, t)
    }
))
}
,
Object.defineProperty(y.prototype, "highlighted", {

    get: function() {

        return g.DisplayUtils.isHighlight(this.vshapes[0])
    },
enumerable: !1,
configurable: !0
}),
y.prototype.hitTest = function(e) {

    var t = g.Utils.applyMatrixMultiply(this.topFrame.getParentMatrices());
    return this.polygon.clone().transform(t).contains(e)
}
,
y.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    l.prototype.recycle.call(this, !0),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
y.prototype.translate = function(e) {

    this.polygon.translate(e),
    u.DrawParams.Ins.drawPolyType   == =  f.DrawPolyType.steelPlastic  &&  0 < this.vshapes.length  &&  this.vshapes[0]  &&  this.vshapes[0].getAttr("data")  &&  (this.vshapes[0].getAttr("data").poly = this.getDrawPoly())
}
,
y.prototype.snapEdge = function(e, t, n) {

    if (!(n instanceof y  &&  n.parentId   == =  this.parentId  &&  n.polygon.polyId.equalTo(this.polygon.polyId))  &&  (n = this.polygon.mulShape,
    n instanceof h.default.Segment  &&  !n.equalTo(e)))
    return g.Utils.canSnap(e, n, t) ? n : void 0
}
,
Object.defineProperty(y.prototype, "editTool", {

    get: function() {

        return this.vshapes[0].attrs.tool
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "virtual", {

    get: function() {

        return this._virtual
    },
set: function(e) {

    this._virtual = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "cutAngle", {

    get: function() {

        var e = [this.stAngle, this.etAngle].sort((function(e, t) {

            return e - t
        }
));
if (this.parent instanceof f.Frame  &&  this.where   == =  f.ShapeType.FrameMullion  ||  this.parent instanceof f.PushSash  &&  this.where   == =  f.ShapeType.SashMullion) {

    var t = this.parent.mulManager.splitter.lines[this.polyId.idx].start.steel
    , n = this.parent.mulManager.splitter.lines[this.polyId.idx].end.steel;
    if (t  &&  n)
    return "v-v";
    if (t  &&  !n)
    return "v-" + this.etAngle;
    if (!t  &&  n)
    return "v-" + this.stAngle
}
return e[0] + "-" + e[1]
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "stAngle", {

    get: function() {

        var e = this.polygon.stIdx;
        return -1   == =  e ? 90 : this._stetAngle(e)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "etAngle", {

    get: function() {

        var e = this.polygon.etIdx;
        return -1   == =  e ? 90 : (e = g.Utils.getPrevIdx(e, this.polygon.edges.length),
        this._stetAngle(e))
    },
enumerable: !1,
configurable: !0
}),
y.prototype._stetAngle = function(e) {

    var t = this.polygon.edges
    ,
    n = t[e];
    t = t[(e + 1) % t.length];
    return this.calcAngle(n, t)
}
,
y.prototype.calcAngle = function(e, t) {

    return t = e.tangentInEnd().invert().angleTo(t.tangentInStart()),
    t  *=  180 / Math.PI,
    +(t = 90 < (t = 180 < (t = Math.abs(t)) ? 360 - t : t) ? 180 - t : t).toFixed(1)
}
,
Object.defineProperty(y.prototype, "dimAlignment", {

    get: function() {

        return this.where   == =  f.ShapeType.SashMullion  ||  this.where   == =  f.ShapeType.ScreenMullion ? p.AlignTypeEnum.center : this.topFrame.mulManager.splitter.lines[this.polyId.idx].alignType
    },
set: function(e) {

    var t;
    this.where   == =  f.ShapeType.ScreenMullion  ||  this.where   == =  f.ShapeType.SashMullion  ||  (t = this.getRelativeDimInfo())  &&  t.filter((function(e) {

        return !!e  &&  e[0]  &&  e[1]  &&  e[2]
    }
)).forEach((function(t) {

    var n = e
    , r = t[0]
    , i = t[1];
    t = t[2];
    (g.Utils.isSegVertical(h.default.segment(t.start, t.end)) ? h.default.Utils.LE(t.start.y, r.y) : h.default.Utils.LE(t.start.x, r.x))  ||  (e   == =  p.AlignTypeEnum.left ? n = p.AlignTypeEnum.right : e   == =  p.AlignTypeEnum.right  &&  (n = p.AlignTypeEnum.left)),
    i.alignType = n
}
))
},
enumerable: !1,
configurable: !0
}),
y.prototype.getRelativeDimInfo = function() {

    var e = this
    ,
    t = [];
    if (this.topFrame.mulManager.dockMgr.forDoTask((function(n, r) {

        for (var i = 0; i < r.length; i++) {

            var o = r[i];
            if (e.polyId.equalTo(o.idx)) {

                t.push([o.pt.clone(), n, i]);
                break
            }
    }
return g.DockTaskStatus.OK
}
)),
2   == =  t.length)
return t.forEach((function(n, r) {

    var i, o, a, s, l = n[0], c = n[1], u = n[2];
    -1   == =  c.pos ? (i = e.topFrame.polygon.edge(c.idx)).start.equalTo(i.end) ? t[r] = void 0 : (o = e.topFrame.dim.diMgr.findMulDim(c.idx, u),
    n[1] = o,
    a = l.projectionOn(h.default.line(i.start, i.end)),
    n[0] = a,
    n[2] = i) : (s = e.topFrame.mulManager.bars.find((function(e) {

        return e.polyId.equalTo(c)
    }
)))  &&  s.polygon.mulShape instanceof h.default.Segment  &&  !(i = s.polygon.mulShape).start.equalTo(i.end) ? (o = e.topFrame.dim.diMgr.findInnerMulDim(c.idx, u),
n[1] = o,
a = l.projectionOn(h.default.line(i.start, i.end)),
n[0] = a,
n[2] = i) : t[r] = void 0
}
)),
t
}
,
y.prototype.setBarDimAlign = function(e, t, n) {

    var r;
    void 0   == =  n  &&  (n = !0),
    this.parent instanceof f.Frame  &&  0  ! ==   (r = c.MullionManager.allBarsAlignedWith(this)).length  &&  void 0  ! ==   t  &&  this  &&  (r = r[0].bar.dimAlignment,
    this.dimAlignment = r,
    t.splitter.lines[this.polyId.idx].alignType = r,
    t.host.updateFrame(!1),
    n  &&  t.host.draw(e))
}
,
Object.defineProperty(y.prototype, "width", {

    get: function() {

        var e = this.polygon.mulShape;
        if (!e)
        return 0;
        var t, n = this.polygon.edges;
        if (e instanceof h.default.Segment) {

            var r = h.default.line(e.start, e.end);
            return 2  ! ==   (t = n.filter((function(e) {

                return e instanceof h.default.Segment  &&  r.parallelTo(h.default.line(e.start, e.end))
            }
    ))).length ? 0 : Math.abs(t[0].distanceTo(t[1])[0])
}
return e instanceof h.default.Arc  &&  2   == =  (t = n.filter((function(t) {

    return t instanceof h.default.Arc  &&  t.center.equalTo(e.center)
}
))).length ? Math.abs(t[0].r.valueOf() - t[1].r.valueOf()) : 0
},
set: function(e) {

    var t, n, r;
    this.where  ! ==   f.ShapeType.Frame  &&  this.where  ! ==   f.ShapeType.Sash  ||  (t = this.parent,
    n = this.polyId.idx,
    (r = t.frameManager.edgeWidth)[n] = e,
    t.frameManager.edgeWidth = r)
},
enumerable: !1,
configurable: !0
}),
y.getLongestLength = function(e) {

    var t = e.edges
    ,
    n = y.getCenterMulshape(e);
    t = t.filter((function(e) {

        return g.Utils.isParallelOrSameCenter(e, n)
    }
));
if (2  ! ==   t.length)
throw new Error("not support");
return y.getLongestProjectionLength(n, t)
}
,
y.getCenterMulshape = function(e) {

    var t = e.mulShape;
    if (void 0   == =  t)
    throw new Error("no mulshape1");
    if (!(t instanceof h.default.Segment  ||  t instanceof h.default.Arc))
    throw new Error("no mulshape2");
    var n = e.edges;
    if (!n.some((function(e) {

        return e.contains(t.middle())
    }
)))
return t;
var r = n.filter((function(e) {

    return g.Utils.isParallelOrSameCenter(e, t)
}
));
if (2  ! ==   r.length)
throw new Error("not support");
var i = r[0].start.distanceTo(h.default.line(r[1].start, r[1].end))[0];
if (t instanceof h.default.Segment) {

    var o = g.Utils.getMovedEdge(r[0], r[1], i / 2);
    if (void 0   == =  o)
    throw new Error("no middleEdge");
    if ((l = h.default.line(o.start, o.end).intersect(e.polygon)).sort((function(e, t) {

        return e.distanceTo(o.start)[0] - t.distanceTo(o.start)[0]
    }
)),
l.length < 1)
throw new Error("no mulshape");
var a = l[0];
if (l.sort((function(e, t) {

    return e.distanceTo(o.end)[0] - t.distanceTo(o.end)[0]
}
)),
l.length < 1)
throw new Error("no mulshape3");
var s = l.find((function(e) {

    return !e.equalTo(a)
}
));
if (void 0   == =  s)
throw new Error("no mulshape4");
return h.default.segment(a, s)
}
if (t instanceof h.default.Arc) {

    if (n = r[0],
    i = r[1],
    !n.center.equalTo(i.center))
    throw new Error("not parallel circle");
    if (s = (n.r.valueOf() + i.r.valueOf()) / 2,
    r = h.default.arc(n.center, s),
    void 0   == =  r)
    throw new Error("no middleEdge1");
    if (2  ! ==   (l = r.intersect(e.polygon)).length)
    throw new Error("no mulshape3");
    i = h.default.segment(r.center, l[0]).slope,
    n = h.default.segment(r.center, l[1]).slope;
    var l = h.default.arc(r.center, s, i, n, !0);
    return e.contains(l.middle()) ? l : h.default.arc(r.center, s, i, n, !1)
}
throw new Error("no mulshapex")
}
,
y.getLongestProjectionLength = function(e, t) {

    if (e instanceof h.default.Segment) {

        var n = h.default.line(t[0].start, t[0].end)
        ,
        r = [e.start.projectionOn(n),
            e.end.projectionOn(n),
            t[0].start.projectionOn(n),
            t[0].end.projectionOn(n),
            t[1].start.projectionOn(n),
            t[1].end.projectionOn(n)];
        r = n.sortPoints(r);
        return h.default.segment(r[0], r[5]).length
    }
if (e instanceof h.default.Arc) {

    var i = t[0]
    ,
    o = t[1];
    n = [],
    r = [],
    t = e.counterClockwise;
    return n.push(e.startAngle),
    r.push(e.endAngle),
    i.counterClockwise   == =  t ? (n.push(i.startAngle),
    r.push(i.endAngle)) : (n.push(i.endAngle),
    r.push(i.startAngle)),
    o.counterClockwise   == =  t ? (n.push(o.startAngle),
    r.push(o.endAngle)) : (n.push(o.endAngle),
    r.push(o.startAngle)),
    n = n,
    a = r,
    s = [e.r.valueOf(),
        i.r.valueOf(),
        o.r.valueOf()],
    l = t,
    c = e.center,
    u = -1,
    n.forEach((function(e) {

        a.forEach((function(t) {

            s.forEach((function(n) {

                n = h.default.arc(c, n, e, t, l),
                n.length > u  &&  (u = n.length)
            }
    ))
}
))
}
)),
u
}
throw new Error("not support");
var a,
s,
l,
c,
u
}
,
Object.defineProperty(y.prototype, "sideEdgeIndexes", {

    get: function() {

        var e = this.polygon.edges
        , t = this.polygon.mulShape
        , n = [];
        return e.forEach((function(e, r) {

            g.Utils.isParallelOrSameCenter(e, t)  &&  n.push(r)
        }
)),
n
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "sideEdges", {

    get: function() {

        var e = this;
        return this.sideEdgeIndexes.map((function(t) {

            return e.polygon.edge(t)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "sideEdgesWithDirection", {

    get: function() {

        var e = this;
        return this.sideEdgeIndexes.map((function(t) {

            return {

                direction: d.EdgeFinder.Instance.findDirection(e.polygon, t, !0),
                edge: e.polygon.edge(t)
            }
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "endpointEdgeIndexes", {

    get: function() {

        for (var e = this.polygon.edges.length, t = this.sideEdgeIndexes, n = [], r = 0; r < e; r++)
        !function(e) {

            t.some((function(t) {

                return e   == =  t
            }
    ))  ||  n.push(e)
}(r);
return n
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "endpointEdges", {

    get: function() {

        var e = this;
        return this.endpointEdgeIndexes.map((function(t) {

            return e.polygon.edge(t)
        }
))
},
enumerable: !1,
configurable: !0
}),
y.prototype.getMullionPoly = function(e) {

    if (!this.isReinforcedMul  &&  !e.steel)
    return this.polygon;
    var t = this.polygon.edges
    ,
    n = this.polygon.mulShape;
    if (!(n instanceof h.default.Segment  ||  n instanceof h.default.Arc))
    return this.polygon;
    var r = t.filter((function(e) {

        return g.Utils.isParallelOrSameCenter(e, n)
    }
));
if (2  ! ==   r.length)
return this.polygon;
var i,
o,
s,
l,
c = r[0],
u = r[1],
p = h.default.segment(c.end, u.start);
t = h.default.segment(u.end, c.start),
r = [];
return this.isReinforcedMul  &&  (i = this.epDock.stDock.dockBar(this.topFrame),
l = this.epDock.etDock.dockBar(this.topFrame),
o = void 0   == =  i ? 0 : i.width,
s = void 0   == =  l ? 0 : l.width,
i = n.end,
l = this.width / 4,
t.contains(i) ? r.push.apply(r, a([c], this.getReinforcedMulPointEdges(p, o, l), [u], this.getReinforcedMulPointEdges(t, s, l))) : r.push.apply(r, a([c], this.getReinforcedMulPointEdges(p, s, l), [u], this.getReinforcedMulPointEdges(t, o, l)))),
e.steel  &&  (s = this.width / 2,
i = n.end,
o = e.end.steel,
l = e.start.steel,
t.contains(i)  &&  (o = e.start.steel,
l = e.end.steel),
r.push(c),
o ? (c = h.default.line(p.start, p.end).norm,
o = g.Utils.vecDirPt(c, s, p.middle()),
c = h.default.segment(p.start, o),
o = h.default.segment(o, p.end),
r.push(c, o)) : (p = h.default.segment(p.start, p.end),
r.push(p)),
r.push(u),
l ? (l = h.default.line(t.start, t.end).norm,
l = g.Utils.vecDirPt(l, s, t.middle()),
s = h.default.segment(t.start, l),
l = h.default.segment(l, t.end),
r.push(s, l)) : (t = h.default.segment(t.start, t.end),
r.push(t))),
new f.WinPolygon(r)
}
,
y.prototype.getDrawPoly = function() {

    var e = this.parent;
    return this.where.endsWith("Mullion")  &&  (e instanceof f.Frame  ||  e instanceof f.Sash) ? 4  ! ==   this.polygon.edges.length ? this.polygon : (e = e.mulManager.splitter.lines[this.polyId.idx],
    this.getMullionPoly(e)) : this.polygon
}
,
y.prototype.getReinforcedMulPointEdges = function(e, t, n) {

    var r = e.tangentInStart()
    ,
    i = e.tangentInEnd()
    ,
    o = h.default.line(e.start, e.end).norm
    ,
    a = g.Utils.vecDirPt(r, n, e.start);
    r = g.Utils.vecDirPt(o, t, a),
    n = g.Utils.vecDirPt(i, n, e.end),
    t = g.Utils.vecDirPt(o, t, n);
    return [h.default.segment(e.start, a),
        h.default.segment(a, r),
        h.default.segment(r, t),
        h.default.segment(t, n),
        h.default.segment(n, e.end)]
}
,
i = y;
function y(e, t, n) {

    return void 0   == =  n  &&  (n = f.ShapeType.Bar),
    n = l.call(this, n, e)  ||  this,
    n.where = t,
    n.vshapes = [],
    n._virtual = !1,
    n.serial = "",
    n._virtual = e.virtual,
    n
}
t.Bar = i
}
