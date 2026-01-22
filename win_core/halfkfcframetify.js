/**
 * Module: HalfKfcFrametify
 * Original ID: 205
 * Exports: HalfKfcFrametify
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
t.HalfKfcFrametify = void 0;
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
u.prototype.barPolygons = function(e, t) {

    var n = this.poly.edges
    ,
    r = this._innerPolygons[0].edges
    ,
    i = this._innerPolygons[1].edges;
    n = [n[0],
        n[1],
        n[2],
        n[3],
        s.default.segment(n[4].start, n[4].end.translate(n[4].tangentInEnd().multiply(e[1]))),
        n[5]],
    r = [r[0],
        s.default.segment(r[1].start, i[1].end),
        i[2],
        i[3],
        i[0],
        r[3]];
    return t[0] = t[5] = h.EdgeJointWay.Default,
    t = this.createBar(n, r, t),
    t[5].virtual = !0,
    t
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[0].start, t[0].end, t[4].end, t[4].start])),
    e = [e[0],
        e[1],
        0,
        0],
    e = this.findInnerPoly(t, e);
    return e.edDock.docks[3] = h.Dock.None(),
    e
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[4].start, t[4].end, t[2].start, t[2].end])),
    e = [e[4],
        e[1],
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
t.HalfKfcFrametify = i
}
