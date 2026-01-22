/**
 * Module: SplitBar
 * Original ID: 170
 * Exports: SplitBar
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SplitBar = void 0;
var o = i(n(0))
,
a = n(2)
,
s = n(10);
l.prototype.run = function() {

    var e = this.findTargetEdge();
    if (void 0   == =  e)
    throw new Error("invalid split no intersection!");
    var t = this.findInOutEdge(e.redge);
    if (!t.iedge  ||  !t.oedge)
    throw new Error("invalid split no intersection!");
    var n = s.ArcUtils.edgeCrossPt(t.iedge, e.tedge, t.iedge.end);
    if (!n)
    throw new Error("invalid split no intersection!");
    var r = o.default.segment(t.iedge.start, n);
    t.iedge instanceof o.default.Arc  &&  (u = t.iedge,
    c = o.default.vector(u.center, n).slope,
    r = o.default.arc(u.center, u.r.valueOf(), u.startAngle, c, u.counterClockwise));
    var i = s.ArcUtils.edgeCrossPt(e.tedge, t.oedge, t.oedge.start);
    if (!i)
    throw new Error("invalid split no intersection!");
    var a,
    l = o.default.segment(i, t.oedge.end);
    t.oedge instanceof o.default.Arc  &&  (u = t.oedge,
    a = o.default.vector(u.center, i).slope,
    l = o.default.arc(u.center, u.r.valueOf(), a, u.endAngle, u.counterClockwise));
    var h = o.default.segment(n, i);
    e.tedge instanceof o.default.Arc  &&  (u = e.tedge,
    a = o.default.vector(u.center, n).slope,
    c = o.default.vector(u.center, i).slope,
    h = o.default.arc(u.center, u.r.valueOf(), a, c, !0),
    u.contains(h.middle())  ||  (h.counterClockwise = !h.counterClockwise));
    var c = this.mulPoly.edges
    ,
    u = c.findIndex((function(e) {

        return e.start.equalTo(t.iedge.start)
    }
));
return c[u] = r,
u = c.findIndex((function(e) {

    return e.start.equalTo(t.oedge.start)
}
)),
c[u] = l,
u = c.findIndex((function(t) {

    return t.start.equalTo(e.redge.start)
}
)),
c[u] = h,
i = this.split({

    iedge: t.iedge,
    oedge: t.oedge
}, [t.iedge.end, n, i, t.oedge.start, this.hitPt]),
{

    npt: h.middle(),
    nedges: c,
    nbPoly: i
}
}
,
l.prototype.findTargetEdge = function() {

    var e,
    t = this,
    n = this.mulPoly.edges.find((function(e) {

        return e.contains(t.hitPt)
    }
));
if (void 0  ! ==   n)
if (n instanceof o.default.Segment) {

    if (e = this.barPoly.edges.find((function(e) {

        if (e instanceof o.default.Segment) {

            var t = o.default.line(e.start, e.end);
            e = o.default.line(n.start, n.end);
            if (a.Utils.isParallel(t, e)  &&  !t.contains(n.start))
            return !0
        }
    return !1
}
)))
return {

    tedge: e,
    redge: n
}
} else if (e = this.barPoly.edges.find((function(e) {

if (e instanceof o.default.Arc) {

    var t = Math.abs(e.r.valueOf() - n.r.valueOf());
    if (e.center.equalTo(n.center)  &&  o.default.Utils.GT(t, 0))
    return !0
}
return !1
}
)))
return {

    tedge: e,
    redge: n
}
}
,
l.prototype.findInOutEdge = function(e) {

    var t,
    n,
    i = this.mulPoly.edges,
    o = {
    };
try {

    for (var a = r(i), s = a.next(); !s.done; s = a.next()) {

        var l = s.value;
        l.start.equalTo(e.start)  ||  (e.contains(l.end)  &&  (o.iedge = l),
        e.contains(l.start)  &&  (o.oedge = l))
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (n = a.return)  &&  n.call(a)
} finally {

if (t)
throw t.error
}
}
return o
}
,
l.prototype.split = function(e, t) {

    var n = e.iedge instanceof o.default.Segment ? o.default.line(e.iedge.start, e.iedge.end) : e.iedge
    ,
    r = e.oedge instanceof o.default.Segment ? o.default.line(e.oedge.start, e.oedge.end) : e.oedge;
    r = (e.iedge instanceof o.default.Segment ? (e = this.mulPoly.mulShape,
    new s.SplitterLine(this.barPoly, o.default.line(e.start, e.end))) : new s.SplitterArc(this.barPoly, this.mulPoly.mulShape)).splitByPts(t, n, r);
    return this.calcMulShape(r),
    r
}
,
l.prototype.calcMulShape = function(e) {

    var t,
    n,
    r = this,
    i = this.barPoly.mulShape;
    i  &&  (t = this.mulPoly.mulShape,
    n = s.ArcUtils.edgeCrossPt(i, t, this.hitPt),
    e.forEach((function(e) {

        e.spLine = r.barPoly.spLine.clone(),
        e.epDock = r.barPoly.epDock.clone();
        var t = i.split(n)
        , o = t[0];
        t = t[1];
        e.isIntersect(o) ? (e.mulShape = o,
        e.epDock.setDock(!1, a.Dock.Mullion(r.mulPoly.polyId))) : (e.mulShape = t,
        e.epDock.setDock(!0, a.Dock.Mullion(r.mulPoly.polyId)))
    }
)))
}
,
n = l;
function l(e, t, n) {

    this.barPoly = e,
    this.mulPoly = t,
    this.hitPt = n
}
t.SplitBar = n
}
