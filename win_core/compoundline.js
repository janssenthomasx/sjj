/**
 * Module: CompoundLine
 * Original ID: 182
 * Exports: CompoundLine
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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.CompoundLine = void 0;
var s,
l = a(n(0)),
h = n(2),
c = n(5),
u = n(1),
p = n(10),
d = n(30);
s = d.CutLine,
i(f, s),
f.prototype.line = function(e) {

    return this.slines[e]
}
,
Object.defineProperty(f.prototype, "orien", {

    get: function() {

        return this.innerPoly.orientation
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "start", {

    get: function() {

        return this.slines[0].pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "end", {

    get: function() {

        return this.slines[1].pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "pt", {

    get: function() {

        return this.innerPoly.box.center
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "mpt", {

    get: function() {

        return this.pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolStart", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolEnd", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "showArc", {

    get: function() {

        return 0  <=  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
f.prototype.split = function(e, t) {

    return new d.CompoundLineCut(e, this).split(t)
}
,
f.prototype.clone = function() {

    var e = [];
    this.slines.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = new f(e, this.innerPoly.clone());
return t.innerEdgeIdx = this.innerEdgeIdx,
t.outerEdgeIdx = this.outerEdgeIdx,
t
}
,
f.prototype.toJSON = function() {

    var e = [];
    return this.slines.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    name: d.CutLineType.compoundLine,
    innerEdgeIdx: this.innerEdgeIdx,
    outerEdgeIdx: this.outerEdgeIdx,
    slines: e,
    polygon: this.innerPoly.toJSON()
}
}
,
f.deserialize = function(e) {

    var t = [];
    e.slines.forEach((function(e) {

        return t.push(h.Utils.parseLine(e))
    }
));
var n = new f(t, u.PolyParser.parse(e.polygon));
return n.innerEdgeIdx = e.innerEdgeIdx,
n.outerEdgeIdx = void 0   == =  e.outerEdgeIdx ? -1 : e.outerEdgeIdx,
n
}
,
f.prototype.translate = function(e) {

    for (var t = 0; t < this.slines.length; t++) {

        var n = this.slines[t];
        this.slines[t] = l.default.line(n.pt.translate(e), n.norm)
    }
return this.innerPoly.translate(e),
this
}
,
f.prototype.rotate = function(e, t) {

    for (var n = this.slines.length, r = 0; r < n; r++) {

        var i = this.slines[r];
        this.slines[r] = l.default.line(i.pt.rotate(e, t), i.norm.rotate(e))
    }
return this.innerPoly.rotate(e, t),
this
}
,
f.prototype.inner = function(e) {

    var t = [];
    return this.slines.forEach((function(n) {

        var r = n.norm.multiply(-e);
        t.push(l.default.line(n.pt.translate(r), n.norm))
    }
)),
t
}
,
f.prototype.outter = function(e) {

    var t = [];
    return this.slines.forEach((function(n) {

        var r = n.norm.multiply(e);
        t.push(l.default.line(n.pt.translate(r), n.norm))
    }
)),
t
}
,
f.prototype.locatePoly = function(e) {

    e.polyId.pos = this.crossPts.findIndex((function(t) {

        return e.contains(t.line)
    }
)) + 1
}
,
f.prototype.innerCrossPts = function(e, t) {

    var n = this;
    this.crossPts = [];
    var r = [];
    return this.inner(t).forEach((function(t) {

        var i = e.intersect(t);
        if ((i = i.filter((function(e) {

            return l.default.line(t.pt, e).norm.equalTo(t.norm)
        }
))).sort((function(e, n) {

    return t.pt.distanceTo(e)[0] - t.pt.distanceTo(n)[0]
}
)),
0   == =  i.length)
throw new Error("intersection points not found!");
var o = {

    poly: l.default.point(),
    line: l.default.point()
};
if (o.poly = i[0],
(i = n.innerPoly.intersect(t)).sort((function(e, n) {

    return t.pt.distanceTo(e)[0] - t.pt.distanceTo(n)[0]
}
)),
0   == =  i.length)
throw new Error("intersection points not found!");
o.line = i[0],
r.push(o.line),
n.crossPts.push(o)
}
)),
this.ptCutor.splitEdges(r),
this.crossPts
}
,
f.prototype.createLink = function(e, t, n, r) {

    var i = this.ptCutor.cloneElement()
    ,
    o = i.findIndex((function(t) {

        return t.value.start.equalTo(e)
    }
));
if (-1   == =  o)
throw new Error("inner intersection points not found!");
var a = [];
if (a.push(new p.ShapeElement(l.default.segment(t, e))),
t = i.length,
r   == =  this.orien) {

    for (var s = (o + t - 1) % t, h = i[o]; !h.visited  &&  (h.visited = !0,
    h = h.prev,
    a.push(new p.ShapeElement(h.value.reverse())),
    h  ! ==   i[s]); )
    ;
    a.push(new p.ShapeElement(l.default.segment(h.value.start, n)))
} else {

var c = (o + 1) % t;
for (h = i[o]; !h.visited  &&  (a.push(new p.ShapeElement(h.value)),
h.visited = !0,
(h = h.next)  ! ==   i[c]); )
;
a.push(new p.ShapeElement(l.default.segment(h.value.start, n)))
}
return p.Splitter.doubleLinked(a, !0),
a
}
,
f.prototype.frametifyInner = function(e) {

    for (var t = this.innerPoly.frametify(this.innerPoly.edges.map((function(t) {

        return e
    }
)), []), n = t.innerPolys[0], r = this.innerPoly.edges, i = n.edges, o = [], a = 0; a < t.barPolys.length; a++) {

    var s,
    h,
    u,
    p = t.barPolys[a],
    d = r[a];
    void 0   == =  p.ringPolygon() ? (h = void 0,
    h = d instanceof l.default.Segment ? (s = d.distanceTo(i[a].start)[1].middle(),
    l.default.line(s, d.tangentInStart().rotate90CCW())) : (u = (d.r.valueOf() + i[a].r.valueOf()) / 2,
    l.default.arc(d.center, u, d.startAngle, d.endAngle, d.counterClockwise)),
    p.checkMullion(h)) : (u = ((d = d).r.valueOf() + i[a].r.valueOf()) / 2,
    p.mulShape = l.default.arc(d.center, u, 0, 2 * Math.PI, d.counterClockwise)),
    p.spLine.line = this.clone(),
    p.spLine.line.innerEdgeIdx = a,
    o.push(p)
}
return o.forEach((function(e) {

    return e.editTool = c.ToolType.editInnerSplitter
}
)),
n.polyId.pos = 0,
o.push(n),
o
}
,
f.prototype.dragInnerEdge = function(e, t, n, r) {

    return t = o(this.dragInnerEdgeHelper(e, t, n), 2),
    n = t[0],
    t = t[1],
    this.isCompoundLineOut(t, r) ? this : new f(n, t)
}
,
f.prototype.isCompoundLineOut = function(e, t) {

    var n = !1;
    return t.forEach((function(t) {

        t.polygon.contains(e.polygon)  &&  (n = !0)
    }
)),
!n
}
,
f.prototype.dragInnerEdgeHelper = function(e, t, n) {

    var r = this.innerPoly.box.center
    ,
    i = l.default.vector(r, n);
    n = l.default.vector(r, n.translate(t)),
    t = n.projectionOn(i);
    if (!t.normalize().equalTo(i.normalize()))
    throw new Error("drag reverse not support");
    var o = Math.sqrt(n.x * n.x + n.y * n.y) / Math.sqrt(i.x * i.x + i.y * i.y)
    ,
    a = this.innerPoly.edges;
    a.forEach((function(e, t) {

        a[t] = e.translate(-r.x, -r.y).transform(l.default.matrix(o, 0, 0, o, 0, 0)).translate(r.x, r.y)
    }
));
i = this.innerPoly.cloneWith(a);
var s = [];
return this.slines.forEach((function(e) {

    return s.push(l.default.line(e.pt.translate(-r.x, -r.y).transform(l.default.matrix(o, 0, 0, o, 0, 0)).translate(r.x, r.y), e.norm))
}
)),
[s,
    i,
    o]
}
,
f.prototype.dragArc = function(e, t, n) {

    return t = this.innerPoly.dragArc(e, t),
    new f(this.slines, t)
}
,
i = f;
function f(e, t, n) {

    if (void 0   == =  n  &&  (n = d.CutLineType.compoundLine),
    n = s.call(this, n)  ||  this,
    n.slines = e,
    n.innerPoly = t,
    n.crossPts = [],
    e.length < 2  ||  0   == =  t.edges.length)
    throw new Error("invalid CompoundLine!");
    return n.ptCutor = new d.PointCut(t),
    n
}
t.CompoundLine = i
}
