/**
 * Module: HalfKfc2Frametify
 * Original ID: 208
 * Exports: HalfKfc2Frametify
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
t.HalfKfc2Frametify = void 0;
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
    n = [n[0],
        n[1],
        n[2],
        n[3],
        s.default.segment(n[4].start, n[4].end),
        s.default.segment(n[5].start.translate(n[5].tangentInStart().multiply(e[2])), n[5].end.translate(n[5].tangentInEnd().multiply(e[0]))),
        n[6]],
    r = [s.default.segment(r[0].start, i[0].end),
        i[1],
        s.default.segment(i[2].start, o[2].end),
        o[3],
        o[0],
        i[3],
        r[3]];
    return t[0] = t[6] = t[7] = h.EdgeJointWay.Default,
    t = this.createBar(n, r, t),
    t[6].virtual = !0,
    t
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[0].start, t[5].end, t[4].end, t[4].start])),
    e = [e[0],
        0,
        0,
        0],
    e = this.findInnerPoly(t, e);
    return e.edDock.docks[3] = h.Dock.None(),
    e
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[5].end, t[0].end, t[1].end, t[5].start])),
    e = [e[0],
        e[1],
        e[2],
        e[5]];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner2Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[4].start, t[4].end, t[5].start, t[2].end])),
    e = [e[4],
        0,
        e[2],
        e[3]];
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
t.HalfKfc2Frametify = i
}
