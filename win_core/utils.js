/**
 * Module: Utils
 * Original ID: 113
 * Exports: Utils
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Utils = void 0;
var s = a(n(0))
,
l = n(8)
,
h = n(1);
c.furthestTwoPoints = function(e) {

    var t,
    n,
    i,
    o,
    a = 0,
    l = s.default.point(),
    h = s.default.point();
    try {

        for (var c = r(e), u = c.next(); !u.done; u = c.next()) {

            var p = u.value;
            try {

                for (var d = (i = void 0,
                r(e)), f = d.next(); !f.done; f = d.next()) {

                    var g = f.value
                    ,
                    y = p.distanceTo(g)[0];
                    a < y  &&  (l = p,
                    h = g,
                    a = y)
                }
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    f  &&  !f.done  &&  (o = d.return)  &&  o.call(d)
} finally {

if (i)
throw i.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (n = c.return)  &&  n.call(c)
} finally {

if (t)
throw t.error
}
}
return [l,
    h]
}
,
c.rightLine = function(e, t) {

    var n = e.slope > Math.PI ? e.slope - 2 * Math.PI : e.slope;
    return n  >=  -Math.PI / 8  &&  n < Math.PI / 8 ? e = s.default.line(t, s.default.vector(0, 1)) : n  >=  Math.PI / 8  &&  n < 3 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(-1, 1)) : n  >=  3 * Math.PI / 8  &&  n < 5 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(-1, 0)) : n  >=  5 * Math.PI / 8  &&  n < 7 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(-1, -1)) : n  >=  7 * Math.PI / 8  &&  n < Math.PI  ||  n  >=  -Math.PI  &&  n < -7 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(0, -1)) : n  >=  -7 * Math.PI / 8  &&  n < -5 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(1, -1)) : n  >=  -5 * Math.PI / 8  &&  n < -3 * Math.PI / 8 ? e = s.default.line(t, s.default.vector(1, 0)) : n  >=  -3 * Math.PI / 8  &&  n < -Math.PI / 8  &&  (e = s.default.line(t, s.default.vector(1, 1))),
    e
}
,
c.rightLinePoint = function(e, t) {

    return this.rightLine(s.default.line(e, t), e).distanceTo(t)[1].start
}
,
c.edgeDirPt = function(e, t, n) {

    return e instanceof s.default.Arc ? this.arcDirPt(e, t, n) : this.lineDirPt(e, t, n)
}
,
c.lineDirPt = function(e, t, n) {

    return this.slopeDirPt(n, t, e.slope)
}
,
c.getParallelVec = function(e, t) {

    return e = e.pt,
    t = e.projectionOn(t),
    s.default.vector(e, t)
}
,
c.vecDirPt = function(e, t, n) {

    return e = s.default.segment(n, n.translate(e)),
    this.slopeDirPt(n, t, e.slope)
}
,
c.vecDirVec = function(e, t) {

    return t = c.vecDirPt(e, t, s.default.point()),
    s.default.vector(t.x, t.y)
}
,
c.slopeDirPt = function(e, t, n) {

    var r = e.x + t * Math.cos(n);
    n = e.y + t * Math.sin(n);
    return s.default.point(r, n)
}
,
c.arcDirPt = function(e, t, n) {

    return t  /=  e.r.valueOf(),
    e.counterClockwise  ||  (t = -t),
    n.rotate(t, e.center)
}
,
c.polyCoincide = function(e, t, n, i, o) {

    var a,
    l,
    h,
    c;
    void 0   == =  n  &&  (n = !0),
    void 0   == =  i  &&  (i = 5),
    void 0   == =  o  &&  (o = !0);
    var u = e.edges.filter((function(e) {

        return e instanceof s.default.Segment
    }
))
,
p = t.edges.filter((function(e) {

    return e instanceof s.default.Segment
}
));
try {

    for (var d = r(u), f = d.next(); !f.done; f = d.next()) {

        var g = f.value;
        try {

            for (var y = (h = void 0,
            r(p)), m = y.next(); !m.done; m = y.next()) {

                var v = m.value;
                if (this.segCoincide(g, v, n, i, o))
                return !0
            }
    } catch (e) {

    h = {

        error: e
    }
} finally {

try {

    m  &&  !m.done  &&  (c = y.return)  &&  c.call(y)
} finally {

if (h)
throw h.error
}
}
}
} catch (e) {

a = {

    error: e
}
} finally {

try {

    f  &&  !f.done  &&  (l = d.return)  &&  l.call(d)
} finally {

if (a)
throw a.error
}
}
return !1
}
,
c.segCoincide = function(e, t, n, r, i) {

    return void 0   == =  n  &&  (n = !0),
    void 0   == =  r  &&  (r = 5),
    e = (i = void 0   == =  i  ||  i) ? c.roundSeg(e, r) : e,
    i = i ? c.roundSeg(t, r) : t,
    r = e.tangentInStart(),
    t = i.tangentInStart(),
    i = e.intersect(i),
    n ? !(i.length < 2)  &&  s.default.Utils.EQ_0(r.cross(t)) : 1  <=  i.length  &&  s.default.Utils.EQ_0(r.cross(t))
}
,
c.roundSeg = function(e, t) {

    return s.default.segment(s.default.point(c.maxDigits(e.start.x, t = void 0   == =  t ? 5 : t), c.maxDigits(e.start.y, t)), s.default.point(c.maxDigits(e.end.x, t), c.maxDigits(e.end.y, t)))
}
,
c.polyConcideSeg = function(e, t, n) {

    var i,
    o;
    void 0   == =  n  &&  (n = !0);
    var a = !1;
    e = e.edges;
    try {

        for (var l = r(e), h = l.next(); !h.done; h = l.next()) {

            var u = h.value;
            u instanceof s.default.Segment  &&  c.segCoincide(u, t, !0, 5, n)  &&  (a = !0)
        }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    h  &&  !h.done  &&  (o = l.return)  &&  o.call(l)
} finally {

if (i)
throw i.error
}
}
return a
}
,
c.edgeDistance = function(e, t) {

    if (e instanceof s.default.Line) {

        var n = e.pt.distanceTo(t)[0];
        return s.default.line(e.pt, t).norm.equalTo(e.norm) ? n : -n
    }
return e instanceof s.default.Segment ? (n = e.start.distanceTo(t)[0],
s.default.line(e.start, t).norm.equalTo(s.default.line(e.start, e.end).norm) ? n : -n) : (t = s.default.vector(e.center, t).slope,
s.default.arc(e.center, e.r.valueOf(), e.startAngle, t, e.counterClockwise).length)
}
,
c.distinct = function(e) {

    var t = e
    ,
    n = -1;
    return e.forEach((function(t, r) {

        e.forEach((function(e, i) {

            r  ! ==   i  &&  s.default.Utils.EQ_0(t.distanceTo(e)[0])  &&  (n = r)
        }
))
}
)),
-1  ! ==   n ? o(e.slice(0, n), e.slice(n + 1)) : t
}
,
c.edgeToLine = function(e) {

    return e instanceof s.default.Arc ? e : s.default.line(e.start, e.end)
}
,
c.indexOfClosestEdge = function(e, t) {

    var n = this
    ,
    r = t.map((function(t) {

        if (t = n.projectionOnEdge(e, t),
        t)
        return e.distanceTo(t)[0]
    }
));
t = r.filter((function(e) {

    return "number"  ==  typeof e
}
));
return r.indexOf(Math.min.apply(Math, o(t)))
}
,
c.projectionOnEdge = function(e, t) {

    var n = t instanceof s.default.Segment ? t : s.default.segment(t.start, t.end);
    n = s.default.line(e, n.tangentInStart());
    return t.intersect(n)[0]
}
,
c.distanceFromEdgeStart = function(e, t) {

    if (t instanceof s.default.Segment)
    return e.distanceTo(t.start)[0];
    var n = s.default.vector(t.center, t.start);
    e = s.default.vector(t.center, e),
    n = t.counterClockwise ? n.angleTo(e) : e.angleTo(n);
    return t.r.valueOf() * n
}
,
c.isSameEdge = function(e, t) {

    if (e instanceof s.default.Segment  &&  t instanceof s.default.Segment) {

        if (e.start.equalTo(t.start)  &&  e.end.equalTo(t.end))
        return !0;
        if (e.end.equalTo(t.start)  &&  e.start.equalTo(t.end))
        return !0
    }
return !1
}
,
c.canSnap = function(e, t, n, r) {

    void 0   == =  r  &&  (r = l.DrawParams.Ins.snapEdge);
    var i = s.default.line(e.start, e.end);
    if (t.start.equalTo(t.end))
    return !1;
    var o = s.default.line(t.start, t.end);
    if (t instanceof s.default.Arc) {

        var a = s.default.line(n, e.tangentInStart().rotate90CW());
        return [t.start,
            t.end].some((function(e) {

            return e.distanceTo(a)[0]  <=  r
        }
))
}
return c.isParallel(o, i)  &&  s.default.Utils.LE(n.distanceTo(o)[0], r)
}
,
c.parsePoly = function(e) {

    var t,
    n,
    i = [];
    try {

        for (var o = r(e[0]), a = o.next(); !a.done; a = o.next()) {

            var s = a.value;
            "segment"   == =  s.name ? i.push(c.parseSegment(s)) : "arc"   == =  s.name  &&  i.push(c.parseArc(s))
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
return new h.WinPolygon(i)
}
,
c.parseLine = function(e) {

    var t = s.default.point(e.pt.x, e.pt.y);
    e = s.default.vector(e.norm.x, e.norm.y);
    return s.default.line(t, e)
}
,
c.parseSegment = function(e) {

    var t = s.default.point(e.ps.x, e.ps.y);
    e = s.default.point(e.pe.x, e.pe.y);
    return s.default.segment(t, e)
}
,
c.parseArc = function(e) {

    var t = s.default.point(e.pc.x, e.pc.y);
    return s.default.arc(t, e.r, e.startAngle, e.endAngle, e.counterClockwise)
}
,
c.parseVector = function(e) {

    return s.default.vector(e.x, e.y)
}
,
c.stringifyMatrix = function(e) {

    return [e.a,
        e.b,
        e.c,
        e.d,
        e.tx,
        e.ty]
}
,
c.parseMatrix = function(e) {

    return s.default.matrix(e[0], e[1], e[2], e[3], e[4], e[5])
}
,
c.stringifyBox = function(e) {

    return [e.xmin,
        e.ymin,
        e.xmax,
        e.ymax]
}
,
c.parseBox = function(e) {

    return new s.default.Box(e[0], e[1], e[2], e[3])
}
,
c.splitArcToPoints = function(e, t) {

    for (var n = [], r = t - 1, i = 0; i < r; i++) {

        var o = (e.startAngle + 2 * Math.PI) % (2 * Math.PI)
        ,
        a = (e.endAngle + 2 * Math.PI) % (2 * Math.PI);
        e.counterClockwise  &&  a  <=  o ? o  -=  2 * Math.PI : !e.counterClockwise  &&  o  <=  a  &&  (a  -=  2 * Math.PI),
        o = (a - o) / r * i,
        n.push(e.start.clone().rotate(o, e.center))
    }
return n.push(e.end.clone()),
n
}
,
c.isSegHorizontal = function(e) {

    return c.isParallel(s.default.line(e.ps, e.pe), s.default.line(s.default.point(), s.default.point(1, 0)))
}
,
c.isSegVertical = function(e) {

    return c.isParallel(s.default.line(e.ps, e.pe), s.default.line(s.default.point(), s.default.point(0, 1)))
}
,
c.isHorizOrVer = function(e) {

    return c.isSegVertical(e)  ||  c.isSegHorizontal(e)
}
,
c.applyMatrixMultiply = function(e) {

    var t = e.length;
    if (1   == =  t)
    return e[0];
    if (0   == =  t)
    return s.default.matrix(1, 0, 0, 1, 0, 0);
    if (t < 2)
    throw Error("matrix arr < 2");
    for (var n = e[t - 1], r = t - 2; 0  <=  r; r--) {

        var i = e[r];
        n = n.multiply(i)
    }
return n
}
,
c.mirrorLine = function(e, t) {

    return e.on(t) ? e.clone() : (t = e.projectionOn(t),
    c.mirrorPoint(e, t))
}
,
c.mirrorPoint = function(e, t) {

    return s.default.point(2 * t.x - e.x, 2 * t.y - e.y)
}
,
c.getNextIdx = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 1),
    t  <=  0)
    throw new Error("loopElement <= 0");
    return (e + n) % t
}
,
c.getPrevIdx = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 1),
    t  <=  0)
    throw new Error("loopElement <= 0");
    return (e - n + t) % t
}
,
c.sortPoints = function(e, t, n, r) {

    void 0   == =  r  &&  (r = !1);
    var i = s.default.vector(e, t).slope;
    r ? n.sort((function(t, n) {

        return t = s.default.vector(e, t).slope,
        n = s.default.vector(e, n).slope,
        t < i  &&  (t  +=  2 * Math.PI),
        n < i  &&  (n  +=  2 * Math.PI),
        t < n ? -1 : 1
    }
)) : n.sort((function(t, n) {

    return t = s.default.vector(e, t).slope,
    n = s.default.vector(e, n).slope,
    i < t  &&  (t  -=  2 * Math.PI),
    i < n  &&  (n  -=  2 * Math.PI),
    n < t ? -1 : 1
}
))
}
,
c.isParallel = function(e, t, n) {

    return void 0   == =  n  &&  (n = 1e-4),
    e = e instanceof s.default.Segment ? s.default.line(e.start, e.end) : e,
    t = t instanceof s.default.Segment ? s.default.line(t.start, t.end) : t,
    c.isZero(e.norm.cross(t.norm), n)
}
,
c.isParallelOrSameCenter = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 1e-4),
    (e instanceof s.default.Segment  ||  e instanceof s.default.Line)  &&  (t instanceof s.default.Segment  ||  t instanceof s.default.Line)) {

        var r = e instanceof s.default.Segment ? s.default.line(e.start, e.end) : e
        ,
        i = t instanceof s.default.Segment ? s.default.line(t.start, t.end) : t;
        return c.isZero(r.norm.cross(i.norm), n)
    }
return e instanceof s.default.Arc  &&  t instanceof s.default.Arc  &&  c.isZero(e.center.x - t.center.x, n)  &&  c.isZero(e.center.y - t.center.y, n)
}
,
c.isSameLine = function(e, t) {

    return e.pt.equalTo(t.pt)  &&  e.norm.equalTo(t.norm)
}
,
c.isZero = function(e, t) {

    return void 0   == =  t  &&  (t = 1e-7),
    Math.abs(e) < t
}
,
c.edgeCoincidedPolyEdges = function(e, t) {

    var n,
    i;
    try {

        for (var o = r(t), a = o.next(); !a.done; a = o.next()) {

            var s = a.value;
            if (e.contains(s.middle()))
            return !0
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (n)
throw n.error
}
}
return !1
}
,
c.centroidOfPolygon = function(e) {

    var t = e.circlePolygon();
    if (t)
    return t.center;
    var n = e.edges.map((function(e) {

        return [e.start, e.middle()]
    }
)).flat();
if (0   == =  n.length)
return s.default.point();
for (var r, i, o, a = n.length, l = n[0], h = 0, c = 0, u = 0, p = 0, d = a - 1; p < a; d = p++)
r = n[p],
i = n[d],
h  +=  o = (r.x - l.x) * (i.y - l.y) - (i.x - l.x) * (r.y - l.y),
c  +=  (r.x + i.x - 2 * l.x) * o,
u  +=  (r.y + i.y - 2 * l.y) * o;
return s.default.point(c / (o = 3 * h) + l.x, u / o + l.y)
}
,
c.isFlattenError = function(e) {

    return e instanceof ReferenceError  &&  "Illegal Parameters"   == =  e.message  ||  e instanceof Error  &&  "Zero division"   == =  e.message
}
,
c.cliffSlope = function(e) {

    return e  >=  Math.PI  &&  (e  -=  Math.PI),
    e
}
,
c.maxDigits = function(e, t) {

    if (8 < t)
    throw new Error("digits not support");
    return t = Math.pow(10, t),
    Math.round(e * t) / t
}
,
c.scalePoint = function(e, t, n) {

    return t = c.applyMatrixMultiply([s.default.matrix(1, 0, 0, 1, -t.x, -t.y), s.default.matrix(n, 0, 0, n, 0, 0), s.default.matrix(1, 0, 0, 1, t.x, t.y)]),
    e.transform(t)
}
,
c.getMovedEdge = function(e, t, n) {

    if (e instanceof s.default.Segment  &&  t instanceof s.default.Segment) {

        var r = s.default.line(e.start, e.end)
        ,
        i = s.default.line(t.start, t.end);
        if (!c.isParallel(r, i, .01))
        throw new Error("not parallel");
        var o = r.norm;
        o = (o = i.pt.leftTo(r) ? o : o.invert()).multiply(n);
        return e.translate(o)
    }
if (e instanceof s.default.Arc  &&  t instanceof s.default.Arc) {

    if (!e.center.equalTo(t.center))
    throw new Error("not parallel circle");
    return o = e.r.valueOf() + n,
    t.r.valueOf()  <=  e.r.valueOf()  &&  (o = e.r.valueOf() - n),
    s.default.arc(e.center, o, e.startAngle, e.endAngle, e.counterClockwise)
}
throw new Error("not support")
}
,
c.optimizePolygon = function(e) {

    return new h.WinPolygon(this.optimizeEdges(e.edges, !0))
}
,
c.optimizeEdges = function(e, t) {

    for (var n = e, r = e; (r = this.detectParallelEdgesMerging(r, t))  &&  (n = r),
    void 0  ! ==   r; )
    ;
    return n
}
,
c.detectParallelEdgesMerging = function(e, t) {

    for (var n = e.length, r = 0; r < n; ) {

        if (!t  &&  r   == =  n - 1)
        return;
        var i = e[r]
        ,
        o = e[(r + 1) % n];
        if (i instanceof s.default.Segment  &&  o instanceof s.default.Segment  &&  c.isParallel(i, o)  &&  !c.segCoincide(i, o))
        return this.mergeParallelEdges(e, r, s.default.segment(i.start, o.end));
        r++
    }
}
,
c.mergeParallelEdges = function(e, t, n) {

    var r = 2 - e.splice(t, 2).length;
    return e.splice(0, r),
    e.splice(t, 0, n),
    e
}
,
c.sideMirror = function(e, t, n) {

    return void 0   == =  n  &&  (n = !1),
    e instanceof s.default.Arc ? this.sideArc(e, t, n) : this.sideSeg(e, t, n)
}
,
c.sideSeg = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = e.tangentInStart();
    r = n ? r.rotate90CCW() : r.rotate90CW();
    return e.translate(r.multiply(t))
}
,
c.sideArc = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = s.default.segment(e.start, e.end).tangentInStart();
    r = n ? r.rotate90CCW() : r.rotate90CW(),
    t = s.default.segment(e.middle(), e.center).tangentInStart().equalTo(r) ? -t : t;
    return s.default.arc(e.center, e.r.valueOf() + t, e.startAngle, e.endAngle, e.counterClockwise)
}
,
c.smoothingEdges = function(e, t) {

    var n = []
    ,
    r = [];
    return e.forEach((function(n, i) {

        var o, a, l, h, c, u;
        i  ! ==   e.length - 1  &&  (o = (i + 1) % e.length,
        c = e[o],
        a = n.end.translate(n.tangentInEnd().multiply(t)),
        l = s.default.line(a, n.tangentInStart()),
        h = s.default.segment(n.start, a),
        u = c.start.translate(c.tangentInStart().multiply(t)),
        n = s.default.line(u, c.tangentInStart()),
        c = s.default.segment(u, c.end),
        n = l.intersect(n)[0],
        u = s.default.Arc.arcSE(n, a, u, !1),
        e[i] = h,
        e[o] = c,
        r[i] = u)
    }
)),
e.forEach((function(e, t) {

    n.push(e),
    r[t]  &&  n.push(r[t])
}
)),
n
}
,
c.totalAngleOfArc = function(e) {

    var t = e.startAngle
    ,
    n = e.endAngle;
    return e.counterClockwise ? n < t ? n - t + 2 * Math.PI : n - t : t < n ? t - n + 2 * Math.PI : t - n
}
,
n = c;
function c() {
}
t.Utils = n
}
