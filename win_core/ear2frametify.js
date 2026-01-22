/**
 * Module: Ear2Frametify
 * Original ID: 204
 * Exports: Ear2Frametify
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
t.Ear2Frametify = void 0;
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
    return n.polyId.pos = 0,
    e = this.inner2Polygon(e),
    e.polyId.pos = 1,
    this._innerPolygons = [t,
        n,
        e],
    [t,
        n,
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
    e = [s.default.segment(n[0].start.translate(n[0].tangentInStart().multiply(e[0] / 2)), n[0].end),
        n[1],
        n[2],
        n[3],
        n[4],
        n[5],
        i[1].reverse(),
        n[7]],
    n = [r[0],
        r[1],
        s.default.segment(r[2].start, i[2].end),
        i[3],
        s.default.segment(i[0].start, o[0].end),
        o[1],
        s.default.segment(r[3].start, o[3].end),
        n[7]];
    return t[0] = t[6] = t[7] = h.EdgeJointWay.Default,
    !this.poly.hasBase  &&  this.poly.isVertical  &&  (t[1] = t[2] = h.EdgeJointWay.Vertical),
    t = this.createBar(e, n, t),
    t[7].virtual = !0,
    !this.poly.hasBase  &&  this.poly.isVertical  &&  (t[1].virtual = !0),
    t
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges
    ,
    n = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[0].start, t[0].end, t[2].start, t[6].start]))
    ,
    r = e[1];
    return this.poly.hasBase  ||  0  <=  (t = this.poly.pullingHeight[1])  &&  (r = t),
    e = [e[0],
        r,
        e[2],
        e[6] / 2],
    this.findInnerPoly(n, e)
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[4].start, t[6].end, t[6].start, t[2].end])),
    e = [e[4],
        e[6] / 2,
        e[2],
        e[3]];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner2Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[6].end, t[4].end, t[5].end, t[0].start])),
    e = [e[4],
        e[5],
        0,
        e[6] / 2];
    return this.findInnerPoly(t, e)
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
t.Ear2Frametify = i
}
