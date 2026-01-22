/**
 * Module: ArcUtils
 * Original ID: 86
 * Exports: ArcUtils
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
t.ArcUtils = void 0;
var i = r(n(0))
,
o = n(2);
a.CreateArcFrom3Points = function(e, t, n) {

    var r = e.x * (t.y - n.y) - e.y * (t.x - n.x) + t.x * n.y - n.x * t.y
    ,
    o = (e.x * e.x + e.y * e.y) * (n.y - t.y) + (t.x * t.x + t.y * t.y) * (e.y - n.y) + (n.x * n.x + n.y * n.y) * (t.y - e.y)
    ,
    a = (e.x * e.x + e.y * e.y) * (t.x - n.x) + (t.x * t.x + t.y * t.y) * (n.x - e.x) + (n.x * n.x + n.y * n.y) * (e.x - t.x)
    ,
    s = (e.x * e.x + e.y * e.y) * (n.x * t.y - t.x * n.y) + (t.x * t.x + t.y * t.y) * (e.x * n.y - n.x * e.y) + (n.x * n.x + n.y * n.y) * (t.x * e.y - e.x * t.y);
    Math.sqrt((o * o + a * a - 4 * r * s) / (4 * r * r)),
    a = i.default.point(-o / (2 * r), -a / (2 * r)),
    r = i.default.Arc.arcSE(a, e, t, !0);
    return r.contains(n) ? r : i.default.Arc.arcSE(a, e, t, !1)
}
,
a.edgeCrossPt = function(e, t, n) {

    return e instanceof i.default.Segment  &&  t instanceof i.default.Segment ? a.segmentSegmentPt(e, t) : e instanceof i.default.Segment  &&  t instanceof i.default.Arc ? a.segmentArcPt(e, t, n) : e instanceof i.default.Arc  &&  t instanceof i.default.Segment ? a.segmentArcPt(t, e, n, !1) : e instanceof i.default.Arc  &&  t instanceof i.default.Arc ? a.arcArcPt(e, t, n) : void 0
}
,
a.segmentSegmentPt = function(e, t) {

    if (e = i.default.line(e.start, e.end),
    t = i.default.line(t.start, t.end),
    t = e.intersect(t),
    1   == =  t.length)
    return t[0]
}
,
a.segmentArcPt = function(e, t, n, r) {

    void 0   == =  r  &&  (r = !0);
    var o = i.default.arc(t.center, t.r.valueOf(), 0, 2 * Math.PI, t.counterClockwise);
    t = i.default.line(e.start, e.end).intersect(o);
    if (0  ! ==   t.length)
    return o = t[0],
    1 < t.length  &&  (e = r ? e.end : e.start,
    i.default.segment(e = n  ||  e, t[0]).length > i.default.segment(e, t[1]).length  &&  (o = t[1])),
    o
}
,
a.arcArcPt = function(e, t, n) {

    var r = i.default.arc(e.center, e.r.valueOf(), 0, 2 * Math.PI, e.counterClockwise)
    ,
    o = i.default.arc(t.center, t.r.valueOf(), 0, 2 * Math.PI, t.counterClockwise)
    ,
    a = e.center.distanceTo(t.center)[0]
    ,
    s = e.r.valueOf() + t.r.valueOf();
    return i.default.Utils.EQ_0(a - s) ? i.default.segment(e.center, t.center).intersect(r)[0] : (r = r.intersect(o),
    0  ! ==   r.length ? (o = r[0],
    1 < r.length  &&  (e = n  ||  e.end,
    i.default.segment(e, r[0]).length > i.default.segment(e, r[1]).length  &&  (o = r[1])),
    o) : void 0)
}
,
a.getArcWithSameChord = function(e, t, n) {

    var r,
    s = e.chordHeight(),
    l = i.default.segment(e.start, e.end).middle(),
    h = e.middle();
    h = i.default.vector(l, h).normalize(),
    e = n ? (r = t,
    e.end) : (r = e.start,
    t),
    t = i.default.segment(r, e).middle(),
    t = o.Utils.vecDirPt(h, s, t);
    return a.CreateArcFrom3Points(r, e, t)
}
,
n = a;
function a() {
}
t.ArcUtils = n
}
