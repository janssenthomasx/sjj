/**
 * Module: BarWidthUtils
 * Original ID: 293
 * Exports: ShadeUtil, BarWidthUtils
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ShadeUtil = t.BarWidthUtils = void 0;
var a = o(n(0))
,
s = n(59)
,
l = n(8)
,
h = n(81)
,
c = n(2)
,
u = n(1)
,
p = (d.prototype.setFrameBarWidth = function(e, t, n) {

    n  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  e.frameManager.setEdgeWidth(t, n, this.view)
}
,
d.prototype.setMullionWidth = function(e, t, n) {

    n  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  e.mulManager.setEdgeWidth(t, n, this.view)
}
,
d.prototype.setSashBarWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.sashes[t])  &&  t.frameManager.setEdgeWidth(n, r, this.view, !0)
}
,
d.prototype.setSashMullionWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.sashes[t])  &&  t.mulManager.setEdgeWidth(n, r, this.view)
}
,
d.prototype.setDoubleSashBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleSashes[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setDoubleSashMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleSashes[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setKfcSashBarWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.kfcSashes[t])  &&  t.frameManager.setEdgeWidth(n, r, this.view, !0)
}
,
d.prototype.setKfcSashMullionWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.kfcSashes[t])  &&  t.mulManager.setEdgeWidth(n, r, this.view)
}
,
d.prototype.setDoubleKfcSashBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleKfcSashes[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setDoubleKfcSashMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleKfcSashes[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setShadePushSashBarWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.shadePushSashes[t])  &&  t.frameManager.setEdgeWidth(n, r, this.view, !0)
}
,
d.prototype.setShadePushSashMullionWidth = function(e, t, n, r) {

    r  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (t = e.sashManager.shadePushSashes[t])  &&  t.mulManager.setEdgeWidth(n, r, this.view)
}
,
d.prototype.setDoubleShadePushSashBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleShadePushSashes[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setDoubleShadePushSashMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleShadePushSashes[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setSlideBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.slides[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setSlideMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.slides[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setFoldSashBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.folds[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setFoldSashMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.folds[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setFoldShadeBarWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.foldShades[t])  ||  (n = t.sashes[n])  &&  n.frameManager.setEdgeWidth(r, i, this.view, !0))
}
,
d.prototype.setFoldShadeMullionWidth = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.foldShades[t])  ||  (n = t.sashes[n])  &&  n.mulManager.setEdgeWidth(r, i, this.view))
}
,
d.prototype.setShadePushSashCount = function(e, t, n, r, i) {

    i  <=  0  ||  !(e = this.shapeManager.shapem[e])  ||  (e = e.sashManager.shadePushSashes[t])  &&  (!(t = e.mulManager.fillerManager.fillers.find((function(e) {

        return e.polygon.polyId.equalTo((new c.PolyId).deserialize({

            idx: n,
            pos: r
        }))
}
)))  ||  (i = e.mulManager.fillerManager.changeShadeFillerCount(t.polygon, i))  &&  (i.updatePoly(),
i.draw(this.view),
this.view.refresh()))
}
,
d.prototype.setDoubleShadePushSashCount = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.doubleShadePushSashes[t])  ||  (t = t.sashes[n])  &&  (!(n = t.mulManager.fillerManager.fillers.find((function(e) {

        return e.polygon.polyId.equalTo((new c.PolyId).deserialize({

            idx: r,
            pos: -1
        }))
}
)))  ||  (i = t.mulManager.fillerManager.changeShadeFillerCount(n.polygon, i))  &&  (i.updatePoly(),
i.draw(this.view),
this.view.refresh())))
}
,
d.prototype.setFoldShadeCount = function(e, t, n, r, i) {

    i  <=  0  ||  (e = this.shapeManager.shapem[e])  &&  (!(t = e.sashManager.foldShades[t])  ||  (t = t.sashes[n])  &&  (!(n = t.mulManager.fillerManager.fillers.find((function(e) {

        return e.polygon.polyId.equalTo((new c.PolyId).deserialize({

            idx: r,
            pos: -1
        }))
}
)))  ||  (i = t.mulManager.fillerManager.changeShadeFillerCount(n.polygon, i))  &&  (i.updatePoly(),
i.draw(this.view),
this.view.refresh())))
}
,
d);
function d(e, t) {

    this.shapeManager = e,
    this.view = t
}
function f(e, t) {

    this.shapeManager = e,
    this.view = t,
    this.barWidthUtils = new p(e, t)
}
t.BarWidthUtils = p,
f.prototype.findUpAndDownEdgeIdx = function(e) {

    var t = [];
    if (e.edges.forEach((function(e, n) {

        return t.push([e, n])
    }
)),
0   == =  t.length)
throw new Error("no edge");
return t.sort((function(e, t) {

    return e[0].middle().y - t[0].middle().y
}
)),
[t[0][1],
    t[t.length - 1][1]]
}
,
f.prototype.getMullionLine = function(e, t) {

    if (!e.polygon.isRectangle())
    throw new Error("shadePush not rectangle");
    var n = e.innerPoly[0]
    ,
    r = n.box.center
    ,
    i = n.box.ymax
    ,
    o = n.box.ymin
    ,
    s = []
    ,
    l = e.topFrame.polygon.box.ymax;
    return t.forEach((function(e) {

        if (e = l - e,
        e < o  ||  i < e)
        throw new Error("mullion_position out of range");
        s.push(a.default.line(a.default.point(r.x, e), a.default.vector(0, -1)))
    }
)),
s
}
,
f.prototype.getSortedShadeFillers = function(e) {

    var t = [];
    e.forEach((function(e) {

        t.push([e.polygon, e.polygon.polyId])
    }
)),
t.sort((function(e, t) {

    return e[0].box.center.y - t[0].box.center.y
}
));
var n = [];
return t.forEach((function(e) {

    return n.push(e[1])
}
)),
n
}
,
f.prototype.setBarWidth = function(e, t, n, i, o) {

    var a = r(this.findUpAndDownEdgeIdx(e.polygon), 2)
    ,
    s = a[0];
    a = a[1];
    this.barWidthUtils.setShadePushSashBarWidth(t, n, s, i),
    this.barWidthUtils.setShadePushSashBarWidth(t, n, a, o),
    e.mulManager.fillerManager.clear(),
    e.mulManager.splitter.lines.splice(0),
    e.updatePoly()
}
,
f.prototype.adjustMullion = function(e, t) {

    this.getMullionLine(e, t).forEach((function(t) {

        e.mulManager.addMullion(t),
        e.updatePoly(),
        e.mulManager.toJSON()
    }
))
}
,
f.prototype.setSashCount = function(e, t, n, r) {

    var i = this
    ,
    o = this.getSortedShadeFillers(e.mulManager.fillerManager.fillers.filter((function(e) {

        return e.type   == =  s.ShapeType.Shade
    }
)));
t.forEach((function(e, t) {

    e  <=  0  ||  i.barWidthUtils.setShadePushSashCount(n, r, o[t].idx, o[t].pos, e)
}
))
}
,
f.prototype.clearAllShapes = function() {

    this.shapeManager.notes.forEach((function(e) {

        e.remove()
    }
)),
this.shapeManager.notes.splice(0, this.shapeManager.notes.length),
this.shapeManager.shapem.forEach((function(e) {

    e.extraDimManager.extraDims.forEach((function(e) {

        return e.remove()
    }
))
}
))
}
,
f.prototype.addNote = function(e, t) {

    t = new u.Note(e, t, t),
    t.updatePoly(),
    t.draw(this.view),
    this.shapeManager.notes.push(t)
}
,
f.prototype.addEdgeWidthNotes = function(e) {

    var t = this;
    e.polygon.edges.forEach((function(n, r) {

        var i = h.EdgeFinder.Instance.findDirection(e.polygon, r);
        h.Direction.Up  ! ==   i  &&  h.Direction.Down  ! ==   i  ||  t.addNote(e.frameManager.edgeWidth[r].toString(), e.frameManager.bars[r].polygon.box.center)
    }
))
}
,
f.prototype.addExtraDims = function(e) {

    var t,
    n,
    r,
    o,
    s,
    p = h.EdgeFinder.Instance.find(h.Direction.Up, e.topFrame.polygon.edges, e.topFrame.polygon.orientation);
    p instanceof a.default.Segment  &&  (t = h.EdgeFinder.Instance.findIndex(h.Direction.Left, e.polygon, e.polygon.edges),
    n = [],
    e.mulManager.dockMgr.forDoTask((function(e, r) {

        return -1   == =  e.pos  &&  e.idx   == =  t ? (n.push.apply(n, i(r)),
        c.DockTaskStatus.Return) : c.DockTaskStatus.Continue
    }
)),
0  ! ==   n.length  &&  (r = n.sort((function(e, t) {

    return t.pt.y - e.pt.y
}
)).map((function(e) {

    return e.pt
}
)),
0  ! ==   n.length  &&  (o = r[0].projectionOn(a.default.line(p.start, p.end)),
s = 2 * l.DrawParams.Ins.dimFontH,
r.forEach((function(t, n) {

    n = a.default.vector(s * n, 0),
    n = new u.ExtraDimArbitrary(o.translate(n), t.translate(n), e.topFrame),
    n.createFrameRelation(),
    e.topFrame.addExtraDim(n)
}
)))))
}
,
f.prototype.recoverHandleShape = function(e, t) {

    var n = this;
    e.mulManager.shades.forEach((function(r) {

        r.handleType  ! ==   t  &&  (r.handleType = t,
        r.updatePoly(),
        r.draw(n.view),
        e.mulManager.toJSON())
    }
))
}
,
f.prototype.adjustAllShades = function(e) {

    var t = this;
    if (e.shade_count.length  ! ==   e.mullion_position.length + 1)
    throw new Error("shade_count wrong");
    this.clearAllShapes(),
    this.shapeManager.shapem.forEach((function(n, r) {

        n.sashManager.shadePushSashes.forEach((function(n, i) {

            var o = n.mulManager.shades.slice().pop();
            o = o ? o.handleType : u.ShadeHandleType.None;
            t.setBarWidth(n, r, i, e.up_track_width, e.down_track_width),
            t.adjustMullion(n, e.mullion_position),
            t.setSashCount(n, e.shade_count, r, i),
            t.addEdgeWidthNotes(n),
            t.addExtraDims(n),
            t.recoverHandleShape(n, o)
        }
)),
n.draw(t.view)
}
)),
this.view.refresh()
}
,
n = f,
t.ShadeUtil = n
}
