/**
 * Module: DoubleEarsPolygon
 * Original ID: 305
 * Exports: DoubleEarsPolygon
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
t.DoubleEarsPolygon = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(8),
c = n(87),
u = n(10),
p = n(17),
d = n(7),
f = n(2);
a = p.WinPolygon,
i(g, a),
Object.defineProperty(g.prototype, "smBoxSize", {

    get: function() {

        return this.size / 3 * 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "boundary", {

    get: function() {

        var e = this.edges;
        return new p.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([e[0].end, e[1].end, e[2].end, e[3].end, e[4].end, e[6].start, e[6].end, e[7].end]))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "isSimpleClosed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
g.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = p.PolyType.doubleEars,
    e.cpt = this.position.toJSON(),
    e.ep = this.earPosition,
    e.hb = this.hasBase,
    e.ph = this.pullingHeight,
    e
}
,
g.prototype._clone = function() {

    var e = [];
    return this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
)),
new g(this.position, this.earPosition, e)
}
,
g.prototype.initPoly = function() {

    for (var e = 0; e < 8; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(3, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(6, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 3], [4, 3], [5, 4], [6, 5], [7, 0], [8, 5], [9, 6], [10, 7], [11, 0]])
}
,
g.prototype.initLayout = function() {

    var e,
    t = this;
    switch (this.clear(),
    this.earPosition) {

        case l.Direction.Left:
        e = this.initHorizontalEdges(!1);
        break;
        case l.Direction.Right:
        e = this.initHorizontalEdges(!0);
        break;
        case l.Direction.Up:
        e = this.initVerticalEdges(!1);
        break;
        default:
        e = this.initVerticalEdges(!0)
    }
e.forEach((function(e) {

    return t.add(e)
}
)),
this.pullingHeight = Array(e.length).fill(0),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
g.prototype.initHorizontalEdges = function(e) {

    var t,
    n = this.size - this.smBoxSize;
    return 1  ==  ((e = void 0   == =  e  ||  e) ? 1 : -1) ? ((t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 3 * -this.smBoxSize), s.default.vector(-this.smBoxSize, 0), s.default.vector(0, this.smBoxSize), s.default.vector(-n, 0), s.default.vector(0, this.smBoxSize), s.default.vector(n, 0), s.default.vector(0, this.smBoxSize), s.default.vector(this.smBoxSize, 0)], s.default.point(0, 2 * this.smBoxSize), !1).edges)[3] = s.default.segment(s.default.point(), s.default.point(-this.size, 0)),
    t[5] = s.default.segment(s.default.point(-this.size, this.smBoxSize), s.default.point(0, this.smBoxSize))) : ((t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 3 * this.smBoxSize), s.default.vector(this.smBoxSize, 0), s.default.vector(0, -this.smBoxSize), s.default.vector(n, 0), s.default.vector(0, -this.smBoxSize), s.default.vector(-n, 0), s.default.vector(0, -this.smBoxSize), s.default.vector(-this.smBoxSize, 0)], s.default.point(0, 2 * -this.smBoxSize), !1).edges)[3] = s.default.segment(s.default.point(), s.default.point(this.size, 0)),
    t[5] = s.default.segment(s.default.point(this.size, -this.smBoxSize), s.default.point(0, -this.smBoxSize))),
    t
}
,
g.prototype.initVerticalEdges = function(e) {

    var t,
    n = this.size - this.smBoxSize;
    return 1  ==  ((e = void 0   == =  e  ||  e) ? 1 : -1) ? ((t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(3 * this.smBoxSize, 0), s.default.vector(0, -this.smBoxSize), s.default.vector(-this.smBoxSize, 0), s.default.vector(0, -n), s.default.vector(-this.smBoxSize, 0), s.default.vector(0, n), s.default.vector(-this.smBoxSize, 0), s.default.vector(0, this.smBoxSize)], s.default.point(2 * -this.smBoxSize, 0), !1).edges)[3] = s.default.segment(s.default.point(), s.default.point(0, -this.size)),
    t[5] = s.default.segment(s.default.point(-this.smBoxSize, -this.size), s.default.point(-this.smBoxSize, 0))) : ((t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(3 * -this.smBoxSize, 0), s.default.vector(0, this.smBoxSize), s.default.vector(this.smBoxSize, 0), s.default.vector(0, n), s.default.vector(this.smBoxSize, 0), s.default.vector(0, -n), s.default.vector(this.smBoxSize, 0), s.default.vector(0, -this.smBoxSize)], s.default.point(2 * this.smBoxSize, 0), !1).edges)[3] = s.default.segment(s.default.point(), s.default.point(0, this.size)),
    t[5] = s.default.segment(s.default.point(this.smBoxSize, this.size), s.default.point(this.smBoxSize, 0))),
    t
}
,
g.prototype.frametify = function(e, t) {

    return new u.DoubleEarsFrametify(this).run(e, t)
}
,
g.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
g.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r,
    i,
    o,
    l,
    h,
    c = this.edges,
    u = s.default.line(c[e].start, c[e].end);
    u = s.default.line(u.pt.translate(t), u.norm);
    return 1   == =  e  ||  4   == =  e  ||  7   == =  e ? c = a.prototype.dragEdge.call(this, e, t, n).edges : 0   == =  e ? (r = s.default.line(c[1].start, c[1].end).intersect(u)[0],
    t = s.default.line(c[3].start, c[3].end).intersect(u)[0],
    i = s.default.line(c[7].start, c[7].end).intersect(u)[0],
    n = s.default.line(c[5].start, c[5].end).intersect(u)[0],
    c[0] = s.default.segment(i, r),
    c[1] = s.default.segment(r, c[1].end),
    c[3] = s.default.segment(t, c[3].end),
    c[5] = s.default.segment(c[5].start, n),
    c[7] = s.default.segment(c[7].start, i)) : 2   == =  e ? (r = s.default.line(c[1].start, c[1].end).intersect(u)[0],
    i = s.default.line(c[3].start, c[3].end).intersect(u)[0],
    c[1] = s.default.segment(c[1].start, r),
    c[2] = s.default.segment(r, i)) : 6   == =  e ? (r = s.default.line(c[5].start, c[5].end).intersect(u)[0],
    i = s.default.line(c[7].start, c[7].end).intersect(u)[0],
    c[6] = s.default.segment(r, i),
    c[7] = s.default.segment(i, c[7].end)) : 3   == =  e ? (o = s.default.line(c[0].start, c[0].end).intersect(u)[0],
    l = s.default.line(c[2].start, c[2].end).intersect(u)[0],
    h = s.default.line(c[4].start, c[4].end).intersect(u)[0],
    c[2] = s.default.segment(c[2].start, l),
    c[3] = s.default.segment(o, h),
    c[4] = s.default.segment(h, c[4].end)) : 5   == =  e  &&  (o = s.default.line(c[0].start, c[0].end).intersect(u)[0],
    l = s.default.line(c[6].start, c[6].end).intersect(u)[0],
    h = s.default.line(c[4].start, c[4].end).intersect(u)[0],
    c[4] = s.default.segment(c[4].start, h),
    c[5] = s.default.segment(h, o),
    c[6] = s.default.segment(l, c[6].end)),
    c = new g(this.position, this.earPosition, c),
    c.hasBase = this.hasBase,
    c.pullingHeight = this.pullingHeight,
    c
}
,
g.prototype.dragArc = function(e, t) {

    return this.dragEdge(e, t)
}
,
g.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t)
}
,
g.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[2] = {

        idx: 2,
        dimShow: !0
    },
e[3] = {

    idx: 3,
    dimShow: !0,
    mulHide: !0
},
e[4] = {

    idx: 4,
    dimShow: !0
},
e[5] = {

    idx: 5,
    dimShow: !1,
    mulHide: !0
},
e[6] = {

    idx: 6,
    dimShow: !0
},
e[7] = {

    idx: 7,
    dimShow: !0
},
e
}
,
g.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: d.EventType.double_ears_frame_settings,
        payload: new d.DoubleEarsFrameSettings(e, e.view)
    })
}
,
g.prototype.fixFrameCCBars = function(e) {

    var t = e[3];
    this.toMulCCBar(t),
    t.connectCount = e[3].epDock.etDock.type   == =  f.DockType.None  &&  e[4].epDock.stDock.type   == =  f.DockType.None ? 2 : 3,
    t.dockCount = e[3].epDock.etDock.type   == =  f.DockType.Frame ? 2 : 1,
    t = e[5],
    this.toMulCCBar(t),
    t.connectCount = e[4].epDock.etDock.type   == =  f.DockType.None  &&  e[5].epDock.stDock.type   == =  f.DockType.None ? 2 : 3,
    t.dockCount = e[5].epDock.stDock.type   == =  f.DockType.Frame ? 2 : 1
}
,
Object.defineProperty(g.prototype, "asMulEdgeIndexes", {

    get: function() {

        return [3, 5]
    },
enumerable: !1,
configurable: !0
}),
g.prototype.updatePullingHeightLabel = function(e) {

    var t = this.pullingHeight[4];
    !this.hasBase  &&  t  &&  (e.text = h.DrawParams.Ins.lang("pulling_height") + t.toString(),
    e.position = this.edge(4).middle(),
    e.position = e.position.translate(s.default.vector(0, .75 * e.fontSize / 2 - t))),
    e.hidden = !t,
    e.updatePoly()
}
,
g.prototype.pullingHeightMigration = function(e, t) {

    var n,
    r,
    i = this.pullingHeight[4];
    !this.hasBase  &&  i  &&  (r = this.edges,
    n = new p.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([r[3].start, r[3].end, r[5].start, r[5].end])),
    (r = e.splitter.subs.filter((function(e) {

        return !e.IsMullion  &&  n.contains(e.box.center)
    }
)).sort((function(e, t) {

    return e.polygon.box.ymax - t.polygon.box.ymax
}
)).pop())  &&  (e.splitter.setPullingHeight(r.polyId, i),
t.setVirtual(new f.PolyId(4, -1), !0),
this.pullingHeight[4] = 0,
this.hasBase = !0))
}
,
i = g;
function g(e, t, n) {

    void 0   == =  t  &&  (t = l.Direction.Up);
    var r = a.call(this, n)  ||  this;
    return r.position = e,
    r.earPosition = t,
    r.size = 2100,
    r.hasBase = !0,
    r.pullingHeight = [],
    n  ||  r.initLayout(),
    r
}
t.DoubleEarsPolygon = i
}
