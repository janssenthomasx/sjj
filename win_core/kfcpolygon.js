/**
 * Module: KfcPolygon
 * Original ID: 326
 * Exports: KfcPolygon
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.KfcPolygon = void 0;
var a,
s = o(n(0)),
l = n(118),
h = n(17),
c = n(2);
a = h.WinPolygon,
i(u, a),
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "boundary", {

    get: function() {

        var e = this.edges;
        return new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([e[0].end, e[1].end, e[2].end, e[4].end, e[6].end, e[7].end]))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isSimpleClosed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.kfc,
    e.cpt = this.position.toJSON(),
    e.bid = this.bottomInnerDim,
    e
}
,
u.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new u(this.position, e)
}
,
u.prototype.initPoly = function() {

    for (var e = 0; e < 8; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(4, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 1], [1, 2], [2, 3], [3, 0], [4, 3], [5, 4], [6, 5], [7, 0], [8, 5], [9, 6], [10, 7], [11, 0]])
}
,
u.prototype.initLayout = function() {

    var e = this;
    this.clear(),
    this.initEdges().forEach((function(t) {

        return e.add(t)
    }
)),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
u.prototype.initEdges = function() {

    var e = this
    ,
    t = this.size / 3
    ,
    n = s.default.point(0, 0)
    ,
    r = s.default.point(t, 0)
    ,
    i = s.default.point(2 * t, 0)
    ,
    o = s.default.point(3 * t, 0)
    ,
    a = s.default.point(0, this.size)
    ,
    l = s.default.point(t, this.size)
    ,
    h = s.default.point(2 * t, this.size)
    ,
    c = (t = s.default.point(3 * t, this.size),
    [s.default.segment(o, n), s.default.segment(n, a), s.default.segment(a, l), s.default.segment(l, r), s.default.segment(l, h), s.default.segment(i, h), s.default.segment(h, t), s.default.segment(t, o)]);
    return c.forEach((function(t, n) {

        c[n] = t.translate(s.default.vector(-e.size / 2, -e.size / 2))
    }
)),
c
}
,
u.prototype.frametify = function(e, t) {

    return new l.KfcFrametify(this).run(e, t)
}
,
u.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
u.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r,
    i,
    o,
    l,
    h,
    c = this.edges,
    p = s.default.line(c[e].start, c[e].end);
    p = s.default.line(p.pt.translate(t), p.norm);
    return 1   == =  e  ||  7   == =  e ? c = a.prototype.dragEdge.call(this, e, t, n).edges : 2   == =  e  ||  4   == =  e  ||  6   == =  e ? (r = p.intersect(s.default.line(c[1].start, c[1].end))[0],
    i = p.intersect(s.default.line(c[3].start, c[3].end))[0],
    o = p.intersect(s.default.line(c[5].start, c[5].end))[0],
    l = p.intersect(s.default.line(c[7].start, c[7].end))[0],
    c[1] = s.default.segment(c[1].start, r),
    c[2] = s.default.segment(r, i),
    c[3] = s.default.segment(i, c[3].end),
    c[4] = s.default.segment(i, o),
    c[5] = s.default.segment(c[5].start, o),
    c[6] = s.default.segment(o, l),
    c[7] = s.default.segment(l, c[7].end)) : 0   == =  e ? (r = p.intersect(s.default.line(c[1].start, c[1].end))[0],
    i = p.intersect(s.default.line(c[3].start, c[3].end))[0],
    o = p.intersect(s.default.line(c[5].start, c[5].end))[0],
    l = p.intersect(s.default.line(c[7].start, c[7].end))[0],
    c[0] = s.default.segment(l, r),
    c[1] = s.default.segment(r, c[1].end),
    c[3] = s.default.segment(c[3].start, i),
    c[5] = s.default.segment(o, c[5].end),
    c[7] = s.default.segment(c[7].start, l)) : 3   == =  e ? (h = p.intersect(s.default.line(c[0].start, c[0].end))[0],
    l = p.intersect(s.default.line(c[2].start, c[2].end))[0],
    c[3] = s.default.segment(l, h),
    c[2] = s.default.segment(c[2].start, l),
    c[4] = s.default.segment(l, c[4].end)) : 5   == =  e  &&  (h = p.intersect(s.default.line(c[0].start, c[0].end))[0],
    p = p.intersect(s.default.line(c[6].start, c[6].end))[0],
    c[5] = s.default.segment(h, p),
    c[4] = s.default.segment(c[4].start, p),
    c[6] = s.default.segment(p, c[6].end)),
    c = new u(this.position, c),
    c.pullingHeight = this.pullingHeight,
    c.bottomInnerDim = this.bottomInnerDim,
    c
}
,
u.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this
}
,
u.prototype.fixFrameCCBars = function(e) {

    var t = e[3];
    this.toMulCCBar(t),
    t.connectCount = e[2].epDock.etDock.type   == =  c.DockType.None  &&  t.epDock.stDock.type   == =  c.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  c.DockType.Frame ? 2 : 1,
    t = e[5],
    this.toMulCCBar(t),
    t.connectCount = t.epDock.etDock.type   == =  c.DockType.None  &&  e[6].epDock.stDock.type   == =  c.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  c.DockType.Frame ? 2 : 1
}
,
Object.defineProperty(u.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [3, 5]
    },
enumerable: !1,
configurable: !0
}),
i = u;
function u(e, t) {

    var n = a.call(this, t)  ||  this;
    return n.position = e,
    n.size = 2100,
    n.pullingHeight = 0,
    n.bottomInnerDim = !1,
    t  ||  n.initLayout(),
    n
}
t.KfcPolygon = i
}
