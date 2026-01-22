/**
 * Module: SemiArc
 * Original ID: 192
 * Exports: SemiArc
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
t.SemiArc = void 0;
var l,
h = s(n(0)),
c = n(10),
u = n(1),
p = n(30),
d = n(11);
l = p.CutLine,
i(f, l),
Object.defineProperty(f.prototype, "start", {

    get: function() {

        return this._semiArc.start
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "end", {

    get: function() {

        return this._semiArc.end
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

        return this._semiArc.middle()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolStart", {

    get: function() {

        return 0   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolEnd", {

    get: function() {

        return 0   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "showArc", {

    get: function() {

        return 0   == =  this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "chordLength", {

    get: function() {

        return this._semiArc.start.distanceTo(this._semiArc.end)[0]
    },
set: function(e) {

    var t, n = h.default.segment(this._semiArc.start, this._semiArc.end).middle();
    this.sameCenterRequired ? (t = h.default.vector(this._semiArc.center, n),
    this.arcRadius = Math.sqrt(Math.pow(e / 2, 2) + Math.pow(t.length, 2))) : (e = c.ArcUtils.CreateArcFrom3Points(n.translate(e / 2, 0), n.translate(-e / 2, 0), this._semiArc.middle()),
    this.validateSemiArc(e)  &&  (this.arcCenter = e.center,
    this.arcRadius = e.r.valueOf()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "chordHeight", {

    get: function() {

        return this._semiArc.chordHeight()
    },
set: function(e) {

    var t, n, r = h.default.segment(this._semiArc.start, this._semiArc.end).middle();
    this.sameCenterRequired ? (t = h.default.vector(this._semiArc.center, r),
    n = h.default.vector(r, this._semiArc.middle()).normalize().multiply(e),
    this.arcRadius = t.add(n).length) : (e = c.ArcUtils.CreateArcFrom3Points(this._semiArc.start, this._semiArc.end, r.translate(0, -e)),
    this.validateSemiArc(e)  &&  (this.arcCenter = e.center,
    this.arcRadius = e.r.valueOf()))
},
enumerable: !1,
configurable: !0
}),
f.prototype.split = function(e, t) {

    var n = this;
    this.initVariables(e);
    var r = this.polygon.split(this._cutCircle, t);
    e = r.shift();
    return this._semiArc = r[0].mulShape,
    t = this.placeMiddleCrossties(e, this.middleCrosstiesCount, t),
    r = a(r, t),
    t = r.filter((function(e) {

        return e.IsMullion
    }
)),
t.forEach((function(e, t) {

    e.spLine.line = n.clone(),
    e.spLine.line.innerEdgeIdx = t
}
)),
r = r.filter((function(e) {

    return !e.IsMullion
}
)),
r.forEach((function(e, t) {

    e.polyId.pos = t
}
)),
a(r, t)
}
,
f.prototype.initVariables = function(e) {

    this.polygon = e,
    this._outerTopEdge = this.findOuterEdge(d.Direction.Down),
    this._outerBottomEdge = this.findOuterEdge(d.Direction.Up),
    this._cutCircle = this.makeCutCircle()
}
,
f.prototype.bridgeSemiArcEndpoints = function(e, t, n) {

    var r = this
    ,
    i = []
    ,
    o = e;
    return [d.Direction.Left,
        d.Direction.Right].forEach((function(e, s) {

        var l = 1   == =  s
        , c = r.endPointOfArcBar(t, e);
        s = r.endPointOfTopEdge(r._outerTopEdge, e),
        s = h.default.segment(c, s),
        e = s.tangentInStart().angleTo(h.default.vector(e   == =  d.Direction.Left ? -1 : 1, 0)),
        e = h.default.Utils.EQ_0(e) ? n : n / Math.cos(e),
        e = r.expandSegment(s, 2 * n).translate(0, e / 2);
        i.push.apply(i, a(o.split(e, n))),
        l  ||  (o = i.pop())
    }
)),
i
}
,
f.prototype.placeMiddleCrossties = function(e, t, n) {

    if (0   == =  t)
    return [e];
    for (var r = [], i = this._semiArc, o = 2 * Math.asin(n / 2 / i.r.valueOf()), s = (this.totalAngleOfArc(i) - o * t) / (t + 1), l = (i.counterClockwise ? i.startAngle : i.endAngle) - o / 2, c = e, u = this, p = 0; p < t; p++)
    !function(e) {

        var p = e   == =  t - 1
        ,
        d = l + (s + o) * (e + 1)
        ,
        f = (e = h.default.point(u.polygon.box.xmin, u.polygon.box.ymin).distanceTo(i.center)[0],
        e = (e = h.default.segment(i.center, i.center.translate(i.r.valueOf() + e, 0))).rotate(d, i.center),
        d = c.split(e, n),
        h.default.line(e.start, e.end));
        e = d.filter((function(e) {

            return e.IsMullion
        }
)),
d = d.filter((function(e) {

    return !e.IsMullion
}
)).sort((function(e, t) {

    return (e.box.center.leftTo(f) ? 1 : 0) - (t.box.center.leftTo(f) ? 1 : 0)
}
));
p  ||  (c = d.pop()),
r.push.apply(r, a(e)),
r.push.apply(r, a(d))
}(p);
return r
}
,
f.prototype.findOuterEdge = function(e) {

    return this.polygon.edges[d.EdgeFinder.Instance.findIndex(e, this.polygon)]
}
,
Object.defineProperty(f.prototype, "sameCenterRequired", {

    get: function() {

        return this._outerTopEdge instanceof h.default.Arc  &&  this.sameWithOuterArcCenter
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "_outerSemiArc", {

    get: function() {

        return this._outerTopEdge
    },
enumerable: !1,
configurable: !0
}),
f.prototype.findCutCircleCenter = function() {

    return this.sameCenterRequired ? this._outerSemiArc.center : this.arcCenter ? (this.arcCenter.x = (this.polygon.box.xmax + this.polygon.box.xmin) / 2,
    this.arcCenter) : this._outerTopEdge instanceof h.default.Arc ? this._outerTopEdge.center : this._outerBottomEdge.middle()
}
,
f.prototype.findCutCircleRadius = function() {

    return -1  ! ==   this.arcRadius ? this.arcRadius : this._outerTopEdge instanceof h.default.Arc ? this._outerSemiArc.r.valueOf() - 400 : this._outerBottomEdge.length / 4
}
,
f.prototype.makeCutCircle = function() {

    return this.arcCenter = this.findCutCircleCenter(),
    this.arcRadius = this.findCutCircleRadius(),
    h.default.arc(this.arcCenter, this.arcRadius, Math.PI / 2 - .1, Math.PI / 2 + .1, !1)
}
,
f.prototype.endPointOfArcBar = function(e, t) {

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
t   == =  d.Direction.Left ? e[0] : e[1]
}
,
f.prototype.endPointOfTopEdge = function(e, t) {

    return e = [e.start,
        e.end].sort((function(e, t) {

        return e.x - t.x
    }
)),
t   == =  d.Direction.Left ? e[0] : e[1]
}
,
f.prototype.expandSegment = function(e, t) {

    return h.default.segment(e.start.translate(e.tangentInEnd().multiply(t)), e.end.translate(e.tangentInStart().multiply(t)))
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
        swoac: this.sameWithOuterArcCenter,
        ac: this.arcCenter.toJSON(),
        ar: this.arcRadius,
        mcc: this.middleCrosstiesCount
    }
}
,
f.deserialize = function(e) {

    var t = new f(h.default.point(e.l.x, e.l.y));
    return t.sameWithOuterArcCenter = e.swoac,
    t.arcCenter = h.default.point(e.ac.x, e.ac.y),
    t.arcRadius = e.ar,
    t.middleCrosstiesCount = e.mcc,
    t
}
,
f.prototype.clone = function() {

    var e = new f(this.location, this.sameWithOuterArcCenter, this.arcCenter, this.arcRadius, this.middleCrosstiesCount);
    return e._semiArc = this._semiArc,
    e.innerEdgeIdx = this.innerEdgeIdx,
    e
}
,
f.prototype.translate = function(e) {

    this.location = this.location.translate(e),
    this.arcCenter = this.arcCenter.translate(e)
}
,
f.prototype.drag = function(e, t, n) {

    return this.sameCenterRequired ? 0   == =  n.polyId.pos  &&  (this.arcRadius  +=  t.dot(h.default.vector(0, -1))) : this.arcCenter = this.arcCenter.translate(t.projectionOn(h.default.vector(0, -1))),
    this
}
,
f.prototype.dragArc = function(e, t, n) {

    return this.sameCenterRequired  ||  (n = c.ArcUtils.CreateArcFrom3Points(this._semiArc.start, this._semiArc.end, n),
    this.validateSemiArc(n)  &&  (this.arcCenter = n.center,
    this.arcRadius = n.r.valueOf())),
    this
}
,
f.prototype.validateSemiArc = function(e) {

    var t = h.default.segment(e.start, e.end).middle();
    return e.middle().y < t.y
}
,
f.prototype.dragVertex = function(e, t, n) {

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
    this
}
,
f.prototype.rotate = function(e, t) {

    return this
}
,
i = f;
function f(e, t, n, r, i) {

    void 0   == =  t  &&  (t = !1),
    void 0   == =  r  &&  (r = -1),
    void 0   == =  i  &&  (i = 3);
    var o = l.call(this, p.CutLineType.semiArc)  ||  this;
    return o.location = e,
    o.sameWithOuterArcCenter = t,
    o.arcCenter = n,
    o.arcRadius = r,
    o.middleCrosstiesCount = i,
    o.polygon = new u.WinPolygon,
    o._cutCircle = h.default.arc(),
    o._semiArc = h.default.arc(),
    o
}
t.SemiArc = i
}
