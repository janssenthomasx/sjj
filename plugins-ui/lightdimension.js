/**
 * Module: LightDimension
 * Original ID: 451903
 * Exports: LightDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LightDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(635589),
u = n(518193),
d = n(815362),
p = n(882243);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var v = t.LightDimension = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t);
        var r = new y(i, e);
        (a = g(this, t, [e, n, i, r])).structureCurvesInfo = [],
        a.contentCurvesInfo = [],
        a.accordingToCenter = !1,
        a.getOverLapDimensionInfo = function(e, t, n, i) {

            for (var o = a.convertIndex(e - 1, 0, 3), r = a.convertIndex(e + 1, 0, 3), s = [t[o], t[r]], l = [n.getStartPt(), n.getEndPt()], c = [], u = [], p = [], h = 0; h < s.length; h++) {

                for (var f = s[h], g = void 0, m = 0; m < 2; m++) {

                    var v = l[m];
                    if (d.MathAlg.CalculateDistance.pointToCurve2dSigned(v, f) > 0) {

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
            C  &&  p.push(C)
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
helperBoxData: p.concat(E).filter((function(e) {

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
    l = new d.Line2d(r, s, [0, 1e6]),
    c = 1 / 0;
    t.forEach((function(e) {

        var t = e.entity,
        a = e.curve,
        s = l.isParallelTo(a),
        u = a.clone();
        if (u.setRangeInfinit(), !s) {

            var p = d.MathAlg.CalculateIntersect.curve2ds(u, l);
            if (p[0]) {

                var h = p[0].point,
                f = r.distanceTo(h);
                f < c  &&  (c = f, n = h, i = a, o = t)
            }
    }
}));
var u = {

    startPoint: r,
    endPoint: n
},
p = a.calculateHelperData(i, n, o);
return {

    linearDimensionData: u,
    helperLinearData: p.helperLinearData,
    helperBoxData: p.helperBoxData
}
},
a.isValidContent = function(e) {

    var t = a.context.auxOptions;
    return !(e.isFlagOn(c.HSCore.Model.EntityFlagEnum.removed)  ||  e.isFlagOn(c.HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  !t.canCreateEntity(e))  &&  (0  !=  Object.values(e.parents).length  &&  !e.metadata.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ext_opening))
};
var s = e.application.appSettings;
return a.isEnable = s.getViewItem("contentPrecisionLocation"),
i instanceof c.HSCore.Model.PointLight ? a.accordingToCenter = !1 : a.accordingToCenter = !i.hasAreaSize(),
a
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_updateHelperBoxs",
        value: function() {

            var e = 0;
            this.boxHelpLineData.forEach((function(t) {

                var n = this.BoundaryboxElement[e++];
                if (t  &&  !this.accordingToCenter) {

                    var i = t.bound;
                    n.attr({

                        x: i.left * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                        y: -(i.top + i.height) * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                        width: i.width * HSFPConstants.Constants.PIXEL_TO_M_FACTOR,
                        height: i.height * HSFPConstants.Constants.PIXEL_TO_M_FACTOR
                    }), n.show()
            }
    }), this)
}
}, {

key: "_updateGizmos",
value: function() {

    var e;
    if ((null   == =  (e = this.entity)  ||  void 0   == =  e ? void 0 : e.getFirstParent()) instanceof c.HSCore.Model.Layer  &&  (!this.entity  ||  !this.entity.isFlagOn(c.HSCore.Model.EntityFlagEnum.freezed))) {

        var t, n = 0,
        i = h(this.childItems);
        try {

            for (i.s(); !(t = i.n()).done;) {

                var o = t.value,
                a = this.linearDimensionGizmoDatas[n];
                this._updateChildGizmo(a, o), n++
            }
    } catch (e) {

    i.e(e)
} finally {

i.f()
}
this._updateHelperBoxs(), this._updateHelperLinears(), this.drawOutlineHelpData(this.outlineHelpData)
}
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
        u = r.helperLinearData,
        p = void 0   == =  u ? [] : u,
        h = r.helperBoxData,
        f = void 0   == =  h ? [] : h;
        this.linearDimensionGizmoDatas = l.filter((function(e) {

            return !(!e.startPoint  ||  !e.endPoint)
        })), this.extendsHelperLinearData = p, this.outlineHelpData = f
} else
for (var g = 0; g < n.length; g++) {

    var m = n[g],
    v = this.getDimensionInfoByLine(m, t),
    y = v.linearDimensionData,
    b = v.helperLinearData,
    _ = v.helperBoxData;
    y  &&  y.startPoint  &&  y.endPoint  &&  this.linearDimensionGizmoDatas.push(y), b  &&  this.extendsHelperLinearData.push(b), _  &&  this.outlineHelpData.push(_)
}
this.accordingToCenter  &&  (this.linearDimensionGizmoDatas = this.linearDimensionGizmoDatas.map((function(t) {

    var n = t.endPoint,
    i = new d.Vector2;
    if (e.entity instanceof c.HSCore.Model.SpotLight) {

        var o = e.entity.bound;
        i.x = o.center().x, i.y = o.center().y
    } else i.x = e.entity.x, i.y = e.entity.y;
return {

    startPoint: i,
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

    for (var n = [], i = e.getStartPt(), o = e.getEndPt(), a = e.getRightNormal(), r = new d.Line2d(i, a, [0, 1e6]), s = new d.Line2d(o, a, [0, 1e6]), l = new d.Loop([i, o, r.getEndPt(), s.getEndPt()]), c = 0; c < t.length; c++) {

        var u = t[c],
        p = u.curve,
        h = new d.PolyCurve([p]);
        d.MathAlg.BoolOperate2d.polylineIntersect(h, [l], !1, .001).length > 0  &&  n.push(u)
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
        if ([d.MathAlg.CurveCuvePositonType.OVERLAP, d.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(d.MathAlg.PositionJudge.curveCurveOverlap(i, a, .001, .001))) return {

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
    c = new d.Line2d(r, l, [0, 1e6]),
    u = c.getAllFootParams(t)[0],
    p = c.getPtAt(u);
    if (s  &&  r.distanceTo(s) < r.distanceTo(p)) return {

        linearDimensionData: i,
        helperLinearData: o,
        helperBoxData: a
    };
return {

    linearDimensionData: {

        startPoint: r,
        endPoint: p
    },
helperLinearData: {

    start: t,
    end: p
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
    n = [];
    null  ==  t  ||  t.structureFaces.map((function(t) {

        var i, o;
        if ((null   == =  (i = t.getMaster)  ||  void 0   == =  i ? void 0 : i.call(t).id)  ! ==   e.entity.id) {

            var a = null   == =  (o = t.faceInfo)  ||  void 0   == =  o ? void 0 : o.curve;
            if (a) {

                var r = e.curveToLine(a);
                n.push({

                    entity: t,
                    curve: r
                })
        }
}
})), this.structureCurvesInfo = n;
var i = [];
return this._findCandidateContents(t).forEach((function(t) {

    new d.Loop(t.outline).getAllCurves().forEach((function(n) {

        var o = e.curveToLine(n);
        o  &&  i.push({

            entity: t,
            curve: o
        })
}))
})), this.contentCurvesInfo = i, n.concat(i)
}
}, {

key: "getLoopFromBound",
value: function(e) {

    var t = new d.Vector2(e.left, e.top),
    n = new d.Vector2(e.left + e.width, e.top + e.height);
    return d.Loop.createByRectangle(t, n)
}
}, {

key: "getContentBound",
value: function() {

    var e, t = this,
    n = this.entity.bound,
    i = this.entity.outline;
    return this.entity.type  ! ==   c.HSCore.Model.LightTypeEnum.PointLight  &&  this.checkIfParallelStructureFace(i) ? e = new d.Loop(i) : (e = this.getLoopFromBound(n), this.boxHelpLineData.push(this.entity)), e.getAllCurves().map((function(e) {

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
        return new d.Line2d(t, n)
    }
}
}, {

key: "checkIfParallelStructureFace",
value: function(e) {

    if (!e  ||  Array.isArray(e)  &&  0   == =  e.length) return !1;
    for (var t = 0; t < this.structureCurvesInfo.length; t++) {

        var n = this.structureCurvesInfo[t].curve;
        if (n  &&  e)
        for (var i = this.curveToLine(n), o = new d.Loop(e).getAllCurves(), a = 0; a < 2; a++) {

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

    if (e.id   == =  this.entity.id) return !1;
    if (!this.isValidContent(e)) return !1;
    e.bound;
    var t = c.HSCore.Util.Collision.outlineIntersect(e.outline, this.entity.outline),
    n = new d.Interval(e.z, e.ZSize).intersected(new d.Interval(this.entity.z, this.entity.ZSize));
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
}(p.BaseDimension);
v.type = "hsw.view.svg.gizmo.LightDimension",
v.logger = log.logger("hsw.view.svg.gizmo.LightDimension");
var y = function(e) {

    function t(e, n) {

        return (0, o.default)(this, t),
        g(this, t, [e, n])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "dispatch",
        value: function(e) {

            if (!c.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

                var t = e.data.value - e.data.oldValue,
                n = new THREE.Vector2(e.data.gizmo.start.x - e.data.gizmo.end.x, e.data.gizmo.start.y - e.data.gizmo.end.y).setLength(t),
                i = this.context.application.cmdManager,
                o = i.createCommand(HSFPConstants.CommandType.MoveLight, [this.entity]);
                i.execute(o), i.receive("moveto", {

                    position: {

                        x: this.entity.x + n.x,
                        y: this.entity.y + n.y
                    }
            }), i.complete()
    }
}
}])
}(u.HSApp.View.Base.DisplayController)
}
