/**
 * Module: Ear2Polygon
 * Original ID: 331
 * Exports: Ear2Polygon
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
t.Ear2Polygon = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(10),
c = n(2),
u = n(7),
p = n(17);
a = p.WinPolygon,
i(d, a),
Object.defineProperty(d.prototype, "boundary", {

    get: function() {

        var e = this.edges;
        return new p.WinPolygon(p.PolygonCreator.Ins.joinPointsWithSegment([e[5].end, e[0].end, e[1].end, e[2].end, e[3].end, e[4].end]))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "center", {

    get: function() {

        var e = this.edges;
        return (new s.default.Box).merge(e[2].box).merge(e[3].box).center
    },
enumerable: !1,
configurable: !0
}),
d.prototype.initLayout = function() {

    var e = this;
    this.clear();
    var t = this.initEdges();
    t.forEach((function(t) {

        return e.add(t)
    }
)),
this.pullingHeight = Array(t.length).fill(0),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
d.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = p.PolyType.ear2,
    e.cpt = this.position.toJSON(),
    e.isVertical = this.isVertical,
    e.xFlip = this.xFlip,
    e.yFlip = this.yFlip,
    e.hb = this.hasBase,
    e.ph = this.pullingHeight,
    e
}
,
d.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new d(this.position, this.isVertical, this.xFlip, this.yFlip, e)
}
,
d.prototype.initPoly = function() {

    for (var e = 0; e < 7; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(6, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(7, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 6], [4, 4], [5, 6], [6, 2], [7, 3], [8, 4], [9, 5], [10, 0], [11, 6]])
}
,
d.prototype.frametify = function(e, t) {

    return new h.Ear2Frametify(this).run(e, t)
}
,
d.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
d.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r,
    i,
    o,
    a,
    l,
    h,
    c,
    u,
    p = this.edges,
    f = s.default.line(p[e].start, p[e].end);
    n = s.default.line(f.pt.translate(t), f.norm);
    return t = t.projectionOn(f.norm),
    0   == =  e ? (r = n.intersect(s.default.line(p[1].start, p[1].end))[0],
    i = n.intersect(s.default.line(p[5].start, p[5].end))[0],
    p[0] = p[0].translate(t),
    p[1] = s.default.segment(r, p[1].end),
    p[5] = s.default.segment(p[5].start, i)) : 5   == =  e ? (c = n.intersect(s.default.line(p[4].start, p[4].end))[0],
    p[5] = p[5].translate(t),
    p[4] = s.default.segment(p[4].start, c)) : 6   == =  e ? (o = n.intersect(s.default.line(p[0].start, p[0].end))[0],
    u = n.intersect(s.default.line(p[7].start, p[7].end))[0],
    p[6] = p[6].translate(t),
    p[0] = s.default.segment(o, p[0].end),
    p[7] = s.default.segment(u, p[7].end)) : 4   == =  e ? (a = n.intersect(s.default.line(p[3].start, p[3].end))[0],
    i = n.intersect(s.default.line(p[5].start, p[5].end))[0],
    l = n.intersect(s.default.line(p[6].start, p[6].end))[0],
    p[4] = p[4].translate(t),
    p[3] = s.default.segment(p[3].start, a),
    p[5] = s.default.segment(i, p[5].end),
    p[6] = s.default.segment(p[6].start, l)) : 3   == =  e ? (h = n.intersect(s.default.line(p[2].start, p[2].end))[0],
    c = n.intersect(s.default.line(p[4].start, p[4].end))[0],
    u = n.intersect(s.default.line(p[7].start, p[7].end))[0],
    p[3] = p[3].translate(t),
    p[2] = s.default.segment(p[2].start, h),
    p[4] = s.default.segment(c, p[4].end),
    p[7] = s.default.segment(p[7].start, u)) : 2   == =  e ? (r = n.intersect(s.default.line(p[1].start, p[1].end))[0],
    l = n.intersect(s.default.line(p[6].start, p[6].end))[0],
    a = n.intersect(s.default.line(p[3].start, p[3].end))[0],
    p[2] = p[2].translate(t),
    p[7] = p[7].translate(t),
    p[1] = s.default.segment(p[1].start, r),
    p[6] = s.default.segment(l, p[6].end),
    p[3] = s.default.segment(a, p[3].end)) : 1   == =  e  &&  (o = n.intersect(s.default.line(p[0].start, p[0].end))[0],
    h = n.intersect(s.default.line(p[2].start, p[2].end))[0],
    p[1] = p[1].translate(t),
    p[0] = s.default.segment(p[0].start, o),
    p[2] = s.default.segment(h, p[2].end)),
    p = new d(this.position, this.isVertical, this.xFlip, this.yFlip, p),
    p.hasBase = this.hasBase,
    p.pullingHeight = this.pullingHeight,
    p
}
,
d.prototype.editDim = function(e, t, n) {

    return 0   == =  e ? this.dragEdge(6, n.invert()) : 3   == =  e ? this.dragEdge(1, n.invert()) : 6   == =  e ? this.dragEdge(0, n) : this.dragEdge(e, n)
}
,
d.prototype.flipX = function() {

    var e = this
    ,
    t = this.edges
    ,
    n = this.center;
    return new d(this.position, this.isVertical, !this.xFlip, this.yFlip, t.map((function(t) {

        return e.flipXForSeg(t, n)
    }
)))
}
,
d.prototype.flipY = function() {

    var e = this
    ,
    t = this.edges
    ,
    n = this.center;
    return new d(this.position, this.isVertical, this.xFlip, !this.yFlip, t.map((function(t) {

        return e.flipYForSeg(t, n)
    }
)))
}
,
d.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: u.EventType.ear2_frame_settings,
        payload: new u.Ear2FrameSettings(e, e.view)
    })
}
,
d.prototype.initEdges = function() {

    var e = this
    ,
    t = this.width
    ,
    n = this.width1
    ,
    r = t - n
    ,
    i = t - n - this.width2
    ,
    o = this.height
    ,
    a = o - this.height1
    ,
    l = s.default.point(r, a)
    ,
    h = s.default.point(0, a)
    ,
    c = s.default.point(0, 0)
    ,
    u = s.default.point(t, 0)
    ,
    p = (n = s.default.point(t, o),
    t = s.default.point(i, o),
    i = s.default.point(i, a),
    a = s.default.point(r, 0),
    o = s.default.point(r, o),
    [s.default.segment(l, h), s.default.segment(h, c), s.default.segment(c, u), s.default.segment(u, n), s.default.segment(n, t), s.default.segment(t, i), s.default.segment(a, o), s.default.segment(a, u)]);
    return p.forEach((function(t, n) {

        p[n] = t.translate(s.default.vector(-e.width / 2, -e.height / 2)),
        e.isVertical  &&  (p[n] = p[n].rotate(-Math.PI / 2)),
        e.xFlip  &&  (p[n] = e.flipXForSeg(p[n])),
        e.yFlip  &&  (p[n] = e.flipYForSeg(p[n]))
    }
)),
p
}
,
d.prototype.flipXForSeg = function(e, t) {

    return t = (t = void 0   == =  t ? s.default.point() : t).x,
    s.default.segment(s.default.point(2 * t - e.start.x, e.start.y), s.default.point(2 * t - e.end.x, e.end.y))
}
,
d.prototype.flipYForSeg = function(e, t) {

    return t = (t = void 0   == =  t ? s.default.point() : t).y,
    s.default.segment(s.default.point(e.start.x, 2 * t - e.start.y), s.default.point(e.end.x, 2 * t - e.end.y))
}
,
d.prototype.updatePullingHeightLabel = function(e) {

    var t = this.pullingHeight[1];
    !this.hasBase  &&  t  &&  (e.text = l.DrawParams.Ins.lang("pulling_height") + t.toString(),
    e.position = this.edge(1).middle(),
    e.position = e.position.translate(s.default.vector(0, .75 * e.fontSize / 2 - t))),
    e.hidden = !t,
    e.updatePoly()
}
,
d.prototype.pullingHeightMigration = function(e, t) {

    var n,
    r,
    i = this.pullingHeight[1];
    !this.hasBase  &&  i  &&  (r = this.edges,
    n = new p.WinPolygon(p.PolygonCreator.Ins.joinPointsWithSegment([r[0].start, r[0].end, r[2].start, r[6].start])),
    (r = e.splitter.subs.filter((function(e) {

        return !e.IsMullion  &&  n.contains(e.box.center)
    }
)).sort((function(e, t) {

    return e.polygon.box.ymax - t.polygon.box.ymax
}
)).pop())  &&  (e.splitter.setPullingHeight(r.polyId, i),
t.setVirtual(new c.PolyId(1, -1), !0),
this.pullingHeight[1] = 0,
this.hasBase = !0))
}
,
i = d;
function d(e, t, n, r, i) {

    void 0   == =  t  &&  (t = !1),
    void 0   == =  n  &&  (n = !1),
    void 0   == =  r  &&  (r = !1);
    var o = a.call(this, i)  ||  this;
    return o.position = e,
    o.isVertical = t,
    o.xFlip = n,
    o.yFlip = r,
    o.width = 2500,
    o.width1 = 500,
    o.width2 = 400,
    o.height = 1600,
    o.height1 = 500,
    o.hasBase = !0,
    o.pullingHeight = [],
    i  ||  o.initLayout(),
    o
}
t.Ear2Polygon = i
}
