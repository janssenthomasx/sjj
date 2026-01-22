/**
 * Module: SpinLineCut
 * Original ID: 180
 * Exports: SpinLineCut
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
t.SpinLineCut = void 0;
var i = r(n(0))
,
o = n(5)
,
a = n(1)
,
s = n(10);
l.prototype.split = function(e) {

    var t = this
    ,
    n = this.polygon
    ,
    r = this.sline.innerCrossPts(this.polygon, .5 * e)
    ,
    l = [];
    if (r.forEach((function(e) {

        return l.push(e.poly)
    }
)),
this.ptCutor.splitEdges(l),
r.length  ! ==   this.ptCutor.crossCount)
throw new Error("intersection points not found properly!");
for (var h = this.sline.outter(.5 * e), c = [], u = 0; u < h.length; u++) {

    var p = h[u]
    ,
    d = h[(u + h.length - 1) % h.length];
    c.push(p.intersect(d)[0])
}
var f = []
,
g = this;
for (u = 0; u < r.length; u++)
!function(e) {

    var i = g.sline.orien   == =  n.orientation
    ,
    a = g.linkEdges(e, r, i);
    new s.SplitterLine(a.poly, g.sline.line(a.idx)).splitFinal(h[a.idx]).forEach((function(e) {

        e.IsMullion ? (e.spLine.line = t.sline.clone(),
        4   == =  t.sline.side  &&  (e.spLine.line.innerEdgeIdx = a.idx,
        e.editTool = o.ToolType.editInnerSplitter)) : e.polyId.pos = c.findIndex((function(t) {

            return e.contains(t)
        }
)) + 1,
f.push(e)
}
))
}(u);
var y = new a.WinPolygon;
for (u = 0; u < r.length; u++) {

    var m = r[u]
    ,
    v = (u + 1) % r.length;
    y.add(i.default.segment(m.line, r[v].line))
}
return y.done(),
y.polyId.pos = 0,
f.push(y),
f
}
,
l.prototype.linkEdges = function(e, t, n) {

    var r,
    o,
    a = this.ptCutor.cloneElement(),
    l = a[(e + 1) % a.length],
    h = a[e];
    e = [];
    return n ? (r = t.findIndex((function(e) {

        return e.poly.equalTo(l.value.start)
    }
)),
o = t[r],
e.push(new s.ShapeElement(i.default.segment(o.poly, o.line))),
e.push(new s.ShapeElement(i.default.segment(o.line, h.value.start)))) : (r = t.findIndex((function(e) {

    return e.poly.equalTo(h.value.start)
}
)),
o = t[r],
e.push(new s.ShapeElement(i.default.segment(l.value.start, o.line))),
e.push(new s.ShapeElement(i.default.segment(o.line, o.poly)))),
s.Splitter.doubleLinked(e, !0),
l.prev.next = e[0],
e[0].prev = l.prev,
l.prev = void 0,
(e[1].next = h).prev.next = void 0,
h.prev = e[1],
{

    poly: s.Splitter.findPoly(h),
    idx: r
}
}
,
n = l;
function l(e, t) {

    this.polygon = e,
    this.sline = t,
    this.ptCutor = new s.PointCut(e)
}
t.SpinLineCut = n
}
