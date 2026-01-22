/**
 * Module: HalfCircleFrametify
 * Original ID: 203
 * Exports: HalfCircleFrametify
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
t.HalfCircleFrametify = void 0;
var a,
s = o(n(0)),
l = (o = n(58),
n(1)),
h = n(2);
a = o.Frametify,
i(c, a),
c.prototype.innerPolygons = function(e) {

    if (!this.poly.bottomHidden)
    return [this.poly.parallelPoly(e, !0)];
    var t = this.poly.arcEdge;
    e = s.default.circle(t.center, t.r.valueOf() - e[0]).intersect(this.poly.bottomEdge),
    t = s.default.Arc.arcSE(t.center, e[0], e[1], !0),
    e = s.default.segment(t.end, t.start),
    t = new l.WinPolygon([e, t]);
    return t.edDock.docks = [h.Dock.None(),
        h.Dock.Frame(new h.PolyId(1))],
    [t]
}
,
c.prototype.barPolygons = function(e, t) {

    return this.poly.bottomHidden  &&  (t[0] = t[1] = h.EdgeJointWay.Vertical),
    t = this.createBar(this.poly.edges, this.poly.parallelPoly(e[0], !0).edges, t),
    this.poly.bottomHidden  &&  (t[0].virtual = !0),
    t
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
t.HalfCircleFrametify = i
}
