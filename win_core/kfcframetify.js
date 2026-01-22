/**
 * Module: KfcFrametify
 * Original ID: 118
 * Exports: KfcFrametify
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
t.KfcFrametify = void 0;
var a,
s = o(n(0)),
l = n(58),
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
    return this.poly.bottomInnerDim  ||  (n[2] = s.default.segment(n[2].start, n[2].end.translate(n[2].tangentInStart().multiply(e[3]))),
    n[3] = n[3].translate(n[2].tangentInStart().multiply(e[3])),
    n[4] = s.default.segment(n[4].start.translate(n[4].tangentInStart().multiply(e[3])), n[4].end.translate(n[4].tangentInEnd().multiply(e[5]))),
    n[5] = n[5].translate(n[6].tangentInEnd().multiply(e[5])),
    n[6] = s.default.segment(n[6].start.translate(n[6].tangentInEnd().multiply(e[5])), n[6].end)),
    n = [n[0],
        n[1],
        n[2],
        s.default.segment(n[3].start, n[3].end.translate(n[3].tangentInEnd().multiply(e[0]))),
        n[4],
        s.default.segment(n[5].start.translate(n[5].tangentInStart().multiply(e[0])), n[5].end),
        n[6],
        n[7]],
    o = [s.default.segment(o[3].start, r[3].end),
        r[0],
        r[1],
        r[2],
        i[1],
        o[0],
        o[1],
        o[2]],
    t[4] = t[5] = h.EdgeJointWay.Default,
    t = this.createBar(n, o, t),
    t[4].virtual = !0,
    t
}
,
u.prototype.inner0Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[1].start, t[1].end, t[3].start, t[3].end])),
    e = [e[1],
        e[2],
        this.poly.bottomInnerDim ? e[3] : 0,
        e[0]];
    return this.findInnerPoly(t, e)
}
,
u.prototype.inner1Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[3].end, t[3].start, t[5].end, t[5].start])),
    e = [this.poly.bottomInnerDim ? 0 : e[3],
        this.poly.pullingHeight,
        this.poly.bottomInnerDim ? 0 : e[5],
        e[0]],
    e = this.findInnerPoly(t, e);
    return e.edDock.docks[1] = h.Dock.None(),
    e
}
,
u.prototype.inner2Polygon = function(e) {

    var t = this.poly.edges;
    t = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([t[5].start, t[5].end, t[7].start, t[7].end])),
    e = [this.poly.bottomInnerDim ? e[5] : 0,
        e[6],
        e[7],
        e[0]];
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
t.KfcFrametify = i
}
