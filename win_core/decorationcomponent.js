/**
 * Module: DecorationComponent
 * Original ID: 260
 * Exports: DecorationPoly, DecorationLineArbitrary, DecorationLine, DecorationPolyEdge, DecorationCorner, DecorationComponent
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
t.DecorationPoly = t.DecorationLineArbitrary = t.DecorationLine = t.DecorationPolyEdge = t.DecorationCorner = t.DecorationComponent = void 0;
var l = s(n(0))
,
h = n(1)
,
c = n(2)
,
u = n(31);
p.prototype.toJSON = function() {

    return {

        sbw: this.semiBarWidth,
        tp: this.type
    }
}
,
p.prototype.deserialize = function(e) {

    this.semiBarWidth = e.sbw,
    this.type = e.tp
}
,
s = p;
function p(e) {

    this.type = e,
    this.semiBarWidth = (new c.Param).get(h.ShapeType.DecorationBar) / 2
}
t.DecorationComponent = s;
var d;
i(f, d = s),
f.prototype.getUpdatedLines = function(e) {

    return [this.vertext.getRealPoint(e),
        this.pts.map((function(t) {

            return t.getRealPoint(e)
        }
))]
}
,
f.prototype.createBarPolys = function(e) {

    var t = o(this.getUpdatedLines(e), 2)
    ,
    n = t[0]
    ,
    r = t[1]
    ,
    i = r[0]
    ,
    a = r[1]
    ,
    s = l.default.line(i, n)
    ,
    c = l.default.line(n, a)
    ,
    u = this.semiBarWidth
    ,
    p = l.default.line(s.pt.translate(s.norm.multiply(u)), s.norm)
    ,
    d = l.default.line(s.pt.translate(s.norm.multiply(-u)), s.norm);
    e = l.default.line(c.pt.translate(c.norm.multiply(u)), c.norm),
    t = l.default.line(c.pt.translate(c.norm.multiply(-u)), c.norm),
    e = p.intersect(e)[0],
    d = d.intersect(t)[0],
    t = i.translate(s.norm.multiply(u)),
    i = i.translate(s.norm.multiply(-u)),
    s = a.translate(c.norm.multiply(u)),
    u = a.translate(c.norm.multiply(-u)),
    i = [l.default.segment(i, d),
        l.default.segment(d, e),
        l.default.segment(e, t),
        l.default.segment(t, i)],
    u = [l.default.segment(u, d),
        l.default.segment(d, e),
        l.default.segment(e, s),
        l.default.segment(s, u)],
    i = new h.WinPolygon(i),
    u = new h.WinPolygon(u);
    return i.mulShape = l.default.segment(n, r[0]),
    u.mulShape = l.default.segment(n, r[1]),
    [i,
        u]
}
,
f.prototype.toJSON = function() {

    var e = d.prototype.toJSON.call(this);
    return e.vt = this.vertext.toJSON(),
    e.pts = this.pts.map((function(e) {

        return e.toJSON()
    }
)),
e
}
,
f.prototype.deserialize = function(e) {

    var t = this;
    d.prototype.deserialize.call(this, e),
    this.vertext.deserialize(e.vt),
    this.pts = [],
    e.pts.forEach((function(e) {

        t.pts.push(u.DecorationComponentParser.parsePoint(e))
    }
))
}
,
n = f;
function f(e, t) {

    var n = d.call(this, u.DecorationComponentType.dcorationCorner)  ||  this;
    return n.vertext = e,
    n.pts = t,
    n
}
t.DecorationCorner = n;
var g,
y = (i(m, g = s),
m.prototype.getUpdatedLines = function(e) {

    return [this.start.getRealPoint(e), this.end.getRealPoint(e)]
}
,
m.prototype.createBarPolys = function(e) {

    var t = o(this.getUpdatedLines(e), 2);
    e = t[0],
    t = t[1];
    return m.createStandardBars(e, t, this.semiBarWidth)
}
,
m.prototype.toJSON = function() {

    var e = g.prototype.toJSON.call(this);
    return e.st = this.start.toJSON(),
    e.ed = this.end.toJSON(),
    e
}
,
m.prototype.deserialize = function(e) {

    g.prototype.deserialize.call(this, e),
    this.start = u.DecorationComponentParser.parsePoint(e.st),
    this.end = u.DecorationComponentParser.parsePoint(e.ed)
}
,
m.createStandardBars = function(e, t, n) {

    var r = l.default.segment(e, t).tangentInStart().rotate90CCW()
    , i = e.translate(r.multiply(n))
    , o = e.translate(r.multiply(-n))
    , a = t.translate(r.multiply(n));
    n = t.translate(r.multiply(-n)),
    i = new h.WinPolygon([l.default.segment(i, a), l.default.segment(a, n), l.default.segment(n, o), l.default.segment(o, i)]);
    return i.mulShape = l.default.segment(e, t),
    [i]
}
,
m);
function m(e, t) {

    var n = g.call(this, u.DecorationComponentType.decorationEdge)  ||  this;
    return n.start = e,
    n.end = t,
    n
}
t.DecorationPolyEdge = y;
var v;
i(w, v = s),
w.prototype.getUpdatedLines = function(e) {

    return [this.start.getRealPoint(e),
        this.end.getRealPoint(e)]
}
,
w.prototype.createBarPolys = function(e) {

    var t = o(this.getUpdatedLines(e), 2);
    e = t[0],
    t = t[1];
    return y.createStandardBars(e, t, this.semiBarWidth)
}
,
w.prototype.toJSON = function() {

    var e = v.prototype.toJSON.call(this);
    return e.st = this.start.toJSON(),
    e.ed = this.end.toJSON(),
    e
}
,
w.prototype.deserialize = function(e) {

    v.prototype.deserialize.call(this, e),
    this.start = u.DecorationComponentParser.parsePoint(e.st),
    this.end = u.DecorationComponentParser.parsePoint(e.ed)
}
,
n = w;
function w(e, t) {

    var n = v.call(this, u.DecorationComponentType.decorationLine)  ||  this;
    return n.start = e,
    n.end = t,
    n
}
t.DecorationLine = n;
var b;
i(S, b = s),
S.prototype.getUpdatedLines = function(e) {

    return [this.start.getRealPoint(e),
        this.end.getRealPoint(e)]
}
,
S.prototype.createBarPolys = function(e) {

    var t = e.edges
    ,
    n = l.default.line(t[this.startIntersectIdx].start, t[this.startIntersectIdx].end)
    ,
    r = l.default.line(t[this.endIntersectIdx].start, t[this.endIntersectIdx].end)
    ,
    i = this.start.getRealPoint(e)
    ,
    o = this.end.getRealPoint(e)
    ,
    a = l.default.segment(i, o)
    ,
    s = a.tangentInStart().rotate90CCW();
    t = l.default.line(a.start.translate(s.multiply(this.semiBarWidth)), a.end.translate(s.multiply(this.semiBarWidth))).intersect(n)[0],
    e = l.default.line(a.start.translate(s.multiply(-this.semiBarWidth)), a.end.translate(s.multiply(-this.semiBarWidth))).intersect(n)[0],
    n = l.default.line(a.end.translate(s.multiply(this.semiBarWidth)), a.start.translate(s.multiply(this.semiBarWidth))).intersect(r)[0],
    r = l.default.line(a.end.translate(s.multiply(-this.semiBarWidth)), a.start.translate(s.multiply(-this.semiBarWidth))).intersect(r)[0],
    t = new h.WinPolygon([l.default.segment(t, n), l.default.segment(n, r), l.default.segment(r, e), l.default.segment(e, t)]);
    return t.mulShape = l.default.segment(i, o),
    [t]
}
,
S.prototype.toJSON = function() {

    var e = b.prototype.toJSON.call(this);
    return e.st = this.start.toJSON(),
    e.ed = this.end.toJSON(),
    e.sii = this.startIntersectIdx,
    e.eii = this.endIntersectIdx,
    e
}
,
S.prototype.deserialize = function(e) {

    b.prototype.deserialize.call(this, e),
    this.start = u.DecorationComponentParser.parsePoint(e.st),
    this.end = u.DecorationComponentParser.parsePoint(e.ed),
    this.startIntersectIdx = e.sii,
    this.endIntersectIdx = e.eii
}
,
n = S;
function S(e, t, n, r) {

    var i = b.call(this, u.DecorationComponentType.decorationLineArbitrary)  ||  this;
    return i.start = e,
    i.end = t,
    i.startIntersectIdx = n,
    i.endIntersectIdx = r,
    i
}
t.DecorationLineArbitrary = n;
var _;
i(P, _ = s),
P.prototype.getUpdatedLines = function(e) {

    var t = this
    ,
    n = this.vertices.map((function(t) {

        return t.getRealPoint(e)
    }
))
,
r = [];
return this.shapeType.forEach((function(e, i) {

    if ("seg"  ! ==   e)
    throw new Error("not support");
    r.push(l.default.segment(n[i], n[c.Utils.getNextIdx(i, t.vertices.length)]))
}
)),
[new h.WinPolygon(r)]
}
,
P.prototype.createBarPolys = function(e) {

    var t = []
    ,
    n = o(this.getUpdatedLines(e), 1)[0];
    return this.slines.forEach((function(e) {

        return t.push.apply(t, a(e.createBarPolys(n)))
    }
)),
e = this.frametifyInner(2 * this.semiBarWidth, n),
t.push.apply(t, a(e)),
t
}
,
P.prototype.frametifyInner = function(e, t) {

    for (var n = t.frametify(t.edges.map((function(t) {

        return e
    }
)), []), r = n.innerPolys[0], i = t.edges, o = r.edges, a = [], s = 0; s < n.barPolys.length; s++) {

    var h,
    c = n.barPolys[s],
    u = i[s];
    void 0   == =  c.ringPolygon()  ||  (u = ((h = u).r.valueOf() + o[s].r.valueOf()) / 2,
    c.mulShape = l.default.arc(h.center, u, 0, 2 * Math.PI, h.counterClockwise)),
    a.push(c)
}
return a
}
,
P.prototype.toJSON = function() {

    var e = _.prototype.toJSON.call(this);
    return e.vcs = this.vertices.map((function(e) {

        return e.toJSON()
    }
)),
e.sls = this.slines.map((function(e) {

    return e.toJSON()
}
)),
e.stps = this.shapeType,
e
}
,
P.prototype.deserialize = function(e) {

    var t = this;
    _.prototype.deserialize.call(this, e),
    this.shapeType = e.stps,
    this.vertices = [],
    e.vcs.forEach((function(e) {

        var n = new u.DecoraitonReferencePoint(l.default.point(), new u.DecoraitonReference(0));
        n.deserialize(e),
        t.vertices.push(n)
    }
)),
this.slines = [],
e.sls.forEach((function(e) {

    e = u.DecorationComponentParser.parseEdge(e),
    t.slines.push(e)
}
))
}
,
s = P;
function P(e, t, n) {

    var r = _.call(this, u.DecorationComponentType.decorationPoly)  ||  this;
    return r.slines = e,
    r.vertices = t,
    r.shapeType = n,
    r
}
t.DecorationPoly = s
}
