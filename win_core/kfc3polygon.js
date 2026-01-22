/**
 * Module: Kfc3Polygon
 * Original ID: 330
 * Exports: Kfc3Polygon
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
t.Kfc3Polygon = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(10),
c = n(7),
u = n(17);
a = u.WinPolygon,
i(p, a),
Object.defineProperty(p.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "leftSideHidden", {

    get: function() {

        return this.hiddenSides.some((function(e) {

            return e   == =  l.Direction.Left
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "rightSideHidden", {

    get: function() {

        return this.hiddenSides.some((function(e) {

            return e   == =  l.Direction.Right
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "boundary", {

    get: function() {

        var e = this.edges;
        return new u.WinPolygon(u.PolygonCreator.Ins.joinPointsWithSegment([e[0].end, e[1].end, e[2].end, e[4].end, e[6].end, e[8].end, e[10].end, e[11].end]))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "isSimpleClosed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
p.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = u.PolyType.kfc3,
    e.cpt = this.position.toJSON(),
    e.bid = this.bottomInnerDim,
    e.hs = this.hiddenSides,
    e
}
,
p.prototype._clone = function() {

    var e = [];
    this.edges.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = new p(this.position, e);
return t.bottomInnerDim = this.bottomInnerDim,
t.hiddenSides = this.hiddenSides,
t
}
,
p.prototype.initPoly = function() {

    for (var e = 0; e < 12; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(9, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 1], [1, 2], [2, 3], [3, 0], [4, 3], [5, 4], [6, 5], [7, 0], [8, 5], [9, 6], [10, 7], [11, 0], [12, 7], [13, 8], [14, 9], [15, 0], [16, 9], [17, 10], [18, 11], [19, 0]])
}
,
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
p.prototype.initEdges = function() {

    var e = this
    ,
    t = this.width / 5
    ,
    n = s.default.point(0 * t, 0)
    ,
    r = s.default.point(t, 0)
    ,
    i = s.default.point(2 * t, 0)
    ,
    o = s.default.point(3 * t, 0)
    ,
    a = s.default.point(4 * t, 0)
    ,
    l = s.default.point(5 * t, 0)
    ,
    h = s.default.point(0 * t, -this.height)
    ,
    c = s.default.point(t, -this.height)
    ,
    u = s.default.point(2 * t, -this.height)
    ,
    p = s.default.point(3 * t, -this.height)
    ,
    d = s.default.point(4 * t, -this.height)
    ,
    f = (t = s.default.point(5 * t, -this.height),
    [s.default.segment(t, h), s.default.segment(h, n), s.default.segment(n, r), s.default.segment(r, c), s.default.segment(r, i), s.default.segment(u, i), s.default.segment(i, o), s.default.segment(o, p), s.default.segment(o, a), s.default.segment(d, a), s.default.segment(a, l), s.default.segment(l, t)]);
    return f.forEach((function(t, n) {

        f[n] = t.translate(s.default.vector(-e.width / 2, e.height / 2))
    }
)),
f
}
,
p.prototype.frametify = function(e, t) {

    return new h.Kfc3Frametify(this).run(e, t)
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
    l,
    h,
    c,
    u,
    d,
    f = this.edges,
    g = s.default.line(f[e].start, f[e].end);
    g = s.default.line(g.pt.translate(t), g.norm);
    return 1   == =  e  ||  11   == =  e ? f = a.prototype.dragEdge.call(this, e, t, n).edges : 2   == =  e  ||  6   == =  e  ||  10   == =  e ? (r = g.intersect(s.default.line(f[1].start, f[1].end))[0],
    i = g.intersect(s.default.line(f[3].start, f[3].end))[0],
    o = g.intersect(s.default.line(f[5].start, f[5].end))[0],
    l = g.intersect(s.default.line(f[7].start, f[7].end))[0],
    h = g.intersect(s.default.line(f[9].start, f[9].end))[0],
    c = g.intersect(s.default.line(f[11].start, f[11].end))[0],
    f[1] = s.default.segment(f[1].start, r),
    f[2] = s.default.segment(r, i),
    f[3] = s.default.segment(i, f[3].end),
    f[4] = s.default.segment(i, o),
    f[5] = s.default.segment(f[5].start, o),
    f[6] = s.default.segment(o, l),
    f[7] = s.default.segment(l, f[7].end),
    f[8] = s.default.segment(l, h),
    f[9] = s.default.segment(f[9].start, h),
    f[10] = s.default.segment(h, c),
    f[11] = s.default.segment(c, f[11].end)) : 0   == =  e ? (r = g.intersect(s.default.line(f[1].start, f[1].end))[0],
    i = g.intersect(s.default.line(f[3].start, f[3].end))[0],
    o = g.intersect(s.default.line(f[5].start, f[5].end))[0],
    l = g.intersect(s.default.line(f[7].start, f[7].end))[0],
    h = g.intersect(s.default.line(f[9].start, f[9].end))[0],
    c = g.intersect(s.default.line(f[11].start, f[11].end))[0],
    f[0] = s.default.segment(c, r),
    f[1] = s.default.segment(r, f[1].end),
    f[3] = s.default.segment(f[3].start, i),
    f[5] = s.default.segment(o, f[5].end),
    f[7] = s.default.segment(f[7].start, l),
    f[9] = s.default.segment(h, f[9].end),
    f[11] = s.default.segment(f[11].start, c)) : 3   == =  e ? (u = g.intersect(s.default.line(f[0].start, f[0].end))[0],
    d = g.intersect(s.default.line(f[2].start, f[2].end))[0],
    f[3] = s.default.segment(d, u),
    f[2] = s.default.segment(f[2].start, d),
    f[4] = s.default.segment(d, f[4].end)) : 5   == =  e ? (u = g.intersect(s.default.line(f[0].start, f[0].end))[0],
    d = g.intersect(s.default.line(f[2].start, f[2].end))[0],
    f[5] = s.default.segment(u, d),
    f[4] = s.default.segment(f[4].start, d),
    f[6] = s.default.segment(d, f[6].end)) : 7   == =  e ? (u = g.intersect(s.default.line(f[0].start, f[0].end))[0],
    d = g.intersect(s.default.line(f[2].start, f[2].end))[0],
    f[7] = s.default.segment(d, u),
    f[6] = s.default.segment(f[6].start, d),
    f[8] = s.default.segment(d, f[8].end)) : 9   == =  e  &&  (u = g.intersect(s.default.line(f[0].start, f[0].end))[0],
    d = g.intersect(s.default.line(f[2].start, f[2].end))[0],
    f[9] = s.default.segment(u, d),
    f[8] = s.default.segment(f[8].start, d),
    f[10] = s.default.segment(d, f[10].end)),
    f = new p(this.position, f),
    f.bottomInnerDim = this.bottomInnerDim,
    f.hiddenSides = this.hiddenSides,
    f
}
,
p.prototype.editDim = function(e, t, n) {

    return 1   == =  e ? this.dragEdge(11, n.invert()) : this.dragEdge(e, n)
}
,
p.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.kfc_frame_settings,
        payload: new c.KfcFrameSettings(e, e.view)
    })
}
,
i = p;
function p(e, t) {

    var n = a.call(this, t)  ||  this;
    return n.position = e,
    n.width = 3500,
    n.height = 2100,
    n.bottomInnerDim = !1,
    n.hiddenSides = [],
    t  ||  n.initLayout(),
    n
}
t.Kfc3Polygon = i
}
