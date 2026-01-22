/**
 * Module: Kfc4Frametify
 * Original ID: 206
 * Exports: Kfc4Frametify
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
t.Kfc4Frametify = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(2),
c = n(1);
a = l.Frametify,
i(u, a),
u.prototype.innerPolygons = function(e) {

    var t = this.inner0Polygon(e)
    ,
    n = this.inner1Polygon(e);
    n.polyId.pos = 0;
    var r = this.inner2Polygon(e);
    return r.polyId.pos = 1,
    e = this.inner3Polygon(e),
    e.polyId.pos = 2,
    this._innerPolygons = [t,
        n,
        r,
        e],
    [t,
        n,
        r,
        e]
}
,
u.prototype.barPolygons = function(e, t) {

    var n = this.poly.edges
    ,
    r = this._innerPolygons[0].edges
    ,
    i = this._innerPolygons[1].edges
    ,
    o = this._innerPolygons[2].edges;
    e = [n[0],
        n[1],
        n[2],
        n[3],
        n[4],
        n[5],
        n[6],
        s.default.segment(n[7].start.translate(n[7].tangentInStart().multiply(e[4])), n[7].end.translate(n[7].tangentInEnd().multiply(e[2])))],
    i = [r[0],
        r[1],
        s.default.segment(r[2].start, i[2].end),
        i[3],
        s.default.segment(i[0].start, o[0].end),
        o[1],
        o[2],
        i[1]];
    return t[0] = t[7] = t[8] = h.EdgeJointWay.Default,
    this.createBar(e, i, t)
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[0].start, t[0].end, t[2].start, t[7].end])),
    e = [e[0],
        e[1],
        e[2],
        0];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[4].start, t[7].start, t[7].end, t[2].end])),
    e = [e[4],
        e[7],
        e[2],
        e[3]];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner2Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[7].start, t[4].end, t[6].start, t[6].end])),
    e = [e[4],
        e[5],
        e[6],
        0];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner3Polygon = function(e) {

    var t = this.poly.edges
    ,
    n = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[6].end, t[6].start, t[0].end, t[0].start]));
    t = Array(4).fill(0);
    return this.findInnerPoly(n, t)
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
t.Kfc4Frametify = i
}
