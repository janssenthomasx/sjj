/**
 * Module: SplitterSegment
 * Original ID: 165
 * Exports: SplitterSegment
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
t.SplitterSegment = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(10);
a = h.Splitter,
i(c, a),
c.prototype.genMullionLine = function(e, t) {

    var n = s.default.line(e.start, e.end).norm;
    return [e.translate(n.multiply(t)),
        e.translate(n.multiply(-t))]
}
,
c.prototype.splitEdges = function(e, t) {

    var n = new h.PointCut(e);
    t = e.intersect(t),
    t = l.Utils.distinct(t);
    n.splitEdges(t),
    n.feedData(this.splitPoly, this.edgesOnLine)
}
,
c.prototype.sortEdges = function(e) {

    var t = s.default.line(e.start, e.end).norm.rotate90CCW();
    this.edgesOnLine.sort((function(n, r) {

        return new s.default.Vector(n.value.start, e.middle()).dot(t) - new s.default.Vector(r.value.start, e.middle()).dot(t)
    }
))
}
,
c.prototype.createObj = function(e, t, n) {

    return new h.ShapeElement(new s.default.Segment(e.value.start, t.value.start))
}
,
i = c;
function c(e, t) {

    var n = a.call(this, e, t)  ||  this;
    return n.poly = e,
    n.splitLine = t,
    n
}
t.SplitterSegment = i
}
