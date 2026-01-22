/**
 * Module: SemiSegmentPro
 * Original ID: 195
 * Exports: SemiSegmentPro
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
t.SemiSegmentPro = void 0;
var l,
h = s(n(0)),
c = n(5),
u = n(1),
p = n(11),
d = n(30);
l = d.CutLine,
i(f, l),
Object.defineProperty(f.prototype, "start", {

    get: function() {

        return this._semiSegment.start
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "end", {

    get: function() {

        return this._semiSegment.end
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "pt", {

    get: function() {

        return this.location
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "mpt", {

    get: function() {

        return this._semiSegment.middle()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolStart", {

    get: function() {

        return 1   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolEnd", {

    get: function() {

        return 1   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "showArc", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "width", {

    get: function() {

        return 2 * this.segmentLength
    },
set: function(e) {

    this.segmentLength = e / 2
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "height", {

    get: function() {

        return Math.round(this.polygon.box.ymax - this.segmentMiddle.y)
    },
set: function(e) {

    e = Math.round(e - this.height),
    this._semiSegment = this._semiSegment.translate(0, -e),
    this.segmentMiddle = this._semiSegment.middle()
},
enumerable: !1,
configurable: !0
}),
f.prototype.split = function(e, t) {

    return this.initVariables(e),
    this.profileSieze = t,
    e = this.makeTrackArea(t),
    t = this.placeMiddleCrossties(e.track, this.middleCrosstiesCount, t),
    this.returnFormat(a(e.inner, t, e.side))
}
,
f.prototype.makeTrackArea = function(e) {

    var t = this.splitByInnerSegment(e)
    ,
    n = t.shift()
    ,
    r = t[1]
    ,
    i = [];
    return this.sideCrosstiesHidden  ||  (n = (i = this.bridgeSemiSegmentEndpoints(n, r, e)).splice(2, 1)[0]),
    {

        inner: t,
        side: i,
        track: n
    }
}
,
f.prototype.returnFormat = function(e) {

    var t = this
    ,
    n = e.filter((function(e) {

        return e.IsMullion
    }
));
return n.forEach((function(e, n) {

    e.spLine.line = t.clone(),
    e.spLine.line.innerEdgeIdx = n,
    e.editTool = c.ToolType.editInnerSplitter
}
)),
e = e.filter((function(e) {

    return !e.IsMullion
}
)),
e.forEach((function(e, t) {

    e.polyId.pos = t
}
)),
a(e, n)
}
,
f.prototype.initVariables = function(e) {

    this.polygon = e,
    this._outerTopEdge = this.findOuterTopEdge(),
    e = this.polygon.box.center,
    this._semiSegment = h.default.segment(e.translate(-this.segmentLength, 0), e.translate(this.segmentLength, 0)),
    this.segmentMiddle = this._semiSegment.middle()
}
,
f.prototype.splitByInnerSegment = function(e) {

    var t = [];
    return t.push(h.default.segment(this._semiSegment.start.translate(0, 90), this._semiSegment.start)),
    t.push(this._semiSegment),
    t.push(h.default.segment(this._semiSegment.end, this._semiSegment.end.translate(0, 90))),
    t = new d.SimpleLine(t),
    new d.SimpleLineCut(this.polygon, t).split(e)
}
,
f.prototype.bridgeSemiSegmentEndpoints = function(e, t, n) {

    var r = this
    ,
    i = []
    ,
    s = e;
    return [p.Direction.Left,
        p.Direction.Right].forEach((function(e, l) {

        var c = 1   == =  l
        , u = r.endPointOfSegmentBar(t, e);
        l = r.endPointOfTopEdge(r._outerTopEdge, e),
        l = h.default.segment(u, l),
        e = l.tangentInStart().angleTo(h.default.vector(e   == =  p.Direction.Left ? -1 : 1, 0)),
        e = h.default.Utils.EQ_0(e) ? n : n / Math.cos(e),
        l = r.expandSegment(l, 2 * n).translate(0, e / 2),
        e = o(r.splitBySegment(s, l, n), 2),
        l = e[0],
        e = e[1];
        c  ||  (s = e.pop()),
        i.push.apply(i, a(e)),
        i.push.apply(i, a(l))
    }
)),
i
}
,
f.prototype.placeMiddleCrossties = function(e, t, n) {

    if (0   == =  t)
    return [e];
    var r = this._outerTopEdge
    ,
    i = []
    ,
    s = this._semiSegment;
    if (void 0   == =  r)
    return [e];
    if (r instanceof h.default.Segment)
    for (var l = this.splitSegmentPoints(r, n), c = this.splitSegmentPoints(s, n), u = e, p = 0; p < t; p++) {

        var d = p   == =  t - 1
        ,
        f = this.expandSegment(h.default.segment(c[p], l[p]), n)
        ,
        g = (f = o(this.splitBySegment(u, f, n), 2),
        f[0])
        ,
        y = f[1];
        d  ||  (u = y.pop()),
        i.push.apply(i, a(y)),
        i.push.apply(i, a(g))
    }
else if (r instanceof h.default.Arc) {

    var m,
    v = this.totalAngleOfArc(r),
    w = r.r.valueOf(),
    b = Math.acos(1 - Math.pow(n, 2) / (2 * Math.pow(w, 2))),
    S = (s = (v - b * t) / (t + 1),
    w = (r.counterClockwise ? r.startAngle : r.endAngle) - b / 2,
    Array(t + 1).fill(s));
    this.middleCrosstiesRatio.length   == =  t + 1  &&  (m = this.middleCrosstiesRatio.reduce((function(e, t) {

        return e + t
    }
)),
S = (S = this.middleCrosstiesRatio.map((function(e) {

    return e / m
}
))).map((function(e) {

    return e * (v - b * t)
}
)));
u = e;
var _ = w;
for (p = 0; p < t; p++) {

    d = p   == =  t - 1,
    _  +=  S[p] + b;
    var P = h.default.point(this.polygon.box.xmin, this.polygon.box.ymin).distanceTo(r.center)[0];
    P = (P = h.default.segment(r.center, r.center.translate(r.r.valueOf() + P, 0))).rotate(_, r.center),
    P = o(this.splitBySegment(u, P, n), 2),
    g = P[0],
    y = P[1];
    d  ||  (u = y.pop()),
    i.push.apply(i, a(y)),
    i.push.apply(i, a(g))
}
}
return i
}
,
f.prototype.findOuterTopEdge = function() {

    return this.polygon.edges[p.EdgeFinder.Instance.findIndex(p.Direction.Down, this.polygon)]
}
,
f.prototype.splitSegmentPoints = function(e, t) {

    var n,
    r = [],
    i = this.middleCrosstiesCount,
    o = [e.start,
        e.end].sort((function(e, t) {

        return e.x - t.x
    }
)),
a = (e = h.default.segment(o[0], o[1]),
e.length),
s = e.tangentInStart(),
l = (o = e.length / (i + 1),
e.start),
c = Array(i + 1).fill(o);
this.middleCrosstiesRatio.length   == =  i + 1  &&  (n = this.middleCrosstiesRatio.reduce((function(e, t) {

    return e + t
}
)),
c = (c = this.middleCrosstiesRatio.map((function(e) {

    return e / n
}
))).map((function(e) {

    return e * a
}
)));
for (var u = 0; u < i; u++)
l = l.translate(s.multiply(c[u])),
r.push(l);
return r
}
,
f.prototype.endPointOfSegmentBar = function(e, t) {

    return e = e.edges.sort((function(e, t) {

        return t.length - e.length
    }
))[0],
e = [e.start,
    e.end].sort((function(e, t) {

    return e.x - t.x
}
)),
t   == =  p.Direction.Left ? e[0] : e[1]
}
,
f.prototype.endPointOfTopEdge = function(e, t) {

    return e = [e.start,
        e.end].sort((function(e, t) {

        return e.x - t.x
    }
)),
t   == =  p.Direction.Left ? e[0] : e[1]
}
,
f.prototype.expandSegment = function(e, t) {

    return h.default.segment(e.start.translate(e.tangentInEnd().multiply(t)), e.end.translate(e.tangentInStart().multiply(t)))
}
,
f.prototype.splitBySegment = function(e, t, n) {

    n = e.split(t, n);
    var r = h.default.line(t.start, t.end)
    ,
    i = n.filter((function(e) {

        return e.IsMullion
    }
));
n = n.filter((function(e) {

    return !e.IsMullion
}
)).sort((function(e, t) {

    var n = p.EdgeFinder.Instance.connectedEdgeIndex(e, i[0])
    , o = p.EdgeFinder.Instance.connectedEdgeIndex(t, i[0]);
    n = e.edge(n).middle(),
    o = t.edge(o).middle();
    return (n.leftTo(r) ? 1 : 0) - (o.leftTo(r) ? 1 : 0)
}
));
return [i,
    n]
}
,
f.prototype.totalAngleOfArc = function(e) {

    var t = e.startAngle
    ,
    n = e.endAngle;
    return e.counterClockwise ? n < t ? n - t + 2 * Math.PI : n - t : t < n ? t - n + 2 * Math.PI : t - n
}
,
f.prototype.toJSON = function() {

    return {

        name: this.type,
        l: this.location.toJSON(),
        sm: this.segmentMiddle.toJSON(),
        sl: this.segmentLength,
        mcc: this.middleCrosstiesCount,
        mcr: this.middleCrosstiesRatio,
        sch: this.sideCrosstiesHidden
    }
}
,
f.deserialize = function(e) {

    var t = new f(h.default.point(e.l.x, e.l.y));
    return t.segmentMiddle = h.default.point(e.sm.x, e.sm.y),
    t.segmentLength = e.sl,
    t.middleCrosstiesCount = e.mcc,
    t.middleCrosstiesRatio = e.mcr  ||  [],
    t.sideCrosstiesHidden = e.sch,
    t
}
,
f.prototype.clone = function() {

    var e = new f(this.location, this.segmentMiddle, this.segmentLength, this.middleCrosstiesCount, this.middleCrosstiesRatio, this.sideCrosstiesHidden);
    return e._semiSegment = this._semiSegment,
    e.innerEdgeIdx = this.innerEdgeIdx,
    e
}
,
f.prototype.translate = function(e) {

    this.location = this.location.translate(e),
    this._semiSegment = this._semiSegment.translate(e)
}
,
f.prototype.drag = function(e, t, n) {

    return this
}
,
f.prototype.dragVertex = function(e, t, n) {

    return this
}
,
f.prototype.rotate = function(e, t) {

    return this
}
,
i = f;
function f(e, t, n, r, i, o) {

    void 0   == =  n  &&  (n = 400),
    void 0   == =  r  &&  (r = 1),
    void 0   == =  i  &&  (i = []),
    void 0   == =  o  &&  (o = !1);
    var a = l.call(this, d.CutLineType.semiSegmentPro)  ||  this;
    return a.location = e,
    a.segmentMiddle = t,
    a.segmentLength = n,
    a.middleCrosstiesCount = r,
    a.middleCrosstiesRatio = i,
    a.sideCrosstiesHidden = o,
    a.polygon = new u.WinPolygon,
    a.profileSieze = 90,
    a._semiSegment = h.default.segment(),
    a
}
t.SemiSegmentPro = i
}
