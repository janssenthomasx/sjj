/**
 * Module: ToolManager
 * Original ID: 60
 * Exports: ToolType, ToolManager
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
t.ToolType = t.ToolManager = void 0;
var i,
o = r(n(55)),
a = r(n(0)),
s = n(77),
l = n(8),
h = n(114),
c = n(2),
u = n(1),
p = n(5);
d.prototype.plugMenu = function(e) {
}
,
d.prototype.hookEvent = function() {

    var e = this;
    function t(t) {

        var n = e.curTool;
        t.target instanceof o.default.Shape  &&  t.target.attrs.tool  &&  (e.takeTool(t.target.attrs.tool),
        e.tool.dbclick(t)),
        e.takeTool(n),
        e.view.refresh()
    }
this.view.canvas.on("contextmenu", (function(e) {

    return e.evt.preventDefault()
}
)),
this.view.canvas.on("click tap", (function(t) {

    var n;
    e.tool instanceof p.DragDrawTool  ||  (n = e.tool.getPosition(),
    !l.DrawParams.Ins.readonly  &&  e.view.shapeManager.hitBar(n, e.tool.isFrameTool)  ||  (e.view.shapeManager.hideAssist(),
    e.view.refresh()))
}
)),
this.view.canvas.on("dblclick dbltap", t),
this.view.canvas.on("mousedown", (function(t) {

    e.tool.mousedown(t.evt),
    t.evt.preventDefault(),
    e.view.refresh()
}
)),
this.view.canvas.on("touchstart", (function(n) {

    var r;
    "stylus"   == =  n.evt.touches[0].touchType ? void 0   == =  e.clickTimer ? ((r = e).clickTimer = setTimeout((function() {

        r.clickTimer = void 0
    }
), 600),
e.tool.mousedown(n.evt)) : (clearTimeout(e.clickTimer),
e.clickTimer = void 0,
t({

    evt: n.evt,
    target: n.target
})) : e.tool.mousedown(n.evt),
n.evt.preventDefault()
}
)),
this.view.canvas.on("mousemove touchmove", (function(t) {

    e.tool.mousemove(t.evt),
    t.evt.preventDefault()
}
)),
this.view.canvas.on("mouseup touchend", (function(t) {

    e.tool.mouseup(t.evt),
    t.evt.preventDefault(),
    e.view.refresh()
}
)),
this.view.canvas.on("wheel", (function(t) {

    l.DrawParams.Ins.strictWheel  &&  !t.evt.altKey  ||  l.DrawParams.Ins.preventScale  ||  (t.evt.preventDefault(),
    e.tool.mousewheel(t.evt),
    e.view.refresh())
}
)),
this.view.canvas.getContent().addEventListener("touchmove", (function(t) {

    2   == =  t.touches.length  &&  (l.DrawParams.Ins.preventScale  ||  (t.preventDefault(),
    e.tool.touchwheel(t)))
}
), !!c.SystemParam.supportsPassive  &&  {

    passive: !1
}),
this.view.canvas.getContent().addEventListener("touchend", (function(t) {

    e.tool.touchend(t),
    e.view.refresh()
}
)),
this.view.canvas.on("dragstart", (function(t) {

    var n;
    l.DrawParams.Ins.disableDrag ? t.target instanceof s.Shape  &&  c.ShapeHelper.restoreShapeMatrix(t.target) : t.target   == =  e.view.canvas  ||  void 0  ! ==   (n = t.target.attrs.tool)  &&  (n   == =  i.editDragRobot  &&  e.view.shapeManager.hideAssist(!1),
    n   == =  i.editSplitter  &&  e.view.shapeManager.hideAssist(),
    n   == =  i.editSash  &&  e.view.shapeManager.hideAssist(),
    e.takeTool(n),
    e.tool.dragstart(t))
}
)),
this.view.canvas.on("dragmove", (function(t) {

    l.DrawParams.Ins.disableDrag ? t.target instanceof s.Shape  &&  c.ShapeHelper.restoreShapeMatrix(t.target) : t.target  ! ==   e.view.canvas ? void 0  ! ==   t.target.attrs.tool  &&  e.tool.dragmove(t) : e.view.postDraw(void 0, void 0)
}
)),
this.view.canvas.on("dragend", (function(t) {

    l.DrawParams.Ins.disableDrag ? t.target instanceof s.Shape  &&  c.ShapeHelper.restoreShapeMatrix(t.target) : t.target  ! ==   e.view.canvas ? void 0  ! ==   t.target.attrs.tool  &&  (e.tool.mousedone(t.evt),
    e.view.refresh()) : e.view.refresh()
}
))
}
,
d.prototype.handleKey = function(e) {

    "del"  ! ==   e ? ("undo"   == =  e  &&  this.view.mometoManager.undo(),
    (e = this.keyHelper.getKey(e))  ! ==   i.none  &&  (this.takeTool(e, !0),
    this.view.refresh())) : this.view.shapeManager.remove()
}
,
Object.defineProperty(d.prototype, "currentToolText", {

    get: function() {

        return this.curTool
    },
enumerable: !1,
configurable: !0
}),
d.prototype.registerTool = function() {

    var e = this;
    this.tools[i.pan] = function() {

        return new p.PanTool(e.view)
    }
,
this.tools[i.squareSelect] = function() {

    return new p.SquareSelectTool(e.view)
}
,
this.tools[i.wall] = function() {

    return new p.WallTool(e.view)
}
,
this.tools[i.frame_scalable] = function() {

    return new p.ScalableFrame(e.view)
}
,
this.tools[i.frame_rectangle] = function() {

    return new p.FrameTool(i.frame_rectangle, e.view)
}
,
this.tools[i.frame_circle] = function() {

    return new p.FrameTool(i.frame_circle, e.view)
}
,
this.tools[i.frame_triangle] = function() {

    return new p.FrameTool(i.frame_triangle, e.view)
}
,
this.tools[i.frame_half_circle] = function() {

    return new p.FrameTool(i.frame_half_circle, e.view)
}
,
this.tools[i.frame_quarter_circle] = function() {

    return new p.FrameTool(i.frame_quarter_circle, e.view)
}
,
this.tools[i.frame_gothic] = function() {

    return new p.FrameTool(i.frame_gothic, e.view)
}
,
this.tools[i.frame_onion] = function() {

    return new p.FrameTool(i.frame_onion, e.view)
}
,
this.tools[i.frame_octagon] = function() {

    return new p.FrameTool(i.frame_octagon, e.view)
}
,
this.tools[i.frame_springline] = function() {

    return new p.FrameTool(i.frame_springline, e.view)
}
,
this.tools[i.frame_springline_flanker] = function() {

    return new p.FrameTool(i.frame_springline_flanker, e.view)
}
,
this.tools[i.frame_isosceles_triangle] = function() {

    return new p.FrameTool(i.frame_isosceles_triangle, e.view)
}
,
this.tools[i.frame_hexagon] = function() {

    return new p.FrameTool(i.frame_hexagon, e.view)
}
,
this.tools[i.frame_hexagon2] = function() {

    return new p.FrameTool(i.frame_hexagon2, e.view)
}
,
this.tools[i.frame_hexagon3] = function() {

    return new p.FrameTool(i.frame_hexagon3, e.view)
}
,
this.tools[i.frame_rounded_rectangle] = function() {

    return new p.FrameTool(i.frame_rounded_rectangle, e.view)
}
,
this.tools[i.frame_parallelogram] = function() {

    return new p.FrameTool(i.frame_parallelogram, e.view)
}
,
this.tools[i.frame_diamond] = function() {

    return new p.FrameTool(i.frame_diamond, e.view)
}
,
this.tools[i.frame_trapezoid] = function() {

    return new p.FrameTool(i.frame_trapezoid, e.view)
}
,
this.tools[i.frame_trapezoid_right] = function() {

    return new p.FrameTool(i.frame_trapezoid_right, e.view)
}
,
this.tools[i.frame_trapezoid_down] = function() {

    return new p.FrameTool(i.frame_trapezoid_down, e.view)
}
,
this.tools[i.frame_trapezoid_left] = function() {

    return new p.FrameTool(i.frame_trapezoid_left, e.view)
}
,
this.tools[i.frame_peak_pentagon] = function() {

    return new p.FrameTool(i.frame_peak_pentagon, e.view)
}
,
this.tools[i.frame_angled_pentagon] = function() {

    return new p.FrameTool(i.frame_angled_pentagon, e.view)
}
,
this.tools[i.frame_angled_pentagon_right] = function() {

    return new p.FrameTool(i.frame_angled_pentagon_right, e.view)
}
,
this.tools[i.frame_angled_pentagon_down] = function() {

    return new p.FrameTool(i.frame_angled_pentagon_down, e.view)
}
,
this.tools[i.frame_angled_pentagon_left] = function() {

    return new p.FrameTool(i.frame_angled_pentagon_left, e.view)
}
,
this.tools[i.frame_hollow_side] = function() {

    return new p.FrameTool(i.frame_hollow_side, e.view)
}
,
this.tools[i.frame_hollow_side_down] = function() {

    return new p.FrameTool(i.frame_hollow_side_down, e.view)
}
,
this.tools[i.frame_hollow_side_left] = function() {

    return new p.FrameTool(i.frame_hollow_side_left, e.view)
}
,
this.tools[i.frame_hollow_side_up] = function() {

    return new p.FrameTool(i.frame_hollow_side_up, e.view)
}
,
this.tools[i.frame_hollow] = function() {

    return new p.FrameTool(i.frame_hollow, e.view)
}
,
this.tools[i.frame_hollow2] = function() {

    return new p.FrameTool(i.frame_hollow2, e.view)
}
,
this.tools[i.frame_hollow_left] = function() {

    return new p.FrameTool(i.frame_hollow_left, e.view)
}
,
this.tools[i.frame_hollow_down] = function() {

    return new p.FrameTool(i.frame_hollow_down, e.view)
}
,
this.tools[i.frame_hollow_right] = function() {

    return new p.FrameTool(i.frame_hollow_right, e.view)
}
,
this.tools[i.frame_convex] = function() {

    return new p.FrameTool(i.frame_convex, e.view)
}
,
this.tools[i.frame_convex_left] = function() {

    return new p.FrameTool(i.frame_convex_left, e.view)
}
,
this.tools[i.frame_convex_down] = function() {

    return new p.FrameTool(i.frame_convex_down, e.view)
}
,
this.tools[i.frame_convex_right] = function() {

    return new p.FrameTool(i.frame_convex_right, e.view)
}
,
this.tools[i.frame_quarter_arch] = function() {

    return new p.FrameTool(i.frame_quarter_arch, e.view)
}
,
this.tools[i.frame_extended_partial_arch] = function() {

    return new p.FrameTool(i.frame_extended_partial_arch, e.view)
}
,
this.tools[i.frame_quatrefoil] = function() {

    return new p.FrameTool(i.frame_quatrefoil, e.view)
}
,
this.tools[i.frame_polygon] = function() {

    return new p.CustomPolygonTool(e.view)
}
,
this.tools[i.frame_three_dimensional_arc] = function() {

    return new p.FrameTool(i.frame_three_dimensional_arc, e.view)
}
,
this.tools[i.frame_ear] = function() {

    return new p.FrameTool(i.frame_ear, e.view)
}
,
this.tools[i.frame_ear_left] = function() {

    return new p.FrameTool(i.frame_ear_left, e.view)
}
,
this.tools[i.frame_ear_up] = function() {

    return new p.FrameTool(i.frame_ear_up, e.view)
}
,
this.tools[i.frame_ear_down] = function() {

    return new p.FrameTool(i.frame_ear_down, e.view)
}
,
this.tools[i.frame_pointed_ear] = function() {

    return new p.FrameTool(i.frame_pointed_ear, e.view)
}
,
this.tools[i.frame_pointed_ear_left] = function() {

    return new p.FrameTool(i.frame_pointed_ear_left, e.view)
}
,
this.tools[i.frame_pointed_ear_up] = function() {

    return new p.FrameTool(i.frame_pointed_ear_up, e.view)
}
,
this.tools[i.frame_pointed_ear_down] = function() {

    return new p.FrameTool(i.frame_pointed_ear_down, e.view)
}
,
this.tools[i.frame_single_track] = function() {

    return new p.FrameTool(i.frame_single_track, e.view)
}
,
this.tools[i.frame_single_track_left] = function() {

    return new p.FrameTool(i.frame_single_track_left, e.view)
}
,
this.tools[i.frame_single_track_down] = function() {

    return new p.FrameTool(i.frame_single_track_down, e.view)
}
,
this.tools[i.frame_single_track_up] = function() {

    return new p.FrameTool(i.frame_single_track_up, e.view)
}
,
this.tools[i.frame_single_track_left_right] = function() {

    return new p.FrameTool(i.frame_single_track_left_right, e.view)
}
,
this.tools[i.frame_single_track_left_down] = function() {

    return new p.FrameTool(i.frame_single_track_left_down, e.view)
}
,
this.tools[i.frame_single_track_right_down] = function() {

    return new p.FrameTool(i.frame_single_track_right_down, e.view)
}
,
this.tools[i.frame_single_track_left_right_down] = function() {

    return new p.FrameTool(i.frame_single_track_left_right_down, e.view)
}
,
this.tools[i.frame_double_ears] = function() {

    return new p.FrameTool(i.frame_double_ears, e.view)
}
,
this.tools[i.frame_double_ears_down] = function() {

    return new p.FrameTool(i.frame_double_ears_down, e.view)
}
,
this.tools[i.frame_double_ears_left] = function() {

    return new p.FrameTool(i.frame_double_ears_left, e.view)
}
,
this.tools[i.frame_double_ears_right] = function() {

    return new p.FrameTool(i.frame_double_ears_right, e.view)
}
,
this.tools[i.frame_wave] = function() {

    return new p.FrameTool(i.frame_wave, e.view)
}
,
this.tools[i.frame_mosque] = function() {

    return new p.FrameTool(i.frame_mosque, e.view)
}
,
this.tools[i.frame_half_kfc] = function() {

    return new p.FrameTool(i.frame_half_kfc, e.view)
}
,
this.tools[i.frame_half_kfc2] = function() {

    return new p.FrameTool(i.frame_half_kfc2, e.view)
}
,
this.tools[i.frame_kfc] = function() {

    return new p.FrameTool(i.frame_kfc, e.view)
}
,
this.tools[i.frame_kfc2] = function() {

    return new p.FrameTool(i.frame_kfc2, e.view)
}
,
this.tools[i.frame_kfc3] = function() {

    return new p.FrameTool(i.frame_kfc3, e.view)
}
,
this.tools[i.frame_kfc4] = function() {

    return new p.FrameTool(i.frame_kfc4, e.view)
}
,
this.tools[i.frame_ear2] = function() {

    return new p.FrameTool(i.frame_ear2, e.view)
}
,
this.tools[i.frame_ear2_vertical] = function() {

    return new p.FrameTool(i.frame_ear2_vertical, e.view)
}
,
this.tools[i.decoration_bar_semi_arc] = function() {

    return new p.DecorationBarTool(i.decoration_bar_semi_arc, e.view)
}
,
this.tools[i.decoration_bar_chinese] = function() {

    return new p.DecorationBarTool(i.decoration_bar_chinese, e.view)
}
,
this.tools[i.decoration_bar_chinese2] = function() {

    return new p.DecorationBarTool(i.decoration_bar_chinese2, e.view)
}
,
this.tools[i.decoration_bar_chinese3] = function() {

    return new p.DecorationBarTool(i.decoration_bar_chinese3, e.view)
}
,
this.tools[i.decoration_bar_chinese4] = function() {

    return new p.DecorationBarTool(i.decoration_bar_chinese4, e.view)
}
,
this.tools[i.decoration_bar_prairie] = function() {

    return new p.DecorationBarTool(i.decoration_bar_prairie, e.view)
}
,
this.tools[i.decoration_bar_colonial] = function() {

    return new p.DecorationBarTool(i.decoration_bar_colonial, e.view)
}
,
this.tools[i.decoration_bar_diamond] = function() {

    return new p.DecorationBarTool(i.decoration_bar_diamond, e.view)
}
,
this.tools[i.mullion_cross_line] = function() {

    return new p.MullionCrossLine(e.view)
}
,
this.tools[i.mullion_cross_line_equal_two] = function() {

    return new p.MullionCrossLineEqual(e.view, 2)
}
,
this.tools[i.mullion_cross_line_equal_three] = function() {

    return new p.MullionCrossLineEqual(e.view, 3)
}
,
this.tools[i.mullion_cross_line_equal_four] = function() {

    return new p.MullionCrossLineEqual(e.view, 4)
}
,
this.tools[i.mullion_horizontal] = function() {

    return new p.LineTool(e.view, a.default.vector(0, 1))
}
,
this.tools[i.mullion_vertical] = function() {

    return new p.LineTool(e.view, a.default.vector(-1, 0))
}
,
this.tools[i.mullion_diagnoal] = function() {

    return new p.LineTool(e.view, a.default.vector(-1, -1))
}
,
this.tools[i.mullion_counterdiagnoal] = function() {

    return new p.LineTool(e.view, a.default.vector(-1, 1))
}
,
this.tools[i.mullion_half_wheel] = function() {

    return new p.SemiArcTool(i.mullion_half_wheel, e.view)
}
,
this.tools[i.mullion_semi_arc] = function() {

    return new p.SemiArcTool(i.mullion_semi_arc, e.view)
}
,
this.tools[i.mullion_semi_arc_pro] = function() {

    return new p.SemiArcTool(i.mullion_semi_arc_pro, e.view)
}
,
this.tools[i.mullion_semi_arc_pro2] = function() {

    return new p.SemiArcTool(i.mullion_semi_arc_pro2, e.view)
}
,
this.tools[i.mullion_semi_segment_pro] = function() {

    return new p.SemiArcTool(i.mullion_semi_segment_pro, e.view)
}
,
this.tools[i.mullion_spin] = function() {

    return new p.SpinLineTool(e.view)
}
,
this.tools[i.mullion_compound_square] = function() {

    return new p.CompoundLineTool(i.mullion_compound_square, e.view)
}
,
this.tools[i.mullion_compound_diamond] = function() {

    return new p.CompoundLineTool(i.mullion_compound_diamond, e.view)
}
,
this.tools[i.mullion_compound_circle] = function() {

    return new p.CompoundLineTool(i.mullion_compound_circle, e.view)
}
,
this.tools[i.mullion_compound_hexagon] = function() {

    return new p.CompoundLineTool(i.mullion_compound_hexagon, e.view)
}
,
this.tools[i.mullion_compound_x_square] = function() {

    return new p.CompoundLineTool(i.mullion_compound_x_square, e.view)
}
,
this.tools[i.mullion_compound_rectangle_single] = function() {

    return new p.CompoundLineTool(i.mullion_compound_rectangle_single, e.view)
}
,
this.tools[i.mullion_compound_rectangle_double] = function() {

    return new p.CompoundLineTool(i.mullion_compound_rectangle_double, e.view)
}
,
this.tools[i.mullion_compound_long_octagon] = function() {

    return new p.CompoundLineTool(i.mullion_compound_long_octagon, e.view)
}
,
this.tools[i.mullion_compound_double_octagon] = function() {

    return new p.CompoundLineTool(i.mullion_compound_double_octagon, e.view)
}
,
this.tools[i.mullion_wave] = function() {

    return new p.SimpleLineTool(i.mullion_wave, e.view)
}
,
this.tools[i.mullion_inner_arc] = function() {

    return new p.SimpleLineTool(i.mullion_inner_arc, e.view)
}
,
this.tools[i.mullion_half_hexagon] = function() {

    return new p.SimpleLineTool(i.mullion_half_hexagon, e.view)
}
,
this.tools[i.editSplitter] = function() {

    return new p.EditSplitterTool(e.view)
}
,
this.tools[i.editDragRobot] = function() {

    return new p.EditDragRobotTool(e.view)
}
,
this.tools[i.editWallDragRobot] = function() {

    return new p.EditWallDragRobotTool(e.view)
}
,
this.tools[i.editTopViewDragRobot] = function() {

    return new p.EditTopViewDragRobotTool(e.view)
}
,
this.tools[i.editEdgeRobot] = function() {

    return new p.EditEdgeRobotTool(e.view)
}
,
this.tools[i.editWallEdgeRobot] = function() {

    return new p.EditWallEdgeRobotTool(e.view)
}
,
this.tools[i.editMullionRobot] = function() {

    return new p.EditMullionRobotTool(e.view)
}
,
this.tools[i.sash] = function() {

    return new p.SashTool(i.sash, e.view)
}
,
this.tools[i.guardSash] = function() {

    return new p.SashTool(i.guardSash, e.view)
}
,
this.tools[i.commercialSash] = function() {

    return new p.SashTool(i.doubleSash, e.view, u.HardwareShape.CommercialHandle2, u.HardwareShape.EndpointHinge)
}
,
this.tools[i.innerSashAndScreen] = function() {

    return new p.InnerSashAndScreenTool(i.innerSashAndScreen, e.view)
}
,
this.tools[i.downWithSlideSash] = function() {

    return new p.DownWithSlideSashTool(i.downWithSlideSash, e.view)
}
,
this.tools[i.kfcSash] = function() {

    return new p.KfcSashTool(i.kfcSash, e.view)
}
,
this.tools[i.doubleKfcSash] = function() {

    return new p.DoubleKfcSashTool(i.doubleKfcSash, e.view)
}
,
this.tools[i.doubleSash] = function() {

    return new p.DoubleSashTool(i.doubleSash, e.view)
}
,
this.tools[i.doubleCommercialSash] = function() {

    return new p.DoubleSashTool(i.doubleSash, e.view, u.HardwareShape.CommercialHandle2, u.HardwareShape.EndpointHinge)
}
,
this.tools[i.screen] = function() {

    return new p.SashTool(i.screen, e.view)
}
,
this.tools[i.doubleScreen] = function() {

    return new p.DoubleSashTool(i.doubleScreen, e.view, void 0)
}
,
this.tools[i.shadePushSash] = function() {

    return new p.ShadePushSashTool(i.shadePushSash, e.view)
}
,
this.tools[i.doubleShadePushSash] = function() {

    return new p.ShadePushSashTool(i.doubleShadePushSash, e.view)
}
,
this.tools[i.antiTheft] = function() {

    return new p.ShutterTool(i.antiTheft, e.view)
}
,
this.tools[i.editDim] = function() {

    return new p.EditDimTool(e.view)
}
,
this.tools[i.editExtraDim] = function() {

    return new p.EditExtraDimTool(e.view)
}
,
this.tools[i.editDimension] = function() {

    return new p.EditDimensionTool(e.view)
}
,
this.tools[i.editLabel] = function() {

    return new p.EditLabelTool(e.view)
}
,
this.tools[i.editSash] = function() {

    return new p.EditSashTool(e.view)
}
,
this.tools[i.editHinge] = function() {

    return new p.EditHingeTool(e.view)
}
,
this.tools[i.editHandle] = function() {

    return new p.EditHandleTool(e.view)
}
,
this.tools[i.editCommercialHandle] = function() {

    return new p.EditCommercialHandleTool(e.view)
}
,
this.tools[i.editCrossHandle] = function() {

    return new p.EditCrossHandleTool(e.view)
}
,
this.tools[i.editHardwareOnFrame] = function() {

    return new p.EditHardwareOnFrameTool(void 0, e.view)
}
,
this.tools[i.editHardwareOnMullion] = function() {

    return new p.EditHardwareOnMullionTool(void 0, e.view)
}
,
this.tools[i.foldSash] = function() {

    return new p.FoldTool(i.foldSash, e.view)
}
,
this.tools[i.foldScreen] = function() {

    return new p.FoldTool(i.foldScreen, e.view)
}
,
this.tools[i.foldShade] = function() {

    return new p.FoldTool(i.foldShade, e.view)
}
,
this.tools[i.editInnerSplitter] = function() {

    return new p.EditInnerSplitter(e.view)
}
,
this.tools[i.slide] = function() {

    return new p.SlideTool(i.slide, e.view)
}
,
this.tools[i.shadeSlide] = function() {

    return new p.SlideTool(i.shadeSlide, e.view)
}
,
this.tools[i.connerJoiner] = function() {

    return new p.CornerJoinerTool(i.connerJoiner, e.view, u.ShapeType.CornerJoiner)
}
,
this.tools[i.wallCornerJoiner] = function() {

    return new p.CornerJoinerTool(i.wallCornerJoiner, e.view, u.ShapeType.WallCornerJoiner)
}
,
this.tools[i.panoramicCornerJoiner] = function() {

    return new p.CornerJoinerTool(i.panoramicCornerJoiner, e.view, u.ShapeType.PanoramicCornerJoiner)
}
,
this.tools[i.editCornerRobot] = function() {

    return new p.EditCornerRobot(e.view)
}
,
this.tools[i.editCornerJoiner] = function() {

    return new p.EditCornerJoiner(e.view)
}
,
this.tools[i.connector] = function() {

    return new p.ConnectorTool(i.connector, e.view)
}
,
this.tools[i.editConnector] = function() {

    return new p.EditConnector(e.view)
}
,
this.tools[i.editConnectorRobot] = function() {

    return new p.EditConnectorRobot(e.view)
}
,
this.tools[i.extraManImage] = function() {

    return new p.ExtraPersonImageTool(i.extraManImage, e.view)
}
,
this.tools[i.extraWomenImage] = function() {

    return new p.ExtraPersonImageTool(i.extraWomenImage, e.view)
}
,
this.tools[i.extraDimArbitrary] = function() {

    return new p.ExtraDimArbitraryTool(i.extraDimArbitrary, e.view)
}
,
this.tools[i.extraDimHorizontal] = function() {

    return new p.ExtraDimHorizontalTool(i.extraDimHorizontal, e.view)
}
,
this.tools[i.extraDimVertical] = function() {

    return new p.ExtraDimVerticalTool(i.extraDimVertical, e.view)
}
,
this.tools[i.extraDimRadius] = function() {

    return new p.ExtraDimRadiusTool(i.extraDimRadius, e.view)
}
,
this.tools[i.extraDimAngle] = function() {

    return new p.ExtraDimAngleTool(i.extraDimAngle, e.view)
}
,
this.tools[i.note] = function() {

    return new p.NoteTool(e.view)
}
,
this.tools[i.editNote] = function() {

    return new p.EditNoteTool(e.view)
}
,
this.tools[i.door] = function() {

    return new p.FrameTool(i.door, e.view)
}
,
this.tools[i.editSkewText] = function() {

    return new p.EditSkewTextTool(e.view)
}
,
this.tools[i.editCornerJoinerProfileSizeTextTool] = function() {

    return new p.EditCornerJoinerProfileSizeTextTool(e.view)
}
,
this.tools[i.editThreedArcText] = function() {

    return new p.EditThreedArcTextTool(e.view)
}
,
this.tools[i.fillerGlass] = function() {

    return new p.FillerGlassTool(i.fillerGlass, e.view)
}
,
this.tools[i.fillerPanel] = function() {

    return new p.FillerPanelTool(i.fillerPanel, e.view)
}
,
this.tools[i.fillerEmpty] = function() {

    return new p.FillerEmptyTool(i.fillerEmpty, e.view)
}
,
this.tools[i.fillerShade] = function() {

    return new p.FillerShadeTool(i.fillerShade, e.view)
}
,
this.tools[i.editExtraPersonImage] = function() {

    return new p.EditExtraPersonImageTool(e.view)
}
,
this.tools[i.fillerScreen] = function() {

    return new p.FillerScreenTool(i.fillerScreen, e.view)
}
,
this.tools[i.glassHole] = function() {

    return new p.GlassHoleTool(e.view)
}
,
this.tools[i.editGlassHole] = function() {

    return new p.EditGlassHoleTool(e.view)
}
,
this.tools[i.editGlassHoleDim] = function() {

    return new p.EditGlassHoleDimTool(e.view)
}
,
this.tools[i.profileStruct] = function() {

    return new p.ProfileStructTool(e.view)
}
}
,
d.prototype.switchTool = function(e) {

    this.tool = this.tools[e](),
    this.tool.initialTool(),
    this.curTool = e
}
,
d.prototype.takeTool = function(e, t) {

    void 0   == =  t  &&  (t = !1),
    this.view.keys.ca(e),
    this.tool.cleanup(),
    l.DrawParams.Ins.readonly  &&  e  ! ==   i.pan  ||  (this.switchTool(e),
    t  ||  this.keyHelper.syncCounter(e))
}
,
d.prototype.releaseTool = function() {

    this.takeTool(this.defaultTool)
}
,
n = d;
function d(e) {

    this.view = e,
    this.tools = {
    },
this.mousePosition = a.default.point(),
this.clientPosition = a.default.point(),
this.curTool = i.pan,
this.registerTool(),
this.defaultTool = i.pan,
this.tool = this.tools[this.defaultTool](),
this.keyHelper = new h.ShortkeyHelper,
this.hookEvent()
}
t.ToolManager = n,
(t = i = t.ToolType  ||  (t.ToolType = {
})).none = "none",
t.pan = "pan",
t.squareSelect = "squareSelect",
t.wall = "wall",
t.frame_scalable = "frame_scalable",
t.frame_rectangle = "frame_rectangle",
t.frame_circle = "frame_circle",
t.frame_polygon = "frame_polygon",
t.frame_triangle = "frame_triangle",
t.frame_half_circle = "frame_half_circle",
t.frame_quarter_circle = "frame_quarter_circle",
t.frame_gothic = "frame_gothic",
t.frame_octagon = "frame_octagon",
t.frame_springline = "frame_springline",
t.frame_springline_flanker = "frame_springline_flanker",
t.frame_isosceles_triangle = "frame_isosceles_triangle",
t.frame_hexagon = "frame_hexagon",
t.frame_hexagon2 = "frame_hexagon2",
t.frame_hexagon3 = "frame_hexagon3",
t.frame_rounded_rectangle = "frame_rounded_rectangle",
t.frame_parallelogram = "frame_parallelogram",
t.frame_diamond = "frame_diamond",
t.frame_trapezoid = "frame_trapezoid",
t.frame_trapezoid_right = "frame_trapezoid_right",
t.frame_trapezoid_down = "frame_trapezoid_down",
t.frame_trapezoid_left = "frame_trapezoid_left",
t.frame_peak_pentagon = "frame_peak_pentagon",
t.frame_angled_pentagon = "frame_angled_pentagon",
t.frame_angled_pentagon_right = "frame_angled_pentagon_right",
t.frame_angled_pentagon_down = "frame_angled_pentagon_down",
t.frame_angled_pentagon_left = "frame_angled_pentagon_left",
t.frame_hollow_side = "frame_hollow_side",
t.frame_hollow_side_down = "frame_hollow_side_down",
t.frame_hollow_side_left = "frame_hollow_side_left",
t.frame_hollow_side_up = "frame_hollow_side_up",
t.frame_hollow = "frame_hollow",
t.frame_hollow2 = "frame_hollow2",
t.frame_hollow_left = "frame_hollow_left",
t.frame_hollow_down = "frame_hollow_down",
t.frame_hollow_right = "frame_hollow_right",
t.frame_convex = "frame_convex",
t.frame_convex_left = "frame_convex_left",
t.frame_convex_down = "frame_convex_down",
t.frame_convex_right = "frame_convex_right",
t.frame_quarter_arch = "frame_quarter_arch",
t.frame_extended_partial_arch = "frame_extended_partial_arch",
t.frame_quatrefoil = "frame_quatrefoil",
t.frame_three_dimensional_arc = "frame_three_dimensional_arc",
t.frame_ear = "frame_ear",
t.frame_ear_left = "frame_ear_left",
t.frame_ear_up = "frame_ear_up",
t.frame_ear_down = "frame_ear_down",
t.frame_ear2 = "frame_ear2",
t.frame_ear2_vertical = "frame_ear2_vertical",
t.frame_pointed_ear = "frame_pointed_ear",
t.frame_pointed_ear_left = "frame_pointed_ear_left",
t.frame_pointed_ear_up = "frame_pointed_ear_up",
t.frame_pointed_ear_down = "frame_pointed_ear_down",
t.frame_double_ears = "frame_double_ears",
t.frame_double_ears_down = "frame_double_ears_down",
t.frame_double_ears_left = "frame_double_ears_left",
t.frame_double_ears_right = "frame_double_ears_right",
t.frame_single_track = "frame_single_track",
t.frame_single_track_left = "frame_single_track_left",
t.frame_single_track_up = "frame_single_track_up",
t.frame_single_track_down = "frame_single_track_down",
t.frame_single_track_left_right = "frame_single_track_left_right",
t.frame_single_track_left_down = "frame_single_track_left_down",
t.frame_single_track_right_down = "frame_single_track_right_down",
t.frame_single_track_left_right_down = "frame_single_track_left_right_down",
t.frame_half_kfc = "frame_half_kfc",
t.frame_half_kfc2 = "frame_half_kfc2",
t.frame_kfc = "frame_kfc",
t.frame_kfc2 = "frame_kfc2",
t.frame_kfc3 = "frame_kfc3",
t.frame_kfc4 = "frame_kfc4",
t.frame_wave = "frame_wave",
t.frame_onion = "frame_onion",
t.frame_mosque = "frame_mosque",
t.mullion_cross_line = "mullion_cross_line",
t.mullion_cross_line_equal_two = "mullion_cross_line_equal_two",
t.mullion_cross_line_equal_three = "mullion_cross_line_equal_three",
t.mullion_cross_line_equal_four = "mullion_cross_line_equal_four",
t.mullion_horizontal = "mullion_horizontal",
t.mullion_vertical = "mullion_vertical",
t.mullion_diagnoal = "mullion_diagnoal",
t.mullion_counterdiagnoal = "mullion_counterdiagnoal",
t.mullion_spin = "mullion_spin",
t.mullion_compound_square = "mullion_compound_square",
t.mullion_compound_diamond = "mullion_compound_diamond",
t.mullion_compound_circle = "mullion_compound_circle",
t.mullion_compound_hexagon = "mullion_compound_hexagon",
t.mullion_compound_x_square = "mullion_compound_x_square",
t.mullion_inner_arc = "mullion_inner_arc",
t.mullion_half_hexagon = "mullion_half_hexagon",
t.mullion_compound_rectangle_single = "mullion_compound_rectangle_single",
t.mullion_compound_rectangle_double = "mullion_compound_rectangle_double",
t.mullion_compound_long_octagon = "mullion_compound_long_octagon",
t.mullion_compound_double_octagon = "mullion_compound_double_octagon",
t.mullion_wave = "mullion_wave",
t.mullion_half_wheel = "mullion_half_wheel",
t.mullion_semi_arc = "mullion_semi_arc",
t.mullion_semi_arc_pro = "mullion_semi_arc_pro",
t.mullion_semi_arc_pro2 = "mullion_semi_arc_pro2",
t.mullion_semi_segment_pro = "mullion_semi_segment_pro",
t.decoration_bar_semi_arc = "decoration_bar_semi_arc",
t.decoration_bar_chinese = "decoration_bar_chinese",
t.decoration_bar_chinese2 = "decoration_bar_chinese2",
t.decoration_bar_chinese3 = "decoration_bar_chinese3",
t.decoration_bar_chinese4 = "decoration_bar_chinese4",
t.decoration_bar_prairie = "decoration_bar_prairie",
t.decoration_bar_colonial = "decoration_bar_colonial",
t.decoration_bar_diamond = "decoration_bar_diamond",
t.editSplitter = "editSplitter",
t.editExtraPersonImage = "editExtraPersonImage",
t.editInnerSplitter = "editInnerSplitter",
t.editDragRobot = "editDragRobot",
t.editWallDragRobot = "editWallDragRobot",
t.editTopViewDragRobot = "editTopViewDragRobot",
t.editEdgeRobot = "editEdgeRobot",
t.editWallEdgeRobot = "editWallEdgeRobot",
t.editMullionRobot = "editMullionRobot",
t.editDoubleSashSpliterRobot = "editDoubleSashSpliterRobot",
t.sash = "sash",
t.guardSash = "guardSash",
t.commercialSash = "commercialSash",
t.kfcSash = "kfcSash",
t.doubleKfcSash = "doubleKfcSash",
t.doubleSash = "doubleSash",
t.doubleCommercialSash = "doubleCommercialSash",
t.screen = "screen",
t.doubleScreen = "doubleScreen",
t.antiTheft = "antiTheft",
t.innerSashAndScreen = "innerSashAndScreen",
t.downWithSlideSash = "downWithSlideSash",
t.shadePushSash = "shadePushSash",
t.doubleShadePushSash = "doubleShadePushSash",
t.editDim = "editDim",
t.editDimension = "editDimension",
t.extraManImage = "extraManImage",
t.extraWomenImage = "extraWomenImage",
t.editExtraDim = "editExtraDim",
t.extraDimArbitrary = "extraDimArbitrary",
t.extraDimHorizontal = "extraDimHorizontal",
t.extraDimVertical = "extraDimVertical",
t.extraDimRadius = "extraDimRadius",
t.extraDimAngle = "extraDimAngle",
t.editNote = "editNote",
t.editGlassHole = "editGlassHole",
t.editLabel = "editSerial",
t.editSash = "editSash",
t.editHinge = "editHinge",
t.editHandle = "editHandle",
t.editHardware = "editHardware",
t.editHardwareOnFrame = "editHardwareOnFrame",
t.editHardwareOnMullion = "editHardwareOnMullion",
t.editCommercialHandle = "editCommercialHandle",
t.editCrossHandle = "editCrossHandle",
t.foldSash = "foldSash",
t.foldScreen = "foldScreen",
t.foldShade = "foldShade",
t.slide = "slide",
t.shadeSlide = "shadeSlide",
t.dim = "dim",
t.editCornerRobot = "editCornerRobot",
t.connerJoiner = "connerJoiner",
t.editCornerJoiner = "editCornerJoiner",
t.wallCornerJoiner = "wallCornerJoiner",
t.panoramicCornerJoiner = "panoramicCornerJoiner",
t.note = "note",
t.connector = "connector",
t.editConnector = "editConnector",
t.editConnectorRobot = "editConnectorRobot",
t.door = "door",
t.editSkewText = "editSkewText",
t.editCornerJoinerProfileSizeTextTool = "editCornerJoinerProfileSizeTextTool",
t.editThreedArcText = "editThreedArcText",
t.fillerGlass = "fillerGlass",
t.fillerPanel = "fillerPanel",
t.fillerEmpty = "fillerEmpty",
t.fillerShade = "fillerShade",
t.fillerScreen = "fillerScreen",
t.glassHole = "glassHole",
t.editGlassHoleDim = "editGlassHoleDim",
t.profileStruct = "profileStruct"
}
