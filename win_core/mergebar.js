/**
 * Module: MergeBar
 * Original ID: 172
 * Exports: MergeBar
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MergeBar = void 0;
var i = r(n(0))
,
o = n(10);
a.prototype.run = function() {

    var e = this.findSplitEdge(this.poly1)
    ,
    t = this.findSplitEdge(this.poly2);
    if (!e  ||  !t)
    throw new Error("split edge not found!");
    var n = []
    ,
    r = [];
    this.poly1.edges.forEach((function(e) {

        return n.push(new o.ShapeElement(e))
    }
)),
this.poly2.edges.forEach((function(e) {

    return r.push(new o.ShapeElement(e))
}
)),
o.Splitter.doubleLinked(n),
o.Splitter.doubleLinked(r);
var i = n.find((function(t) {

    return t.value.end.equalTo(e.start)
}
))
,
a = r.find((function(e) {

    return e.value.start.equalTo(t.end)
}
));
return this.linkEdges(i, a),
i = r.find((function(e) {

    return e.value.end.equalTo(t.start)
}
)),
a = n.find((function(t) {

    return t.value.start.equalTo(e.end)
}
)),
a = this.linkEdges(i, a),
a = o.Splitter.findPoly(a),
a.spLine = this.poly1.spLine.clone(),
a.mulShape = this.mergeMulShape(a, this.poly1.mulShape, this.poly2.mulShape),
a
}
,
a.prototype.mergeMulShape = function(e, t, n) {

    function r(t) {

        t ? (e.epDock.setDock(!0, o.poly1.epDock.stDock),
        e.epDock.setDock(!1, o.poly2.epDock.etDock)) : (e.epDock.setDock(!0, o.poly2.epDock.stDock),
        e.epDock.setDock(!1, o.poly1.epDock.etDock))
    }
var o = this;
return t instanceof i.default.Segment ? t.end.equalTo(n.start) ? (r(!0),
i.default.segment(t.start, n.end)) : (r(!1),
i.default.segment(n.start, t.end)) : t.end.equalTo(n.start) ? (r(!0),
i.default.Arc.arcSE(t.center, t.start, n.end, t.counterClockwise)) : (r(!1),
i.default.Arc.arcSE(t.center, n.start, t.end, t.counterClockwise))
}
,
a.prototype.linkEdges = function(e, t) {

    if (!e  ||  !t)
    throw new Error("link edge not found!");
    var n,
    r = e.prev,
    a = t.next;
    return e.prev = void 0,
    t.next = void 0,
    n = e.value instanceof i.default.Segment ? new o.ShapeElement(i.default.segment(e.value.start, t.value.end)) : (n = e.value,
    t = i.default.vector(n.center, t.value.end).slope,
    new o.ShapeElement(i.default.arc(n.center, n.r.valueOf(), n.startAngle, t, n.counterClockwise))),
    (r.next = n).prev = r,
    (n.next = a).prev = n
}
,
a.prototype.findSplitEdge = function(e) {

    var t = this;
    return e.edges.find((function(e) {

        if (e.start.equalTo(t.medge.start)  ||  e.start.equalTo(t.medge.end)  ||  e.end.equalTo(t.medge.start)  ||  e.end.equalTo(t.medge.end)) {

            if (e instanceof i.default.Segment) {

                var n = i.default.line(e.start, e.end);
                return !(n.contains(t.medge.start)  &&  n.contains(t.medge.end))
            }
        return e = i.default.arc(e.center, e.r.valueOf(), 0, 2 * Math.PI, e.counterClockwise),
        !(e.contains(t.medge.start)  &&  e.contains(t.medge.end))
    }
return !1
}
))
}
,
n = a;
function a(e, t, n) {

    this.poly1 = e,
    this.poly2 = t,
    this.medge = n
}
t.MergeBar = n
}
