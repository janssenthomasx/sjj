/**
 * Module: HalfKfcPolygon
 * Original ID: 332
 * Exports: HalfKfcPolygon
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
t.HalfKfcPolygon = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17),
c = n(2),
u = n(7);
a = h.WinPolygon,
i(p, a),
Object.defineProperty(p.prototype, "boundary", {

    get: function() {

        return new h.WinPolygon(this.box)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "area", {

    get: function() {

        return this.boxArea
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
    return e.type = h.PolyType.halfKfc,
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

    for (var e = 0; e < 5; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 1], [2, 4], [3, 5], [4, 4], [5, 1], [6, 2], [7, 3]])
}
,
p.prototype.frametify = function(e, t) {

    var n,
    r = this;
    return this.profileSize  ! ==   e[0]  &&  ((n = this.edges)[5] = s.default.segment(n[5].start, n[5].end.translate(n[5].tangentInEnd().multiply(e[0] - this.profileSize))),
    this.profileSize = e[0],
    this.clear(),
    n.forEach((function(e) {

        return r.add(e)
    }
)),
this.done()),
new l.HalfKfcFrametify(this).run(e, t)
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
    h = this.edges,
    c = s.default.line(h[e].start, h[e].end);
    n = s.default.line(c.pt.translate(t), c.norm);
    return t = t.projectionOn(c.norm),
    0   == =  e ? (a = n.intersect(s.default.line(h[1].start, h[1].end))[0],
    c = n.intersect(s.default.line(h[5].start, h[5].end))[0],
    h[0] = s.default.segment(h[0].start.translate(t), a),
    h[1] = s.default.segment(a, h[1].end),
    h[5] = this.fixInnerDimEdge(s.default.segment(h[5].start, c))) : 1   == =  e ? (r = n.intersect(s.default.line(h[0].start, h[0].end))[0],
    i = n.intersect(s.default.line(h[4].start, h[4].end))[0],
    o = n.intersect(s.default.line(h[2].start, h[2].end))[0],
    h[1] = s.default.segment(r, o),
    h[0] = s.default.segment(h[0].start, r),
    h[4] = s.default.segment(h[4].start, i),
    h[2] = s.default.segment(o, h[2].end)) : 2   == =  e ? (a = n.intersect(s.default.line(h[1].start, h[1].end))[0],
    l = n.intersect(s.default.line(h[3].start, h[3].end))[0],
    h[2] = s.default.segment(a, h[2].end.translate(t)),
    h[1] = s.default.segment(h[1].start, a),
    h[3] = s.default.segment(l, h[3].end)) : 3   == =  e ? (r = n.intersect(s.default.line(h[0].start, h[0].end))[0],
    i = n.intersect(s.default.line(h[4].start, h[4].end))[0],
    o = n.intersect(s.default.line(h[2].start, h[2].end))[0],
    h[3] = h[3].translate(t),
    h[5] = h[5].translate(t),
    h[0] = s.default.segment(r, h[0].end),
    h[4] = s.default.segment(i, h[4].end),
    h[2] = s.default.segment(h[2].start, o)) : 4   == =  e  &&  (a = n.intersect(s.default.line(h[1].start, h[1].end))[0],
    l = n.intersect(s.default.line(h[3].start, h[3].end))[0],
    h[4] = s.default.segment(l, a),
    h[3] = s.default.segment(h[3].start, l),
    h[5] = this.fixInnerDimEdge(s.default.segment(l, h[0].start))),
    new p(this.position, this.xFlip, this.profileSize, h)
}
,
p.prototype.dragVertex = function(e, t) {

    var n = this.edges;
    t = t.projectionOn(s.default.vector(0, 1));
    var r;
    t = n[e].start.translate(t);
    return 1   == =  e ? (n[0] = s.default.segment(n[0].start, t),
    n[1] = s.default.segment(t, n[1].end),
    r = s.default.line(t, n[1].end).intersect(s.default.line(n[4].start, n[4].end))[0],
    n[4] = s.default.segment(n[4].start, r)) : 2   == =  e  &&  (n[1] = s.default.segment(n[1].start, t),
    n[2] = s.default.segment(t, n[2].end),
    r = s.default.line(n[1].start, t).intersect(s.default.line(n[4].start, n[4].end))[0],
    n[4] = s.default.segment(n[4].start, r)),
    new p(this.position, this.xFlip, this.profileSize, n)
}
,
p.prototype.editDim = function(e, t, n) {

    return 0   == =  e ? this.dragEdge(4, n.invert()) : 1   == =  e ? this.dragVertex(1, n) : 3   == =  e ? this.dragVertex(2, n.invert()) : 5   == =  e ? this.dragEdge(1, n) : 2   == =  e ? this.dragEdge(0, n.invert()) : this.dragEdge(e, n)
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
    return t[5] = s.default.segment(t[5].start, t[0].start.translate(t[5].tangentInEnd().multiply(e))),
    new p(this.position, this.xFlip, this.profileSize, t)
}
,
p.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: u.EventType.half_kfc_frame_settings,
        payload: new u.HalfKfcFrameSettings(e, e.view)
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
    i = s.default.point(0, r)
    ,
    o = s.default.point(0, 0)
    ,
    a = s.default.point(t, 0)
    ,
    l = (t = s.default.point(t, r),
    r = s.default.point(n, r),
    n = s.default.point(n, 0),
    [s.default.segment(i, o), s.default.segment(o, a), s.default.segment(a, t), s.default.segment(t, r), s.default.segment(r, n), s.default.segment(r, i)]);
    return l[5] = this.fixInnerDimEdge(l[5]),
    l.forEach((function(t, n) {

        l[n] = t.translate(s.default.vector(-e.width / 2, -e.height / 2)),
        e.xFlip  &&  (l[n] = e.flipXForSeg(l[n]))
    }
)),
l
}
,
p.prototype.fixFrameCCBars = function(e) {

    var t = e[4];
    this.toMulCCBar(t),
    t.connectCount = e[3].epDock.etDock.type   == =  c.DockType.None  &&  t.epDock.stDock.type   == =  c.DockType.None ? 1 : 2,
    t.dockCount = t.epDock.stDock.type   == =  c.DockType.Frame ? 2 : 1
}
,
Object.defineProperty(p.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [4]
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
    r  ||  i.initLayout(),
    i
}
t.HalfKfcPolygon = i
}
