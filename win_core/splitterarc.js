/**
 * Module: SplitterArc
 * Original ID: 166
 * Exports: SplitterArc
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
t.SplitterArc = void 0;
var a,
s = o(n(0)),
l = n(10);
a = l.Splitter,
i(h, a),
h.prototype.genMullionLine = function(e, t) {

    var n = e.r.valueOf()
    ,
    r = (r = n - t) < 0 ? .1 : r;
    t = n + t;
    return [new s.default.Arc(e.center, r, e.startAngle, e.endAngle, e.counterClockwise),
        new s.default.Arc(e.center, t, e.startAngle, e.endAngle, e.counterClockwise)]
}
,
h.prototype.splitEdges = function(e, t) {

    var n = new l.PointCut(e);
    t = e.intersect(t);
    n.splitEdges(t),
    n.feedData(this.splitPoly, this.edgesOnLine)
}
,
h.prototype.sortEdges = function(e) {

    var t = new s.default.Line(e.start, e.end)
    ,
    n = t.norm.rotate90CCW();
    this.edgesOnLine.sort((function(e, r) {

        return new s.default.Vector(e.value.start, t.pt).dot(n) - new s.default.Vector(r.value.start, t.pt).dot(n)
    }
))
}
,
h.prototype.createObj = function(e, t, n) {

    return e = new s.default.Vector(n.center, e.value.start).slope,
    t = new s.default.Vector(n.center, t.value.start).slope,
    n = new s.default.Arc(n.center, n.r.valueOf(), e, t, n.counterClockwise),
    new l.ShapeElement(n)
}
,
i = h;
function h(e, t) {

    var n = a.call(this, e, t)  ||  this;
    return n.poly = e,
    n.splitLine = t,
    n
}
t.SplitterArc = i
}
