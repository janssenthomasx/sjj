/**
 * Module: DiffToolUtil
 * Original ID: 2632
 * Exports: DiffToolUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffToolUtil = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(635589),
s = n(815362);
t.DiffToolUtil = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "propertyEqual",
        value: function(e, t) {

            return this.isSameContent(e, t)  &&  l.HSCore.Util.Math.nearlyEquals(e.x, t.x)  &&  l.HSCore.Util.Math.nearlyEquals(e.y, t.y)  &&  l.HSCore.Util.Math.nearlyEquals(e.z, t.z)  &&  l.HSCore.Util.Math.nearlyEquals(e.XSize, t.XSize)  &&  l.HSCore.Util.Math.nearlyEquals(e.YSize, t.YSize)  &&  l.HSCore.Util.Math.nearlyEquals(e.ZSize, t.ZSize)  &&  l.HSCore.Util.Math.nearlyEquals(e.XRotation, t.XRotation)  &&  l.HSCore.Util.Math.nearlyEquals(e.YRotation, t.YRotation)  &&  l.HSCore.Util.Math.nearlyEquals(e.ZRotation, t.ZRotation)
        }
}, {

key: "isSameContent",
value: function(e, t) {

    return e instanceof l.HSCore.Model.CustomizedModel  &&  t instanceof l.HSCore.Model.CustomizedModel ? e.contentType.isSame(t.contentType) : e.seekId   == =  t.seekId
}
}, {

key: "calcParametricOpeningFromTo",
value: function(e, t, n) {

    for (var a = 100, o = -100, i = !1, r = n.length, c = 0; c < r; c++) {

        var d = n[c],
        u = n[(c + 1) % r];
        if (l.HSCore.Util.Math.isParallel(e, t, d, u, .001)) {

            i = !0;
            var p = l.HSCore.Util.Math.getLerpNumber(e, t, d),
            g = l.HSCore.Util.Math.getLerpNumber(e, t, u);
            a = Math.min(a, p), o = Math.max(o, p), a = Math.min(a, g), o = Math.max(o, g)
        }
}
if (!i) return [];
a = Math.max(a, 0), o = Math.min(o, 1);
var f = l.HSCore.Util.Math.getLerpPoint(e, t, a),
h = l.HSCore.Util.Math.getLerpPoint(e, t, o);
return [new s.Vector2(f.x, f.y), new s.Vector2(h.x, h.y)]
}
}, {

key: "getOverlappedParameters",
value: function(e, t, n, a) {

    var o, i, r = l.HSCore.Util.Math.getLerpNumber(e, t, n),
    s = l.HSCore.Util.Math.getLerpNumber(e, t, a),
    c = !1;
    return r < 0 ? (o = 0, s > 0  &&  (i = Math.min(s, 1), c = !0)) : r < 1 ? (o = Math.min(r, s), o = Math.max(o, 0), i = Math.max(r, s), i = Math.min(i, 1), c = !0) : (i = 1, s < 1  &&  (o = Math.max(s, 0), c = !0)), c  &&  !l.HSCore.Util.Math.nearlyEquals(o, i) ? [o, i] : []
}
}, {

key: "computeOutline",
value: function(e, t, n, a) {

    var o = new s.Vector2(-t / 2, n / 2),
    i = new s.Vector2(t / 2, n / 2);
    o.vecRotate(a), i.vecRotate(a), o.add(e), i.add(e);
    var r = [];
    return r.push(i), r.push(o), r.push(new s.Vector2(2 * e.x - i.x, 2 * e.y - i.y)), r.push(new s.Vector2(2 * e.x - o.x, 2 * e.y - o.y)), r
}
}, {

key: "getContentBound",
value: function(e, t) {

    var n;
    if (t) {

        var a = e.getHost();
        n = a  &&  a instanceof l.HSCore.Model.Wall ? a.width : HSApp.App.getApp().floorplan.globalWallWidth
    }
var o = HSApp.Util.Content.getContentPosSize(e);
return {

    center: new s.Vector2(o.x, o.y),
    width: o.XSize,
    height: n  ||  o.YSize,
    rotation: e.rotation
}
}
}, {

key: "getContentParentWallWidth",
value: function(t) {

    return l.HSCore.Util.Content.isWallNiche(t) ? t.YSize : e.getWallWidth(t.getHost())
}
}, {

key: "getWallWidth",
value: function(e) {

    return e  &&  e instanceof l.HSCore.Model.Wall ? e.width : HSApp.App.getApp().floorplan.globalWallWidth
}
}, {

key: "isCornerBayWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf("bay window")  &&  e.relatedWalls.length > 1
}
}, {

key: "isBayWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf("bay window")  &&  1   == =  e.relatedWalls.length
}
}, {

key: "isCornerWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf("corner window")
}
}, {

key: "isFloorBaseWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf("floor-based window")
}
}, {

key: "isOrdinaryWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf("ordinary window")
}
}, {

key: "calcLocalToParentMatrix2d",
value: function(e) {

    var t = e.x,
    n = e.y,
    a = e.ZRotation,
    o = new s.Matrix3;
    return o.applyRotate(s.Vector2.O(), -a * Math.PI / 180), o.applyTranslate({

        x: t,
        y: n
    }), o
}
}, {

key: "isNewDiffToolWindow",
value: function(e) {

    return e instanceof l.HSCore.Model.Opening  ||  e instanceof l.HSCore.Model.ParametricOpening
}
}, {

key: "isNewDiffToolContent",
value: function(e) {

    return e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Beam)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Column)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.FloorDrain)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RoomHeater)  ||  e instanceof l.HSCore.Model.Obstacle
}
}, {

key: "isPointInRoom",
value: function(e, t) {

    var n = t.worldRawPath2d,
    a = [];
    a.push(new s.Loop(n.outer)), n.holes.forEach((function(e) {

        return a.push(new s.Loop(e))
    }));
var o = new s.Polygon(a);
return s.MathAlg.PositionJudge.ptToPolygon(new s.Vector2(e), o)  ! ==   s.MathAlg.PtLoopPositonType.OUT
}
}, {

key: "isContentsOnSameRoomOutline",
value: function(e, t) {

    if (0   == =  e.length) return !1;
    var n = t.worldRawPath2d,
    a = n.outer,
    i = n.holes,
    r = a;
    i.forEach((function(e) {

        return r.push.apply(r, (0, o.default)(e))
    }));
var l = function(e) {

    e.bound.isValid();
    for (var t = e.outline, n = 0; n < t.length; n++) {

        var a = (n + 1) % t.length,
        o = c(new s.Line2d(t[n], t[a]), r);
        if (o) return o
    }
},
c = function(e, t) {

    for (var n = 0; n < t.length; n++) {

        var a = t[n],
        o = s.MathAlg.PositionJudge.curveCurveOverlap(e, a);
        if (o   == =  s.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP  ||  o   == =  s.MathAlg.CurveCuvePositonType.OVERLAP) return a
    }
},
d = l(e[0]);
return !!d  &&  e.every((function(e) {

    return l(e)   == =  d
}))
}
}, {

key: "isLine2dCrossStructure",
value: function(e, t) {

    var n = t.worldRawPath2d,
    a = n.outer,
    i = n.holes,
    r = a;
    return i.forEach((function(e) {

        return r.push.apply(r, (0, o.default)(e))
    })), !r.every((function(t) {

    return s.MathAlg.PositionJudge.curveToCurve(e, t)   == =  s.MathAlg.CurveCuvePositonType.NOT_INTERSECT
}))
}
}, {

key: "getBottomLayer",
value: function(e) {

    for (var t = e.scene.rootLayer; t  &&  t.prev;) t = t.prev;
    return t
}
}])
}()
}
