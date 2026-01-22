/**
 * Module: Kfc4Polygon
 * Original ID: 334
 * Exports: Kfc4Polygon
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
t.Kfc4Polygon = void 0;
var s,
l = a(n(0)),
h = n(10),
c = n(17),
u = n(7),
p = n(2);
s = c.WinPolygon,
i(d, s),
Object.defineProperty(d.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "area", {

    get: function() {

        return this.boxArea
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "boundary", {

    get: function() {

        return new c.WinPolygon(this.box)
    },
enumerable: !1,
configurable: !0
}),
d.initEdges = function(e, t, n, r, i) {

    void 0   == =  e  &&  (e = l.default.point());
    var o = t = void 0   == =  t ? 3e3 : t
    ,
    a = n = void 0   == =  n ? 500 : n
    ,
    s = r = void 0   == =  r ? 800 : r
    ,
    h = i = void 0   == =  i ? 300 : i
    ,
    c = l.default.point(a, h)
    ,
    u = l.default.point(a, s)
    ,
    p = l.default.point(0, s)
    ,
    d = l.default.point(0, 0)
    ,
    f = l.default.point(o, 0)
    ,
    g = (t = l.default.point(o, s),
    n = l.default.point(o - a, s),
    r = l.default.point(o - a, h),
    i = l.default.point(o, h),
    h = l.default.point(0, h),
    o = l.default.point(o - a, s),
    s = l.default.point(a, s),
    s = [l.default.segment(c, u), l.default.segment(u, p), l.default.segment(p, d), l.default.segment(d, f), l.default.segment(f, t), l.default.segment(t, n), l.default.segment(n, r), l.default.segment(i, h), l.default.segment(o, s)],
    new l.default.Box);
    s.forEach((function(e) {

        return g = g.merge(e.box)
    }
));
var y = l.default.vector(g.center, e);
return s.map((function(e) {

    return e.translate(y)
}
))
}
,
d.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.type = c.PolyType.kfc4,
    e
}
,
d.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new d(e)
}
,
d.prototype.initPoly = function() {

    for (var e = 0; e < 9; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(7, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(8, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 7], [4, 4], [5, 7], [6, 2], [7, 3], [8, 4], [9, 5], [10, 6], [11, 7], [12, 6], [13, 8], [14, 0], [15, 7]])
}
,
d.prototype.frametify = function(e, t) {

    return new h.Kfc4Frametify(this).run(e, t)
}
,
d.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
d.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = l.default.point());
    var r,
    i,
    o,
    a,
    s,
    h,
    c,
    u,
    p = this.edges,
    d = l.default.line(p[e].start, p[e].end);
    n = l.default.line(d.pt.translate(t), d.norm);
    return t = t.projectionOn(d.norm),
    0   == =  e ? (s = n.intersect(l.default.line(p[1].start, p[1].end))[0],
    p[0] = p[0].translate(t),
    p[1] = l.default.segment(s, p[1].end),
    p[8] = l.default.segment(p[8].start, s)) : 1   == =  e  ||  5   == =  e  ||  8   == =  e ? (r = n.intersect(l.default.line(p[0].start, p[0].end))[0],
    i = n.intersect(l.default.line(p[2].start, p[2].end))[0],
    o = n.intersect(l.default.line(p[4].start, p[4].end))[0],
    a = n.intersect(l.default.line(p[6].start, p[6].end))[0],
    p[1] = l.default.segment(r, i),
    p[0] = l.default.segment(p[0].start, r),
    p[2] = l.default.segment(i, p[2].end),
    p[5] = l.default.segment(o, a),
    p[4] = l.default.segment(p[4].start, o),
    p[6] = l.default.segment(a, p[6].end),
    p[8] = l.default.segment(a, r)) : 2   == =  e ? (s = n.intersect(l.default.line(p[1].start, p[1].end))[0],
    h = n.intersect(l.default.line(p[3].start, p[3].end))[0],
    u = n.intersect(l.default.line(p[7].start, p[7].end))[0],
    p[2] = l.default.segment(s, h),
    p[1] = l.default.segment(p[1].start, s),
    p[3] = l.default.segment(h, p[3].end),
    p[7] = l.default.segment(p[7].start, u)) : 3   == =  e ? (i = n.intersect(l.default.line(p[2].start, p[2].end))[0],
    o = n.intersect(l.default.line(p[4].start, p[4].end))[0],
    p[3] = l.default.segment(i, o),
    p[4] = l.default.segment(o, p[4].end),
    p[2] = l.default.segment(p[2].start, i)) : 4   == =  e ? (h = n.intersect(l.default.line(p[3].start, p[3].end))[0],
    c = n.intersect(l.default.line(p[5].start, p[5].end))[0],
    u = n.intersect(l.default.line(p[7].start, p[7].end))[0],
    p[4] = l.default.segment(h, c),
    p[3] = l.default.segment(p[3].start, h),
    p[5] = l.default.segment(c, p[5].end),
    p[7] = l.default.segment(u, p[7].end)) : 6   == =  e ? (c = n.intersect(l.default.line(p[5].start, p[5].end))[0],
    p[6] = p[6].translate(t),
    p[5] = l.default.segment(p[5].start, c),
    p[8] = l.default.segment(c, p[8].end)) : 7   == =  e  &&  (r = n.intersect(l.default.line(p[0].start, p[0].end))[0],
    a = n.intersect(l.default.line(p[6].start, p[6].end))[0],
    p[7] = p[7].translate(t),
    p[0] = l.default.segment(r, p[0].end),
    p[6] = l.default.segment(p[6].start, a)),
    this.wrapEdges(p)
}
,
d.prototype.wrapEdges = function(e) {

    return new d(e)
}
,
d.prototype.dragVertex = function(e, t) {

    return this
}
,
d.prototype.editDim = function(e, t, n) {

    return 0   == =  e ? this.dragEdge(6, n.invert()) : 1   == =  e ? this.dragEdge(7, n.invert()) : 2   == =  e ? this.dragEdge(0, n.invert()) : this.dragEdge(e, n)
}
,
d.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: u.EventType.frame_settings,
        payload: new u.FrameSettings(e, e.view)
    })
}
,
d.prototype.fixFrameCCBars = function(e) {

    var t = e[0];
    this.toMulCCBar(t),
    t.connectCount = t.epDock.etDock.type   == =  p.DockType.None  &&  e[1].epDock.stDock.type   == =  p.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  p.DockType.Frame ? 2 : 1,
    t = e[6],
    this.toMulCCBar(t),
    t.connectCount = e[5].epDock.etDock.type   == =  p.DockType.None  &&  t.epDock.stDock.type   == =  p.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  p.DockType.Frame ? 2 : 1,
    e = e[7],
    this.toMulCCBar(e),
    e.connectCount = 2,
    e.dockCount = 2
}
,
Object.defineProperty(d.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [0, 6, 7]
    },
enumerable: !1,
configurable: !0
}),
i = d;
function d(e) {

    var t,
    n,
    r = s.call(this, e)  ||  this;
    if (e)
    return r;
    e = d.initEdges();
    try {

        for (var i = o(e), a = i.next(); !a.done; a = i.next()) {

            var l = a.value;
            r.add(l)
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
return r.done(),
r
}
t.Kfc4Polygon = i
}
