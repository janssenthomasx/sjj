/**
 * Module: Kfc3Frametify
 * Original ID: 202
 * Exports: Kfc3Frametify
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
t.Kfc3Frametify = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(2),
c = n(1);
a = l.Frametify,
i(u, a),
u.prototype.innerPolygons = function(e) {

    var t = this.inner0Polygon(e[0])
    ,
    n = this.inner1Polygon(e[0]);
    n.polyId.pos = 0;
    var r = this.inner2Polygon(e[0]);
    r.polyId.pos = 1;
    var i = this.inner3Polygon(e[0]);
    return i.polyId.pos = 2,
    e = this.inner4Polygon(e[0]),
    e.polyId.pos = 3,
    this._innerPolygons = [t,
        n,
        r,
        i,
        e],
    [t,
        n,
        r,
        i,
        e]
}
,
u.prototype.barPolygons = function(e, t) {

    var n = e[0]
    ,
    r = this.poly.edges
    ,
    i = r[0]
    ,
    o = r[1]
    ,
    a = r[2];
    this.poly.bottomInnerDim  ||  (a = s.default.segment(a.start.translate(n, 0), a.end));
    var l = s.default.segment(r[3].start, r[3].end.translate(0, n));
    this.poly.bottomInnerDim  ||  (l = l.translate(n, 0));
    var c = r[4]
    ,
    u = s.default.segment(r[5].start.translate(0, n), r[5].end);
    this.poly.bottomInnerDim  ||  (u = u.translate(-n, 0));
    var p = r[6];
    this.poly.bottomInnerDim  ||  (p = s.default.segment(p.start.translate(-n, 0), p.end.translate(n, 0)));
    var d = s.default.segment(r[7].start, r[7].end.translate(0, n));
    this.poly.bottomInnerDim  ||  (d = d.translate(n, 0));
    var f = r[8]
    ,
    g = s.default.segment(r[9].start.translate(0, n), r[9].end);
    return this.poly.bottomInnerDim  ||  (g = g.translate(-n, 0)),
    e = r[10],
    d = [i,
        o,
        a,
        l,
        c,
        u,
        p,
        d,
        f,
        g,
        e = this.poly.bottomInnerDim ? e : s.default.segment(e.start.translate(-n, 0), e.end),
        r[11]],
    f = this._innerPolygons[0].edges,
    g = this._innerPolygons[1].edges,
    n = this._innerPolygons[2].edges,
    e = this._innerPolygons[3].edges,
    r = this._innerPolygons[4].edges,
    r = [s.default.segment(r[3].start, f[3].end),
        f[0],
        f[1],
        f[2],
        g[1],
        n[0],
        n[1],
        n[2],
        e[1],
        r[0],
        r[1],
        r[2]],
    t[4] = t[5] = t[8] = t[9] = h.EdgeJointWay.Default,
    t[0] = t[1] = t[2] = t[3] = t[6] = t[7] = t[10] = t[11] = h.EdgeJointWay.Vertical,
    t = this.createBar(d, r, t),
    t[4].virtual = !0,
    t[8].virtual = !0,
    this.poly.leftSideHidden  &&  (t[1].virtual = !0),
    this.poly.rightSideHidden  &&  (t[11].virtual = !0),
    t
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[1].start, t[1].end, t[3].start, t[3].end])),
    e = Array(4).fill(e);
    return this.poly.bottomInnerDim  ||  (e[2] = 0),
    this.poly.leftSideHidden  &&  (e[0] = 0),
    this.findInnerPoly(t, e)
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[3].end, t[3].start, t[5].end, t[5].start])),
    e = Array(4).fill(e);
    return e[1] = 0,
    this.poly.bottomInnerDim  &&  (e[0] = e[2] = 0),
    e = this.findInnerPoly(t, e),
    e.edDock.docks[1] = h.Dock.None(),
    e
}
,
u.prototype.inner2Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[5].start, t[5].end, t[7].start, t[7].end])),
    e = Array(4).fill(e);
    return this.poly.bottomInnerDim  ||  (e[0] = e[2] = 0),
    this.findInnerPoly(t, e)
}
,
u.prototype.inner3Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[7].end, t[7].start, t[9].end, t[9].start])),
    e = Array(4).fill(e);
    return e[1] = 0,
    this.poly.bottomInnerDim  &&  (e[0] = e[2] = 0),
    e = this.findInnerPoly(t, e),
    e.edDock.docks[1] = h.Dock.None(),
    e
}
,
u.prototype.inner4Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[9].start, t[9].end, t[11].start, t[11].end])),
    e = Array(4).fill(e);
    return this.poly.bottomInnerDim  ||  (e[0] = 0),
    this.poly.rightSideHidden  &&  (e[2] = 0),
    this.findInnerPoly(t, e)
}
,
u.prototype.findInnerPoly = function(e, t) {

    return new c.WinPolygon(l.Frametify.findParallelEdges(e.edges, t, !0, e.orientation, !0))
}
,
i = u;
function u(e) {

    var t = a.call(this, e)  ||  this;
    return t.poly = e,
    t._innerPolygons = [],
    t
}
t.Kfc3Frametify = i
}
