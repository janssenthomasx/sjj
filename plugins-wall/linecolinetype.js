/**
 * Module: LineColineType
 * Original ID: 961959
 * Exports: Util, LineColineType
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = t.LineColineType = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(286032)),
l = new THREE.Vector3(1, 0, 0),
s = new THREE.Vector3(0, 1, 0),
c = t.LineColineType = {

    Same: 0,
    Less: 1,
    More: 2,
    LessOverlap: 3,
    MoreOverlap: 4,
    Contain: 5,
    Contained: 6
};
t.Util = function() {

    function e() {

        (0, a.default)(this, e)
    }
return (0, o.default)(e, null, [{

        key: "getCenterPoint",
        value: function(e, t) {

            return {

                x: (e.x + t.x) / 2,
                y: (e.y + t.y) / 2
            }
    }
}, {

key: "getParallelLineDistance",
value: function(e, t) {

    return HSCore.Util.Math.closestDistance(e.start, t.start, t.end)
}
}, {

key: "getDistanceBetweenPoints",
value: function(e, t) {

    return Math.sqrt((e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y))
}
}, {

key: "getSegmentLength",
value: function(t) {

    return e.getDistanceBetweenPoints(t.start, t.end)
}
}, {

key: "isParallel",
value: function(e, t) {

    var n = GeLib.VectorUtils.toTHREEVector3(e.start),
    i = GeLib.VectorUtils.toTHREEVector3(e.end),
    a = GeLib.VectorUtils.toTHREEVector3(t.start),
    o = GeLib.VectorUtils.toTHREEVector3(t.end);
    return GeLib.VectorUtils.isParallel(i.clone().sub(n), o.clone().sub(a))
}
}, {

key: "isHorizontalLine",
value: function(e) {

    var t = e.start,
    n = e.end,
    i = GeLib.VectorUtils.toTHREEVector3(t),
    a = GeLib.VectorUtils.toTHREEVector3(n).clone().sub(i);
    return GeLib.VectorUtils.isParallel(a, l)
}
}, {

key: "isVerticalLine",
value: function(e) {

    var t = e.start,
    n = e.end,
    i = GeLib.VectorUtils.toTHREEVector3(t),
    a = GeLib.VectorUtils.toTHREEVector3(n).clone().sub(i);
    return GeLib.VectorUtils.isParallel(a, s)
}
}, {

key: "isPerpendicularProjectionInSegment",
value: function(e, t, n) {

    var i = HSCore.Util.Math.getPerpendicularIntersect(e.start, t.start, t.end);
    return HSCore.Util.Math.isPointInLineSegment(i, t.start, t.end, n)
}
}, {

key: "getGapFromPerpendicularLine",
value: function(e, t) {

    var n = e.start,
    i = e.end,
    a = HSCore.Util.Math.getPerpendicularIntersect(n, t.start, t.end);
    return [HSCore.Util.Math.getDistance(a, n), HSCore.Util.Math.getDistance(a, i)]
}
}, {

key: "getProjectionSegment",
value: function(e, t) {

    return {

        start: HSCore.Util.Math.getPerpendicularIntersect(e.start, t.start, t.end),
        end: HSCore.Util.Math.getPerpendicularIntersect(e.end, t.start, t.end)
    }
}
}, {

key: "isPerpendicularConnected",
value: function(e, t, n, i) {

    return !!HSCore.Util.Math.isPerpendicular(e.start, e.end, t.start, t.end, n)  &&  HSCore.Util.Math.segmentSegmentIntersection(e.start, e.end, t.start, t.end, i)
}
}, {

key: "isParalellConnected",
value: function(e, t, n) {

    return HSCore.Util.Math.isSegmentsConnected(e.start, e.end, t.start, t.end, n)
}
}, {

key: "isSegmentCrossed",
value: function(e, t, n) {

    return HSCore.Util.Math.segmentSegmentIntersection(e.start, e.end, t.start, t.end, n)
}
}, {

key: "isPolygonInPolygon",
value: function(e, t, n) {

    if (!e  ||  e.length < 3  ||  !t  ||  t.length < 3) return !1;
    for (var i = 0, a = e.length - 1; i < a; i++) {

        var o = e[i];
        if (!HSCore.Util.Math.isPointInPolygon(o, t, !0, n)) return !1
    }
return !0
}
}, {

key: "isRectangle",
value: function(e, t, n) {

    return ["start", "end"].every((function(i) {

        var a = HSCore.Util.Math.getPerpendicularIntersect(e[i], t.start, t.end);
        return HSCore.Util.Math.isSamePoint(a, t[i], n)
    }))
}
}, {

key: "isSegmentIncluded",
value: function(e, t, n) {

    var i = e.start,
    a = e.end,
    o = t.start,
    r = t.end;
    return n = n  ||  HSCore.Util.Math.defaultTolerance, !!HSCore.Util.Math.isSameLineSegment(i, a, o, r, n)  ||  !!HSCore.Util.Math.isSameLine(i, a, o, r, n)  &&  (HSCore.Util.Math.isPointInLineSegment(i, o, r, n)  &&  HSCore.Util.Math.isPointInLineSegment(a, o, r, n))
}
}, {

key: "pointLessThan",
value: function(e, t) {

    var n = e.x - t.x,
    i = e.y - t.y;
    return Math.abs(n) < Math.abs(i) ? i  <=  0 : n  <=  0
}
}, {

key: "minPoint",
value: function(t, n) {

    return e.pointLessThan(t, n) ? t : n
}
}, {

key: "maxPoint",
value: function(t, n) {

    return e.pointLessThan(t, n) ? n : t
}
}, {

key: "getColineRelationship",
value: function(t, n) {

    var i = e.minPoint(t.start, t.end),
    a = e.maxPoint(t.start, t.end),
    o = e.minPoint(n.start, n.end),
    l = e.maxPoint(n.start, n.end);
    return HSCore.Util.Math.isSameLineSegment(i, a, o, l, r.default.SamePoint) ? c.Same : e.pointLessThan(a, o) ? c.Less : e.pointLessThan(l, i) ? c.More : e.pointLessThan(i, o)  &&  e.pointLessThan(o, a) ? e.pointLessThan(a, l) ? c.LessOverlap : c.Contain : e.pointLessThan(l, a) ? c.MoreOverlap : c.Contained
}
}, {

key: "getJointLine",
value: function(t, n) {

    var i = e.minPoint(t.start, t.end),
    a = e.maxPoint(t.start, t.end),
    o = e.minPoint(n.start, n.end),
    r = e.maxPoint(n.start, n.end);
    return e.pointLessThan(a, o) ? {

        start: i,
        end: r
    } : e.pointLessThan(r, i) ? {

    start: o,
    end: a
} : {

start: e.minPoint(t.start, n.start),
end: e.maxPoint(t.end, n.end)
}
}
}, {

key: "getGapLine",
value: function(t, n) {

    var i, a = e.minPoint(t.start, t.end),
    o = e.maxPoint(t.start, t.end),
    r = e.minPoint(n.start, n.end),
    l = e.maxPoint(n.start, n.end);
    return e.pointLessThan(o, r) ? i = {

        start: o,
        end: r
    } : e.pointLessThan(l, a)  &&  (i = {

    start: l,
    end: a
}), i
}
}, {

key: "getIntersectionLine",
value: function(t, n) {

    var i, a = e.minPoint(t.start, t.end),
    o = e.maxPoint(t.start, t.end),
    r = e.minPoint(n.start, n.end),
    l = e.maxPoint(n.start, n.end);
    return e.pointLessThan(a, r)  &&  e.pointLessThan(r, o) ? i = {

        start: r,
        end: e.minPoint(o, l)
    } : e.pointLessThan(l, o)  &&  e.pointLessThan(a, l)  &&  (i = {

    start: e.maxPoint(a, r),
    end: l
}), i
}
}])
}()
}
