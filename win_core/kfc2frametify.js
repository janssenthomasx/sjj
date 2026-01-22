/**
 * Module: Kfc2Frametify
 * Original ID: 201
 * Exports: Kfc2Frametify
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
t.Kfc2Frametify = void 0;
var a,
s = o(n(0)),
l = (o = n(117),
n(2)),
h = n(1);
a = o.DoubleEarsFrametify,
i(c, a),
c.prototype.innerPolygons = function(e) {

    this.analyse(e);
    var t = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([this.outsidePath[3].start, this.innerEdges[1].start, this.innerEdges[2].start, this.innerEdges[2].end]))
    ,
    n = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([this.innerEdges[3].start, this.innerEdges[4].start.translate(s.default.vector(0, -1).multiply(this.poly.pullingHeight[4] - e[0])), this.innerEdges[5].start.translate(s.default.vector(0, -1).multiply(this.poly.pullingHeight[4] - e[0])), this.innerEdges[5].end]));
    return n.edDock.docks[1] = l.Dock.None(),
    n.polyId.pos = 0,
    e = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([this.outsidePath[5].end, this.innerEdges[6].start, this.innerEdges[7].start, this.innerEdges[7].end])),
    e.polyId.pos = 1,
    [t,
        n,
        e]
}
,
c.prototype.barPolygons = function(e, t) {

    t[3] = t[6] = l.EdgeJointWay.Default,
    t[4] = t[5] = l.EdgeJointWay.Vertical;
    var n = this.createBar(this.outsidePath, this.innerEdges, t);
    return n[4].virtual = !0,
    t = n[3].mulShape,
    n[3].mulShape = s.default.segment(s.default.line(t.start, t.end).intersect(s.default.line(this.poly.edge(0).start, this.poly.edge(0).end))[0], t.end),
    t = n[5].mulShape,
    n[5].mulShape = s.default.segment(t.start, s.default.line(t.start, t.end).intersect(s.default.line(this.poly.edge(0).start, this.poly.edge(0).end))[0]),
    n
}
,
i = c;
function c(e) {

    var t = a.call(this, e)  ||  this;
    return t.poly = e,
    t.innerEdges = [],
    t.outsidePath = [],
    t
}
t.Kfc2Frametify = i
}
