/**
 * Module: PointedEarFrametify
 * Original ID: 168
 * Exports: PointedEarFrametify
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
t.PointedEarFrametify = void 0;
var a,
s = o(n(0)),
l = (o = n(58),
n(2)),
h = n(1);
a = o.Frametify,
i(c, a),
c.prototype.innerPolygons = function(e) {

    this.analyse(e[0]);
    var t = 0;
    return this.poly.hasBase  ||  (t = this.poly.pullingHeight[1] - e[0]),
    e = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([this.innerEdges[0].start, this.innerEdges[1].start.translate(s.default.vector(0, -1).multiply(t)), this.innerEdges[2].start.translate(s.default.vector(0, -1).multiply(t)), this.innerEdges[3].start])),
    t = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([this.outsidePath[0].start, this.innerEdges[4].start, this.innerEdges[4].end])),
    t.polyId.pos = 0,
    [e,
        t]
}
,
c.prototype.barPolygons = function(e, t) {

    this.poly.hasBase  ||  (t[1] = t[2] = l.EdgeJointWay.Vertical);
    var n = this.createBar(this.outsidePath.slice(0, this.outsidePath.length - 1), this.innerEdges, t);
    t = n[0].mulShape;
    return n[0].mulShape = s.default.segment(s.default.line(t.start, t.end).intersect(s.default.line(this.poly.edge(3).start, this.poly.edge(3).end))[0], t.end),
    n[0].epDock.stDock = l.Dock.Frame(n[3].polyId),
    n[4].epDock.etDock = l.Dock.Frame(n[0].polyId),
    this.poly.hasBase  ||  (n[1].virtual = !0),
    n
}
,
c.prototype.analyse = function(e) {

    var t = this.poly.orientation   == =  s.default.ORIENTATION.CW
    ,
    n = this.poly.edges.map((function(e) {

        return e = s.default.line(e.start, e.end).norm,
        t ? e.invert() : e
    }
))
,
r = this.poly.edges.map((function(t, r) {

    return t.translate(n[r].multiply(e))
}
));
this.outsidePath = this.poly.edges.map((function(e) {

    return e.clone()
}
));
var i = this.poly.edge(0);
i = r[3].intersect(s.default.line(i.start, i.end))[0];
this.outsidePath[0] = s.default.segment(i, this.outsidePath[0].end),
r[0] = this.outsidePath[0].translate(n[0].multiply(e));
for (var o = [], a = 1; a < this.outsidePath.length; a++)
o.push(r[a - 1].intersect(r[a])[0]);
var l = r[0].start;
for (a = 0; a < this.outsidePath.length; a++) {

    var h = void 0;
    if (a   == =  this.outsidePath.length - 2)
    h = r[a].intersect(this.outsidePath[0])[0];
    else {

        if (a   == =  this.outsidePath.length - 1)
        break;
        h = o[a]
    }
this.innerEdges.push(s.default.segment(l, h)),
l = o[a]
}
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
t.PointedEarFrametify = i
}
