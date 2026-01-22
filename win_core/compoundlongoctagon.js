/**
 * Module: CompoundLongOctagon
 * Original ID: 188
 * Exports: CompoundLongOctagon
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
t.CompoundLongOctagon = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(30),
c = n(17);
a = h.CompoundLine,
i(u, a),
u.createCompound = function(e) {

    var t = 5 * e / 3
    ,
    n = new c.RegularPoly(s.default.point(0, 0), e, 8).edges
    ,
    r = n[0].length;
    e = s.default.vector(0, t - r),
    r = s.default.vector(0, r - t),
    e = new c.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([n[0].start.translate(r), n[1].start.translate(r), n[2].start.translate(r), n[3].start.translate(e), n[4].start.translate(e), n[5].start.translate(e), n[6].start.translate(e), n[7].start.translate(r)])).edges,
    n = e[2].start.x,
    r = e[0].start.y;
    return new u([s.default.line(s.default.point(0, r), s.default.vector(1, 0)), s.default.line(s.default.point(n, -t / 3), s.default.vector(0, 1)), s.default.line(s.default.point(n, t / 3), s.default.vector(0, 1)), s.default.line(s.default.point(0, -r), s.default.vector(-1, 0)), s.default.line(s.default.point(-n, t / 3), s.default.vector(0, -1)), s.default.line(s.default.point(-n, -t / 3), s.default.vector(0, -1))], new c.WinPolygon(e))
}
,
u.prototype.clone = function() {

    var e = [];
    this.slines.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = new u(e, this.innerPoly.clone());
return t.innerEdgeIdx = this.innerEdgeIdx,
t.outerEdgeIdx = this.outerEdgeIdx,
t
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.name = h.CutLineType.compoundLongOctagon,
    e
}
,
u.deserialize = function(e) {

    var t = [];
    e.slines.forEach((function(e) {

        return t.push(l.Utils.parseLine(e))
    }
));
var n = new u(t, c.PolyParser.parse(e.polygon));
return n.innerEdgeIdx = e.innerEdgeIdx,
n
}
,
u.prototype.drag = function(e, t, n) {

    n = n.polygon.spLine.line.outerEdgeIdx,
    this.slines[n].pt = this.slines[n].pt.translate(t)
}
,
u.prototype.dragInnerEdge = function(e, t, n, r) {

    return r = a.prototype.dragInnerEdge.call(this, e, t, n, r),
    new u(r.slines, r.innerPoly)
}
,
i = u;
function u(e, t) {

    return a.call(this, e, t, h.CutLineType.compoundLongOctagon)  ||  this
}
t.CompoundLongOctagon = i
}
