/**
 * Module: EarFrametify
 * Original ID: 167
 * Exports: EarFrametify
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
t.EarFrametify = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(2),
c = n(1);
a = l.Frametify,
i(u, a),
u.prototype.innerPolygons = function(e) {

    var t = this.inner0Polygon(e);
    e = this.inner1Polygon(e);
    return e.polyId.pos = 0,
    this._innerPolygons = [t,
        e],
    [t,
        e]
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges
    ,
    n = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[0].start, t[0].end, t[2].start, t[2].end]))
    ,
    r = e[1];
    return this.poly.hasBase  ||  this.poly.yFlip  ||  0  <=  (t = this.poly.pullingHeight[1])  &&  (r = t),
    e = [e[0],
        r,
        e[2],
        e[3]],
    this.findInnerPoly(n, e)
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[4].start, t[4].end, t[5].end, t[0].start])),
    e = [e[4],
        e[5],
        0,
        e[3]];
    return this.findInnerPoly(t, e)
}
,
u.prototype.findInnerPoly = function(e, t) {

    return new c.WinPolygon(l.Frametify.findParallelEdges(e.edges, t, !0, e.orientation, !0))
}
,
u.prototype.barPolygons = function(e, t) {

    var n = this.poly.edges
    ,
    r = this._innerPolygons[0].edges
    ,
    i = this._innerPolygons[1].edges;
    n = [s.default.segment(n[0].start.translate(n[0].tangentInStart().multiply(e[3])), n[0].end),
        n[1],
        n[2],
        n[3],
        n[4],
        n[5],
        n[6]],
    i = [r[0],
        r[1],
        r[2],
        s.default.segment(r[3].start, i[3].end),
        i[0],
        i[1],
        i[2]];
    return t[0] = h.EdgeJointWay.Default,
    void 0   == =  t[1]  &&  (t[1] = h.EdgeJointWay.Vertical),
    this.poly.hasBase  ||  (t[2] = h.EdgeJointWay.Vertical),
    t = this.createBar(n, i, t),
    t[6].virtual = !0,
    this.poly.hasBase  ||  (t[1].virtual = !0),
    t[0].epDock.stDock = h.Dock.Frame(new h.PolyId(3, -1)),
    t[5].epDock.etDock = h.Dock.Frame(new h.PolyId(0, -1)),
    t
}
,
i = u;
function u(e) {

    var t = a.call(this, e)  ||  this;
    return t.poly = e,
    t._innerPolygons = [],
    t
}
t.EarFrametify = i
}
