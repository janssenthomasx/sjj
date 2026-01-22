/**
 * Module: OpeningCalculatedDimensionBase
 * Original ID: 514659
 * Exports: OpeningCalculatedDimensionBase
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningCalculatedDimensionBase = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = n(518193),
h = n(815362),
f = i(n(480492)),
g = n(478346);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}

function y(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var b = p.HSApp.View.SVG.LinearDimensionStateEnum;
t.OpeningCalculatedDimensionBase = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = m(this, t, [e, n, i, o])).entity = void 0,
        r._dimensionView2d = [],
        r._gizmoDirty = void 0,
        r.kDimensionOffset = 30,
        r.intersectPoints = [],
        r.isInValid = !1,
        r._createDimensions = function() {

            for (var e = 0; e < 6; e++) {

                var t = new p.HSApp.View.SVG.LinearDimension(r.context, r.layer, r.entity, {
                });
            t.updateState(b.editable, !0),
            r.addChildGizmo(t),
            r._dimensionView2d.push(t)
        }
},
r._onCommandEnd = function(e) {

    if (e.data.cmd  &&  document  &&  document.activeElement) {

        var t = document.activeElement;
        if ("INPUT"   == =  t.nodeName  &&  !p.HSApp.View.SVG.LinearDimension.isDimensionInput(t)) return
    }
},
r._getNearestPoint = function(e, t) {

    var n,
    i = 1 / 0;
    return r.intersectPoints.forEach((function(o) {

        var a = e.subtracted(t),
        r = o.subtracted(t),
        s = a.dot(r);
        if (s < 0  ||  d.HSCore.Util.Math.nearlyEquals(s, 0)) {

            var l = t.distanceTo(o);
            l < i  &&  (i = l, n = o)
        }
})),
n
},
r._getAdjacentPoints = function(e, t, n, i) {

    var o = t.getStartPt(),
    a = t.getEndPt(),
    s = new h.Vector2(o, a),
    l = new h.Vector2(r.entity.x, r.entity.y),
    c = e.curve,
    u = f.default.getDimensionYOffsetWithDirection(c, t, r.kDimensionOffset),
    d = t.clone();
    d.setRangeInfinit(),
    r.intersectPoints = [],
    n.forEach((function(e) {

        var t, n = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve;
        n  &&  f.default.getIntersectPoints(d, s, n, r.intersectPoints)
    }));
var p = r.calcIntersect(e, d, s, t),
g = r._getNearestPoint(l, o),
m = r._getNearestPoint(l, a),
v = o,
y = a;
if (e.isArcWall()  &&  g  &&  m) {

    var b = new h.Line2d(g, m);
    v = b.getProjectedPtBy(o),
    y = b.getProjectedPtBy(a)
}
return {

    start: g,
    end: m,
    left: v,
    right: y,
    offset: u,
    invalid: p  ||  !g  ||  !m
}
},
r.entity = i,
r._createDimensions(),
r._gizmoDirty = !0,
r
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "dimensionView2d",
        get: function() {

            return this._dimensionView2d
        }
}, {

key: "onActivate",
value: function() {

    var e = this;
    this.update();
    var n = this.context.application,
    i = p.HSApp.App.getApp().cmdManager;
    this.signalHook.listen(this.entity.signalDirty, (function() {

        e.update()
    })).listen(n.signalViewActivated, (function() {

    e.update()
})).listen(i.signalCommandSuspending, this._onCommandEnd).listen(i.signalCommandTerminating, this._onCommandEnd), this.childItems.forEach((function(t) {

e.signalHook.listen(t.valueChangeCommit, e.onValueChangeCommit)
}), this), y(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), y(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.childItems.forEach((function(e) {

        e.onCleanup()
    })), y(t, "onCleanup", this, 3)([])
}
}, {

key: "update",
value: function() {

    this.entity  &&  (this.entity.getHost() ? (this.show(), this._gizmoDirty = !0, this.dirty = !0) : this.hide())
}
}, {

key: "draw",
value: function() {

    this.context.application.isActiveView(this.canvas) ? (this._gizmoDirty  &&  (this.updateChildGizmo(), this._gizmoDirty = !1), y(t, "draw", this, 3)([])) : this.hide()
}
}, {

key: "fillDimensionData",
value: function(e) {

    for (var t = 0, n = this._dimensionView2d.length; t < n; t++) {

        var i = this._dimensionView2d[t],
        o = e[t];
        if (o) {

            var a = o.start,
            r = o.end,
            s = d.HSCore.Util.Math.Vec2.lerp(a, r, .5);
            i.start = a, i.end = r, i.textPosition = s, i.min = o.min, i.max = o.max, i.direction = o.direction, i.updateState(b.invalid, o.invalid)
        } else i.visible = !1
}
}
}, {

key: "updateChildGizmo",
value: function() {

    var e = this.entity.getHost();
    if (e instanceof d.HSCore.Model.Wall) {

        var t = [],
        n = this._getClosestAdjacentPointOnWall(e);
        if (this.formatDimensionView(n, t), 0   == =  t.length) return;
        this.fillDimensionData(t)
    } else if (this.entity instanceof d.HSCore.Model.Opening  &&  e instanceof d.HSCore.Model.NCustomizedParametricRoof)
for (var i = this._computeRoofOpeningSizeDimensionData(), o = 0, a = this._dimensionView2d.length; o < a; o++) {

    var r = this._dimensionView2d[o];
    if (1   == =  o) {

        var s = i;
        s ? (r.start = s.start, r.end = s.end, r.textPosition = s.textPosition, r.min = s.min, r.max = s.max, r.updateState(b.invalid, s.invalid)) : r.visible = !1
    } else r.visible = !1
}
}
}, {

key: "_computeRoofOpeningSizeDimensionData",
value: function() {

    var e = this.entity.getFrontOutlinePointsInWorld();
    if (e  &&  4   == =  e.length) {

        var t = d.HSCore.Util.Math.Vec2.lerp(e[3], e[0], .1),
        n = d.HSCore.Util.Math.Vec2.lerp(e[2], e[1], .1);
        return {

            start: t,
            end: n,
            textPosition: d.HSCore.Util.Math.Vec2.lerp(t, n, .5),
            min: 0,
            max: Number.MAX_VALUE,
            invalid: !1,
            inverted: !1
        }
}
}
}, {

key: "calcIntersect",
value: function(e, t, n, i) {

    var o = this,
    a = !1;
    return e.forEachOpening((function(e) {

        if (e.id  ! ==   o.entity.id) {

            var r = e.bottomProfile;
            r.forEach((function(e) {

                f.default.getIntersectPoints(t, n, e, o.intersectPoints)
            })), f.default.curvesCurvesOverlap(r, [i])  &&  (a = !0)
    }
})), e.forEachParametricOpenings((function(e) {

if (e.id  ! ==   o.entity.id) {

    var r = e.pathSegments;
    r.forEach((function(e) {

        f.default.getIntersectPoints(t, n, e, o.intersectPoints)
    })), f.default.curvesCurvesOverlap(r, [i])  &&  (a = !0)
}
})), a
}
}, {

key: "_getClosestAdjacentPointOnWall",
value: function(e) {

    var t = this.getWorkingEntityProfile(),
    n = [],
    i = [],
    a = [];
    if (e.roomInfos.forEach((function(e) {

        i.push.apply(i, (0, o.default)(e.floors)), e.structureFaceInfos.outer.forEach((function(e) {

            a.push(e.face)
        }))
})), i.forEach((function(e) {

var i = e.worldRawPath2d.outer,
o = f.default.curvesCurvesOverlap(i, t);
o  &&  n.push({

    workCurve: o,
    floor: e
})
})), 0   == =  n.length) {

var r = e.direction,
s = e.isArcWall() ? e.path : e.path.filter((function(e) {

    return e instanceof h.Line2d  &&  e.toVector2().isParallel(r)
})),
l = f.default.curvesCurvesOverlap(s, t);
l  &&  n.push({

    workCurve: l
})
}
for (var c = [], u = 0; u < n.length; u++) {

    var p = n[u],
    g = p.workCurve,
    m = p.floor,
    v = this._getAdjacentPoints(e, g, a, m);
    if (c.length > 0) {

        var y, b, _ = v.start,
        C = v.left,
        k = v.right,
        x = v.end,
        S = null  ==  _ ? void 0 : _.sqDistanceTo(C),
        w = null   == =  (y = c[0].start)  ||  void 0   == =  y ? void 0 : y.sqDistanceTo(c[0].left),
        T = null  ==  x ? void 0 : x.sqDistanceTo(k),
        M = null   == =  (b = c[0].end)  ||  void 0   == =  b ? void 0 : b.sqDistanceTo(c[0].right);
        (void 0  ! ==   w  &&  void 0  ! ==   T  &&  !d.HSCore.Util.Math.nearlyEquals(w, T, 1e-4)  ||  void 0  ! ==   S  &&  void 0  ! ==   M  &&  !d.HSCore.Util.Math.nearlyEquals(S, M, 1e-4))  &&  c.push(v)
    } else c.push(v)
}
return c
}
}, {

key: "formatDimensionView",
value: function(e, t) {

    var n = this,
    i = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    e.forEach((function(e) {

        var o = e.start,
        a = e.end,
        r = e.left,
        s = e.right,
        l = e.offset,
        c = e.invalid,
        u = o  &&  o.add(l),
        p = a  &&  a.add(l),
        h = r.add(l),
        f = s.add(l),
        g = u  &&  p  &&  u.distanceTo(p),
        m = n.getEntityLength(),
        v = n.entity.metadata.contentType.isTypeOf(d.HSCatalog.ContentTypeEnum.AirConditionHoleOpening),
        y = f.subtracted(h).normalized();
        u  &&  h  &&  t.push({

            start: u,
            end: h,
            min: 0,
            max: g  &&  g - m,
            direction: y,
            invalid: c
        }), h  &&  f  &&  (i ? t.push({

        start: h,
        end: f,
        min: v ? .01 : 0,
        max: v ? .2 : g,
        direction: y,
        invalid: c
    }) : t.push(void 0)), f  &&  p  &&  t.push({

    start: p,
    end: f,
    min: 0,
    max: g  &&  g - m,
    direction: y.multiplied(-1),
    invalid: c
})
}))
}
}], [{

key: "uniqueType",
value: function() {

    return g.SVGDimensionType.OpeningCalculatedDimensionBase
}
}])
}(p.HSApp.View.SVG.Gizmo)
}
