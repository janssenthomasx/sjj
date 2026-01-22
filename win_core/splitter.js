/**
 * Module: Splitter
 * Original ID: 163
 * Exports: ShapeElement, Splitter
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
o = this  &&  this.__values  ||  function(e) {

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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ShapeElement = t.Splitter = void 0;
var s = a(n(0))
,
l = n(10)
,
h = n(1)
,
c = n(2);
u.prototype.partition = function() {

    return this._split(this.poly, this.splitLine)
}
,
u.prototype.split = function(e) {

    var t = this
    ,
    n = this.poly
    ,
    r = this.splitLine
    ,
    i = []
    ,
    o = this.genMullionLine(r, .5 * e)
    ,
    a = (e = o[0],
    o[1])
    ,
    l = this.findLinePos(e)
    ,
    h = this.findLinePos(a);
    return this._split(n, e).forEach((function(e) {

        return (a instanceof s.default.Line  ||  a instanceof s.default.Segment ? e.isIntersect(a) : e.contains(a.middle())) ? void t._split(e, a).forEach((function(e) {

            e.checkMullion(r),
            e.spLine.line = r.clone(),
            e.polyId.posBySide(h),
            t.checkPoly(i, e),
            i.push(e)
        }
)) : (e.spLine.line = r.clone(),
e.polyId.posBySide(l),
t.checkPoly(i, e),
void i.push(e))
}
)),
i
}
,
u.prototype.splitFinal = function(e) {

    var t = this.poly
    ,
    n = this.splitLine
    ,
    r = []
    ,
    i = this.findLinePos(e);
    return this._split(t, e).forEach((function(e) {

        e.checkMullion(n),
        e.spLine.line = n.clone(),
        e.polyId.posBySide(i),
        r.push(e)
    }
)),
r
}
,
u.prototype.splitByPts = function(e, t, n) {

    var r = this
    ,
    i = this.poly
    ,
    o = this.splitLine
    ,
    a = []
    ,
    s = this.findLinePos(t)
    ,
    l = this.findLinePos(n);
    return this._splitByPts([e[0], e[1]], i, t).forEach((function(t) {

        return t.inBoundary(e[2]) ? void r._splitByPts([e[2], e[3]], t, n).forEach((function(t) {

            t.inBoundary(e[4])  ||  (t.spLine.line = o.clone(),
            t.polyId.posBySide(l),
            r.checkPoly(a, t),
            a.push(t))
        }
)) : (t.spLine.line = o.clone(),
t.polyId.posBySide(s),
r.checkPoly(a, t),
void a.push(t))
}
)),
a
}
,
u.prototype.checkPoly = function(e, t) {

    e = e.filter((function(e) {

        return !e.IsMullion
    }
)),
0  ! ==   e.length  &&  e.find((function(e) {

    return e.polyId.equalTo(t.polyId)
}
))  &&  (e = Math.max.apply(Math, i(e.map((function(e) {

    return e.polyId.pos
}
)))),
t.polyId.pos = e + 1)
}
,
u.prototype.findLinePos = function(e) {

    if (e instanceof s.default.Line)
    return e.pt.leftTo(this.splitLine) ? c.LineSide.Left : c.LineSide.Right;
    if (e instanceof s.default.Segment) {

        var t = s.default.line(this.splitLine.start, this.splitLine.end);
        return e.middle().leftTo(t) ? c.LineSide.Left : c.LineSide.Right
    }
return e instanceof s.default.Arc ? (t = this.splitLine,
t = s.default.line(t.start, t.end),
e.start.leftTo(t) ? c.LineSide.Left : c.LineSide.Right) : c.LineSide.None
}
,
u.prototype._split = function(e, t) {

    return this.splitEdges(e, t),
    this.sortEdges(t),
    u.doubleLinked(this.splitPoly),
    this.splitPolygon(t),
    this.collectPoly()
}
,
u.prototype._splitByPts = function(e, t, n) {

    return t = new l.PointCut(t),
    t.splitEdges(e),
    t.feedData(this.splitPoly, this.edgesOnLine),
    this.sortEdges(n),
    u.doubleLinked(this.splitPoly),
    this.splitPolygon(n),
    this.collectPoly()
}
,
u.doubleLinked = function(e, t) {

    void 0   == =  t  &&  (t = !1);
    for (var n = 0; n < e.length; n++)
    n  ! ==   e.length - 1  &&  (e[n].next = e[n + 1]),
    0  ! ==   n  &&  (e[n].prev = e[n - 1]);
    t  ||  (e[e.length - 1].next = e[0],
    e[0].prev = e[e.length - 1])
}
,
u.prototype.splitPolygon = function(e) {

    this.edgesOnLine.length % 2  ==  1  &&  this.edgesOnLine.splice(-1, 1);
    for (var t = 0; t < this.edgesOnLine.length; t  +=  2)
    this.createBridge(this.edgesOnLine[t], this.edgesOnLine[t + 1], e)
}
,
u.prototype.collectPoly = function() {

    var e,
    t,
    n = [];
    try {

        for (var r = o(this.splitPoly), i = r.next(); !i.done; i = r.next()) {

            var a = i.value;
            a.visited  ||  n.push(u.findPoly(a))
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    i  &&  !i.done  &&  (t = r.return)  &&  t.call(r)
} finally {

if (e)
throw e.error
}
}
return n
}
,
u.findPoly = function(e) {

    for (var t = [], n = e; e.visited = !0,
    t.push(e.value),
    void 0  ! ==   e.next  &&  (e = e.next)  ! ==   n; )
    ;
    return c.Utils.optimizePolygon(new h.WinPolygon(t))
}
,
u.prototype.createBridge = function(e, t, n) {

    var r,
    i = this.createObj(e, t, n);
    void 0  ! ==   i  &&  (r = new p(i.value.reverse()),
    this.splitPoly.push(i),
    this.splitPoly.push(r),
    n = t.prev,
    (e.prev.next = i).prev = e.prev,
    (i.next = t).prev = i,
    (e.prev = r).next = e,
    (r.prev = n).next = r)
}
,
n = u;
function u(e, t) {

    this.poly = e,
    this.splitLine = t,
    this.splitPoly = [],
    this.edgesOnLine = []
}
t.Splitter = n;
var p = (d.prototype.clone = function() {

    return new d(this.value.clone())
}
,
d);
function d(e) {

    this.value = e,
    this.visited = !1
}
t.ShapeElement = p
}
