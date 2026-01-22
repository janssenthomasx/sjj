/**
 * Module: ThreedArcFrame
 * Original ID: 347
 * Exports: ThreedArcFrame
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
t.ThreedArcFrame = void 0;
var l,
h = s(n(0)),
c = n(2),
u = n(10),
p = n(5),
d = n(8),
f = n(1);
l = f.Frame,
i(g, l),
Object.defineProperty(g.prototype, "area", {

    get: function() {

        return this.arcLength * this.height
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "arcInTopView", {

    get: function() {

        return this.makeArcInTopView(this.threedChordLength, this.threedHeight)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "widthEdge", {

    get: function() {

        return h.default.segment(this.polygon.edges[1].start, this.polygon.edges[1].end)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "upEdge", {

    get: function() {

        return this.polygon.edge(3)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "downEdge", {

    get: function() {

        return this.polygon.edge(1)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "leftEdge", {

    get: function() {

        return this.polygon.edge(0)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "rightEdge", {

    get: function() {

        return this.polygon.edge(2)
    },
enumerable: !1,
configurable: !0
}),
g.prototype.findWall = function(e) {

    var t = this.view.shapeManager.walls
    ,
    n = (e = void 0  ! ==   e  &&  e) ? this.upEdge : this.downEdge;
    return t.find((function(e) {

        return e = e.polygon.edges.map((function(e) {

            return h.default.segment(e.start, e.end)
        }
)),
e = new f.WinPolygon(e),
c.Utils.polyConcideSeg(e, h.default.segment(n.start, n.end))
}
))
}
,
g.prototype.wallHeight = function(e) {

    return e = e.polygon.edges.find((function(e) {

        return e instanceof h.default.Segment  &&  c.Utils.isSegVertical(e)
    }
)),
e ? e.length : 0
}
,
g.prototype.removeWall = function(e) {

    var t = this.view.shapeManager.walls.findIndex((function(t) {

        return t   == =  e
    }
));
this.view.shapeManager.walls.splice(t, 1),
e.remove()
}
,
g.prototype.appendWall = function(e, t) {

    var n = this.view.shapeManager.walls;
    t = (t = void 0  ! ==   t  &&  t) ? this.upEdge.middle().translate(0, -10) : this.downEdge.middle().translate(0, 10),
    e = p.WallTool.wallShapeToAppend([this], n, t, e);
    e  &&  this.view.shapeManager.addWall(e)
}
,
g.prototype.makeArcInTopView = function(e, t) {

    var n = h.default.point();
    e = n.translate(e, 0),
    t = h.default.segment(n, e).middle().translate(h.default.vector(0, t));
    return u.ArcUtils.CreateArcFrom3Points(n, e, t)
}
,
g.prototype.draw = function(e) {

    var t = this;
    l.prototype.draw.call(this, e),
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i, o = r  >=  t.vshapes.length;
    n instanceof f.Text ? ((i = o ? d.Artisan.recycleShape(n, e) : t.vshapes[r]).setAttr("data", {

        poly: n
    }),
i.setAttr("robot", t),
i.setAttr("tool", p.ToolType.editThreedArcText)) : ((i = o ? d.Artisan.recycleShape(n[0], e) : t.vshapes[r]).setAttr("data", Object.assign({

    poly: n[0],
    drag: !1
}, n[1])),
i.setAttr("robot", t),
i.setAttr("hitFunc", (function(e) {

    return n[0].makeHitRegion(i, e)
}
))),
o  &&  (t.vshapes[r] = i,
t.addToGroup([i]))
}
))
}
,
g.prototype.addMullion = function(e) {

    var t = l.prototype.addMullion.call(this, e);
    return t  &&  e instanceof h.default.Line  &&  c.Utils.isZero(e.norm.dot(h.default.vector(1, 0)))  &&  (e = h.default.segment(this.polygon.vertices[3], this.polygon.vertices[0]),
    this.dragThreeDimensionArc(e),
    this.mulManager.updatePoly(),
    this.dim.updatePoly()),
    t
}
,
g.prototype.toJSON = function() {

    var e = l.prototype.toJSON.call(this);
    return e.v = 2,
    e.tdh = this.threedHeight,
    e.tcl = this.threedChordLength,
    e.afi = this.arcFaceInner,
    e.txt = {

        cl: this.chordLengthText.offVec.toJSON(),
        th: this.threedHeightText.offVec.toJSON()
    },
e.sad = this.shortArcDim,
e.ds = this.depthStruct,
e
}
,
g.prototype.deserialize = function(e, t) {

    var n;
    l.prototype.deserialize.call(this, e, t),
    e.tdh  &&  (this.threedHeight = e.tdh),
    e.tcl  &&  (this.threedChordLength = e.tcl),
    e.txt  &&  (e.txt.cl  &&  (this.chordLengthText.offVec = c.Utils.parseVector(e.txt.cl)),
    this.threedHeightText.offVec = c.Utils.parseVector(e.txt.th)),
    e.afi  &&  (this.arcFaceInner = e.afi),
    e.sad  &&  (this.shortArcDim = e.sad),
    e.ds  &&  (void 0   == =  e.ds.fixedBead  &&  (e.ds.fixedBead = 0),
    Array.isArray(e.ds.sash)  ||  (n = Number(e.ds.sash),
    Number.isNaN(n) ? e.ds.sash = [0] : e.ds.sash = [n]),
    this.depthStruct = e.ds),
    e.v  ||  (this.threedChordLength = this.polygon.edge(1).length,
    t = this.threedChordLength,
    n = this.makeArcInTopView(this.threedChordLength, this.threedHeight).length,
    e = h.default.vector(-n + t, 0),
    this.editDim(0, n / t, e, this.view))
}
,
g.prototype.updateAuxiliary = function() {

    var e = this.polygon.edges;
    void 0  ! ==   e[1]  &&  (this.shapes = [],
    this.threedHeightText.content = d.DrawParams.Ins.lang("arch_height") + ":" + Math.abs(Math.round(10 * this.threedHeight) / 10),
    this.chordLengthText.content = d.DrawParams.Ins.lang("chord_length") + ":" + Math.round(10 * this.threedChordLength) / 10,
    this.threedHeightText.position = e[3].middle().translate(h.default.vector(60, -100)),
    this.chordLengthText.position = e[3].middle().translate(h.default.vector(-60, -100)),
    (e = this.shapes).push.apply(e, a([this.chordLengthText, this.threedHeightText])))
}
,
g.prototype.resetArc = function() {

    var e = this.frameManager.bars[3].polygon.mulShape.clone()
    ,
    t = this.polygon
    ,
    n = this.polygon.edges.map((function(e) {

        return h.default.segment(e.start, e.end)
    }
));
this.polygon = new f.ThreeDimensionalArcPoly(t.cpt, t.height, n),
this.frameManager.recreateBars(),
this.dragThreeDimensionArc(e),
this.updateFrame(!1)
}
,
g.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    l.prototype.recycle.call(this, !0),
    this.shapes = [],
    this.vshapes.forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
))
}
,
g.prototype.line = function(e, t, n, r) {

    void 0   == =  n  &&  (n = 15),
    void 0   == =  r  &&  (r = {
    });
var i = new f.WinPolygon;
return i.add(h.default.segment(e, t)),
i.done(),
[i,
    Object.assign({

        stroke: "red",
        strokeWidth: n
    }, r)]
}
,
g.prototype.dashLine = function(e, t, n) {

    return this.line(e, t, n = void 0   == =  n ? 15 : n, {

        dashed: !0
    })
}
,
g.prototype.updateFrame = function(e) {

    l.prototype.updateFrame.call(this, e = void 0  ! ==   e  &&  e),
    this.updateChordByRadius(),
    this.updateAuxiliary()
}
,
g.prototype.updateChordByRadius = function() {

    var e,
    t;
    this.polygon.isEmpty  ||  (e = this.radius,
    t = this.arcLength / e,
    t = h.default.arc(h.default.point(), e, 0, t),
    this.threedChordLength = h.default.segment(t.start, t.end).length,
    this.threedHeight = t.chordHeight())
}
,
g.prototype.dragArc = function(e, t) {

    var n;
    1  ! ==   e  &&  3  ! ==   e  ||  (n = this.frameManager.bars[3].polygon.mulShape.clone(),
    t = this.polygon.dragArc(e, t),
    this.polygon = t,
    this.frameManager.recreateBars(),
    this.dragThreeDimensionArc(n),
    this.updateFrame(!1),
    this.draw(this.view))
}
,
g.prototype.dragFrame = function(e, t, n) {

    void 0   == =  n  &&  (n = h.default.point());
    var r = this.frameManager.bars[3].polygon.mulShape.clone();
    n = l.prototype.dragFrame.call(this, e, t, n);
    return n  &&  (this.dragThreeDimensionArc(r),
    this.updateFrame(!1)),
    n
}
,
g.prototype.dragThreeDimensionArc = function(e) {

    var t = this
    ,
    n = this.frameManager.bars[3].polygon.mulShape.clone()
    ,
    r = this.innerPoly[0].edges[0]
    ,
    i = this.innerPoly[0].edges[2];
    e instanceof h.default.Segment  &&  c.Utils.isSegHorizontal(e)  &&  n instanceof h.default.Arc ? this.mulManager.bars.forEach((function(e) {

        var i, o, a, s, l;
        e.polygon.mulShape instanceof h.default.Segment  &&  c.Utils.isSegHorizontal(e.polygon.mulShape)  &&  (!(i = t.mulManager.dockMgr.findPt(e.polygon.mulShape.start))  ||  (o = t.mulManager.dockMgr.findPt(e.polygon.mulShape.end))  &&  (s = h.default.line(e.polygon.mulShape.start, e.polygon.mulShape.end),
        1   == =  (l = r.intersect(s)).length  &&  (a = n.center.distanceTo(l[0])[0],
        s = h.default.arc(n.center.clone(), a, h.default.segment(n.center, i.dd.pt).slope, h.default.segment(n.center, o.dd.pt).slope, !0),
        l = h.default.line(s.start, s.end),
        s.middle().leftTo(l)   == =  n.center.leftTo(l)  &&  (s = h.default.arc(n.center.clone(), a, h.default.segment(n.center, i.dd.pt).slope, h.default.segment(n.center, o.dd.pt).slope, !1)),
        t.mulManager.splitter.lines[e.polygon.polyId.idx].line = s.clone())))
    }
)) : e instanceof h.default.Arc  &&  n instanceof h.default.Arc ? this.mulManager.bars.forEach((function(i) {

    var o, a, s, l, c;
    i.polygon.mulShape instanceof h.default.Arc  &&  i.polygon.mulShape.center.equalTo(e.center)  &&  (!(a = t.mulManager.dockMgr.findPt(i.polygon.mulShape.start))  ||  (s = t.mulManager.dockMgr.findPt(i.polygon.mulShape.end))  &&  (c = h.default.arc(i.polygon.mulShape.center, i.polygon.mulShape.r.valueOf()),
    1   == =  (l = r.intersect(c)).length  &&  (o = n.center.distanceTo(l[0])[0],
    c = h.default.arc(n.center, o),
    !((l = -1   == =  a.pid.pos ? t.polygon.edges[a.pid.idx] : t.mulManager.bars[a.pid.idx].polygon.mulShape)instanceof h.default.Segment  ||  l instanceof h.default.Arc)  ||  (a = l.intersect(c)[0])  &&  (!((l = -1   == =  s.pid.pos ? t.polygon.edges[s.pid.idx] : t.mulManager.bars[s.pid.idx].polygon.mulShape)instanceof h.default.Segment  ||  l instanceof h.default.Arc)  ||  (s = l.intersect(c)[0])  &&  (l = h.default.arc(n.center.clone(), o, h.default.segment(n.center, a).slope, h.default.segment(n.center, s).slope, !0),
    c = h.default.line(a, s),
    l.middle().leftTo(c)   == =  n.center.leftTo(c)  &&  (l = h.default.arc(n.center.clone(), o, h.default.segment(n.center, a).slope, h.default.segment(n.center, s).slope, !1)),
    t.mulManager.splitter.lines[i.polygon.polyId.idx].line = l.clone())))))
}
)) : e instanceof h.default.Arc  &&  n instanceof h.default.Segment  &&  c.Utils.isSegHorizontal(n)  &&  this.mulManager.bars.forEach((function(n) {

    var o, a, s, l;
    n.polygon.mulShape instanceof h.default.Arc  &&  n.polygon.mulShape.center.equalTo(e.center)  &&  (!(o = t.mulManager.dockMgr.findPt(n.polygon.mulShape.start))  ||  (a = t.mulManager.dockMgr.findPt(n.polygon.mulShape.end))  &&  (l = h.default.arc(n.polygon.mulShape.center, n.polygon.mulShape.r.valueOf()),
    1  ! ==   (s = r.intersect(l)).length  ||  1   == =  (l = i.intersect(l)).length  &&  (s = 0 < (o.dd.pt.x - a.dd.pt.x) * (s[0].x - l[0].x) ? h.default.line(s[0], l[0]) : h.default.line(l[0], s[0]),
    t.mulManager.splitter.lines[n.polygon.polyId.idx].line = s.clone())))
}
))
}
,
g.prototype.editArcDim = function(e, t) {

    var n,
    r,
    i,
    o,
    a,
    s,
    p;
    0  ! ==   e  &&  2  ! ==   e ? (n = this.frameManager.bars[3].polygon.mulShape.clone(),
    r = 1   == =  e ? 3 : 1,
    o = (s = (i = this.polygon.edges)[e]).start,
    a = s.end,
    p = h.default.segment(o, a).middle(),
    s = h.default.segment(p, s.middle()),
    p = c.Utils.lineDirPt(s, t, p),
    p = u.ArcUtils.CreateArcFrom3Points(o, a, p),
    i[r] = h.default.arc(p.center, p.center.distanceTo(i[r].start)[0], h.default.segment(p.center, i[r].start).slope, h.default.segment(p.center, i[r].end).slope, i[r].counterClockwise),
    i[e] = p,
    this.polygon = this.polygon.cloneWith(i),
    this.frameManager.recreateBars(),
    this.dragThreeDimensionArc(n)) : l.prototype.editArcDim.call(this, e, t)
}
,
g.prototype.editChordDim = function(e, t) {

    var n,
    r;
    0  ! ==   e  &&  2  ! ==   e ? (n = (r = this.polygon.edges[e]).start,
    r = r.end,
    r = h.default.segment(n, r),
    this.polygon = this.polygon.dragEdge(0, h.default.vector(t - r.length, 0))) : l.prototype.editChordDim.call(this, e, t)
}
,
Object.defineProperty(g.prototype, "height", {

    get: function() {

        return this.polygon.edges[0].length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "radius", {

    get: function() {

        return (this.threedChordLength / 2 * (this.threedChordLength / 2) + this.threedHeight * this.threedHeight) / (2 * this.threedHeight)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "arcLength", {

    get: function() {

        return this.widthEdge.length
    },
enumerable: !1,
configurable: !0
}),
g.prototype.updateDimText = function(e, t) {

    t = Math.abs(t),
    e   == =  d.DrawParams.Ins.lang("chord_length") ? this.updateChordLength(t) : e   == =  d.DrawParams.Ins.lang("arch_height")  &&  this.updateChordHeight(t)
}
,
g.prototype.updateChordLength = function(e) {

    var t = this.arcLength
    ,
    n = this.makeArcInTopView(e, this.threedHeight)
    ,
    r = n.length
    ,
    i = h.default.vector(-r + t, 0);
    this.threedChordLength = e,
    this.threedHeight = n.chordHeight(),
    this.editDim(0, r / t, i, this.view),
    l.prototype.updateFrame.call(this, !0),
    this.updateAuxiliary()
}
,
g.prototype.updateChordHeight = function(e) {

    var t = this.arcLength
    ,
    n = this.makeArcInTopView(this.threedChordLength, e).length
    ,
    r = h.default.vector(-n + t, 0);
    this.threedHeight = e,
    this.editDim(0, n / t, r, this.view),
    l.prototype.updateFrame.call(this, !0),
    this.updateAuxiliary()
}
,
g.prototype.translate = function(e) {

    l.prototype.translate.call(this, e),
    this.shapes.forEach((function(t) {

        t instanceof f.Text ? t.position = t.position.translate(e) : t[0] = t[0].translate(e)
    }
))
}
,
i = g;
function g(e, t, n) {

    return n = l.call(this, e, t, n = void 0  ! ==   n  &&  n)  ||  this,
    n.view = t,
    n.vshapes = [],
    n.shapes = [],
    n.arcFaceInner = !1,
    n.threedHeight = 300,
    n.threedChordLength = 2400,
    n.threedHeightText = new f.Text(d.DrawParams.Ins.lang("arch_height") + ":888.8", h.default.point(), f.TextAlign.Left),
    n.chordLengthText = new f.Text(d.DrawParams.Ins.lang("chord_length") + ":8888.8", h.default.point(), f.TextAlign.Right),
    n.shortArcDim = !1,
    n.depthStruct = {

        frame: 0,
        fixedBead: 0,
        fixed: 0,
        sash: [0],
        sashGlass: 0
    },
n.updateChordByRadius(),
n.updateAuxiliary(),
n
}
t.ThreedArcFrame = i
}
