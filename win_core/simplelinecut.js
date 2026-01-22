/**
 * Module: SimpleLineCut
 * Original ID: 175
 * Exports: SimpleLineCut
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
i = this  &&  this.__values  ||  function(e) {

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
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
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
t.SimpleLineCut = void 0;
var s = a(n(0))
,
l = n(58)
,
h = n(10);
c.prototype.findParallelEdges = function(e) {

    var t = this.sline.segments.map((function(t) {

        return .5 * e
    }
));
return [new h.SimpleLine(l.Frametify.findParallelEdges(this.sline.segments, t, !0)),
    new h.SimpleLine(l.Frametify.findParallelEdges(this.sline.segments, t, !1))]
}
,
c.prototype.split = function(e) {

    var t = this
    ,
    n = (e = r(this.findParallelEdges(e), 2),
    e[0])
    ,
    i = e[1]
    ,
    o = i.segments[0].end
    ,
    a = this.sline.findLinePos(n.start)
    ,
    s = this.sline.findLinePos(i.start)
    ,
    l = (e = this._split(this.polygon, n),
    []);
    return e.forEach((function(e) {

        return e.contains(o) ? void t._split(e, i).forEach((function(e) {

            e.checkMullion(t.sline),
            e.polyId.posBySide(s),
            e.IsMullion ? t.createMullion(e, n, i).forEach((function(e) {

                return l.push(e)
            }
    )) : l.push(e)
}
)) : (e.polyId.posBySide(a),
void l.push(e))
}
)),
l
}
,
c.prototype.createMullion = function(e, t, n) {

    var r,
    o;
    if (!e.IsMullion)
    return [];
    var a = []
    ,
    l = [];
    e.edges.forEach((function(e) {

        return a.push(new h.ShapeElement(e.clone()))
    }
));
for (var c = 0; c < t.segments.length - 1; c++)
!function(e) {

    var r = t.segments[e]
    ,
    i = n.segments[e];
    l.push(a.find((function(e) {

        return e.value.start.equalTo(r.end)
    }
))),
l.push(a.find((function(e) {

    return e.value.start.equalTo(i.end)
}
)))
}(c);
h.Splitter.doubleLinked(a);
for (var u = 0; u < l.length; u  +=  2)
this.createBridge(a, l[u], l[u + 1]);
var p = []
,
d = this;
try {

    for (var f = i(a), g = f.next(); !g.done; g = f.next())
    !function(t) {

        if (!t.visited) {

            var n = h.Splitter.findPoly(t);
            t = d.sline.segments.find((function(e) {

                return n.contains(e.middle())
            }
    )),
    t = t instanceof s.default.Segment ? s.default.line(t.start, t.end) : t;
    n.checkMullion(t),
    n.spLine.line = d.sline.clone(),
    n.polyId = e.polyId.clone(),
    p.push(n)
}
}(g.value)
} catch (e) {

r = {

    error: e
}
} finally {

try {

    g  &&  !g.done  &&  (o = f.return)  &&  o.call(f)
} finally {

if (r)
throw r.error
}
}
return p.forEach((function(e, t, n) {

    n[t].spLine.line.innerEdgeIdx = t
}
)),
p
}
,
c.prototype.createBridge = function(e, t, n) {

    var r,
    i = new h.ShapeElement(new s.default.Segment(t.value.start, n.value.start));
    void 0  ! ==   i  &&  (r = new h.ShapeElement(i.value.reverse()),
    e.push(i),
    e.push(r),
    e = n.prev,
    (t.prev.next = i).prev = t.prev,
    (i.next = n).prev = i,
    (t.prev = r).next = t,
    (r.prev = e).next = r)
}
,
c.prototype._split = function(e, t) {

    var n = r(t.intersect(e), 2)
    ,
    i = n[0];
    n = n[1];
    return void 0   == =  i  ||  void 0   == =  n ? (console.warn("intersection points not found!"),
    []) : (e = new h.PointCut(e),
    e.splitEdges([i, n]),
    e.feedData(this.splitPoly, this.edgesOnLine),
    this.linkEdges(i, n, t))
}
,
c.prototype.linkEdges = function(e, t, n) {

    for (var r, a, s = this.edgesOnLine[0].value.start.equalTo(e), l = n.createLink(e, t, s), c = [], u = l.length - 1; 0  <=  u; u--) {

        var p = l[u];
        c.push(new h.ShapeElement(p.value.reverse()))
    }
h.Splitter.doubleLinked(l, !0),
h.Splitter.doubleLinked(c, !0),
(d = this.splitPoly).push.apply(d, o(l)),
(f = this.splitPoly).push.apply(f, o(c));
n = l[0],
t = c[0],
s = this.edgesOnLine[0];
var d = this.edgesOnLine[1]
,
f = d.prev;
(s.prev.next = n).prev = s.prev,
n = l[l.length - 1],
(n.next = d).prev = n,
(t.prev = f).next = t,
t = c[c.length - 1],
(t.next = s).prev = t;
var g = [];
try {

    for (var y = i(this.splitPoly), m = y.next(); !m.done; m = y.next()) {

        var v = m.value;
        v.visited  ||  g.push(h.Splitter.findPoly(v))
    }
} catch (e) {

r = {

    error: e
}
} finally {

try {

    m  &&  !m.done  &&  (a = y.return)  &&  a.call(y)
} finally {

if (r)
throw r.error
}
}
return g
}
,
n = c;
function c(e, t) {

    this.polygon = e,
    this.sline = t,
    this.splitPoly = [],
    this.edgesOnLine = []
}
t.SimpleLineCut = n
}
