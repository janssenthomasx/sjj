/**
 * Module: DoubleEarsFrametify
 * Original ID: 117
 * Exports: DoubleEarsFrametify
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
t.DoubleEarsFrametify = void 0;
var a,
s = o(n(0)),
l = n(58),
h = n(2),
c = n(1),
u = n(11);
a = l.Frametify,
i(p, a),
p.prototype.innerPolygons = function(e) {

    this.analyse(e);
    var t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([this.outsidePath[3].start, this.innerEdges[1].start, this.innerEdges[2].start, this.innerEdges[2].end]))
    ,
    n = 0;
    return this.poly.hasBase  ||  this.poly.earPosition  ! ==   u.Direction.Up  ||  (n = this.poly.pullingHeight[4] - e[0]),
    e = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([this.innerEdges[3].start, this.innerEdges[4].start.translate(s.default.vector(0, -1).multiply(n)), this.innerEdges[5].start.translate(s.default.vector(0, -1).multiply(n)), this.innerEdges[5].end])),
    e.polyId.pos = 0,
    n = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([this.outsidePath[5].end, this.innerEdges[6].start, this.innerEdges[7].start, this.innerEdges[7].end])),
    n.polyId.pos = 1,
    [t,
        e,
        n]
}
,
p.prototype.barPolygons = function(e, t) {

    void 0   == =  t[4]  &&  (t[4] = h.EdgeJointWay.Vertical),
    void 0   == =  t[5]  &&  (t[5] = h.EdgeJointWay.Vertical);
    var n = this.createBar(this.outsidePath, this.innerEdges, t);
    t = n[3].mulShape;
    return n[3].mulShape = s.default.segment(s.default.line(t.start, t.end).intersect(s.default.line(this.poly.edge(0).start, this.poly.edge(0).end))[0], t.end),
    t = n[5].mulShape,
    n[5].mulShape = s.default.segment(t.start, s.default.line(t.start, t.end).intersect(s.default.line(this.poly.edge(0).start, this.poly.edge(0).end))[0]),
    n[2].epDock.etDock = h.Dock.Frame(n[3].polyId),
    n[3].epDock.stDock = h.Dock.Frame(n[0].polyId),
    n[5].epDock.etDock = h.Dock.Frame(n[0].polyId),
    n[6].epDock.stDock = h.Dock.Frame(n[5].polyId),
    this.poly.hasBase  ||  this.poly.earPosition  ! ==   u.Direction.Up  ||  (n[4].virtual = !0),
    n
}
,
p.prototype.analyse = function(e) {

    var t = this.poly.edges
    ,
    n = s.default.line(t[3].start, t[3].end).intersect(t[0])[0]
    ,
    r = s.default.line(t[5].start, t[5].end).intersect(t[0])[0]
    ,
    i = [s.default.segment(n, t[1].start),
        t[1].clone(),
        t[2].clone(),
        t[3].clone(),
        t[4].clone(),
        t[5].clone(),
        t[6].clone(),
        t[7].clone(),
        s.default.segment(t[0].start, r),
        s.default.segment(r, n)];
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([i[0].start, i[4].start, i[5].start, i[9].start])),
    t.edges.map((function(t) {

        return e
    }
)),
r = l.Frametify.findPoly(t, [e[3], e[4], e[5], e[0]], !0).edges,
n = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([i[1].start, i[2].start, s.default.line(i[2].start, i[2].end).intersect(r[0])[0], s.default.line(r[0].start, r[0].end).intersect(t.edge(3))[0]])),
n = l.Frametify.findPoly(n, [e[1], e[2], e[3], e[0]], !0).edges,
t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([i[7].start, i[8].start, s.default.line(r[2].start, r[2].end).intersect(t.edge(3))[0], s.default.line(i[6].start, i[6].end).intersect(r[2])[0]])),
t = l.Frametify.findPoly(t, [e[7], e[0], e[5], e[6]], !0).edges;
this.outsidePath = [s.default.segment(i[8].start, i[1].start),
    i[1].clone(),
    i[2].clone(),
    s.default.segment(s.default.line(t[1].start, n[3].end).intersect(s.default.line(i[3].start, i[3].end))[0], i[4].start),
    i[4].clone(),
    s.default.segment(i[5].start, s.default.line(t[1].start, n[3].end).intersect(s.default.line(i[5].start, i[5].end))[0]),
    i[6].clone(),
    i[7].clone()],
this.innerEdges = [s.default.segment(t[1].start, n[3].end),
    s.default.segment(n[0].start, n[1].start),
    s.default.segment(n[1].start, n[1].intersect(this.outsidePath[3])[0]),
    s.default.segment(r[0].start, r[1].start),
    s.default.segment(r[1].start, r[2].start),
    s.default.segment(r[2].start, r[3].start),
    s.default.segment(t[3].intersect(this.outsidePath[5])[0], t[0].start),
    s.default.segment(t[0].start, t[1].start)]
}
,
i = p;
function p(e) {

    var t = a.call(this, e)  ||  this;
    return t.poly = e,
    t.innerEdges = [],
    t.outsidePath = [],
    t
}
t.DoubleEarsFrametify = i
}
