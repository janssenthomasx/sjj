/**
 * Module: HalfWheel
 * Original ID: 191
 * Exports: CenterIntersectType, HalfWheel, Separated, HalfCross, Cross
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
t.CenterIntersectType = t.HalfWheel = void 0;
var l,
h,
c = s(n(0)),
u = n(1),
p = n(30),
d = n(11);
h = p.CutLine,
i(f, h),
Object.defineProperty(f.prototype, "start", {

    get: function() {

        return this._splitAbsCenter
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "end", {

    get: function() {

        return this._topEdge.middle()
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

        return this._splitAbsCenter
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolStart", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "constrolEnd", {

    get: function() {

        return !1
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
f.prototype.split = function(e, t) {

    var n = this;
    return this.initVariables(e, t),
    e = this.placeCrossties(e, this.middleCrosstiesCount, t + 10),
    t = e.filter((function(e) {

        return e.IsMullion
    }
)),
t.forEach((function(e, t) {

    e.spLine.line = n.clone(),
    e.spLine.line.innerEdgeIdx = t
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
a(e, t)
}
,
f.prototype.initVariables = function(e, t) {

    this.polygon = e,
    this._topEdge = this.findOuterEdges(),
    this._splitEdgePoints = this.findSplitEdgePoints(t),
    this._splitCenterPoints = this.findSplitCenterPoints(t)
}
,
f.prototype.placeCrossties = function(e, t, n) {

    if (0   == =  t)
    return [e];
    for (var r = [], i = 0; i < t; i++) {

        var o = this._splitEdgePoints[i]
        ,
        a = this._splitCenterPoints[i];
        o = this.expandSegment(c.default.segment(a, o), n);
        r.push(o)
    }
var s = t % 2  ==  1 ? Math.floor(t / 2) : t / 2 - 1;
return this.splitByCrosstie(e, r, s, n)
}
,
f.prototype.splitByCrosstie = function(e, t, n, r) {

    var i,
    o = [],
    s = t[n],
    l = e.split(s, r),
    h = c.default.line(s.start, s.end),
    u = l.filter((function(e) {

        return e.IsMullion
    }
));
e = l.filter((function(e) {

    return !e.IsMullion
}
)).sort((function(e, t) {

    return (e.box.center.leftTo(h) ? 1 : 0) - (t.box.center.leftTo(h) ? 1 : 0)
}
)),
s = [],
l = t.slice(0, n);
return 0 < l.length  &&  (i = e.shift(),
s = this.splitByCrosstie(i, l, l.length - 1, r)),
l = [],
n = t.slice(n + 1),
0 < n.length  &&  (i = e.pop(),
l = this.splitByCrosstie(i, n, 0, r)),
o.push.apply(o, a(u, e, s, l)),
o
}
,
f.prototype.crosstieSplitLineMargin = function(e) {

    return this.intersectType   == =  l.Cross ? 0 : this.intersectType   == =  l.HalfCross ? e / 2 : e
}
,
f.prototype.findSplitCenterPoints = function(e) {

    return this.intersectType   == =  l.Cross ? this.findCrossSplitCenterPoints(e) : this.intersectType   == =  l.HalfCross ? this.findHalfCrossSplitCenterPoints(e) : this.findSeparatedSplitCenterPoints(e)
}
,
f.prototype.findCrossSplitCenterPoints = function(e) {

    var t = this.polygon.edges
    ,
    n = d.EdgeFinder.Instance.findIndex(d.Direction.Up, this.polygon);
    this._splitAbsCenter = t[n].middle();
    var r = this.middleCrosstiesCount % 2  ==  1
    ,
    i = r ? (this.middleCrosstiesCount - 1) / 2 : (this.middleCrosstiesCount - 2) / 2
    ,
    o = (n = [],
    this._splitAbsCenter.translate(c.default.vector(-e / 2, 0)));
    r  ||  (o = this.locateHalfCrossCrosstie(this._splitAbsCenter, this._splitEdgePoints[i], e).next);
    for (var s = [], l = 0; l < i; l++) {

        var h = this._splitEdgePoints[i - l - 1]
        ,
        u = this.locateCrossCrosstie(o, h, e);
        s.push(u)
    }
s.reverse(),
n.push.apply(n, a(s)),
r ? n.push(this._splitAbsCenter) : n.push(this._splitAbsCenter, this._splitAbsCenter),
o = this._splitAbsCenter.translate(c.default.vector(e / 2, 0)),
r  ||  (o = this.locateHalfCrossCrosstie(this._splitAbsCenter, this._splitEdgePoints[1 + i], e).next);
var p = [];
for (l = 0; l < i; l++)
h = this._splitEdgePoints[i + (r ? 1 : 2) + l],
u = this.locateCrossCrosstie(o, h, e),
p.push(u);
return n.push.apply(n, a(p)),
n
}
,
f.prototype.findHalfCrossSplitCenterPoints = function(e) {

    var t = this.polygon.edges
    ,
    n = d.EdgeFinder.Instance.findIndex(d.Direction.Up, this.polygon);
    this._splitAbsCenter = t[n].middle();
    var r = this.middleCrosstiesCount % 2  ==  1
    ,
    i = r ? (this.middleCrosstiesCount - 1) / 2 : this.middleCrosstiesCount / 2
    ,
    o = (n = [],
    this._splitAbsCenter);
    r  &&  (o = o.translate(c.default.vector(-e / 2, 0)));
    for (var s = [], l = 0; l < i; l++) {

        var h = this._splitEdgePoints[i - l - 1]
        ,
        u = this.locateHalfCrossCrosstie(o, h, e);
        s.push(u.center),
        o = u.next
    }
s.reverse(),
n.push.apply(n, a(s)),
r  &&  n.push(this._splitAbsCenter),
o = this._splitAbsCenter,
r  &&  (o = o.translate(c.default.vector(e / 2, 0)));
var p = [];
for (l = 0; l < i; l++) {

    h = this._splitEdgePoints[i + (r ? 1 : 0) + l];
    var f = this.locateHalfCrossCrosstie(o, h, e);
    p.push(f.center),
    o = f.next
}
return n.push.apply(n, a(p)),
n
}
,
f.prototype.findSeparatedSplitCenterPoints = function(e) {

    var t = this.polygon.edges
    ,
    n = d.EdgeFinder.Instance.findIndex(d.Direction.Up, this.polygon);
    this._splitAbsCenter = t[n].middle();
    var r = this.middleCrosstiesCount % 2  ==  1
    ,
    i = r ? (this.middleCrosstiesCount - 1) / 2 : this.middleCrosstiesCount / 2
    ,
    o = (n = [],
    this._splitAbsCenter);
    r  &&  (o = o.translate(c.default.vector(-e / 2, 0)));
    for (var s = [], l = 0; l < i; l++) {

        var h = this._splitEdgePoints[i - l - 1]
        ,
        u = this.locateSeparatedCrosstie(o, h, e);
        s.push(u.center),
        o = u.next
    }
s.reverse(),
n.push.apply(n, a(s)),
r  &&  n.push(this._splitAbsCenter),
o = this._splitAbsCenter,
r  &&  (o = o.translate(c.default.vector(e / 2, 0)));
var p = [];
for (l = 0; l < i; l++) {

    h = this._splitEdgePoints[i + (r ? 1 : 0) + l];
    var f = this.locateSeparatedCrosstie(o, h, e);
    p.push(f.center),
    o = f.next
}
return n.push.apply(n, a(p)),
n
}
,
f.prototype.locateHalfCrossCrosstie = function(e, t, n) {

    var r = t.x > e.x ? 1 : -1
    ,
    i = e
    ,
    o = c.default.vector(i, t).normalize();
    o = -1  ==  r ? o.rotate90CW() : o.rotate90CCW(),
    o = c.default.line(t.translate(o.multiply(n / 2)), o),
    e = c.default.line(e, c.default.vector(0, 1));
    return {

        center: i,
        next: o.intersect(e)[0]
    }
}
,
f.prototype.locateCrossCrosstie = function(e, t, n) {

    var r = t.x > e.x ? 1 : -1
    ,
    i = e.distanceTo(t)
    ,
    o = i[0];
    i = i[1],
    o = Math.asin(n / 2 / o),
    o = i.tangentInStart().rotate(o * r),
    o = -1  ==  r ? o.rotate90CCW() : o.rotate90CW(),
    o = c.default.line(t, o),
    e = c.default.line(e, c.default.vector(0, 1));
    return o.intersect(e)[0]
}
,
f.prototype.locateSeparatedCrosstie = function(e, t, n) {

    var r = t.x > e.x ? 1 : -1
    ,
    i = e.distanceTo(t)
    ,
    o = i[0];
    i = i[1],
    o = Math.asin(n / 2 / o),
    o = i.tangentInStart().rotate(-o * r),
    o = -1  ==  r ? o.rotate90CW() : o.rotate90CCW(),
    r = c.default.line(t, o),
    e = c.default.line(e, c.default.vector(0, 1));
    return {

        center: r.intersect(e)[0],
        next: c.default.line(t.translate(o.multiply(n / 2)), o).intersect(e)[0]
    }
}
,
f.prototype.findOuterEdges = function() {

    return this.polygon.edges[d.EdgeFinder.Instance.findIndex(d.Direction.Down, this.polygon)]
}
,
f.prototype.findSplitEdgePoints = function(e) {

    return this._topEdge instanceof c.default.Segment ? this.splitSegmentPoints(this._topEdge, e) : this.splitArcPoints(this._topEdge, e)
}
,
f.prototype.splitSegmentPoints = function(e, t) {

    for (var n = [], r = (e = [e.start, e.end].sort((function(e, t) {

        return e.x - t.x
    }
)),
e = c.default.segment(e[0], e[1]),
e.tangentInStart()), i = e.length / (this.middleCrosstiesCount + 1), o = e.start, a = 0; a < this.middleCrosstiesCount; a++)
n.push(o.translate(r.multiply(i * (a + 1))));
return n
}
,
f.prototype.splitArcPoints = function(e, t) {

    for (var n = [], r = this.totalAngleOfArc(e) / (this.middleCrosstiesCount + 1), i = [e.start, e.end].sort((function(e, t) {

        return e.x - t.x
    }
))[0], o = 0; o < this.middleCrosstiesCount; o++)
n.push(i.rotate(r * (o + 1), e.center));
return n
}
,
f.prototype.expandSegment = function(e, t) {

    return c.default.segment(e.start.translate(e.tangentInEnd().multiply(t)), e.end.translate(e.tangentInStart().multiply(t)))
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
        mcc: this.middleCrosstiesCount,
        it: this.intersectType
    }
}
,
f.deserialize = function(e) {

    var t = new f(c.default.point(e.l.x, e.l.y));
    return t.middleCrosstiesCount = e.mcc,
    t.intersectType = e.it,
    t
}
,
f.prototype.clone = function() {

    var e = new f(this.location, this.middleCrosstiesCount, this.intersectType);
    return e.innerEdgeIdx = this.innerEdgeIdx,
    e
}
,
f.prototype.translate = function(e) {

    this.location = this.location.translate(e)
}
,
f.prototype.rotate = function(e, t) {

    return this
}
,
Object.defineProperty(f.prototype, "generateDockDataForDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
i = f;
function f(e, t, n) {

    void 0   == =  t  &&  (t = 3),
    void 0   == =  n  &&  (n = l.Separated);
    var r = h.call(this, p.CutLineType.halfWheel)  ||  this;
    return r.location = e,
    r.middleCrosstiesCount = t,
    r.intersectType = n,
    r.polygon = new u.WinPolygon,
    r._topEdge = c.default.segment(),
    r._splitEdgePoints = [],
    r._splitCenterPoints = [],
    r._splitAbsCenter = c.default.point(),
    r
}
t.HalfWheel = i,
(t = l = t.CenterIntersectType  ||  (t.CenterIntersectType = {
}))[t.Separated = 0] = "Separated",
t[t.HalfCross = 1] = "HalfCross",
t[t.Cross = 2] = "Cross"
}
