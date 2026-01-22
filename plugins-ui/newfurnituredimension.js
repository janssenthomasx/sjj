/**
 * Module: NewFurnitureDimension
 * Original ID: 933004
 * Exports: NewFurnitureDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NewFurnitureDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(635589),
u = n(518193),
d = n(279861),
p = n(815362);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.NewFurnitureDimension = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t),
        (a = h(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.FurnitureDimension",
        a.linearDimensionGizmoDatas = [],
        a.extendsHelperLinearData = [],
        a.boxHelpLineData = [],
        a.outlineHelpData = [],
        a.accordingToCenter = !1,
        a.entity = void 0,
        a.structureCurvesInfo = [],
        a.contentCurvesInfo = [],
        a.getOverLapDimensionInfo = function(e, t, n, i) {

            for (var o = a.convertIndex(e - 1, 0, 3), r = a.convertIndex(e + 1, 0, 3), s = [t[o], t[r]], l = [n.getStartPt(), n.getEndPt()], c = [], u = [], d = [], h = 0; h < s.length; h++) {

                for (var f = s[h], g = void 0, m = 0; m < 2; m++) {

                    var v = l[m];
                    if (p.MathAlg.CalculateDistance.pointToCurve2dSigned(v, f) > 0) {

                        g = v;
                        break
                    }
            }
        if (g) {

            var y = a.computeOverLapDimensionInfo(f, g),
            b = y.linearDimensionData,
            _ = y.helperLinearData,
            C = y.helperBoxData;
            b  &&  c.push(b),
            _  &&  u.push(_),
            C  &&  d.push(C)
        }
}
var k = a.convertIndex(e + 2, 0, 3),
x = a.getDimensionInfoByLine(t[k], i),
S = x.linearDimensionData,
w = void 0   == =  S ? [] : S,
T = x.helperLinearData,
M = void 0   == =  T ? [] : T,
P = x.helperBoxData,
E = void 0   == =  P ? [] : P;
return {

    linearDimensionData: c.concat(w).filter((function(e) {

        return !!e
    })),
helperLinearData: u.concat(M).filter((function(e) {

    return !!e
})),
helperBoxData: d.concat(E).filter((function(e) {

    return !!e
}))
}
},
a.getNearestIntersectInfo = function(e, t) {

    var n,
    i,
    o,
    r = e.getMidPt(),
    s = e.getRightNormal(),
    l = new p.Line2d(r, s, [0, 1e6]),
    c = 1 / 0;
    t.forEach((function(e) {

        var t = e.entity,
        a = e.curve,
        s = l.isParallelTo(a),
        u = a.clone();
        if (u.setRangeInfinit(), !s) {

            var d = p.MathAlg.CalculateIntersect.curve2ds(u, l);
            if (d[0]) {

                var h = d[0].point,
                f = r.distanceTo(h);
                f < c  &&  (c = f, n = h, i = a, o = t)
            }
    }
}));
var u = {

    startPoint: r,
    endPoint: n
},
d = a.calculateHelperData(i, n, o);
return {

    linearDimensionData: u,
    helperLinearData: d.helperLinearData,
    helperBoxData: d.helperBoxData
}
},
a.isValidContent = function(e) {

    var t = a.context.auxOptions;
    return !(e.isFlagOn(c.HSCore.Model.EntityFlagEnum.removed)  ||  e.isFlagOn(c.HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  !t.canCreateEntity(e))  &&  (0  !=  Object.values(e.parents).length  &&  !e.metadata.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ext_opening))
};
var r = e.application.appSettings;
return a.isEnable = r.getViewItem("contentPrecisionLocation"),
a.entity = i,
a
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_onSettingChanged",
        value: function(e) {

            var t = e.data;
            "contentPrecisionLocation"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnable = t.value, this.update())
        }
}, {

key: "setAccordingToCenter",
value: function(e) {

    this.accordingToCenter = e
}
}, {

key: "computeChildGizmoInfo",
value: function() {

    var e = this,
    t = this.collectTotalCurves(),
    n = this.getContentBound(),
    i = this.getOverlapInfo(n, t);
    if (i) {

        var o = i.lineIndex,
        a = i.curve,
        r = this.getOverLapDimensionInfo(o, n, a, t),
        s = r.linearDimensionData,
        l = void 0   == =  s ? [] : s,
        c = r.helperLinearData,
        u = void 0   == =  c ? [] : c,
        d = r.helperBoxData,
        h = void 0   == =  d ? [] : d;
        this.linearDimensionGizmoDatas = l.filter((function(e) {

            return !(!e.startPoint  ||  !e.endPoint)
        })), this.extendsHelperLinearData = u, this.outlineHelpData = h
} else
for (var f = 0; f < n.length; f++) {

    var g = n[f],
    m = this.getDimensionInfoByLine(g, t),
    v = m.linearDimensionData,
    y = m.helperLinearData,
    b = m.helperBoxData;
    v  &&  v.startPoint  &&  v.endPoint  &&  this.linearDimensionGizmoDatas.push(v), y  &&  this.extendsHelperLinearData.push(y), b  &&  this.outlineHelpData.push(b)
}
this.accordingToCenter  &&  (this.linearDimensionGizmoDatas = this.linearDimensionGizmoDatas.map((function(t) {

    var n = t.endPoint;
    return {

        startPoint: new p.Vector2(e.entity),
        endPoint: n
    }
})))
}
}, {

key: "getDimensionInfoByLine",
value: function(e, t) {

    var n = this.getCandidateCurvesInfoByLine(e, t);
    return this.getNearestIntersectInfo(e, n)
}
}, {

key: "getCandidateCurvesInfoByLine",
value: function(e, t) {

    for (var n = [], i = e.getStartPt(), o = e.getEndPt(), a = e.getRightNormal(), r = new p.Line2d(i, a, [0, 1e6]), s = new p.Line2d(o, a, [0, 1e6]), l = new p.Loop([i, o, r.getEndPt(), s.getEndPt()]), c = 0; c < t.length; c++) {

        var u = t[c],
        d = u.curve,
        h = new p.PolyCurve([d]);
        p.MathAlg.BoolOperate2d.polylineIntersect(h, [l], !1, .001).length > 0  &&  n.push(u)
    }
return n
}
}, {

key: "convertIndex",
value: function(e, t, n) {

    return e < t ? e + 4 : e > n ? e - 4 : e
}
}, {

key: "getOverlapInfo",
value: function(e, t) {

    for (var n = 0; n < e.length; n++)
    for (var i = e[n], o = 0; o < t.length; o++) {

        var a = t[o].curve;
        if ([p.MathAlg.CurveCuvePositonType.OVERLAP, p.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(p.MathAlg.PositionJudge.curveCurveOverlap(i, a, .001, .001))) return {

            lineIndex: n,
            curve: a
        }
}
return !1
}
}, {

key: "computeOverLapDimensionInfo",
value: function(e, t) {

    var n = this.getDimensionInfoByLine(e, this.contentCurvesInfo),
    i = n.linearDimensionData,
    o = n.helperLinearData,
    a = n.helperBoxData,
    r = i.startPoint,
    s = i.endPoint,
    l = e.getRightNormal(),
    c = new p.Line2d(r, l, [0, 1e6]),
    u = c.getAllFootParams(t)[0],
    d = c.getPtAt(u);
    if (s  &&  r.distanceTo(s) < r.distanceTo(d)) return {

        linearDimensionData: i,
        helperLinearData: o,
        helperBoxData: a
    };
return {

    linearDimensionData: {

        startPoint: r,
        endPoint: d
    },
helperLinearData: {

    start: t,
    end: d
}
}
}
}, {

key: "calculateHelperData",
value: function(e, t, n) {

    var i, o;
    if (e  &&  !e.containsPoint(t)) {

        var a = t,
        r = e.getStartPt(),
        s = r.distanceTo(a),
        l = e.getEndPt();
        i = {

            start: a,
            end: s < l.distanceTo(a) ? r : l
        }
}
return n  &&  n instanceof c.HSCore.Model.Content  &&  (o = n), {

    helperLinearData: i,
    helperBoxData: o
}
}
}, {

key: "collectTotalCurves",
value: function() {

    var e = this,
    t = u.HSApp.App.getApp().floorplan.scene.activeLayer,
    n = c.HSCore.Util.Room.getRoomContentIn(this.entity)  ||  t,
    i = [];
    null  ==  n  ||  n.structureFaces.map((function(t) {

        var n, o;
        if ((null   == =  (n = t.getMaster)  ||  void 0   == =  n  ||  null   == =  (n = n.call(t))  ||  void 0   == =  n ? void 0 : n.id)  ! ==   e.entity.id) {

            var a = null   == =  (o = t.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve;
            if (a) {

                var r = e.curveToLine(a);
                i.push({

                    entity: t,
                    curve: r
                })
        }
}
})), this.structureCurvesInfo = i;
var o = [];
return this._findCandidateContents(n).forEach((function(t) {

    new p.Loop(t.outline).getAllCurves().forEach((function(n) {

        var i = e.curveToLine(n);
        i  &&  o.push({

            entity: t,
            curve: i
        })
}))
})), this.contentCurvesInfo = o, i.concat(o)
}
}, {

key: "getLoopFromBound",
value: function(e) {

    var t = new p.Vector2(e.left, e.top),
    n = new p.Vector2(e.left + e.width, e.top + e.height);
    return p.Loop.createByRectangle(t, n)
}
}, {

key: "getContentBound",
value: function() {

    var e, t = this,
    n = this.entity.bound,
    i = this.entity.outline;
    return this.checkIfParallelStructureFace(i) ? e = new p.Loop(i) : (e = this.getLoopFromBound(n), this.boxHelpLineData.push(this.entity)), e.getAllCurves().map((function(e) {

        return t.curveToLine(e)
    })).filter((function(e) {

    return !!e
}))
}
}, {

key: "curveToLine",
value: function(e) {

    if (e) {

        var t = e.getStartPt(),
        n = e.getEndPt();
        return new p.Line2d(t, n)
    }
}
}, {

key: "checkIfParallelStructureFace",
value: function(e) {

    if (!e  ||  Array.isArray(e)  &&  0   == =  e.length) return !1;
    for (var t = 0; t < this.structureCurvesInfo.length; t++) {

        var n = this.structureCurvesInfo[t].curve;
        if (n  &&  e)
        for (var i = this.curveToLine(n), o = new p.Loop(e).getAllCurves(), a = 0; a < 2; a++) {

            var r = this.curveToLine(o[a]),
            s = r  &&  i.isParallelTo(r);
            if (s) return s
        }
}
return !1
}
}, {

key: "checkCandidateContent",
value: function(e) {

    if (e   == =  this.entity) return !1;
    if (!this.isValidContent(e)) return !1;
    e.bound;
    var t = c.HSCore.Util.Collision.outlineIntersect(e.outline, this.entity.outline),
    n = new p.Interval(e.z, e.ZSize).intersected(new p.Interval(this.entity.z, this.entity.ZSize));
    return !(t  ||  !n.length)
}
}, {

key: "_findCandidateContents",
value: function(e) {

    var t = this,
    n = [];
    return null  ==  e  ||  e.forEachContent((function(e) {

        t.checkCandidateContent(e)  &&  n.push(e), (e instanceof c.HSCore.Model.Flue  ||  e instanceof c.HSCore.Model.Column  ||  e instanceof c.HSCore.Model.Beam)  &&  e.forEachContent((function(e) {

            t.checkCandidateContent(e)  &&  n.push(e)
        }))
})), null  ==  e  ||  e.forEachStructureFace((function(i) {

i.forEachContent((function(i) {

    c.HSCore.Util.Room.getRoomContentIn(i)   == =  e  &&  (t.checkCandidateContent(i)  &&  n.push(i))
}))
})), n
}
}])
}(d.ContentDimension)
}
