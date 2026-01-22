/**
 * Module: FrameIdentity
 * Original ID: 296
 * Exports: FrameIdentity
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
t.FrameIdentity = void 0;
var s = a(n(297))
,
l = a(n(0))
,
h = n(81)
,
c = n(2);
u.prototype.getFrameIdentity = function() {

    var e = this
    ,
    t = this.shapeManager.shapem.filter((function(e) {

        return !0
    }
)).sort((function(e, t) {

    return e.polygon.box.center.x < t.polygon.box.center.x  ||  !(e.polygon.box.center.x > t.polygon.box.center.x)  &&  e.polygon.box.center.y  <=  t.polygon.box.center.y ? -1 : 1
}
))
,
n = [];
if (t.forEach((function(t) {

    var i, o, a = e.getMullionIdentity(t.polygon, t.mulManager);
    if (""  ! ==   a[0]) {

        var s = e.getPolygonIdentity(t.polygon);
        if (""  ! ==   s.str) {

            var l = e.getSashIdentity(t, s.frameRet, t.sashManager, a[1]);
            t = JSON.parse(l);
            try {

                for (var h = r(t), c = h.next(); !c.done; c = h.next()) {

                    var u = c.value;
                    if (""   == =  u.poly)
                    return;
                    if (""   == =  u.mullion[0])
                    return
                }
        } catch (t) {

        i = {

            error: t
        }
} finally {

try {

    c  &&  !c.done  &&  (o = h.return)  &&  o.call(h)
} finally {

if (i)
throw i.error
}
}
n.push({

    poly: s,
    mul: a[0],
    sash: l
})
}
}
}
)),
0  ! ==   n.length)
return t = JSON.stringify(n),
[s.default(t),
    t,
    n]
}
,
u.prototype.getPolygonIdentity = function(e) {

    var t,
    n = e.edges;
    try {

        for (var i = r(n), o = i.next(); !o.done; o = i.next())
        if (!(o.value instanceof l.default.Segment))
        return {

            str: "",
            frameRet: []
        }
} catch (e) {

a = {

    error: e
}
} finally {

try {

    o  &&  !o.done  &&  (t = i.return)  &&  t.call(i)
} finally {

if (a)
throw a.error
}
}
var a = this.getEdgesFromUpLeft(n)
,
s = []
,
h = [];
return a.forEach((function(e, t) {

    var r = n.findIndex((function(t) {

        return t.equalTo(e)
    }
));
h.push({

    oriIdx: r,
    idx: t,
    slope: +e.slope.toFixed(1)
}),
s.push(e.slope.toFixed(1))
}
)),
{

    str: JSON.stringify(s),
    frameRet: h
}
}
,
u.prototype.getSashIdentity = function(e, t, n, i) {

    var o,
    a,
    s,
    c,
    u = this,
    p = (n = n.allSashes,
    []);
    try {

        for (var d = r(n), f = d.next(); !f.done; f = d.next()) {

            var g = f.value
            ,
            y = g.polygon.edges.map((function(e) {

                return e.clone()
            }
    ));
    y.sort((function(e, t) {

        return e.middle().x < t.middle().x  ||  !(e.middle().x > t.middle().x)  &&  e.middle().y  <=  t.middle().y ? -1 : 1
    }
));
var m = [];
try {

    for (var v = (s = void 0,
    r(y)), w = v.next(); !w.done; w = v.next()) {

        var b = function(n) {

            if (!(n instanceof l.default.Segment))
            return {

                value: ""
            };
        var r = h.EdgeFinder.Instance.findConnectedEdge(n, e.frameManager.bars);
        if (r.bar) {

            var o = t.find((function(e) {

                return e.oriIdx   == =  r.bar.polyId.idx
            }
    ));
    if (!o)
    return {

        value: ""
    };
m.push({

    idx: o.idx
})
} else {

if (!(r = h.EdgeFinder.Instance.findConnectedEdge(n, e.mulManager.bars)))
return {

    value: ""
};
if (n = i.find((function(e) {

    return e.oriPolyId.idx   == =  r.bar.polyId.idx
}
)),
!n)
return {

    value: ""
};
m.push({

    idx: n.idx
})
}
}(w.value);
if ("object"  ==  typeof b)
return b.value
}
} catch (e) {

s = {

    error: e
}
} finally {

try {

    w  &&  !w.done  &&  (c = v.return)  &&  c.call(v)
} finally {

if (s)
throw s.error
}
}
p.push({

    pos: JSON.stringify(m),
    detail: m,
    sash: g
})
}
} catch (e) {

o = {

    error: e
}
} finally {

try {

    f  &&  !f.done  &&  (a = d.return)  &&  a.call(d)
} finally {

if (o)
throw o.error
}
}
p.sort((function(e, t) {

    return e.pos < t.pos ? -1 : 1
}
));
var S = [];
return p.forEach((function(e) {

    var t = e.sash;
    S.push({

        pos: e.pos,
        type: t.type,
        poly: u.getPolygonIdentity(t.polygon),
        mullion: u.getMullionIdentity(t.polygon, t.mulManager)[0]
    })
}
)),
JSON.stringify(S)
}
,
u.prototype.getMullionIdentity = function(e, t) {

    var n,
    i,
    o = t.dockMgr.dockData,
    a = t.splitter.lines,
    s = e.edges;
    try {

        for (var h = r(a), u = h.next(); !u.done; u = h.next())
        if (!((v = u.value).line instanceof l.default.Line))
        return ["",
            []]
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    u  &&  !u.done  &&  (i = h.return)  &&  i.call(h)
} finally {

if (n)
throw n.error
}
}
var p = new Map;
if (o.forEach((function(e, t) {

    p.set(t, JSON.parse(JSON.stringify(e)))
}
)),
0   == =  p.size)
return ["",
    []];
p.forEach((function(e, t) {

    t = JSON.parse(t);
    var n = -1   == =  t.pos ? l.default.line(s[t.idx].start, s[t.idx].end) : a[t.idx].line;
    e.forEach((function(e) {

        e.pt = l.default.point(e.pt.x, e.pt.y).projectionOn(n)
    }
))
}
));
t = t.bars;
var d = [];
try {

    for (var f = r(t), g = f.next(); !g.done; g = f.next()) {

        var y = g.value
        ,
        m = y.polyId
        ,
        v = y.polygon.spLine.line
        ,
        w = this.findEdge(m, p, v);
        if (!w)
        return ["",
            []];
        d.push({

            line: v,
            seg: w.seg,
            points: w.points,
            polyId: m
        })
}
} catch (e) {

_ = {

    error: e
}
} finally {

try {

    g  &&  !g.done  &&  (S = f.return)  &&  S.call(f)
} finally {

if (_)
throw _.error
}
}
var b = new Map;
s.forEach((function(e, t) {

    b.set(t, new c.PolyId(t, -1))
}
));
var S = this.getIdentityHelper(-1, e, e.clone(), d, b)
,
_ = S.map((function(e) {

    return {

        st: e.st,
        et: e.et,
        slope: e.slope.toFixed(1)
    }
}
));
return [JSON.stringify(_),
    S]
}
,
u.prototype.getIdentityHelper = function(e, t, n, r, i, a) {

    void 0   == =  a  &&  (a = []);
    var s = []
    ,
    h = this.findFirstSpLine(++e, t, r, i);
    return h ? (s.push(h),
    i = t.partitionTwo(l.default.line(h.seg.start, h.seg.end)),
    t = this.getEdgeMap(i[0], n, o(s, a)),
    h = this.getEdgeMap(i[1], n, o(s, a)),
    t  &&  h ? (t = this.getIdentityHelper(e, i[0], n, r, t, o(s, a)),
    s.push.apply(s, o(t)),
    a = this.getIdentityHelper(e, i[1], n, r, h, o(s, a)),
    s.push.apply(s, o(a)),
    s) : []) : []
}
,
u.prototype.findEdge = function(e, t, n) {

    var r = [];
    if (t.forEach((function(t, n) {

        t.forEach((function(t) {

            var i = t.idx;
            i.idx   == =  e.idx  &&  i.pos   == =  e.pos  &&  (i = JSON.parse(n),
            r.push({

                pt: l.default.point(t.pt.x, t.pt.y),
                polyId: new c.PolyId(i.idx, i.pos)
            }))
    }
))
}
)),
2   == =  r.length)
return t = Array.from(r),
{

    seg: 0 < l.default.vector(t[0].pt, t[1].pt).cross(n.norm) ? l.default.segment(t[0].pt, t[1].pt) : l.default.segment(t[1].pt, t[0].pt),
    points: r
}
}
,
u.prototype.findFirstSpLine = function(e, t, n, r) {

    for (var i = t.edges, o = t.edges.length, a = n.filter((function(e) {

        return !(!i.some((function(t) {

            return e.seg.start.on(t)
        }
))  ||  !i.some((function(t) {

    return e.seg.end.on(t)
}
))  ||  i.find((function(t) {

    return c.Utils.segCoincide(t, e.seg)
}
)))
}
)), s = 0; s < o; s++) {

    var l = function(t) {

        var n = i[t]
        ,
        o = a.filter((function(e) {

            return !!e.points.find((function(e) {

                return e.pt.on(n)
            }
    ))
}
));
if (0   == =  o.length)
return "continue";
o.sort((function(e, t) {

    return e = e.seg.start.on(n) ? e.seg.start : e.seg.end,
    t = t.seg.start.on(n) ? t.seg.start : t.seg.end,
    n.start.distanceTo(e)[0] - n.start.distanceTo(t)[0]
}
));
var s = o[0]
,
l = s.seg.start.on(n) ? s.seg.end : s.seg.start
,
h = i.findIndex((function(e) {

    return l.on(e)
}
));
o = new p;
return o.idx = e,
o.st = r.get(t),
o.et = r.get(h),
o.slope = +c.Utils.cliffSlope(s.seg.slope).toFixed(1),
o.seg = s.seg.clone(),
o.oriSlope = +s.seg.slope.toFixed(1),
o.oriPolyId = s.polyId,
{

    value: o
}
}(s);
if ("object"  ==  typeof l)
return l.value
}
}
,
u.prototype.getEdgeMap = function(e, t, n) {

    for (var r = e.edges, i = t.edges, o = new Map, a = 0; a < r.length; a++) {

        var s = function(e) {

            var t,
            a = r[e];
            if (!(a instanceof l.default.Segment))
            return {

                value: void 0
            };
        if (i.find((function(e) {

            return e instanceof l.default.Segment  &&  c.Utils.segCoincide(a, e)
        }
)))
o.set(e, new c.PolyId(e, -1));
else {

    if (!(t = n.find((function(e) {

        return c.Utils.segCoincide(a, e.seg)
    }
))))
return {

    value: void 0
};
o.set(e, new c.PolyId(t.idx, 0))
}
}(a);
if ("object"  ==  typeof s)
return s.value
}
return o
}
,
u.prototype.getDimInfoMatch = function(e, t, n, i) {

    var o,
    a,
    s,
    h,
    u = e.edges,
    p = n.edges;
    try {

        for (var d = r(u), f = d.next(); !f.done; f = d.next())
        if (!(f.value instanceof l.default.Segment))
        return
    } catch (e) {

    o = {

        error: e
    }
} finally {

try {

    f  &&  !f.done  &&  (a = d.return)  &&  a.call(d)
} finally {

if (o)
throw o.error
}
}
try {

    for (var g = r(p), y = g.next(); !y.done; y = g.next())
    if (!(y.value instanceof l.default.Segment))
    return
} catch (e) {

s = {

    error: e
}
} finally {

try {

    y  &&  !y.done  &&  (h = g.return)  &&  h.call(g)
} finally {

if (s)
throw s.error
}
}
if (e.orientation   == =  n.orientation) {

    var m = this.getEdgesFromUpLeft(u)
    ,
    v = this.getEdgesFromUpLeft(p);
    if (m.length   == =  v.length) {

        for (var w = 0; w < m.length; w++) {

            var b = m[w]
            ,
            S = v[w];
            if (!c.Utils.isZero(b.slope - S.slope))
            return
        }
    var _ = m[0]
    ,
    P = (n = m.findIndex((function(e) {

        return e.start.equalTo(_.start)  &&  e.end.equalTo(_.end)
    }
)),
v[0]);
u = v.findIndex((function(e) {

    return e.start.equalTo(P.start)  &&  e.end.equalTo(P.end)
}
)),
p = this.getFrameNameMap(n, t, u, i);
if (p  &&  (i = this.getMullionNameMap(n, t, u, i),
i))
return {

    frame: p,
    mullion: i
}
}
}
}
,
u.prototype.getFrameNameMap = function(e, t, n, r) {

    var i = t.filter((function(e) {

        return e.frameDim
    }
)).sort((function(e, t) {

    return e.edgeIdx - t.edgeIdx
}
))
,
a = (t = i.findIndex((function(t) {

    return t.edgeIdx   == =  e
}
)),
o(i.slice(t), i.slice(0, t)));
t = r.filter((function(e) {

    return e.frameDim
}
)).sort((function(e, t) {

    return e.edgeIdx - t.edgeIdx
}
)),
r = t.findIndex((function(e) {

    return e.edgeIdx   == =  n
}
)),
r = o(t.slice(r), t.slice(0, r));
if (a.length   == =  r.length) {

    var s = [];
    return r.forEach((function(e, t) {

        s.push({

            dstName: e.name,
            srcName: a[t].name
        })
}
)),
s
}
}
,
u.prototype.getMullionNameMap = function(e, t, n, r) {

    var i = t.filter((function(e) {

        return !e.frameDim
    }
)).sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
))
,
a = (t = i.findIndex((function(t) {

    return t.edgeIdx   == =  e
}
)),
o(i.slice(t), i.slice(0, t)))
,
s = (t = r.filter((function(e) {

    return !e.frameDim
}
)).sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
)),
r = t.findIndex((function(e) {

    return e.edgeIdx   == =  n
}
)),
o(t.slice(r), t.slice(0, r)));
if (a.length   == =  s.length) {

    for (var l = [], h = 0; h < s.length; h++) {

        if (a[h].mulDimIdx  ! ==   s[h].mulDimIdx)
        return;
        l.push({

            dstName: s[h].name,
            srcName: a[h].name
        })
}
return l
}
}
,
u.prototype.getEdgesFromUpLeft = function(e) {

    var t = e.filter((function(e) {

        return !0
    }
)).sort((function(e, t) {

    return e.middle().x < t.middle().x  ||  !(e.middle().x > t.middle().x)  &&  e.middle().y  <=  t.middle().y ? -1 : 1
}
))[0]
,
n = e.findIndex((function(e) {

    return e.start.equalTo(t.start)  &&  e.end.equalTo(t.end)
}
));
return o(e.slice(n), e.slice(0, n))
}
,
n = u;
function u(e) {

    this.shapeManager = e
}
t.FrameIdentity = n;
var p = function() {
}
}
