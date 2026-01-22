/**
 * Module: BizType
 * Original ID: 862993
 * Exports: SnapType, SnapHelper, CurveType, BizType
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SnapType = t.SnapHelper = t.CurveType = t.BizType = void 0;
var a = o(n(416996)),
i = o(n(420799)),
r = o(n(684190)),
l = o(n(999944)),
s = n(635589),
c = n(815362),
u = n(800128),
d = n(756288),
p = n(518193),
g = n(762374),
m = t.CurveType = function(e) {

    return e.RayHelper = "RayHelper",
    e.RayPlus = "RayPlus",
    e.RaySpecial = "RaySpecial",
    e.LineSegment = "LineSegment",
    e.LineExtend = "LineExtend",
    e
}({
}),
h = t.BizType = function(e) {

    return e.PointOrtho = "PointOrtho",
    e.AuxiliaryLine = "AuxiliaryLine",
    e.ArcWallHeight = "ArcWallHeight",
    e.ArcWallLength = "ArcWallLength",
    e.WallBorder = "WallBorder",
    e.WallCenter = "WallCenter",
    e
}({
}),
f = t.SnapType = function(e) {

    return e.Border = "border",
    e.ArcLength = "arclength",
    e.ArcHeight = "archeight",
    e.AuxiliaryLine = "auxiliaryline",
    e.CrossPoint = "crosspoint",
    e.EndPoint = "endpoint",
    e.MidPoint = "midpoint",
    e.CenterPoint = "centerpoint",
    e.FootPoint = "footpoint",
    e.Undefined = "undefined",
    e
}({
});
t.SnapHelper = function() {

    return (0, l.default)((function e(t, n) {

        var o = this;
        (0, r.default)(this, e), this._context = t, this._config = n, this.signal = new s.HSCore.Util.Signal, this._direction = void 0, this._curveItems = [], this._dimensions = [], this._orthoDashItems = [], this._endPointItem = void 0, this._wallPolygons = [], this._allWallCurves = [], this._points = [], this._curveBeans = [], this._extraCurveBeans = [], this._tempBeans = [], this._cadPoints = [], this._structurePoints = [], this._dimensionLinkArc = new Map, this._firstData = void 0, this._isPointSnap = !1, this._dimensionVisible = !0, this._layer = void 0, this._onSnapTab = function(e, t, n) {

            var a = n.curve.getStartPt(),
            i = t ? o._calDimension(e / 1e3, n) : void 0,
            r = null  ==  i ? void 0 : i.subtracted(a);
            o.signal.dispatch({

                keyCode: p.HSApp.Util.Keyboard.KeyCodes.TAB,
                point: i,
                offset: r,
                fromSnap: !0
            })
    }, this._onSnapEnter = function(e, t, n) {

    var a = n.curve.getStartPt(),
    i = t ? o._calDimension(e / 1e3, n) : void 0,
    r = null  ==  i ? void 0 : i.subtracted(a);
    o.signal.dispatch({

        keyCode: p.HSApp.Util.Keyboard.KeyCodes.ENTER,
        point: i,
        offset: r,
        fromSnap: !0
    })
}, this._onViewBoxChanged = function() {

o._dimensions.forEach((function(e) {

    return e.update()
}))
};
for (var a = 0; a < 2; a++) this._orthoDashItems.push(new u.PathItem(this._context).attr(d.DashAttr));
for (var i = 0; i < 4; i++) this._curveItems.push(new u.PathItem(this._context).attr(d.SnapAttr)), this._dimensions.push(new u.Dimension(this._context, {

    type: u.InputBoxType.Number,
    editable: !0,
    onEnter: this._onSnapEnter,
    onTab: this._onSnapTab
}));
this._endPointItem = new u.EndPointItem(this._context), this._endPointItem.updateData({

    type: u.EndPointType.Snap
}), this.hide(), this._context.hscanvas.signalViewBoxChanged.listen(this._onViewBoxChanged), this._layer = p.HSApp.App.getApp().floorplan.scene.activeLayer
}), [{

    key: "curveBeans",
    get: function() {

        return this._curveBeans.concat(this._extraCurveBeans).concat(this._tempBeans)
    }
}, {

key: "dimensions",
get: function() {

    return this._dimensions
}
}, {

key: "hide",
value: function() {

    this._curveItems.forEach((function(e) {

        return e.hide()
    })), this._dimensions.forEach((function(e) {

    return e.hide()
})), this._orthoDashItems.forEach((function(e) {

return e.hide()
})), this._endPointItem.hide()
}
}, {

key: "dimensionVisible",
set: function(e) {

    e ? this._dimensions.forEach((function(e) {

        return e.show()
    })) : this._dimensions.forEach((function(e) {

    return e.hide()
})), this._dimensionVisible = e
}
}, {

key: "clear",
value: function() {

    this._curveBeans = [], this._extraCurveBeans = [], this._tempBeans = [], this._wallPolygons = [], this._allWallCurves = [], this._points = [], this.clearFirstData(), this._dimensionLinkArc.clear(), this._direction = void 0, this._cadPoints = [], this._structurePoints = []
}
}, {

key: "dispose",
value: function() {

    this.clear(), this._curveItems.forEach((function(e) {

        return e.dispose()
    })), this._dimensions.forEach((function(e) {

    return e.dispose()
})), this._orthoDashItems.forEach((function(e) {

return e.dispose()
})), this._endPointItem.dispose(), this.signal.dispose(), this._context.hscanvas.signalViewBoxChanged.unlisten(this._onViewBoxChanged)
}
}, {

key: "clearFirstData",
value: function() {

    this._firstData = void 0
}
}, {

key: "orthoModeOn",
get: function() {

    var e;
    return (null   == =  (e = this._config)  ||  void 0   == =  e ? void 0 : e.orthoModeOn)  &&  appSettingsUtil.orthoModeOn
}
}, {

key: "avoidSnapRay",
get: function() {

    var e;
    return !(null   == =  (e = this._config)  ||  void 0   == =  e  ||  !e.avoidSnapRay)
}
}, {

key: "isPointSnap",
get: function() {

    return this._isPointSnap
}
}, {

key: "_calCurveInPath",
value: function(e, t) {

    if (!t) return {

        startOut: !0,
        endOut: !0
    };
var n = new c.Loop(t),
o = e.getStartPt(),
a = e.getEndPt();
return {

    startOut: c.MathAlg.PositionJudge.ptToLoop(o, n).type   == =  c.MathAlg.PtLoopPositonType.OUT,
    endOut: c.MathAlg.PositionJudge.ptToLoop(a, n).type   == =  c.MathAlg.PtLoopPositonType.OUT
}
}
}, {

key: "refreshForMoveWall",
value: function(e, t, n) {

    var o = this;
    this.clear(), this._direction = n, this._calWallPolygons(e), this._wallPolygons.forEach((function(e) {

        return e.getLoops().forEach((function(e, n) {

            var a = 0   == =  n;
            e.getAllCurves().forEach((function(e) {

                var n = o._calCurveInPath(e, null  ==  t ? void 0 : t.crossPath),
                i = n.startOut,
                r = n.endOut;
                (i  ||  r)  &&  (e instanceof c.Arc2d ? o._curveBeans.push(o._getCBean(m.LineSegment, new c.Line2d(e.getStartPt(), e.getEndPt()), h.ArcWallLength)) : e instanceof c.Line2d  &&  (o._curveBeans.push(o._getCBean(m.LineSegment, e, h.WallBorder)), a  &&  o._calVerticalRay(e)))
            }))
    }))
})), e.forEach((function(e) {

var n = e.curve,
a = o._calCurveInPath(n, null  ==  t ? void 0 : t.crossPath),
i = a.startOut,
r = a.endOut;
(i  ||  r)  &&  (n instanceof c.Arc2d ? o._curveBeans.push(o._getCBean(m.LineSegment, new c.Line2d(n.getStartPt(), n.getEndPt()), h.ArcWallLength)) : n instanceof c.Line2d  &&  o._curveBeans.push(o._getCBean(m.LineSegment, o._getExtendWallCurve(n), h.WallCenter)))
})), this.refreshAuxiliaryLineData(), this._filterByDirection(), this._filterLine(), this._filterRay(), this._calPointData(), this._refreshCadPoints()
}
}, {

key: "_filterByDirection",
value: function() {

    var e = this;
    this._direction  &&  (this._curveBeans = this._curveBeans.filter((function(t) {

        return t.curve instanceof c.Line2d  &&  t.curve.getDirection().isParallel(e._direction)
    })))
}
}, {

key: "snapByWall",
value: function(e) {

    var t = this._getOriginData(e),
    n = this._snap(t, {

        orthoModeOn: !1,
        curveType: m.LineSegment,
        step: 2,
        showPoint: !0
    });
if (n) return this._handleSnapUIData(n.ui), n.offset.clone()
}
}, {

key: "prePoint",
set: function(e) {

    var t, n = this;
    if (null  ! ==   (t = this._config)  &&  void 0  ! ==   t  &&  t.prePointOrthoSnap) {

        if (!e) return this._extraCurveBeans.find((function(e) {

            var t;
            return e   == =  (null   == =  (t = n._firstData)  ||  void 0   == =  t ? void 0 : t.beanData.bean)
        }))  &&  this.clearFirstData(), void(this._extraCurveBeans = []);
    var o = [c.Vector2.X(1), new c.Vector2(1, 1), c.Vector2.Y(1), new c.Vector2(-1, 1), c.Vector2.X(-1), new c.Vector2(-1, -1), c.Vector2.Y(-1), new c.Vector2(1, -1)];
    this._extraCurveBeans = o.map((function(t, o) {

        return n._getCBean(m.RayHelper, new c.Line2d(e, t, [0, 1e6]), h.PointOrtho, o % 2  ==  0 ? 8 : void 0)
    }))
}
}
}, {

key: "snap",
value: function(e, t, n) {

    var o = {

        points: [e],
        lines: []
    },
a = this._snap(o, {

    orthoModeOn: this.orthoModeOn,
    step: t,
    prePoint: n
});
if (a) return this._handleSnapUIData(a.ui), {

    offset: a.offset.clone(),
    type: a.type  ||  f.Undefined,
    curve: a.curve.clone()
}
}
}, {

key: "snapCadPoints",
value: function(e) {

    for (var t = 0; t < this._cadPoints.length; t++) {

        var n = this._cadPoints[t].subtracted(e),
        o = this._getModelLength(8);
        if (n.getLength() < o) return n
    }
}
}, {

key: "snapStructurePoints",
value: function(e) {

    for (var t = 0; t < this._structurePoints.length; t++) {

        var n = this._structurePoints[t],
        o = n.point.subtracted(e),
        a = this._getModelLength(8);
        if (o.getLength() < a) return {

            offset: o,
            type: n.type
        }
}
}
}, {

key: "_calWallPolygons",
value: function(e, t) {

    var n = this,
    o = e.map((function(e) {

        return {

            outer: e.crossPath
        }
})),
a = t ? t.reduce((function(e, t) {

    return t instanceof s.HSCore.Model.NCustomizedSquareColumn  &&  e.push({

        outer: t.profile
    }), e
}), []) : [],
r = t ? t.reduce((function(e, t) {

    return t instanceof s.HSCore.Model.NCustomizedBeam  &&  e.push({

        outer: t.profile
    }), e
}), []) : [],
l = s.HSPaveSDK.ServiceManager.getClipperService().clip(o, [], s.HSPaveSDK.ClipMode.Union).map((function(e) {

    return new c.Polygon([e.outer].concat(e.holes  ||  []).map((function(e) {

        return new c.Loop(e)
    })))
})),
u = s.HSPaveSDK.ServiceManager.getClipperService().clip(a, [], s.HSPaveSDK.ClipMode.Union).map((function(e) {

    return new c.Polygon([e.outer].concat(e.holes  ||  []).map((function(e) {

        return new c.Loop(e)
    })))
})),
d = s.HSPaveSDK.ServiceManager.getClipperService().clip(r, [], s.HSPaveSDK.ClipMode.Union).map((function(e) {

    return new c.Polygon([e.outer].concat(e.holes  ||  []).map((function(e) {

        return new c.Loop(e)
    })))
}));
this._wallPolygons = [].concat((0, i.default)(l), (0, i.default)(u), (0, i.default)(d)), this._wallPolygons.forEach((function(e) {

    return e.getAllCurves().forEach((function(e) {

        return n._allWallCurves.push(e)
    }))
}))
}
}, {

key: "_calVerticalRay",
value: function(e) {

    this._curveBeans.push(this._getCBean(m.RayPlus, e.clone().rotate(c.CONST.PI_2, e.getStartPt()))), this._curveBeans.push(this._getCBean(m.RayPlus, e.clone().rotate(-c.CONST.PI_2, e.getStartPt()))), this._curveBeans.push(this._getCBean(m.RayPlus, e.reversed().rotate(c.CONST.PI_2, e.getEndPt()))), this._curveBeans.push(this._getCBean(m.RayPlus, e.reversed().rotate(-c.CONST.PI_2, e.getEndPt())))
}
}, {

key: "refreshForMovePoint",
value: function(e, t, n, o) {

    var a = this;
    this.clear(), this._direction = o, this._calWallPolygons(e, t), this._wallPolygons.forEach((function(e) {

        return e.getLoops().forEach((function(e, t) {

            var o = 0   == =  t;
            e.getAllCurves().forEach((function(e) {

                var t = a._calCurveInPath(e, null  ==  n ? void 0 : n.crossPath),
                i = t.startOut,
                r = t.endOut;
                (i  ||  r)  &&  (i  &&  a._points.push(e.getStartPt()), e instanceof c.Arc2d ? (a._curveBeans.push(a._getCBean(m.LineSegment, e, h.WallBorder)), a._curveBeans.push(a._getCBean(m.LineExtend, new c.Line2d(e.getStartPt(), e.getEndPt()), h.ArcWallLength)), a._curveBeans.push(a._getCBean(m.LineExtend, new c.Line2d(e.getStartPt().added(e.getEndPt()).multiplied(.5), e.getMidPt()), h.ArcWallHeight))) : e instanceof c.Line2d  &&  (i  &&  r ? (a._curveBeans.push(a._getCBean(m.LineExtend, e, h.WallBorder)), o  &&  !a.avoidSnapRay  &&  a._calVerticalRay(e)) : i ? !a.avoidSnapRay  &&  a._curveBeans.push(a._getCBean(m.RaySpecial, new c.Line2d(e.getStartPt(), e.getDirection(), [0, 1]))) : r  &&  !a.avoidSnapRay  &&  a._curveBeans.push(a._getCBean(m.RaySpecial, new c.Line2d(e.getEndPt(), e.getDirection().reversed(), [0, 1])))))
            }))
    }))
})), e.forEach((function(e) {

var t = e.curve,
o = a._calCurveInPath(t, null  ==  n ? void 0 : n.crossPath),
i = o.startOut,
r = o.endOut;
(i  ||  r)  &&  (i  &&  a._points.push(t.getStartPt()), r  &&  a._points.push(t.getEndPt()), t instanceof c.Arc2d ? (a._curveBeans.push(a._getCBean(m.LineSegment, t, h.WallCenter)), a._curveBeans.push(a._getCBean(m.LineExtend, new c.Line2d(t.getStartPt(), t.getEndPt()), h.WallBorder))) : t instanceof c.Line2d  &&  (i  &&  r ? a._curveBeans.push(a._getCBean(m.LineExtend, a._getExtendWallCurve(t), h.WallCenter)) : i ? !a.avoidSnapRay  &&  a._curveBeans.push(a._getCBean(m.RaySpecial, new c.Line2d(t.getStartPt(), t.getDirection(), [0, 1]))) : r  &&  !a.avoidSnapRay  &&  a._curveBeans.push(a._getCBean(m.RaySpecial, new c.Line2d(t.getEndPt(), t.getDirection().reversed(), [0, 1])))))
})), this.refreshAuxiliaryLineData(), this._filterByDirection(), this._filterLine(), this._filterRay(), this._calPointData(), this._refreshCadPoints()
}
}, {

key: "_refreshCadPoints",
value: function() {

    var e, t = this;
    this._cadPoints = (null   == =  (e = p.HSApp.App.getApp().floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e ? void 0 : e.cadPoints.filter((function(e) {

        return t._isValidPt(e)
    })).map((function(e) {

    return c.Vector2.make(p.HSApp.View.SVG.Util.CanvasPointToModel(e))
})))  ||  []
}
}, {

key: "_isValidPt",
value: function(e) {

    return e  &&  Number.isFinite(e.x)  &&  Number.isFinite(e.y)
}
}, {

key: "refreshForAuxiliaryLine",
value: function() {

    var e = this;
    this.clear(), Object.values(this._layer.walls).forEach((function(t) {

        var n, o = t.curve,
        a = t.faces;
        o instanceof c.Arc2d ? (e._curveBeans.push(e._getCBean(m.LineSegment, new c.Line2d(o.getStartPt(), o.getEndPt()), h.ArcWallLength)), e._curveBeans.push(e._getCBean(m.LineSegment, new c.Line2d(o.getStartPt().added(o.getEndPt()).multiplied(.5), o.getMidPt()), h.ArcWallHeight))) : o instanceof c.Line2d  &&  Object.values(a).forEach((function(t) {

            return Object.values(t).forEach((function(t) {

                var n = t.faceInfo;
                n  &&  n.curve  &&  e._curveBeans.push(e._getCBean(m.LineSegment, n.curve, h.WallBorder, void 0))
            }))
    }));
var r = Object.values(a).flatMap((function(e) {

    return Object.values(e)
})).flatMap((function(e) {

var t = e.faceInfo;
return t  &&  t.curve ? [t.curve.getMidPt(), t.curve.getStartPt(), t.curve.getEndPt()].map((function(e, t) {

    return {

        point: e,
        type: t ? f.EndPoint : f.MidPoint
    }
})) : []
}));
(n = e._structurePoints).push.apply(n, (0, i.default)(r))
}));
var t = this._layer,
n = [t.structures, t.beams].map((function(e) {

    return Object.values(e)
})),
o = (0, a.default)(n, 2),
r = o[0],
l = o[1];
[].concat((0, i.default)(r), (0, i.default)(l)).forEach((function(t) {

    var n = new c.Vector2(t.x, t.y);
    e._structurePoints.push({

        point: n,
        type: f.CenterPoint
    })
})), [].concat((0, i.default)(r.flatMap((function(e) {

return e.path
}))), (0, i.default)(l.flatMap((function(e) {

return e.profile
})))).forEach((function(t) {

e._curveBeans.push(e._getCBean(m.LineSegment, t, h.WallBorder, void 0)), t.isLine2d()  &&  [t.getStartPt(), t.getMidPt()].forEach((function(t, n) {

    e._structurePoints.push({

        point: t,
        type: n ? f.MidPoint : f.EndPoint
    })
}))
})), this._refreshCadPoints(), this.refreshAuxiliaryLineData(), this._filterByDirection(), this._filterLine(), this._filterRay(), this._calPointData()
}
}, {

key: "refreshPointOrthoData",
value: function(e) {

    var t = this;
    this._tempBeans = [];
    var n = p.HSApp.Util.Layer.getRoomPointIn(e, this._layer);
    n instanceof s.HSCore.Model.Floor  &&  n.roomInfos.flatMap((function(e) {

        return e.faces.filter((function(e) {

            return e.faceInfo.curve.isLine2d()  &&  e.getMaster() instanceof s.HSCore.Model.Wall
        }))
})).map((function(e) {

return e.faceInfo.curve
})).forEach((function(e) {

[e.getStartPt(), e.getMidPt(), e.getEndPt()].forEach((function(e) {

    [c.Vector2.X(), c.Vector2.Y()].forEach((function(n) {

        t._tempBeans.push(t._getCBean(m.LineExtend, new c.Line2d(e, n, [-1e-6, 1e-6]), h.PointOrtho))
    }))
}))
}))
}
}, {

key: "refreshAuxiliaryLineData",
value: function() {

    var e = this;
    Object.values(p.HSApp.App.getApp().floorplan.scene.activeLayer.auxiliaryLines).forEach((function(t) {

        e._curveBeans.push(e._getCBean(m.LineExtend, e._getExtendWallCurve(t.line), h.AuxiliaryLine))
    }))
}
}, {

key: "_calPointData",
value: function() {

    this._curveBeans.filter((function(e) {

        return [m.LineExtend, m.LineSegment].includes(e.type)
    })).length  &&  this._curveBeans.forEach((function(e) {

    if (e.bizType  &&  [h.WallBorder, h.WallCenter].includes(e.bizType)) {

        var t = e.curve.getMidPt();
        e.snapPoint = t
    }
}))
}
}, {

key: "_needUseSnapPoint",
value: function(e) {

    var t = this._curveBeans.filter((function(e) {

        return [m.LineExtend, m.LineSegment].includes(e.type)
    }));
return !!t.length  &&  !t.some((function(t) {

    return t  ! ==   e  &&  t.curve.containsPoint(e.snapPoint)
}))
}
}, {

key: "_getBeanSnapPointShow",
value: function(e) {

    var t, n, o = e.snapPoint;
    if (e.curve instanceof c.Line2d  &&  (t = this._getMinInterPoint(new c.Line2d(o, e.curve.getDirection().vecRotated(c.CONST.PI_2), [0, 5]), this._allWallCurves)), t) return e.bizType   == =  h.WallCenter  &&  e.curve instanceof c.Line2d  &&  (n = this._getMinInterPoint(new c.Line2d(o, e.curve.getDirection().vecRotated(-c.CONST.PI_2), [0, 5]), this._allWallCurves)), new c.Line2d(t, n  ||  o)
}
}, {

key: "hideDimensionByCurves",
value: function(e) {

    if (e.length) {

        var t = this.dimensions.filter((function(e) {

            return e.isShow
        })),
    n = [c.MathAlg.CurveCuvePositonType.OVERLAP, c.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP];
    t.forEach((function(t) {

        e.length  &&  e.some((function(e) {

            return n.includes(c.MathAlg.PositionJudge.curveCurveOverlap(e, t.curve))
        }))  &&  t.hide()
}))
}
}
}, {

key: "_getOriginData",
value: function(e) {

    var t = [],
    n = [];
    return e.rawPath.forEach((function(e) {

        n.push(e.getStartPt()), e instanceof c.Line2d ? t.push(e) : e instanceof c.Arc2d  &&  t.push(new c.Line2d(e.getStartPt(), e.getEndPt()))
    })), n.push(e.curve.getStartPt(), e.curve.getEndPt()), e.curve instanceof c.Line2d ? t.push(e.curve) : e.curve instanceof c.Arc2d  &&  t.push(new c.Line2d(e.curve.getStartPt(), e.curve.getEndPt())), {

    lines: t,
    points: n
}
}
}, {

key: "_getParallelOffset",
value: function(e, t) {

    var n = e.getStartPt();
    return t.getPtAt(t.getParamAt(n)).subtracted(n)
}
}, {

key: "_lineToParallelBean",
value: function(e, t) {

    var n = this;
    if (this._isParallel(e, t.curve)) {

        var o = this._getParallelOffset(e, t.curve),
        a = Math.floor(1e6 * o.getLength()) / 1e6;
        if (!(a > (void 0  ! ==   t.pixelLength ? this._getModelLength(t.pixelLength) : this._getModelLength(3)))) {

            if ([m.RaySpecial, m.RayPlus, m.RayHelper].includes(t.type))
            if ([e.getStartPt().added(o), e.getEndPt().added(o)].every((function(e) {

                return !n._isValidPoint(e, t)
            }))) return;
        return {

            dist: a,
            bean: t,
            offset: o
        }
}
}
}
}, {

key: "_getFirstData",
value: function(e, t) {

    var n = this,
    o = [];
    return this.curveBeans.forEach((function(t) {

        e.lines.forEach((function(e, a) {

            var i = n._lineToParallelBean(e, t);
            i  &&  o.push({

                origin: {

                    lineId: a
                },
            beanData: i
        })
}))
})), o.length  ||  (o.length = 0, this.curveBeans.forEach((function(a) {

t  &&  a.type  ! ==   t  ||  e.points.forEach((function(e, t) {

    var i = n._pointToBean(e, a);
    i  &&  o.push({

        origin: {

            pointId: t
        },
    beanData: i
})
}))
}))), this._getBestSnapData(e, o)
}
}, {

key: "_getBestSnapData",
value: function(e, t) {

    if (t.length) {

        var n = Math.min.apply(Math, (0, i.default)(t.map((function(e) {

            return e.beanData.dist
        })))),
    o = t.filter((function(e) {

        return e.beanData.dist   == =  n
    })),
a = [h.WallCenter, h.WallBorder, h.ArcWallLength, h.ArcWallHeight, h.AuxiliaryLine, h.PointOrtho, void 0],
r = [m.LineSegment, m.LineExtend, m.RaySpecial, m.RayPlus, m.RayHelper],
l = [!0, !1];
return o.sort((function(t, n) {

    if (void 0  ! ==   t.origin.lineId  !=  (void 0  ! ==   n.origin.lineId)) return l.indexOf(void 0  ! ==   t.origin.lineId) - l.indexOf(void 0  ! ==   n.origin.lineId);
    if (t.beanData.bean.bizType  ! ==   n.beanData.bean.bizType) return a.indexOf(t.beanData.bean.bizType) - a.indexOf(n.beanData.bean.bizType);
    var o = t.beanData.bean.type,
    i = n.beanData.bean.type;
    if (o  ! ==   i) return r.indexOf(o) - r.indexOf(i);
    if (void 0  ! ==   t.origin.pointId) {

        var s = e.points[t.origin.pointId],
        c = e.points[n.origin.pointId];
        if ([m.RaySpecial, m.RayPlus, m.RayHelper].includes(o)) return s.distanceTo(t.beanData.bean.curve.getStartPt()) - c.distanceTo(n.beanData.bean.curve.getStartPt());
        if ([m.LineExtend, m.LineSegment].includes(o)) {

            var u = l.indexOf(t.beanData.bean.curve.containsPoint(s)),
            d = l.indexOf(n.beanData.bean.curve.containsPoint(c));
            return u  ! ==   d ? u - d : Math.min(s.distanceTo(t.beanData.bean.curve.getStartPt()), s.distanceTo(t.beanData.bean.curve.getEndPt())) - Math.min(c.distanceTo(n.beanData.bean.curve.getStartPt()), c.distanceTo(n.beanData.bean.curve.getEndPt()))
        }
}
return 0
})), o[0]
}
}
}, {

key: "_getOffsetOrigin",
value: function(e, t) {

    var n = c.Matrix3.makeTranslate(t);
    return {

        points: e.points.map((function(e) {

            return e.transformed(n)
        })),
    lines: e.lines.map((function(e) {

        return e.transformed(n)
    }))
}
}
}, {

key: "_lineToBean",
value: function(e, t, n) {

    var o = [];
    c.MathAlg.CalculateIntersect.curve2ds(this._getExtendCurve(t.curve), e).forEach((function(e) {

        var a = e.point.subtracted(n);
        o.push({

            bean: t,
            offset: a,
            dist: Math.floor(1e6 * a.getLength()) / 1e6,
            inter: e.point
        })
})), o.sort((function(e, t) {

return e.dist - t.dist
}));
var a = o[0];
if (a) {

    var i = void 0  ! ==   t.pixelLength ? this._getModelLength(t.pixelLength) : this._getModelLength(3);
    if (a.dist > i  ||  !this._isValidPoint(a.inter, a.bean)) return
}
return a
}
}, {

key: "_getSecondData",
value: function(e, t) {

    var n = this,
    o = this._firstData,
    a = o.beanData,
    i = a.offset,
    r = a.bean,
    l = o.origin.pointId,
    s = this._getOffsetOrigin(e, i),
    u = [];
    return this.curveBeans.forEach((function(e) {

        if (e  ! ==   r  &&  !n._isParallel(e.curve, r.curve)) {

            if (r.curve instanceof c.Line2d) {

                var o = r.curve.getDirection();
                s.lines.forEach((function(t, a) {

                    var i = n._lineToParallelBean(t, e);
                    if (i) {

                        var d = i.offset.angle(o);
                        d > c.CONST.PI_2  &&  (o.reverse(), d = i.offset.angle(o));
                        var p = o.normalized().multiplied(i.offset.getLength() / Math.cos(d));
                        (void 0   == =  l  ||  n._isValidPoint(p.added(s.points[l]), r))  &&  (i.offset = p, u.push({

                            origin: {

                                lineId: a
                            },
                        beanData: i
                    }))
            }
    }))
}
t  &&  e.type  ! ==   t  ||  s.points.forEach((function(t, o) {

    var a;
    r.curve instanceof c.Arc2d ? o   == =  l  &&  (a = n._lineToBean(r.curve, e, t)) : r.curve instanceof c.Line2d  &&  (a = n._lineToBean(new c.Line2d(t, r.curve.getDirection(), [-100, 100]), e, t)), a  &&  (void 0   == =  l  ||  n._isValidPoint(a.offset.added(t), r))  &&  u.push({

        origin: {

            pointId: o
        },
    beanData: a
})
}))
}
})), this._getBestSnapData(s, u)
}
}, {

key: "_refreshFirst",
value: function(e) {

    var t = this._firstData,
    n = t.beanData,
    o = t.origin,
    a = o.pointId,
    i = o.lineId,
    r = this._getModelLength(8);
    if (void 0  ! ==   a) {

        var l = e.points[a];
        if (l) {

            var s = n.bean.curve.getProjectedPtBy(l);
            n.offset = s.subtracted(l), (n.offset.getLength() > r  ||  !this._isValidPoint(s, n.bean))  &&  this.clearFirstData()
        }
} else if (void 0  ! ==   i) {

var u = e.lines[i];
if (u  &&  n.bean.curve instanceof c.Line2d) {

    var d = this._getParallelOffset(u, n.bean.curve);
    n.offset = d, n.offset.getLength() > r  &&  this.clearFirstData()
}
}
}
}, {

key: "_getSnapUIData",
value: function(e, t, n, o) {

    var a, i = this,
    r = [],
    l = [],
    s = c.Vector2.O();
    t.forEach((function(e) {

        return s.add(e.beanData.offset)
    }));
var u = this._getOffsetOrigin(e, s),
d = n  >=  1  &&  t.length  >=  2;
return d  ||  (d = void 0  ! ==   this._direction), d  ||  (d = this._points.length > 0  &&  this._points.some((function(e) {

    return t.some((function(t) {

        return void 0  ! ==   t.origin.pointId  &&  u.points[t.origin.pointId].equals(e)
    }))
}))), t.forEach((function(e) {

var t, n = e.beanData.bean,
s = e.origin,
c = s.pointId,
p = s.lineId;
void 0  ! ==   p ? t = i._getSnapUIDataByLine(u.lines[p], n, d) : void 0  ! ==   c  &&  (t = i._getSnapUIDataByPoint(u.points[c], n, d), o  &&  (a = u.points[c])), t  &&  (t.show.forEach((function(e) {

    return r.push(e)
})), i._filterDimensionData(t.dimension).forEach((function(e) {

return l.push(e)
})))
})), {

show: r,
dimension: l,
point: a
}
}
}, {

key: "_getSnapUIDataByPoint",
value: function(e, t, n) {

    var o = this,
    a = [],
    i = [],
    r = this._wallPolygons.some((function(t) {

        return c.MathAlg.PositionJudge.ptToPolygon(e, t)  ! ==   c.MathAlg.PtLoopPositonType.OUT
    })),
l = t.curve,
s = t.type;
if ([m.RaySpecial, m.RayHelper].includes(s)) return a.push(new c.Line2d(e, l.getStartPt())), {

    show: a,
    dimension: i
};
var u = l.getParamAt(e),
d = l.getRange(),
p = l.clone().setRange(Math.min(u, d.min), Math.max(u, d.min));
p.getStartPt().equals(e)  ||  p.reverse();
var g = l.clone().setRange(Math.min(u, d.max), Math.max(u, d.max));
if (g.getStartPt().equals(e)  ||  g.reverse(), [m.LineSegment, m.LineExtend].includes(s)  &&  l.containsPoint(e)) return [p, g].forEach((function(e) {

    c.MathUtil.isNearlyZero(e.getLength())  ||  (a.push(e), n  ||  o._getDimensionOnCurve(e).forEach((function(e) {

        l instanceof c.Arc2d  &&  (e.linkArc = l), i.push(e)
    })))
})), {

show: a,
dimension: i
};
var h = [p, g].sort((function(e, t) {

    return e.getLength() - t.getLength()
}))[0],
f = [p, g].find((function(e) {

    return e  ! ==   h
}));
return m.RayPlus   == =  s ? a.push(new c.Line2d(e, this._getFarEndPoint(p))) : a.push(f), n  ||  this._getDimensionNotOnCurve(h, r).forEach((function(e) {

    return i.push(e)
})), {

show: a,
dimension: i
}
}
}, {

key: "_getSnapUIDataByLine",
value: function(e, t, n) {

    var o = this,
    a = [],
    i = [],
    r = e.getStartParam(),
    l = e.getEndParam();
    if ([m.RaySpecial, m.RayPlus, m.RayHelper].includes(t.type)) {

        var s = t.curve.getStartPt(),
        u = e.getParamAt(s);
        if (u < r) {

            a.push(new c.Line2d(s, e.getPtAt(l)));
            var d = this._getRealDimensionLine(new c.Line2d(e.getPtAt(r), s));
            d  &&  i.push(d)
        } else if (u > l) {

        a.push(new c.Line2d(s, e.getPtAt(r)));
        var p = this._getRealDimensionLine(new c.Line2d(e.getPtAt(l), s));
        p  &&  i.push(p)
    } else a.push(e)
} else if ([m.LineExtend, m.LineSegment].includes(t.type)) {

var g = [];
this._curveBeans.forEach((function(t) {

    if ([m.LineExtend, m.LineSegment].includes(t.type)  &&  o._isCollinear(t.curve, e)) {

        var n = e.getParamAt(t.curve.getStartPt()),
        a = e.getParamAt(t.curve.getEndPt());
        g.push({

            min: Math.min(n, a),
            max: Math.max(n, a)
        })
}
})), g.sort((function(e, t) {

return e.min - t.min
}));
var h = [];
g.forEach((function(e) {

    var t = h[h.length - 1];
    t  &&  e.min < t.max  &&  (t.max = Math.max(e.max, t.max)), h.push(e)
}));
var f = r,
v = g.slice().reverse().find((function(e) {

    return e.min < r
}));
if (v  &&  (f = v.min, !n  &&  v.max < r)) {

    var y = this._getRealDimensionLine(new c.Line2d(e.getPtAt(r), e.getPtAt(v.max)));
    y  &&  i.push(y)
}
var b = l,
_ = g.find((function(e) {

    return e.max > l
}));
if (_  &&  (b = _.max, !n  &&  _.min > l)) {

    var S = this._getRealDimensionLine(new c.Line2d(e.getPtAt(l), e.getPtAt(_.min)));
    S  &&  i.push(S)
}
a.push(new c.Line2d(e.getPtAt(f), e.getPtAt(b)))
}
return {

    show: a,
    dimension: i
}
}
}, {

key: "_snap",
value: function(e, t) {

    var n = t.orthoModeOn,
    o = t.curveType,
    a = t.step,
    i = t.showPoint,
    r = t.prePoint;
    if (this._isPointSnap = !1, this._firstData  &&  (n ? this.clearFirstData() : this._refreshFirst(e)), this._firstData  ||  (n  &&  this._extraCurveBeans.length ? this._firstData = this._getFirstDataByOrtho(e) : this._firstData = this._getFirstData(e, o)), this._firstData) {

        var l = this._firstData,
        c = l.beanData,
        u = l.origin.pointId,
        d = c.bean.curve;
        if (void 0  ! ==   u  &&  c.bean.snapPoint) {

            var p = c.bean.snapPoint.subtracted(e.points[u].added(c.offset));
            if (p.getLength()  <=  this._getModelLength(8)  &&  this._needUseSnapPoint(c.bean)) {

                var g = this._getBeanSnapPointShow(c.bean);
                if (g) {

                    c.offset.add(p);
                    var m = this._getSnapUIData(e, [this._firstData], a, i);
                    return m.show.push(g), this._isPointSnap = !0, {

                        offset: this._firstData.beanData.offset,
                        ui: m,
                        type: f.MidPoint,
                        curve: d
                    }
            }
    }
}
var v = this._getSecondData(e, o);
if (v) {

    var y = this._firstData.beanData.offset.added(v.beanData.offset);
    this._isPointSnap = !0;
    var b = void 0,
    _ = e.points[0].added(y),
    S = r  &&  _.subtract(r),
    w = r  &&  [d, v.beanData.bean.curve].some((function(e) {

        return e.isLine2d()  &&  (t = S, n = e.getDirection(), s.HSCore.Util.Math.nearlyEquals(t.dot(n), 0));
        var t, n
    })),
C = [d, v.beanData.bean.curve].some((function(e) {

    return e.isLine2d()  &&  e.getLength() > 1  &&  e.getMidPt().equals(_)
}));
return w ? b = f.FootPoint : C ? b = f.MidPoint : [this._firstData, v].every((function(e) {

    return e.beanData.bean.bizType   == =  h.WallBorder
})) ? b = f.EndPoint : [this._firstData, v].every((function(e) {

return e.beanData.bean.bizType   == =  h.AuxiliaryLine
}))  &&  (b = f.CrossPoint), {

offset: y,
ui: this._getSnapUIData(e, [this._firstData, v], a, i),
type: b,
curve: d
}
}
if (r  &&  d.isLine2d()) {

    var k = d.getProjectedPtBy(r).subtracted(e.points[u].added(c.offset));
    if (k.getLength()  <=  this._getModelLength(8)) {

        c.offset.add(k);
        var x = this._getSnapUIData(e, [this._firstData], a, i);
        return this._isPointSnap = !0, {

            offset: c.offset,
            ui: x,
            type: f.FootPoint,
            curve: d
        }
}
}
var P = void 0;
switch (c.bean.bizType) {

    case h.WallBorder:
    P = f.Border;
    break;
    case h.ArcWallHeight:
    P = f.ArcHeight;
    break;
    case h.ArcWallLength:
    P = f.ArcLength;
    break;
    case h.AuxiliaryLine:
    P = f.AuxiliaryLine
}
return {

    offset: c.offset,
    ui: this._getSnapUIData(e, [this._firstData], a, i),
    type: P,
    curve: d
}
}
}
}, {

key: "_handleSnapUIData",
value: function(e) {

    var t = this,
    n = !1,
    o = !1;
    this._curveItems.forEach((function(a, i) {

        var r, l = e.show[i];
        l  &&  (a.path = l, a.show(), l instanceof c.Line2d  &&  (!n  &&  [c.Vector2.X(), c.Vector2.X(-1)].some((function(e) {

            return e.equals(l.getDirection(), 1e-8)
        })) ? (r = t._orthoDashItems[0], n = !0) : !o  &&  [c.Vector2.Y(), c.Vector2.Y(-1)].some((function(e) {

        return e.equals(l.getDirection(), 1e-8)
    }))  &&  (r = t._orthoDashItems[1], o = !0), r  &&  (r.path = new c.Line2d(l.getEndPt(), l.getDirection(), [-1e3, 1e3]), r.show())))
})), this._dimensionVisible  &&  this._dimensions.forEach((function(n, o) {

if (e.dimension[o]) {

    var a = e.dimension[o],
    i = a.reverseOffset,
    r = a.line,
    l = a.linkArc;
    l  &&  t._dimensionLinkArc.set(n, l), n.updateData({

        offset: i ? -u.Dimension.defaultSetting.offset : u.Dimension.defaultSetting.offset,
        curve: r,
        max: t._getDimensionMax(l)
    }), n.show()
}
})), e.point ? (this._endPointItem.updateData({

position: e.point
}), this._endPointItem.show()) : this._endPointItem.hide()
}
}, {

key: "_getCBean",
value: function(e, t, n, o, a) {

    return {

        curve: t,
        type: e,
        bizType: n,
        pixelLength: o,
        snapPoint: a
    }
}
}, {

key: "_filterRay",
value: function() {

    for (var e = this, t = this._curveBeans.filter((function(e) {

        return e.type   == =  m.LineExtend
    })), n = function(n) {

    [m.RaySpecial, m.RayPlus, m.RayHelper].includes(e._curveBeans[n].type)  &&  t.find((function(t) {

        return e._isCollinear(t.curve, e._curveBeans[n].curve)
    }))  &&  (e._curveBeans.splice(n, 1), n  -=  1), o = n
}, o = 0; o < this._curveBeans.length; o++) n(o)
}
}, {

key: "_filterLineByType",
value: function(e) {

    var t = this,
    n = this._curveBeans.filter((function(t) {

        return t.type   == =  e  &&  t.curve.getLength() > 1e-6
    }));
if (n.length) {

    this._curveBeans = this._curveBeans.filter((function(e) {

        return !n.includes(e)
    }));
for (var o = new Map, a = function() {

    var e = n.shift(),
    a = n.filter((function(n) {

        return t._equalCurveBean(e, n)
    }));
a.length  &&  (n = n.filter((function(e) {

    return !a.includes(e)
}))), o.set(e, [e].concat(a).map((function(e) {

return e.curve
})))
}; n.length;) a();
var i = [];
o.forEach((function(e, t) {

    e.length > 1 ? s.HSCore.Util.TgWall.mergeCurve(e, 1e-8).forEach((function(e) {

        return i.push({

            curve: e,
            bizType: t.bizType,
            pixelLength: t.pixelLength,
            type: t.type
        })
})) : i.push(t)
})), i.forEach((function(e) {

return t._curveBeans.push(e)
}))
}
}
}, {

key: "_filterLine",
value: function() {

    this._filterLineByType(m.LineExtend), this._filterLineByType(m.LineSegment)
}
}, {

key: "_equalCurveBean",
value: function(e, t) {

    return e.type   == =  t.type  &&  (e.bizType   == =  t.bizType  &&  (e.pixelLength   == =  t.pixelLength  &&  (!e.snapPoint  &&  !t.snapPoint)))
}
}, {

key: "_getFirstDataByOrtho",
value: function(e) {

    var t = this,
    n = e.points[0],
    o = new c.Line2d(c.Vector2.O(), c.Vector2.X()),
    a = new c.Line2d(c.Vector2.O(), c.Vector2.Y()),
    i = this._extraCurveBeans.filter((function(e) {

        return t._isParallel(e.curve, o)  ||  t._isParallel(e.curve, a)
    })),
r = this._extraCurveBeans[0].curve.getStartPt(),
l = n.subtracted(r).normalized(),
s = i.map((function(e) {

    return {

        item: e,
        angle: Math.acos(e.curve.getDirection().dot(l))
    }
}));
s.sort((function(e, t) {

    return e.angle - t.angle
}));
var u = s[0].item,
d = u.curve.getPtAt(u.curve.getParamAt(n)).subtracted(n);
return {

    origin: {

        pointId: 0
    },
beanData: {

    bean: u,
    offset: d,
    dist: d.getLength()
}
}
}
}, {

key: "_pointToBean",
value: function(e, t) {

    var n = t.curve.getProjectedPtBy(e);
    if ((!this.avoidSnapRay  ||  t.curve.containsPoint(n))  &&  this._isValidPoint(n, t)) {

        var o = Math.floor(1e6 * n.distanceTo(e)) / 1e6;
        if (!(o > (void 0  ! ==   t.pixelLength ? this._getModelLength(t.pixelLength) : this._getModelLength(3)))) return {

            dist: o,
            bean: t,
            offset: n.subtracted(e)
        }
}
}
}, {

key: "_getDimensionMax",
value: function(e) {

    if (e instanceof c.Arc2d) {

        var t = e.getRange(),
        n = e.clone().setRange(t.min, t.min + c.CONST.PI2);
        return c.MathUtil.isNearlyBiggerOrEqual(e.getLength(), n.getLength() / 2) ? 2 * e.getRadius() * 1e3 : 1e3 * e.getEndPt().subtracted(e.getStartPt()).getLength()
    }
return 1e6
}
}, {

key: "_getDimensionNotOnCurve",
value: function(e, t) {

    var n = [];
    if (t) {

        var o = this._getRealDimensionLine(e);
        o  &&  n.push(o)
    } else {

    var a = e.clone().extend(100),
    i = this._getMinInterPoint(a, this._allWallCurves);
    if (i) {

        var r = this._getRealDimensionLine(new c.Line2d(a.getStartPt(), i));
        r  &&  n.push(r)
    }
}
return n
}
}, {

key: "_getDimensionOnCurve",
value: function(e) {

    var t = [];
    if (e instanceof c.Line2d) this._isValidDimension(e)  &&  t.push({

        line: e,
        reverseOffset: !1
    });
else if (e instanceof c.Arc2d) {

    var n = this._getRealDimensionLine(new c.Line2d(e.getStartPt(), e.getEndPt()));
    n  &&  t.push(n)
}
return t
}
}, {

key: "_filterDimensionData",
value: function(e) {

    return p.HSApp.View.SVG.Util.ModelToScreenFactor(this._context) > g.showShortDim ? e : e.filter((function(e) {

        return e.line.getLength() > g.minDimLength
    }))
}
}, {

key: "_getExtendWallCurve",
value: function(e) {

    var t = e.clone().extendDouble(1),
    n = [];
    this._allWallCurves.forEach((function(e) {

        e.isLine2d()  &&  t.isParallelTo(e)  ||  c.MathAlg.CalculateIntersect.curve2ds(e, t).forEach((function(e) {

            return n.push(e.point)
        }))
}));
var o = n.map((function(t) {

    return {

        point: t,
        param: e.getParamAt(t)
    }
}));
o.sort((function(e, t) {

    return e.param - t.param
}));
var a = e.getStartParam(),
i = e.getEndParam(),
r = o.slice().reverse().find((function(e) {

    return e.param  <=  a
}));
r  &&  (a = r.param);
var l = o.find((function(e) {

    return e.param  >=  i
}));
return l  &&  (i = l.param), new c.Line2d(e.getPtAt(a), e.getPtAt(i))
}
}, {

key: "_getMinInterPoint",
value: function(e, t) {

    var n, o = e.getStartPt();
    return t.forEach((function(t) {

        c.MathAlg.CalculateIntersect.curve2ds(t, e).forEach((function(e) {

            if (!e.point.equals(o)) {

                var t = e.point.distanceTo(o);
                (!n  ||  t < n.dist)  &&  (n = {

                    point: e.point,
                    dist: t
                })
        }
}))
})), n  &&  n.point
}
}, {

key: "_getExtendCurve",
value: function(e) {

    return e instanceof c.Arc2d ? e : e.clone().extendDouble(1e6)
}
}, {

key: "_getFarEndPoint",
value: function(e) {

    var t = this,
    n = [];
    this._wallPolygons.forEach((function(o) {

        return o.getLoops()[0].getAllCurves().forEach((function(o) {

            if (t._isCollinear(o, e)) {

                var a = e.getParamAt(o.getStartPt()),
                i = e.getParamAt(o.getEndPt());
                n.push({

                    min: Math.min(a, i),
                    max: Math.max(a, i)
                })
        }
}))
})), n.sort((function(e, t) {

return e.min - t.min
}));
for (var o = e.getEndParam(), a = 0; a < n.length  &&  (n[a].min  <=  o  &&  n[a].max  >=  o); a++) o = n[a].max;
return e.getPtAt(o)
}
}, {

key: "_getRealDimensionLine",
value: function(e) {

    if (e instanceof c.Line2d  &&  !c.MathUtil.isNearlyZero(e.getLength())) return {

        line: e,
        reverseOffset: !this._isValidDimension(e)
    }
}
}, {

key: "_isValidDimension",
value: function(e) {

    var t = c.Vector2.X().angleTo(e.getDirection());
    return !(!c.MathUtil.isNearlyBiggerOrEqual(t, c.CONST.PI_2)  ||  !c.MathUtil.isNearlySmaller(t, 3 * c.CONST.PI_2))
}
}, {

key: "_isValidPoint",
value: function(e, t) {

    switch (t.type) {

        case m.LineSegment:
        return t.curve.containsPoint(e);
        case m.LineExtend:
        return !0;
        case m.RayPlus:
        return !this.avoidSnapRay  &&  (t.curve.getStartPt().equals(e)  ||  this._isSameDirection(t.curve, new c.Line2d(t.curve.getStartPt(), e)));
        case m.RaySpecial:
        case m.RayHelper:
        var n = new c.Line2d(t.curve.getStartPt(), e);
        return !this.avoidSnapRay  &&  n.getLength() > .25  &&  this._isSameDirection(n, t.curve)
    }
}
}, {

key: "_isSameDirection",
value: function(e, t) {

    return e instanceof c.Line2d  &&  t instanceof c.Line2d  &&  e.getDirection().equals(t.getDirection())
}
}, {

key: "_isParallel",
value: function(e, t) {

    return e instanceof c.Line2d  &&  t instanceof c.Line2d  &&  e.isParallelTo(t)
}
}, {

key: "_isCollinear",
value: function(e, t) {

    return e instanceof c.Line2d  &&  t instanceof c.Line2d  &&  e.isColinearWith(t)
}
}, {

key: "_getModelLength",
value: function(e) {

    return e / p.HSApp.View.SVG.Util.ModelToScreenFactor(this._context)
}
}, {

key: "_calDimension",
value: function(e, t) {

    var n, o, a = t.curve,
    i = a.getRange().max,
    r = this._dimensionLinkArc.get(t);
    if (r instanceof c.Arc2d) {

        var l = a.getEndPt(),
        s = r.getParamAt(l),
        d = Math.asin(e / 2 / r.getRadius()),
        p = [l.rotated(r.getCenter(), 2 * d), l.rotated(r.getCenter(), 2 * -d)].filter((function(e) {

            return r.containsPoint(e)
        })).sort((function(e, t) {

        return Math.abs(s - r.getParamAt(e)) - Math.abs(s - r.getParamAt(t))
    }))[0];
p  &&  (n = new c.Line2d(p, l))
} else n = a.clone().setRange(i - e, i);
if (n) return this.hide(), this._curveItems[0].path = n, this._curveItems[0].show(), n instanceof c.Arc2d ? o = this._getRealDimensionLine(new c.Line2d(n.getStartPt(), n.getEndPt())) : n instanceof c.Line2d  &&  (o = this._getRealDimensionLine(n)), o  &&  (t.updateData({

    offset: o.reverseOffset ? -u.Dimension.defaultSetting.offset : u.Dimension.defaultSetting.offset,
    curve: o.line
}), t.show()), n.getStartPt().clone()
}
}])
}()
}
