/**
 * Module: PolygonCreator
 * Original ID: 87
 * Exports: PolygonCreator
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
t.PolygonCreator = void 0;
var o = i(n(0))
,
a = n(10)
,
s = n(5)
,
l = n(11)
,
h = n(17);
Object.defineProperty(c, "Ins", {

    get: function() {

        return c.instance = c.instance ? c.instance : new c
    },
enumerable: !1,
configurable: !0
}),
c.prototype.create = function(e, t) {

    return this.shapes[e](t)
}
,
c.prototype.circleShape = function(e) {

    return new h.CirclePoly(e, this.sizeConst)
}
,
c.prototype.rectangleShape = function(e, t, n) {

    return void 0   == =  t  &&  (t = 3 * this.sizeConst),
    void 0   == =  n  &&  (n = 2 * this.sizeConst),
    this.joinRelative(e, [o.default.vector(-t / 2, -n / 2), o.default.vector(0, n), o.default.vector(t, 0), o.default.vector(0, -n)])
}
,
c.prototype.doorShape = function(e) {

    return new h.DoorPolygon(e, [l.Direction.Down])
}
,
c.prototype.triangleShape = function(e) {

    var t = 2 * this.sizeConst;
    return this.joinRelative(e, [o.default.vector(-t / 2, -t / 2), o.default.vector(0, t), o.default.vector(t, 0)])
}
,
c.prototype.halfCircleShape = function(e) {

    var t = this.sizeConst;
    return new h.HalfCirclePoly(e, t)
}
,
c.prototype.quarterCircleShape = function(e) {

    var t = this.sizeConst;
    return new h.QuarterCirclePoly(e, t)
}
,
c.prototype.gothicShape = function(e) {

    var t = 3 * this.sizeConst;
    return new h.GothicPoly(e, t)
}
,
c.prototype.gothicRectangleShape = function(e) {

    var t = 2 * this.sizeConst;
    return new h.OnionPoly(e, t)
}
,
c.prototype.octagonShape = function(e) {

    var t = 1.2 * this.sizeConst;
    return new h.RegularPoly(e, t, 8)
}
,
c.prototype.springlineShape = function(e) {

    var t = 1.5 * this.sizeConst;
    return new h.SpringlinePoly(e, t / 3 * 5, t, t / 3)
}
,
c.prototype.springlineFlankerShape = function(e) {

    var t = 2 * this.sizeConst
    ,
    n = t / 1.5
    ,
    r = n
    ,
    i = e.translate(o.default.vector(-n / 2, r - t / 2));
    return this.joinRelative(e, [o.default.vector(-n / 2, -t / 2), o.default.vector(0, t), o.default.vector(n, 0), o.default.vector(0, -(t - r)), o.default.arc(i, r, 0, -Math.PI / 2, !1)], !1)
}
,
c.prototype.isoscelesTriangleShape = function(e) {

    var t = 2 * this.sizeConst;
    return new h.IsoscelesTrianglePoly(e, t, t)
}
,
c.prototype.hexagonShape = function(e) {

    var t = 1.5 * this.sizeConst;
    return new h.RegularPoly(e, t, 6)
}
,
c.prototype.angledHexagonShape = function(e) {

    var t = 3 * this.sizeConst
    ,
    n = 2.4 * this.sizeConst
    ,
    r = t / 4;
    return new h.AngledHexagonPoly(e, t, n, r, r)
}
,
c.prototype.angledHexagonShape2 = function(e) {

    var t = 3 * this.sizeConst
    ,
    n = 2.4 * this.sizeConst
    ,
    r = t / 4
    ,
    i = r - r / 2 * Math.sqrt(2)
    ,
    o = r - r / 2 * Math.sqrt(2);
    return new h.AngledHexagon2Poly(e, t, n, r, r, i, o)
}
,
c.prototype.roundedRectangleShape = function(e) {

    var t = 3 * this.sizeConst
    ,
    n = 2.4 * this.sizeConst;
    return new h.RoundedRectanglePolygon(e, t, n, t / 4)
}
,
c.prototype.parallelogramShape = function(e) {

    return new h.ParallelogramPoly(e, 2 * this.sizeConst)
}
,
c.prototype.diamondShape = function(e) {

    var t = 1.3 * this.sizeConst;
    return new h.DiamondPoly(e, t, 2 * t)
}
,
c.prototype.trapezoidShape = function(e, t) {

    return new h.TrapezoidPoly(e, t)
}
,
c.prototype.peakPentagonShape = function(e) {

    var t = 1.5 * this.sizeConst;
    return new h.PeakPentagonPoly(e, t, 1.1 * t, t / 2)
}
,
c.prototype.angledPentagonShape = function(e, t) {

    void 0   == =  t  &&  (t = l.Direction.Up);
    var n = 1.5 * this.sizeConst
    ,
    r = 1.6 * n
    ,
    i = n / 2;
    return h.AngledPentagonPoly.create(e, n, r, n - i, r - i, t)
}
,
c.prototype.hollowSideShape = function(e, t) {

    return new h.HollowSidePoly(e, t, 3 * this.sizeConst, 2 * this.sizeConst)
}
,
c.prototype.hollowShape = function(e, t) {

    return new h.HollowPoly(e, t, 3 * this.sizeConst, 2 * this.sizeConst)
}
,
c.prototype.convexShape = function(e, t) {

    return new h.ConvexPoly(e, t, 3 * this.sizeConst, 1.5 * this.sizeConst)
}
,
c.prototype.quarterArchShape = function(e) {

    var t = 2 * this.sizeConst
    ,
    n = t / 4 * 3 * Math.sin(Math.PI / 4);
    n = e.translate(o.default.vector(-n, n));
    return this.joinAbsolute(n, [o.default.vector(0, -t), o.default.vector(0, -t / 2), o.default.arc(n, t / 2, -Math.PI / 2, 0), o.default.vector(t / 2, 0), o.default.vector(t, 0), o.default.arc(n, t, 0, -Math.PI / 2, !1)], !1)
}
,
c.prototype.extendedPartialArchShape = function(e) {

    var t = 2.5 * this.sizeConst
    ,
    n = t / 2
    ,
    r = t - n
    ,
    i = Math.PI / 180 * 60
    ,
    a = e.translate(o.default.vector((r / 2 + n) * Math.sin(i / 2), (r / 2 + n) * Math.cos(i / 2)))
    ,
    s = r * Math.cos(Math.PI / 2 - i);
    e = r * Math.sin(Math.PI / 2 - i),
    r = o.default.vector(-n * Math.sin(i), -n * Math.cos(i));
    return this.joinAbsolute(a, [r.subtract(o.default.vector(s, e)), r.subtract(o.default.vector(s, 0)), r, o.default.arc(a, n, 1.5 * Math.PI - i, 1.5 * Math.PI), o.default.vector(0, -n), o.default.vector(0, -t), o.default.arc(a, t, 1.5 * Math.PI, 1.5 * Math.PI - i, !1)], !1)
}
,
c.prototype.quatrefoilShape = function(e) {

    return new h.QuatrefoilPoly(e, 2 * this.sizeConst)
}
,
c.prototype.threeDimensionalArcShape = function(e) {

    return new h.ThreeDimensionalArcPoly(e, 2 * this.sizeConst)
}
,
c.prototype.earShape = function(e, t) {

    var n = (t = void 0   == =  t ? l.Direction.Right : t)   == =  l.Direction.Up  ||  t   == =  l.Direction.Down;
    n = new h.EarPolygon(e, n);
    return t   == =  l.Direction.Left ? n = n.flipX() : t   == =  l.Direction.Down  &&  (n = n.flipY()),
    n
}
,
c.prototype.pointedEarShape = function(e, t) {

    return void 0   == =  t  &&  (t = l.Direction.Right),
    new h.PointedEarPolygon(e, t)
}
,
c.prototype.singleTrackShape = function(e, t) {

    return void 0   == =  t  &&  (t = [l.Direction.Right]),
    new h.SingleTrackPolygon(e, t)
}
,
c.prototype.doubleEarsShape = function(e, t) {

    return void 0   == =  t  &&  (t = l.Direction.Up),
    new h.DoubleEarsPolygon(e, t)
}
,
c.prototype.halfKfcShape = function(e) {

    return new h.HalfKfcPolygon(e)
}
,
c.prototype.halfKfc2Shape = function(e) {

    return new h.HalfKfc2Polygon(e)
}
,
c.prototype.kfcShape = function(e) {

    return new h.KfcPolygon(e)
}
,
c.prototype.kfc2Shape = function(e) {

    return new h.Kfc2Polygon(e)
}
,
c.prototype.kfc3Shape = function(e) {

    return new h.Kfc3Polygon(e)
}
,
c.prototype.kfc4Shape = function(e) {

    return new h.Kfc4Polygon(h.Kfc4Polygon.initEdges(e, 2500, 600, 1600, 500))
}
,
c.prototype.hollow2Shape = function(e) {

    return new h.Hollow2Polygon(h.Hollow2Polygon.initEdges(e, 2400, 880, -1600, -960))
}
,
c.prototype.ear2Shape = function(e) {

    return new h.Ear2Polygon(e)
}
,
c.prototype.ear2VerticalShape = function(e) {

    return new h.Ear2Polygon(e, !0)
}
,
c.prototype.waveShape = function(e) {

    return new h.WavePoly(e, e.translate(-this.sizeConst, -this.sizeConst / 2 * 3), 3 * this.sizeConst, 2 * this.sizeConst)
}
,
c.prototype.mosqueShape = function(e) {

    var t = this.sizeConst / 8;
    return new h.MosquePoly(e, e.translate(-10 * t, -7 * t), 24 * t, 10 * t, 12 * t)
}
,
c.prototype.joinRelative = function(e, t, n) {

    void 0   == =  n  &&  (n = !0);
    for (var r, i = new h.WinPolygon, a = e.translate(t[0]), s = 1; s < t.length; s++)
    t[s]instanceof o.default.Arc ? i.add(t[s]) : (r = a.translate(t[s]),
    i.add(o.default.segment(a, r)),
    a = r);
    return n ? i.doneSmart() : i.done(),
    i
}
,
c.prototype.joinRelativePro = function(e, t, n) {

    var i,
    s;
    void 0   == =  t  &&  (t = o.default.point()),
    void 0   == =  n  &&  (n = !0);
    var l = new h.WinPolygon
    ,
    c = t;
    o.default.point();
    try {

        for (var u = r(e), p = u.next(); !p.done; p = u.next()) {

            var d,
            f,
            g = p.value,
            y = g instanceof o.default.Vector ? [g,
                void 0] : g,
            m = c.translate(y[0]),
            v = o.default.segment(c, m);
            void 0   == =  y[1]  ||  0   == =  y[1] ? l.add(v) : (d = v.tangentInStart(),
            f = c.translate(d.multiply(v.length / 2).add(d.rotate90CW().multiply(y[1]))),
            l.add(a.ArcUtils.CreateArcFrom3Points(c, m, f))),
            c = m
        }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    p  &&  !p.done  &&  (s = u.return)  &&  s.call(u)
} finally {

if (i)
throw i.error
}
}
return n ? l.doneSmart() : l.done(),
l
}
,
c.prototype.joinAbsolute = function(e, t, n) {

    void 0   == =  n  &&  (n = !0);
    for (var r, i, a = new h.WinPolygon, s = 0; s < t.length; s++)
    t[s]instanceof o.default.Arc ? (a.add(t[s]),
    ++s < t.length  &&  (i = e.translate(t[s]))) : (r = e.translate(t[s]),
    i  &&  a.add(o.default.segment(i, r)),
    i = r);
    return n ? a.doneSmart() : a.done(),
    a
}
,
c.prototype.joinPointsWithSegment = function(e, t, n) {

    if (void 0   == =  t  &&  (t = o.default.vector(0, 0)),
    void 0   == =  n  &&  (n = !0),
    e.length < 2)
    throw new Error("cannot join a single point");
    var r = [];
    n  &&  e.push(e[0]);
    for (var i = 1; i < e.length; i++)
    r.push(o.default.segment(e[i - 1], e[i]));
    return r.map((function(e) {

        return e.translate(t)
    }
))
}
,
n = c;
function c() {

    var e = this;
    this.sizeConst = 800,
    this.shapes = {
    },
this.shapes[s.ToolType.frame_circle] = function(t) {

    return e.circleShape(t)
}
,
this.shapes[s.ToolType.frame_rectangle] = function(t) {

    return e.rectangleShape(t)
}
,
this.shapes[s.ToolType.door] = function(t) {

    return e.doorShape(t)
}
,
this.shapes[s.ToolType.frame_triangle] = function(t) {

    return e.triangleShape(t)
}
,
this.shapes[s.ToolType.frame_half_circle] = function(t) {

    return e.halfCircleShape(t)
}
,
this.shapes[s.ToolType.frame_quarter_circle] = function(t) {

    return e.quarterCircleShape(t)
}
,
this.shapes[s.ToolType.frame_gothic] = function(t) {

    return e.gothicShape(t)
}
,
this.shapes[s.ToolType.frame_octagon] = function(t) {

    return e.octagonShape(t)
}
,
this.shapes[s.ToolType.frame_springline] = function(t) {

    return e.springlineShape(t)
}
,
this.shapes[s.ToolType.frame_springline_flanker] = function(t) {

    return e.springlineFlankerShape(t)
}
,
this.shapes[s.ToolType.frame_isosceles_triangle] = function(t) {

    return e.isoscelesTriangleShape(t)
}
,
this.shapes[s.ToolType.frame_hexagon] = function(t) {

    return e.hexagonShape(t)
}
,
this.shapes[s.ToolType.frame_hexagon2] = function(t) {

    return e.angledHexagonShape(t)
}
,
this.shapes[s.ToolType.frame_hexagon3] = function(t) {

    return e.angledHexagonShape2(t)
}
,
this.shapes[s.ToolType.frame_rounded_rectangle] = function(t) {

    return e.roundedRectangleShape(t)
}
,
this.shapes[s.ToolType.frame_parallelogram] = function(t) {

    return e.parallelogramShape(t)
}
,
this.shapes[s.ToolType.frame_diamond] = function(t) {

    return e.diamondShape(t)
}
,
this.shapes[s.ToolType.frame_trapezoid] = function(t) {

    return e.trapezoidShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_trapezoid_left] = function(t) {

    return e.trapezoidShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_trapezoid_down] = function(t) {

    return e.trapezoidShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_trapezoid_right] = function(t) {

    return e.trapezoidShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_peak_pentagon] = function(t) {

    return e.peakPentagonShape(t)
}
,
this.shapes[s.ToolType.frame_angled_pentagon] = function(t) {

    return e.angledPentagonShape(t)
}
,
this.shapes[s.ToolType.frame_angled_pentagon_right] = function(t) {

    return e.angledPentagonShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_angled_pentagon_down] = function(t) {

    return e.angledPentagonShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_angled_pentagon_left] = function(t) {

    return e.angledPentagonShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_hollow_side] = function(t) {

    return e.hollowSideShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_hollow_side_down] = function(t) {

    return e.hollowSideShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_hollow_side_left] = function(t) {

    return e.hollowSideShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_hollow_side_up] = function(t) {

    return e.hollowSideShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_hollow] = function(t) {

    return e.hollowShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_hollow2] = function(t) {

    return e.hollow2Shape(t)
}
,
this.shapes[s.ToolType.frame_hollow_left] = function(t) {

    return e.hollowShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_hollow_down] = function(t) {

    return e.hollowShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_hollow_right] = function(t) {

    return e.hollowShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_convex] = function(t) {

    return e.convexShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_convex_left] = function(t) {

    return e.convexShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_convex_down] = function(t) {

    return e.convexShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_convex_right] = function(t) {

    return e.convexShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_quarter_arch] = function(t) {

    return e.quarterArchShape(t)
}
,
this.shapes[s.ToolType.frame_extended_partial_arch] = function(t) {

    return e.extendedPartialArchShape(t)
}
,
this.shapes[s.ToolType.frame_quatrefoil] = function(t) {

    return e.quatrefoilShape(t)
}
,
this.shapes[s.ToolType.frame_three_dimensional_arc] = function(t) {

    return e.threeDimensionalArcShape(t)
}
,
this.shapes[s.ToolType.frame_ear] = function(t) {

    return e.earShape(t)
}
,
this.shapes[s.ToolType.frame_ear_left] = function(t) {

    return e.earShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_ear_up] = function(t) {

    return e.earShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_ear_down] = function(t) {

    return e.earShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_pointed_ear] = function(t) {

    return e.pointedEarShape(t)
}
,
this.shapes[s.ToolType.frame_pointed_ear_left] = function(t) {

    return e.pointedEarShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_pointed_ear_up] = function(t) {

    return e.pointedEarShape(t, l.Direction.Up)
}
,
this.shapes[s.ToolType.frame_pointed_ear_down] = function(t) {

    return e.pointedEarShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_single_track] = function(t) {

    return e.singleTrackShape(t)
}
,
this.shapes[s.ToolType.frame_single_track_left] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Left])
}
,
this.shapes[s.ToolType.frame_single_track_up] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Up])
}
,
this.shapes[s.ToolType.frame_single_track_down] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Down])
}
,
this.shapes[s.ToolType.frame_single_track_left_right] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Left, l.Direction.Right])
}
,
this.shapes[s.ToolType.frame_single_track_left_down] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Left, l.Direction.Down])
}
,
this.shapes[s.ToolType.frame_single_track_right_down] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Right, l.Direction.Down])
}
,
this.shapes[s.ToolType.frame_single_track_left_right_down] = function(t) {

    return e.singleTrackShape(t, [l.Direction.Left, l.Direction.Right, l.Direction.Down])
}
,
this.shapes[s.ToolType.frame_double_ears] = function(t) {

    return e.doubleEarsShape(t)
}
,
this.shapes[s.ToolType.frame_double_ears_down] = function(t) {

    return e.doubleEarsShape(t, l.Direction.Down)
}
,
this.shapes[s.ToolType.frame_double_ears_left] = function(t) {

    return e.doubleEarsShape(t, l.Direction.Left)
}
,
this.shapes[s.ToolType.frame_double_ears_right] = function(t) {

    return e.doubleEarsShape(t, l.Direction.Right)
}
,
this.shapes[s.ToolType.frame_wave] = function(t) {

    return e.waveShape(t)
}
,
this.shapes[s.ToolType.frame_onion] = function(t) {

    return e.gothicRectangleShape(t)
}
,
this.shapes[s.ToolType.frame_mosque] = function(t) {

    return e.mosqueShape(t)
}
,
this.shapes[s.ToolType.frame_half_kfc] = function(t) {

    return e.halfKfcShape(t)
}
,
this.shapes[s.ToolType.frame_half_kfc2] = function(t) {

    return e.halfKfc2Shape(t)
}
,
this.shapes[s.ToolType.frame_kfc] = function(t) {

    return e.kfcShape(t)
}
,
this.shapes[s.ToolType.frame_kfc2] = function(t) {

    return e.kfc2Shape(t)
}
,
this.shapes[s.ToolType.frame_kfc3] = function(t) {

    return e.kfc3Shape(t)
}
,
this.shapes[s.ToolType.frame_kfc4] = function(t) {

    return e.kfc4Shape(t)
}
,
this.shapes[s.ToolType.frame_ear2] = function(t) {

    return e.ear2Shape(t)
}
,
this.shapes[s.ToolType.frame_ear2_vertical] = function(t) {

    return e.ear2VerticalShape(t)
}
}
t.PolygonCreator = n
}
