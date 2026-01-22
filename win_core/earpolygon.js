/**
 * Module: EarPolygon
 * Original ID: 303
 * Exports: EarPolygon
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
t.EarPolygon = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(10),
c = n(7),
u = n(17),
p = n(2);
a = u.WinPolygon,
i(d, a),
Object.defineProperty(d.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "earSize", {

    get: function() {

        return this.size / 3 * 1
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
    return e.type = u.PolyType.ear,
    e.cpt = this.position.toJSON(),
    e.isVertical = this.isVertical,
    e.xFlip = this.xFlip,
    e.yFlip = this.yFlip,
    e.hb = this.hasBase,
    e.ph = this.pullingHeight,
    e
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
d.prototype.frametify = function(e, t) {

    return new h.EarFrametify(this).run(e, t)
}
,
d.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
d.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r = this.edges
    ,
    i = r.length;
    r[e] = r[e].translate(t);
    var o = s.default.line(r[e].start, r[e].end);
    if (0   == =  e) {

        var a = o.intersect(s.default.line(r[1].start, r[1].end))[0]
        ,
        l = o.intersect(s.default.line(r[3].start, r[3].end))[0];
        n = o.intersect(s.default.line(r[5].start, r[5].end))[0];
        r[0] = s.default.segment(l, a),
        r[1] = s.default.segment(a, r[1].end),
        r[5] = s.default.segment(r[5].start, n),
        r[6] = s.default.segment(n, l)
    } else if (3   == =  e) {

    var c = o.intersect(s.default.line(r[0].start, r[0].end))[0]
    ,
    u = (l = o.intersect(s.default.line(r[2].start, r[2].end))[0],
    o.intersect(s.default.line(r[4].start, r[4].end))[0]);
    r[0] = s.default.segment(c, r[0].end),
    r[2] = s.default.segment(r[2].start, l),
    r[4] = s.default.segment(u, r[4].end),
    r[6] = s.default.segment(r[6].start, c),
    r[3] = s.default.segment(l, u)
} else if (5   == =  e)
c = s.default.line(r[0].start, r[0].end).intersect(o)[0],
u = s.default.line(r[4].start, r[4].end).intersect(o)[0],
r[6] = s.default.segment(c, r[6].end),
r[4] = s.default.segment(r[4].start, u),
r[5] = s.default.segment(u, c);
else {

    if (6   == =  e)
    return this.dragEdge(0, t);
    h.Frametify.edgeIntersection(r, (e + i - 1) % i),
    h.Frametify.edgeIntersection(r, e)
}
return r = new d(this.position, this.isVertical, this.xFlip, this.yFlip, r),
r.hasBase = this.hasBase,
r.pullingHeight = this.pullingHeight,
r
}
,
d.prototype.dragVertex = function(e, t, n, r) {

    if (void 0   == =  r  &&  (r = s.default.point()),
    r = this.edges,
    t = t.projectionOn(s.default.vector(0, 1)),
    t = r[e].start.translate(t),
    2   == =  e)
    r[1] = s.default.segment(r[1].start, t),
    r[2] = s.default.segment(t, r[2].end);
    else if (3   == =  e) {

        var i = s.default.line(t, r[3].end).intersect(s.default.line(r[0].start, r[0].end))[0];
        r[0] = s.default.segment(i, r[0].end),
        r[3] = s.default.segment(t, r[3].end),
        r[2] = s.default.segment(r[2].start, t)
    } else if (4   == =  e)
i = s.default.line(r[3].start, t).intersect(s.default.line(r[0].start, r[0].end))[0],
r[0] = s.default.segment(i, r[0].end),
r[3] = s.default.segment(r[3].start, t),
r[4] = s.default.segment(t, r[4].end);
else if (5   == =  e)
r[4] = s.default.segment(r[4].start, t),
r[5] = s.default.segment(t, r[5].end);
else {

    if (6  ! ==   e)
    return this;
    r[5] = s.default.segment(r[5].start, t),
    r[6] = s.default.segment(t, r[6].end)
}
return r = new d(this.position, this.isVertical, this.xFlip, this.yFlip, r),
r.hasBase = this.hasBase,
r.pullingHeight = this.pullingHeight,
r
}
,
d.prototype.editDim = function(e, t, n) {

    var r = this.edges
    ,
    i = s.default.Utils.EQ_0(r[0].length - r[2].length);
    r = s.default.Utils.EQ_0(r[4].length - r[6].length);
    return 0   == =  e ? r ? this.dragEdge(5, n) : this.dragVertex(6, n.invert(), !1) : 2   == =  e ? i ? this.dragEdge(2, n) : this.dragVertex(2, n, !1) : 3   == =  e ? i ? this.dragEdge(3, n) : this.dragVertex(3, n, !1) : 4   == =  e ? i ? this.dragEdge(4, n) : this.dragVertex(3, n.invert(), !1) : 5   == =  e ? r ? this.dragEdge(5, n) : this.dragVertex(5, n, !1) : this.dragEdge(e, n)
}
,
d.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.ear_frame_settings,
        payload: new c.EarFrameSettings(e, e.view)
    })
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
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 0], [7, 3]])
}
,
d.prototype.initEdges = function() {

    var e = this
    ,
    t = this.size
    ,
    n = this.earSize
    ,
    r = this.size - this.earSize
    ,
    i = s.default.point(r, 0)
    ,
    o = s.default.point(r, t)
    ,
    a = s.default.point(0, t)
    ,
    l = s.default.point(0, 0)
    ,
    h = s.default.point(t, 0)
    ,
    c = s.default.point(t, n)
    ,
    u = (n = s.default.point(r, n),
    [s.default.segment(i, o), s.default.segment(o, a), s.default.segment(a, l), s.default.segment(l, h), s.default.segment(h, c), s.default.segment(c, n), s.default.segment(n, i)]);
    return u.forEach((function(n, r) {

        u[r] = n.translate(s.default.vector(-t / 2, -t / 2)),
        e.isVertical  &&  (u[r] = u[r].rotate(-Math.PI / 2)),
        e.xFlip  &&  (u[r] = e.flipXForSeg(u[r])),
        e.yFlip  &&  (u[r] = e.flipYForSeg(u[r]))
    }
)),
this.pullingHeight = Array(u.length).fill(0),
u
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
d.prototype.fixFrameCCBars = function(e) {

    var t = e[0];
    this.toMulCCBar(t),
    t.connectCount = e[0].epDock.etDock.type   == =  p.DockType.None  &&  e[1].epDock.stDock.type   == =  p.DockType.None ? 2 : 3,
    t.dockCount = e[0].epDock.etDock.type   == =  p.DockType.Frame ? 2 : 1
}
,
Object.defineProperty(d.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [0]
    },
enumerable: !1,
configurable: !0
}),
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
    n = new u.WinPolygon(u.PolygonCreator.Ins.joinPointsWithSegment([r[0].start, r[0].end, r[2].start, r[2].end])),
    (r = e.splitter.subs.filter((function(e) {

        return !e.IsMullion  &&  n.contains(e.box.center)
    }
)).sort((function(e, t) {

    return e.polygon.box.ymax - t.polygon.box.ymax
}
)).pop())  &&  (e.splitter.setPullingHeight(r.polyId, i),
t.setVirtual(new p.PolyId(1, -1), !0),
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
    o.size = 2100,
    o.hasBase = !0,
    o.pullingHeight = [],
    i  ||  o.initLayout(),
    o
}
t.EarPolygon = i
}
