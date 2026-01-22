/**
 * Module: Frametify
 * Original ID: 58
 * Exports: Frametify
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
t.Frametify = void 0;
var i = r(n(0))
,
o = n(86)
,
a = n(1)
,
s = n(2);
l.prototype.run = function(e, t) {

    return this.poly.isEmpty ? {

        barPolys: [],
        innerPolys: [this.poly]
    } : (this.innerPolys = this.innerPolygons(e),
this.barPolys = this.barPolygons(e, t),
{

    barPolys: this.barPolys,
    innerPolys: this.innerPolys
})
}
,
l.prototype.innerPolygons = function(e) {

    return [l.findPoly(this.poly, e, !0)]
}
,
l.prototype.barPolygons = function(e, t) {

    var n = this.poly.circlePolygon();
    return void 0   == =  n ? this.createBar(this.poly.edges, this.innerPolys[0].edges, t) : this.createRing(n, e[0])
}
,
l.prototype.createDefaultBar = function(e, t) {

    for (var n = [], r = 0; r < e.length; r++) {

        var o = e[r]
        ,
        l = t[r]
        ,
        h = new a.WinPolygon;
        h.add(o.clone()),
        h.add(i.default.segment(o.end, l.end)),
        h.add(l.reverse()),
        h.add(i.default.segment(l.start, o.start)),
        h.done(),
        h.polyId.idx = r,
        h.spLine.line = s.Utils.edgeToLine(o),
        h.mulShape = o,
        h.epDock.setDock(!0, s.Dock.None()),
        h.epDock.setDock(!1, s.Dock.None()),
        n.push(h)
    }
return n
}
,
l.prototype.createRing = function(e, t) {

    var n = new a.WinPolygon
    ,
    r = e.r.valueOf();
    return n.addRing(e.center, r - t, r),
    n.polyId.idx = 0,
    n.mulShape = i.default.arc(e.center, r),
    [n]
}
,
l.prototype.checkHv = function(e, t) {

    var n = 0
    ,
    r = 0;
    return e instanceof i.default.Segment  &&  (n = e.slope),
    e instanceof i.default.Arc  &&  (n = i.default.segment(e.start, e.middle()).slope),
    t instanceof i.default.Segment  &&  (r = t.slope),
    t instanceof i.default.Arc  &&  (r = i.default.segment(t.start, t.middle()).slope),
    n = n > Math.PI ? n - Math.PI : n,
    r = r > Math.PI ? r - Math.PI : r,
    Math.abs(n - Math.PI / 2) > Math.abs(r - Math.PI / 2) ? {

        fst: "h",
        scd: "v"
    } : {

    fst: "v",
    scd: "h"
}
}
,
l.prototype.fixHvForHollowFrame = function(e, t) {

    t  &&  (t = e.scd,
    e.scd = e.fst,
    e.fst = t)
}
,
l.prototype.oppositeToward = function(e, t) {

    if (!(e instanceof i.default.Segment))
    return !1;
    if (!(t instanceof i.default.Segment))
    return !1;
    var n = this.poly.orientation;
    e = new a.WinPolygon([e, t, i.default.segment(t.end, e.start)]).orientation;
    return e  ! ==   i.default.ORIENTATION.NOT_ORIENTABLE  &&  e  ! ==   n
}
,
l.prototype.createBar = function(e, t, n) {

    for (var r = n.length; r < e.length; r++)
    n.push(s.EdgeJointWay.Default);
    if (n.every((function(e) {

        return e   == =  s.EdgeJointWay.Default
    }
)))
return this.createDefaultBar(e, t);
for (var l = e.length, h = [], c = 0; c < l; c++) {

    var u = new a.WinPolygon
    ,
    p = {

        fst: "",
        scd: ""
    }
,
d = e[c]
,
f = (c + l - 1) % l
,
g = e[f]
,
y = t[c]
,
m = t[f]
,
v = y.start
,
w = d.start;
this.invalidEjw(n[c], d, g)  &&  (n[c] = s.EdgeJointWay.Default),
n[c]  ! ==   s.EdgeJointWay.Default  &&  (p = this.checkHv(d, g)),
n[c]   == =  s.EdgeJointWay.Horizontal  &&  "v"   == =  p.fst  &&  m instanceof i.default.Arc  &&  d instanceof i.default.Segment  &&  (o.ArcUtils.edgeCrossPt(m, d)  ||  (n[c] = s.EdgeJointWay.Default));
var b,
S = n[c],
_ = s.Dock.None(),
P = s.Dock.None();
S  ! ==   s.EdgeJointWay.Default  &&  (b = this.oppositeToward(g, d),
this.fixHvForHollowFrame(p, b),
"v"   == =  p.fst ? S   == =  s.EdgeJointWay.Vertical ? (v = o.ArcUtils.edgeCrossPt(g, y),
b  &&  (_ = s.Dock.Frame(new s.PolyId(f)))) : S   == =  s.EdgeJointWay.Horizontal ? (w = o.ArcUtils.edgeCrossPt(m, d),
b  ||  (_ = s.Dock.Frame(new s.PolyId(f)))) : S   == =  s.EdgeJointWay.Separated  &&  (w = o.ArcUtils.edgeCrossPt(m, d)) : S   == =  s.EdgeJointWay.Vertical ? (w = o.ArcUtils.edgeCrossPt(m, d),
b  ||  (_ = s.Dock.Frame(new s.PolyId(f)))) : S   == =  s.EdgeJointWay.Horizontal ? (v = o.ArcUtils.edgeCrossPt(g, y),
b  &&  (_ = s.Dock.Frame(new s.PolyId(f)))) : S   == =  s.EdgeJointWay.Separated  &&  (w = o.ArcUtils.edgeCrossPt(m, d)));
var x,
D,
T,
O,
M = (c + 1) % l,
E = e[M],
I = t[M],
C = d.end;
f = y.end;
this.invalidEjw(n[M], d, E)  &&  (n[M] = s.EdgeJointWay.Default),
n[M]  ! ==   s.EdgeJointWay.Default  &&  (p = this.checkHv(d, E)),
n[M]   == =  s.EdgeJointWay.Horizontal  &&  "v"   == =  p.fst  &&  I instanceof i.default.Arc  &&  d instanceof i.default.Segment  &&  (o.ArcUtils.edgeCrossPt(I, d)  ||  (n[M] = s.EdgeJointWay.Default)),
(S = n[M])  ! ==   s.EdgeJointWay.Default  &&  (b = this.oppositeToward(d, E),
this.fixHvForHollowFrame(p, b),
"v"   == =  p.fst ? S   == =  s.EdgeJointWay.Vertical ? (f = o.ArcUtils.edgeCrossPt(y, E),
b  &&  (P = s.Dock.Frame(new s.PolyId(M)))) : S   == =  s.EdgeJointWay.Horizontal ? (C = o.ArcUtils.edgeCrossPt(d, I),
b  ||  (P = s.Dock.Frame(new s.PolyId(M)))) : S   == =  s.EdgeJointWay.Separated  &&  (C = o.ArcUtils.edgeCrossPt(d, I)) : S   == =  s.EdgeJointWay.Vertical ? (C = o.ArcUtils.edgeCrossPt(d, I),
b  ||  (P = s.Dock.Frame(new s.PolyId(M)))) : S   == =  s.EdgeJointWay.Horizontal ? (f = o.ArcUtils.edgeCrossPt(y, E),
b  &&  (P = s.Dock.Frame(new s.PolyId(M)))) : S   == =  s.EdgeJointWay.Separated  &&  (C = o.ArcUtils.edgeCrossPt(d, I))),
g instanceof i.default.Arc  &&  n[c]  ! ==   s.EdgeJointWay.Default ? (p = this.checkHv(g, d),
x = g.r.valueOf(),
"h"   == =  p.fst ? n[c]   == =  s.EdgeJointWay.Horizontal  &&  (x = m.r.valueOf()) : n[c]   == =  s.EdgeJointWay.Vertical  &&  (x = m.r.valueOf()),
D = i.default.vector(g.center, v).slope,
T = i.default.vector(g.center, w).slope,
O = i.default.arc(g.center, x, D, T, g.counterClockwise),
u.add(O)) : u.add(i.default.segment(v, w)),
d instanceof i.default.Arc ? (D = i.default.vector(d.center, w).slope,
T = i.default.vector(d.center, C).slope,
O = i.default.arc(d.center, d.r.valueOf(), D, T, d.counterClockwise),
u.add(O)) : u.add(i.default.segment(w, C)),
E instanceof i.default.Arc  &&  n[(c + 1) % l]  ! ==   s.EdgeJointWay.Default ? (p = this.checkHv(d, E),
x = E.r.valueOf(),
"h"   == =  p.fst ? n[(c + 1) % l]   == =  s.EdgeJointWay.Vertical  &&  (x = I.r.valueOf()) : n[(c + 1) % l]   == =  s.EdgeJointWay.Horizontal  &&  (x = I.r.valueOf()),
D = i.default.vector(E.center, C).slope,
T = i.default.vector(E.center, f).slope,
O = i.default.arc(E.center, x, D, T, E.counterClockwise),
u.add(O)) : u.add(i.default.segment(C, f)),
y instanceof i.default.Arc ? (y = y.reverse(),
D = i.default.vector(y.center, f).slope,
T = i.default.vector(y.center, v).slope,
O = i.default.arc(y.center, y.r.valueOf(), D, T, y.counterClockwise),
u.add(O)) : u.add(i.default.segment(f, v)),
u.done(),
u.polyId.idx = c,
u.spLine.line = s.Utils.edgeToLine(d),
u.mulShape = d,
u.epDock.setDock(!0, _),
u.epDock.setDock(!1, P),
h.push(u)
}
return h
}
,
l.prototype.invalidEjw = function(e, t, n) {

    return !![s.EdgeJointWay.Horizontal,
        s.EdgeJointWay.Vertical].some((function(t) {

        return t   == =  e
    }
))  &&  this.isTangentToArc(t, n)
}
,
l.prototype.isTangentToArc = function(e, t) {

    var n = [e,
        t].find((function(e) {

        return e instanceof i.default.Arc
    }
));
t = [e,
    t].find((function(e) {

    return e instanceof i.default.Segment
}
));
return !(!n  ||  !t)  &&  (t = i.default.line(t.start, t.end),
i.default.Utils.EQ_0(n.center.distanceTo(t)[0] - n.r.valueOf()))
}
,
l.checkSmallArc = function(e, t) {

    for (var n = 0; n < e.length; n++) {

        var r = e[n]
        ,
        o = t[n];
        r instanceof i.default.Arc  &&  o instanceof i.default.Arc  &&  i.default.vector(r.start, r.end).dot(i.default.vector(o.start, o.end)) < 0  &&  (t[n] = i.default.segment(o.start, o.end))
    }
return t
}
,
l.findPoly = function(e, t, n) {

    var r = t.filter((function(e) {

        return !i.default.Utils.EQ_0(e)
    }
));
if (r.length  ! ==   e.edges.length)
return e;
var o = e.circlePolygon();
if (void 0  ! ==   o  &&  1   == =  r.length) {

    var s = o.r.valueOf();
    t = new a.WinPolygon;
    return t.addCircle(o.center, n ? s - r[0] : s + r[0]),
    t
}
return e = l._findParallelEdges(e.edges, r, n, e.orientation, !0),
new a.WinPolygon(e)
}
,
l.findParallelEdges = function(e, t, n, r, o) {

    return void 0   == =  r  &&  (r = i.default.ORIENTATION.CCW),
    l._findParallelEdges(e, t, n, r, o = void 0  ! ==   o  &&  o)
}
,
l._findParallelEdges = function(e, t, n, r, o) {

    void 0   == =  r  &&  (r = i.default.ORIENTATION.CCW),
    void 0   == =  o  &&  (o = !1);
    for (var a = [], s = 0; s < e.length; s++) {

        var h,
        c,
        u = e[s];
        u instanceof i.default.Segment ? (c = i.default.vector(u.start, u.end).normalize(),
        r   == =  i.default.ORIENTATION.CCW ? c = n ? c.rotate90CCW() : c.rotate90CW() : r   == =  i.default.ORIENTATION.CW  &&  (c = n ? c.rotate90CW() : c.rotate90CCW()),
        c = c.multiply(t[s]),
        a.push(u.translate(c))) : u instanceof i.default.Arc  &&  (h = r   == =  i.default.ORIENTATION.CCW  &&  u.counterClockwise,
        c = r   == =  i.default.ORIENTATION.CW  &&  !u.counterClockwise,
        c = h  ||  c,
        c = (c = (c = n ? c : !c) ? u.r.valueOf() - t[s] : u.r.valueOf() + t[s]) < 0 ? .1 : c,
        u = i.default.arc(u.center, c, u.startAngle, u.endAngle, u.counterClockwise),
        a.push(u))
    }
for (var p = o ? a.length : a.length - 1, d = 0; d < p; d++)
l.edgeIntersection(a, d);
return n ? l.checkSmallArc(e, a) : a
}
,
l.edgeIntersection = function(e, t) {

    var n,
    r = e.length,
    a = e[t],
    s = e[(t + 1) % r];
    if (a instanceof i.default.Segment  &&  s instanceof i.default.Segment)
    n = 0   == =  a.length ? a.ps.projectionOn(i.default.line(s.ps, s.pe)) : i.default.line(a.ps, a.pe).intersect(i.default.line(s.ps, s.pe))[0],
    a.pe = n.clone(),
    s.ps = n.clone();
    else if (a instanceof i.default.Segment  &&  s instanceof i.default.Arc) {

        if (void 0   == =  (n = o.ArcUtils.edgeCrossPt(a, s)))
        throw new Error("invalid polygon no intersection!");
        a.pe = n.clone();
        var l = i.default.line(s.center, n).slope;
        i.default.Utils.GE(l, 2 * Math.PI)  &&  (l  -=  2 * Math.PI),
        e[(t + 1) % r] = i.default.arc(s.center, s.r.valueOf(), l, s.endAngle, s.counterClockwise)
    } else if (a instanceof i.default.Arc  &&  s instanceof i.default.Segment) {

    if (void 0   == =  (n = o.ArcUtils.edgeCrossPt(a, s)))
    throw new Error("invalid polygon no intersection!");
    s.ps = n.clone(),
    l = i.default.line(a.center, n).slope,
    i.default.Utils.GE(l, 2 * Math.PI)  &&  (l  -=  2 * Math.PI),
    e[t] = i.default.arc(a.center, a.r.valueOf(), a.startAngle, l, a.counterClockwise)
} else if (a instanceof i.default.Arc  &&  s instanceof i.default.Arc) {

if (void 0   == =  (n = o.ArcUtils.edgeCrossPt(a, s)))
throw new Error("invalid polygon no intersection!");
var h = i.default.line(a.center, n).slope;
e[t] = i.default.arc(a.center, a.r.valueOf(), a.startAngle, h, a.counterClockwise),
l = i.default.line(s.center, n).slope,
i.default.Utils.GE(l, 2 * Math.PI)  &&  (l  -=  2 * Math.PI),
e[(t + 1) % r] = i.default.arc(s.center, s.r.valueOf(), l, s.endAngle, s.counterClockwise)
}
}
,
n = l;
function l(e) {

    this.poly = e,
    this.innerPolys = [],
    this.barPolys = []
}
t.Frametify = n
}
