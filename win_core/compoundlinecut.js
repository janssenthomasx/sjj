/**
 * Module: CompoundLineCut
 * Original ID: 184
 * Exports: CompoundLineCut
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
t.CompoundLineCut = void 0;
var i = r(n(0))
,
o = n(10);
a.prototype.split = function(e) {

    var t = this
    ,
    n = this.polygon
    ,
    r = this.sline.innerCrossPts(this.polygon, .5 * e)
    ,
    a = [];
    if (r.forEach((function(e) {

        return a.push(e.poly)
    }
)),
this.ptCutor.splitEdges(a),
r.length  ! ==   this.ptCutor.crossCount)
throw new Error("intersection points not found properly!");
for (var s = this.sline.outter(.5 * e), l = [], h = this, c = 0; c < r.length; c++)
!function(e) {

    var a = h.linkEdges(e, r, n.orientation);
    new o.SplitterLine(a.poly, h.sline.line(a.idx)).splitFinal(s[a.idx]).forEach((function(e) {

        e.IsMullion ? (e.spLine.line = t.sline.clone(),
        e.spLine.line.outerEdgeIdx = a.idx) : t.sline.locatePoly(e);
        var n = e.edges
        , r = n[0].distanceTo(n[1])[0];
        2   == =  n.length  &&  i.default.Utils.EQ_0(r)  ||  l.push(e)
    }
))
}(c);
return this.sline.frametifyInner(e).forEach((function(e) {

    return l.push(e)
}
)),
l
}
,
a.prototype.linkEdges = function(e, t, n) {

    var r = this.ptCutor.cloneElement()
    ,
    i = r[(e + 1) % r.length]
    ,
    a = r[e];
    r = t.findIndex((function(e) {

        return e.poly.equalTo(i.value.start)
    }
)),
e = this.sline.createLink(t[r].line, i.value.start, a.value.start, n),
r = r;
return n   == =  this.sline.orien  &&  (r = t.findIndex((function(e) {

    return e.poly.equalTo(a.value.start)
}
))),
i.prev.next = e[0],
e[0].prev = i.prev,
i.prev = void 0,
(e[e.length - 1].next = a).prev.next = void 0,
a.prev = e[e.length - 1],
{

    poly: o.Splitter.findPoly(a),
    idx: r
}
}
,
n = a;
function a(e, t) {

    this.polygon = e,
    this.sline = t,
    this.ptCutor = new o.PointCut(e)
}
t.CompoundLineCut = n
}
