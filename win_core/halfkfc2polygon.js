/**
 * Module: HalfKfc2Polygon
 * Original ID: 337
 * Exports: HalfKfc2Polygon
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
t.HalfKfc2Polygon = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17),
c = n(7),
u = n(2);
a = h.WinPolygon,
i(p, a),
Object.defineProperty(p.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "center", {

    get: function() {

        var e = this.edges;
        return (new s.default.Box).merge(e[1].box).merge(e[2].box).center
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "boundary", {

    get: function() {

        return new h.WinPolygon(this.box)
    },
enumerable: !1,
configurable: !0
}),
p.prototype.initLayout = function() {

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
p.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.halfKfc2,
    e.cpt = this.position.toJSON(),
    e.xFlip = this.xFlip,
    e.profileSize = this.profileSize,
    e
}
,
p.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new p(this.position, this.xFlip, this.profileSize, e)
}
,
p.prototype.initPoly = function() {

    for (var e = 0; e < 7; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(6, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 5], [2, 4], [3, 6], [4, 0], [5, 1], [6, 2], [7, 5], [8, 4], [9, 5], [10, 2], [11, 3]])
}
,
p.prototype.frametify = function(e, t) {

    var n,
    r = this;
    return this.profileSize  ! ==   e[0]  &&  ((n = this.edges)[6] = s.default.segment(n[6].start, n[6].end.translate(n[6].tangentInEnd().multiply(e[0] - this.profileSize))),
    this.profileSize = e[0],
    this.clear(),
    n.forEach((function(e) {

        return r.add(e)
    }
)),
this.done()),
new l.HalfKfc2Frametify(this).run(e, t)
}
,
p.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
p.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r,
    i,
    o,
    a,
    l,
    h,
    c = this.edges,
    u = s.default.line(c[e].start, c[e].end);
    n = s.default.line(u.pt.translate(t), u.norm);
    return t = t.projectionOn(u.norm),
    0   == =  e ? (r = n.intersect(s.default.line(c[1].start, c[1].end))[0],
    i = n.intersect(s.default.line(c[5].start, c[5].end))[0],
    u = n.intersect(s.default.line(c[6].start, c[6].end))[0],
    c[0] = s.default.segment(c[0].start.translate(t), r),
    c[1] = s.default.segment(r, c[1].end),
    c[5] = s.default.segment(c[5].start, i),
    c[6] = this.fixInnerDimEdge(s.default.segment(c[6].start, u))) : 1   == =  e ? (a = n.intersect(s.default.line(c[0].start, c[0].end))[0],
    h = n.intersect(s.default.line(c[2].start, c[2].end))[0],
    c[1] = s.default.segment(a, h),
    c[0] = s.default.segment(c[0].start, a),
    c[2] = s.default.segment(h, c[2].end)) : 2   == =  e ? (r = n.intersect(s.default.line(c[1].start, c[1].end))[0],
    i = n.intersect(s.default.line(c[5].start, c[5].end))[0],
    o = n.intersect(s.default.line(c[3].start, c[3].end))[0],
    c[1] = s.default.segment(c[1].start, r),
    c[2] = s.default.segment(r, o),
    c[5] = s.default.segment(i, c[5].end),
    c[3] = s.default.segment(o, c[3].end)) : 3   == =  e ? (a = n.intersect(s.default.line(c[0].start, c[0].end))[0],
    l = n.intersect(s.default.line(c[4].start, c[4].end))[0],
    h = n.intersect(s.default.line(c[2].start, c[2].end))[0],
    c[3] = c[3].translate(t),
    c[6] = c[6].translate(t),
    c[0] = s.default.segment(a, c[0].end),
    c[4] = s.default.segment(l, c[4].end),
    c[2] = s.default.segment(c[2].start, h)) : 4   == =  e ? (o = n.intersect(s.default.line(c[3].start, c[3].end))[0],
    i = n.intersect(s.default.line(c[5].start, c[5].end))[0],
    c[4] = s.default.segment(o, i),
    c[3] = s.default.segment(c[3].start, o),
    c[6] = this.fixInnerDimEdge(s.default.segment(o, c[0].start))) : 5   == =  e  &&  (l = n.intersect(s.default.line(c[4].start, c[4].end))[0],
    c[4] = s.default.segment(c[4].start, l),
    c[5] = c[5].translate(t)),
    new p(this.position, this.xFlip, this.profileSize, c)
}
,
p.prototype.dragVertex = function(e, t) {

    return this
}
,
p.prototype.editDim = function(e, t, n) {

    return 0   == =  e ? this.dragEdge(4, n.invert()) : 3   == =  e ? this.dragEdge(1, n.invert()) : 5   == =  e ? this.dragEdge(3, n.invert()) : this.dragEdge(e, n)
}
,
p.prototype.flipX = function() {

    var e = this;
    this.xFlip = !this.xFlip;
    var t = this.edges
    ,
    n = this.center;
    return new p(this.position, this.xFlip, this.profileSize, t.map((function(t) {

        return e.flipXForSeg(t, n)
    }
)))
}
,
p.prototype.setProfileSize = function(e) {

    this.profileSize = e;
    var t = this.edges;
    return t[6] = s.default.segment(t[6].start, t[0].start.translate(t[6].tangentInEnd().multiply(e))),
    new p(this.position, this.xFlip, this.profileSize, t)
}
,
p.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.half_kfc2_frame_settings,
        payload: new c.HalfKfc2FrameSettings(e, e.view)
    })
}
,
p.prototype.initEdges = function() {

    var e = this
    ,
    t = this.width
    ,
    n = t - this.width1
    ,
    r = this.height
    ,
    i = this.height1
    ,
    o = s.default.point(0, r)
    ,
    a = s.default.point(0, 0)
    ,
    l = s.default.point(t, 0)
    ,
    h = s.default.point(t, r)
    ,
    c = (r = s.default.point(n, r),
    n = s.default.point(n, i),
    t = s.default.point(t, i),
    i = s.default.point(0, i),
    [s.default.segment(o, a), s.default.segment(a, l), s.default.segment(l, h), s.default.segment(h, r), s.default.segment(r, n), s.default.segment(t, i), s.default.segment(r, o)]);
    return c[6] = this.fixInnerDimEdge(c[6]),
    c.forEach((function(t, n) {

        c[n] = t.translate(s.default.vector(-e.width / 2, -e.height / 2)),
        e.xFlip  &&  (c[n] = e.flipXForSeg(c[n]))
    }
)),
c
}
,
p.prototype.fixFrameCCBars = function(e) {

    var t = e[4];
    this.toMulCCBar(t),
    t.connectCount = e[3].epDock.etDock.type   == =  u.DockType.None  &&  t.epDock.stDock.type   == =  u.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  u.DockType.Frame ? 2 : 1,
    e = e[5],
    this.toMulCCBar(e),
    e.connectCount = 2,
    e.dockCount = 2
}
,
Object.defineProperty(p.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [4, 5]
    },
enumerable: !1,
configurable: !0
}),
p.prototype.fixInnerDimEdge = function(e) {

    return s.default.segment(e.start, e.end.translate(e.tangentInEnd().multiply(this.profileSize)))
}
,
p.prototype.flipXForSeg = function(e, t) {

    return t = (t = void 0   == =  t ? s.default.point() : t).x,
    s.default.segment(s.default.point(2 * t - e.start.x, e.start.y), s.default.point(2 * t - e.end.x, e.end.y))
}
,
i = p;
function p(e, t, n, r) {

    void 0   == =  t  &&  (t = !1),
    void 0   == =  n  &&  (n = 60);
    var i = a.call(this, r)  ||  this;
    return i.position = e,
    i.xFlip = t,
    i.profileSize = n,
    i.width = 2500,
    i.width1 = 1740,
    i.height = 1600,
    i.height1 = 500,
    r  ||  i.initLayout(),
    i
}
t.HalfKfc2Polygon = i
}
