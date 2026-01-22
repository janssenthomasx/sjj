/**
 * Module: ShortkeyHelper
 * Original ID: 114
 * Exports: ShortkeyHelper
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShortkeyHelper = void 0;
var r = n(60);
i.prototype.setDefault = function() {

    this.keyMap.clear(),
    this.keyMap.set("p", [r.ToolType.pan, r.ToolType.squareSelect]),
    this.keyMap.set("f", [r.ToolType.frame_scalable, r.ToolType.frame_springline, r.ToolType.door, r.ToolType.frame_half_kfc, r.ToolType.frame_kfc, r.ToolType.frame_kfc2, r.ToolType.frame_kfc4, r.ToolType.frame_circle, r.ToolType.frame_three_dimensional_arc, r.ToolType.frame_parallelogram, r.ToolType.frame_half_circle, r.ToolType.frame_quarter_circle, r.ToolType.frame_gothic, r.ToolType.frame_onion, r.ToolType.frame_octagon, r.ToolType.frame_springline_flanker, r.ToolType.frame_isosceles_triangle, r.ToolType.frame_hexagon, r.ToolType.frame_hexagon2, r.ToolType.frame_diamond, r.ToolType.frame_angled_pentagon, r.ToolType.frame_peak_pentagon, r.ToolType.frame_trapezoid, r.ToolType.frame_quarter_arch, r.ToolType.frame_hollow_side, r.ToolType.frame_hollow, r.ToolType.frame_convex, r.ToolType.frame_quatrefoil, r.ToolType.frame_extended_partial_arch, r.ToolType.frame_triangle, r.ToolType.frame_ear, r.ToolType.frame_pointed_ear, r.ToolType.frame_double_ears, r.ToolType.frame_ear2, r.ToolType.frame_wave, r.ToolType.frame_mosque, r.ToolType.frame_polygon]),
    this.keyMap.set("s", [r.ToolType.sash, r.ToolType.screen, r.ToolType.antiTheft, r.ToolType.innerSashAndScreen, r.ToolType.downWithSlideSash, r.ToolType.doubleSash, r.ToolType.doubleScreen, r.ToolType.kfcSash, r.ToolType.doubleKfcSash, r.ToolType.shadePushSash, r.ToolType.doubleShadePushSash, r.ToolType.guardSash]),
    this.keyMap.set("w", [r.ToolType.wall]),
    this.keyMap.set("v", [r.ToolType.mullion_cross_line, r.ToolType.mullion_cross_line_equal_two, r.ToolType.mullion_half_wheel, r.ToolType.mullion_semi_arc, r.ToolType.mullion_inner_arc, r.ToolType.mullion_semi_arc_pro, r.ToolType.mullion_semi_segment_pro, r.ToolType.mullion_spin, r.ToolType.mullion_compound_square, r.ToolType.mullion_compound_x_square, r.ToolType.mullion_compound_diamond, r.ToolType.mullion_compound_circle, r.ToolType.mullion_compound_hexagon, r.ToolType.mullion_half_hexagon, r.ToolType.mullion_compound_rectangle_single, r.ToolType.mullion_compound_rectangle_double, r.ToolType.mullion_compound_long_octagon, r.ToolType.mullion_compound_double_octagon, r.ToolType.mullion_wave]),
    this.keyMap.set("d", [r.ToolType.slide, r.ToolType.foldSash, r.ToolType.foldScreen, r.ToolType.foldShade]),
    this.keyMap.set("c", [r.ToolType.connerJoiner, r.ToolType.connector, r.ToolType.wallCornerJoiner, r.ToolType.panoramicCornerJoiner]),
    this.keyMap.set("e", [r.ToolType.extraDimHorizontal, r.ToolType.extraDimVertical, r.ToolType.extraDimArbitrary, r.ToolType.extraDimRadius, r.ToolType.extraDimAngle, r.ToolType.note, r.ToolType.extraManImage, r.ToolType.extraWomenImage]),
    this.keyMap.set("t", [r.ToolType.fillerGlass, r.ToolType.fillerScreen, r.ToolType.fillerPanel, r.ToolType.fillerShade, r.ToolType.fillerEmpty, r.ToolType.glassHole]),
    this.keyMap.set("b", [r.ToolType.decoration_bar_chinese, r.ToolType.decoration_bar_chinese2, r.ToolType.decoration_bar_prairie, r.ToolType.decoration_bar_colonial, r.ToolType.decoration_bar_diamond, r.ToolType.decoration_bar_semi_arc, r.ToolType.decoration_bar_chinese3, r.ToolType.decoration_bar_chinese4]),
    this.keyMap.set("x", [r.ToolType.profileStruct])
}
,
i.prototype.getKey = function(e) {

    var t = e;
    return t   == =  this.prevKey ? this.isTempToolPrev  ||  this.keyCounter++ : (this.keyCounter = 0,
    this.prevKey = t),
    e = this.keyMap.get(t),
    void 0   == =  e ? r.ToolType.none : (this.isTempToolPrev = !1,
    t = this.keyCounter % e.length,
    this.currentTool = e[t],
    e[t])
}
,
i.prototype.syncCounter = function(e) {

    var t = this;
    this.currentTool = e,
    this.isTempTool(e) ? this.isTempToolPrev = !0 : (this.isTempToolPrev = !1,
    this.keyMap.forEach((function(n, r) {

        n = n.findIndex((function(t) {

            return t   == =  e
        }
)),
-1  ! ==   n  &&  (t.prevKey = r,
t.keyCounter = n)
}
)))
}
,
i.prototype.isTempTool = function(e) {

    if (e   == =  r.ToolType.pan)
    return !0;
    var t = !1;
    return this.keyMap.forEach((function(n, r) {

        -1  ! ==   n.findIndex((function(t) {

            return t   == =  e
        }
))  &&  (t = !0)
}
)),
!t
}
,
Object.defineProperty(i, "shortKeys", {

    get: function() {

        return {

            p: ["p"],
            del: ["del"],
            f: ["f"],
            s: ["s"],
            v: ["v"],
            w: ["w"],
            d: ["d"],
            c: ["c"],
            e: ["e"],
            t: ["t"],
            b: ["b"],
            x: ["x"],
            undo: ["ctrl", "z"]
        }
},
enumerable: !1,
configurable: !0
}),
n = i;
function i() {

    this.keyMap = new Map,
    this.prevKey = "p",
    this.isTempToolPrev = !1,
    this.keyCounter = 0,
    this.currentTool = r.ToolType.pan,
    this.setDefault()
}
t.ShortkeyHelper = n
}
