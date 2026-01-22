/**
 * Module: SemiArcPro
 * Original ID: 193
 * Exports: SemiArcPro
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
t.SemiArcPro = void 0;
var l,
h = s(n(0)),
c = n(10),
u = n(5),
p = n(2),
d = n(1),
f = n(11),
g = n(30);
l = g.CutLine,
i(y, l),
Object.defineProperty(y.prototype, "start", {

    get: function() {

        return this._semiArc.start
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "end", {

    get: function() {

        return this._semiArc.end
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "pt", {

    get: function() {

        return this.location
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "mpt", {

    get: function() {

        return this._semiArc.middle()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "constrolStart", {

    get: function() {

        return 1   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "constrolEnd", {

    get: function() {

        return 1   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "showArc", {

    get: function() {

        return 1   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "chordLength", {

    get: function() {

        return this._semiArc.start.distanceTo(this._semiArc.end)[0]
    },
set: function(e) {

    var t = h.default.segment(this._semiArc.start, this._semiArc.end).middle();
    if (this.sameCenterRequired) {

        var n = h.default.vector(this._semiArc.center, t)
        , r = n.dot(h.default.vector(0, -1));
        return this.arcRadius = Math.sqrt(Math.pow(e / 2, 2) + Math.pow(n.length, 2)),
        this.arcAngle = 2 * Math.acos(n.length / this.arcRadius),
        void (r < 0  &&  (this.arcAngle = 2 * Math.PI - this.arcAngle))
    }
e = c.ArcUtils.CreateArcFrom3Points(t.translate(e / 2, 0), t.translate(-e / 2, 0), this._semiArc.middle()),
this.arcCenter = e.center,
this.arcRadius = e.r.valueOf(),
this.arcAngle = p.Utils.totalAngleOfArc(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "chordHeight", {

    get: function() {

        return this._semiArc.chordHeight()
    },
set: function(e) {

    var t = h.default.segment(this._semiArc.start, this._semiArc.end).middle();
    if (this.sameCenterRequired) {

        var n = h.default.vector(this._semiArc.center, t)
        , r = n.dot(h.default.vector(0, -1))
        , i = h.default.vector(t, this._semiArc.middle()).normalize().multiply(e);
        return this.arcRadius = n.add(i).length,
        this.arcAngle = 2 * Math.acos(n.length / this.arcRadius),
        void (r < 0  &&  (this.arcAngle = 2 * Math.PI - this.arcAngle))
    }
e = c.ArcUtils.CreateArcFrom3Points(this._semiArc.start, this._semiArc.end, t.translate(0, -e)),
this.validateSemiArc(e)  &&  (this.arcCenter = e.center,
this.arcRadius = e.r.valueOf(),
this.arcAngle = p.Utils.totalAngleOfArc(e))
},
enumerable: !1,
configurable: !0
}),
y.prototype.split = function(e, t) {

    return this.initVariables(e),
    e = this.makeTrackArea(t),
    t = this.placeMiddleCrossties(e.track, this.middleCrosstiesCount, t),
    this.returnFormat(a(e.inner, t, e.side))
}
,
y.prototype.makeTrackArea = function(e) {

    var t = this.splitByInnerArc(e)
    ,
    n = t.shift()
    ,
    r = t[1]
    ,
    i = [];
    return this.sideCrosstiesHidden  ||  (n = (i = this.bridgeSemiArcEndpoints(n, r, e)).splice(2, 1)[0]),
    {

        inner: t,
        side: i,
        track: n
    }
}
,
y.prototype.returnFormat = function(e) {

    var t = this
    ,
    n = e.filter((function(e) {

        return e.IsMullion
    }
));
return n.forEach((function(e, n) {

    e.spLine.line = t.clone(),
    e.spLine.line.innerEdgeIdx = n,
    e.editTool = u.ToolType.editInnerSplitter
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
y.prototype.initVariables = function(e) {

    this.polygon = e,
    this._outerTopEdge = this.findOuterTopEdge(),
    this._semiArc = this.makeSemiArc()
}
,
y.prototype.splitByInnerArc = function(e) {

    var t = [];
    t.push(h.default.segment(this._semiArc.start.translate(0, 90), this._semiArc.start)),
    t.push(this._semiArc),
    t.push(h.default.segment(this._semiArc.end, this._semiArc.end.translate(0, 90)));
    var n = new g.SimpleInnerArc(-1, t)
    ,
    r = new g.SimpleLineCut(this.polygon, n).split(e);
    return this._outerTopEdge instanceof h.default.Segment  ||  this.sameWithOuterArcCenter  ||  void 0   == =  this.offsetOfArcs ? r : (t = r.find((function(e) {

        return e.mulShape instanceof h.default.Arc
    }
)).edges[3].start.y,
r = this._outerSemiArc.start.y,
t = h.default.vector(0, r - t + this.offsetOfArcs),
n.translate(t),
new g.SimpleLineCut(this.polygon, n).split(e))
}
,
y.prototype.bridgeSemiArcEndpoints = function(e, t, n) {

    var r = this
    ,
    i = []
    ,
    s = e;
    return [f.Direction.Left,
        f.Direction.Right].forEach((function(e, l) {

        var c = 1   == =  l;
        l = r.endPointOfArcBar(t, e);
        p = r.horizontallySideCrossties ? (p = h.default.point(e   == =  f.Direction.Left ? r.polygon.box.xmin : r.polygon.box.xmax, l.y),
        p = h.default.segment(l, p),
        r.expandSegment(p.translate(0, n / 2), n)) : (u = r.endPointOfTopEdge(r._outerTopEdge, e),
        u = (p = h.default.segment(l, u)).tangentInStart().angleTo(h.default.vector(e   == =  f.Direction.Left ? -1 : 1, 0)),
        u = h.default.Utils.EQ_0(u) ? n : n / Math.cos(u),
        r.expandSegment(p, 2 * n).translate(0, u / 2));
        var u = o(r.splitBySegment(s, p, n), 2)
        , p = u[0];
        u = u[1];
        c  ||  (s = u.pop()),
        i.push.apply(i, a(u)),
        i.push.apply(i, a(p))
    }
)),
i
}
,
y.prototype.placeMiddleCrossties = function(e, t, n) {

    if (0   == =  t)
    return [e];
    var r,
    i = [],
    s = this._semiArc,
    l = 2 * Math.asin(n / 2 / s.r.valueOf()),
    c = p.Utils.totalAngleOfArc(s),
    u = (c - l * t) / (t + 1),
    d = (s.counterClockwise ? s.startAngle : s.endAngle) - l / 2,
    f = Array(t + 1).fill(u);
    this.middleCrosstiesRatio.length   == =  t + 1  &&  (r = this.middleCrosstiesRatio.reduce((function(e, t) {

        return e + t
    }
)),
f = (f = this.middleCrosstiesRatio.map((function(e) {

    return e / r
}
))).map((function(e) {

    return e * (c - l * t)
}
)));
for (var g = e, y = d, m = 0; m < t; m++) {

    var v = m   == =  t - 1;
    y  +=  f[m] + l;
    var w = h.default.point(this.polygon.box.xmin, this.polygon.box.ymin).distanceTo(s.center)[0]
    ,
    b = (b = h.default.segment(s.center, s.center.translate(s.r.valueOf() + w, 0))).rotate(y, s.center);
    w = o(this.splitBySegment(g, b, n), 2),
    b = w[0],
    w = w[1];
    v  ||  (g = w.pop()),
    i.push.apply(i, a(w)),
    i.push.apply(i, a(b))
}
return i
}
,
y.prototype.findOuterTopEdge = function() {

    return this.polygon.edges[f.EdgeFinder.Instance.findIndex(f.Direction.Down, this.polygon)]
}
,
Object.defineProperty(y.prototype, "sameCenterRequired", {

    get: function() {

        return this._outerTopEdge instanceof h.default.Arc  &&  this.sameWithOuterArcCenter
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "_outerSemiArc", {

    get: function() {

        return this._outerTopEdge
    },
enumerable: !1,
configurable: !0
}),
y.prototype.findSemiArcCenter = function() {

    return this.sameCenterRequired ? this._outerSemiArc.center : this.arcCenter ? (this.arcCenter.x = (this.polygon.box.xmax + this.polygon.box.xmin) / 2,
    this.arcCenter) : this._outerTopEdge instanceof h.default.Arc ? this._outerTopEdge.center.translate(0, -400) : this.polygon.box.center
}
,
y.prototype.findSemiArcRadius = function() {

    return -1  ! ==   this.arcRadius ? this.arcRadius : this._outerTopEdge instanceof h.default.Arc ? this._outerSemiArc.r.valueOf() - 800 : (this.polygon.box.ymax - this.polygon.box.ymin) / 4
}
,
y.prototype.findSemiArcAngle = function() {

    return -1  ! ==   this.arcAngle ? this.arcAngle : this.sameCenterRequired  ||  this._outerTopEdge instanceof h.default.Arc ? p.Utils.totalAngleOfArc(this._outerSemiArc) : Math.PI
}
,
y.prototype.makeSemiArc = function() {

    this.arcCenter = this.findSemiArcCenter(),
    this.arcRadius = this.findSemiArcRadius(),
    this.arcAngle = this.findSemiArcAngle();
    var e = this.arcAngle / 2;
    return h.default.arc(this.arcCenter, this.arcRadius, (2 * Math.PI - (Math.PI / 2 - e)) % (2 * Math.PI), Math.PI + (Math.PI / 2 - e), !1)
}
,
y.prototype.endPointOfArcBar = function(e, t) {

    return e = e.edges.filter((function(e) {

        return e instanceof h.default.Arc
    }
)).sort((function(e, t) {

    return t.r.valueOf() - e.r.valueOf()
}
))[0],
e = [e.start,
    e.end].sort((function(e, t) {

    return e.x - t.x
}
)),
t   == =  f.Direction.Left ? e[0] : e[1]
}
,
y.prototype.endPointOfTopEdge = function(e, t) {

    return e = [e.start,
        e.end].sort((function(e, t) {

        return e.x - t.x
    }
)),
t   == =  f.Direction.Left ? e[0] : e[1]
}
,
y.prototype.expandSegment = function(e, t) {

    return h.default.segment(e.start.translate(e.tangentInEnd().multiply(t)), e.end.translate(e.tangentInStart().multiply(t)))
}
,
y.prototype.splitBySegment = function(e, t, n) {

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

    var n = f.EdgeFinder.Instance.connectedEdgeIndex(e, i[0])
    , o = f.EdgeFinder.Instance.connectedEdgeIndex(t, i[0]);
    n = e.edge(n).middle(),
    o = t.edge(o).middle();
    return (n.leftTo(r) ? 1 : 0) - (o.leftTo(r) ? 1 : 0)
}
));
return [i,
    n]
}
,
y.prototype.toJSON = function() {

    return {

        name: this.type,
        l: this.location.toJSON(),
        swoac: this.sameWithOuterArcCenter,
        ac: this.arcCenter.toJSON(),
        ar: this.arcRadius,
        aa: this.arcAngle,
        mcc: this.middleCrosstiesCount,
        mcr: this.middleCrosstiesRatio,
        sch: this.sideCrosstiesHidden,
        hsc: this.horizontallySideCrossties,
        ooa: this.offsetOfArcs
    }
}
,
y.deserialize = function(e) {

    var t = new y(h.default.point(e.l.x, e.l.y));
    return t.sameWithOuterArcCenter = e.swoac,
    t.arcCenter = h.default.point(e.ac.x, e.ac.y),
    t.arcRadius = e.ar,
    t.arcAngle = e.aa,
    t.middleCrosstiesCount = e.mcc,
    t.middleCrosstiesRatio = e.mcr  ||  [],
    t.sideCrosstiesHidden = e.sch,
    t.horizontallySideCrossties = e.hsc,
    void 0  ! ==   e.ooa  &&  (t.offsetOfArcs = e.ooa),
    t
}
,
y.prototype.clone = function() {

    var e = new y(this.location, this.sameWithOuterArcCenter, this.arcCenter, this.arcRadius, this.arcAngle, this.middleCrosstiesCount, this.middleCrosstiesRatio, this.sideCrosstiesHidden, this.horizontallySideCrossties);
    return e._semiArc = this._semiArc,
    e.innerEdgeIdx = this.innerEdgeIdx,
    e
}
,
y.prototype.translate = function(e) {

    this.location = this.location.translate(e),
    this.arcCenter = this.arcCenter.translate(e)
}
,
y.prototype.drag = function(e, t, n) {

    return this.sameCenterRequired ? 1   == =  n.polyId.pos  &&  (this.arcRadius  +=  t.dot(h.default.vector(0, -1))) : this.arcCenter = this.arcCenter.translate(t.projectionOn(h.default.vector(0, -1))),
    this
}
,
y.prototype.dragArc = function(e, t, n) {

    return this.sameCenterRequired  ||  (n = c.ArcUtils.CreateArcFrom3Points(this._semiArc.start, this._semiArc.end, n),
    this.validateSemiArc(n)  &&  (this.arcCenter = n.center,
    this.arcRadius = n.r.valueOf(),
    this.arcAngle = p.Utils.totalAngleOfArc(n))),
    this
}
,
y.prototype.dragInnerEdge = function(e, t, n, r) {

    return this.sameCenterRequired ? 1   == =  e  &&  (this.arcRadius  +=  t.dot(h.default.vector(0, -1))) : this.arcCenter = this.arcCenter.translate(t.projectionOn(h.default.vector(0, -1))),
    this
}
,
y.prototype.validateSemiArc = function(e) {

    var t = h.default.segment(e.start, e.end).middle();
    return e.middle().y < t.y
}
,
y.prototype.dragVertex = function(e, t, n) {

    if (this.sameCenterRequired)
    return this;
    var r = h.default.segment(this._semiArc.start, this._semiArc.end).middle();
    t = t.projectionOn(h.default.vector(1, 0)),
    n = n.x > r.x,
    r = this._semiArc.start.translate(n ? t : t.invert()),
    t = this._semiArc.end.translate(n ? t.invert() : t),
    t = c.ArcUtils.CreateArcFrom3Points(r, t, this._semiArc.middle());
    return this.arcCenter = t.center,
    this.arcRadius = t.r.valueOf(),
    this.arcAngle = p.Utils.totalAngleOfArc(t),
    this
}
,
y.prototype.rotate = function(e, t) {

    return this
}
,
i = y;
function y(e, t, n, r, i, o, a, s, c) {

    void 0   == =  t  &&  (t = !1),
    void 0   == =  r  &&  (r = -1),
    void 0   == =  i  &&  (i = -1),
    void 0   == =  o  &&  (o = 1),
    void 0   == =  a  &&  (a = []),
    void 0   == =  c  &&  (c = !1);
    var u = l.call(this, g.CutLineType.semiArcPro)  ||  this;
    return u.location = e,
    u.sameWithOuterArcCenter = t,
    u.arcCenter = n,
    u.arcRadius = r,
    u.arcAngle = i,
    u.middleCrosstiesCount = o,
    u.middleCrosstiesRatio = a,
    u.sideCrosstiesHidden = s,
    u.horizontallySideCrossties = c,
    u.polygon = new d.WinPolygon,
    u._semiArc = h.default.arc(),
    u
}
t.SemiArcPro = i
}
