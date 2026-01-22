/**
 * Module: CutWall
 * Original ID: 31649
 * Exports: CutWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CutWall = void 0;
var a = i(n(420799)),
o = i(n(416996)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589),
g = n(518193),
h = n(815362),
f = n(800128),
m = n(756288),
v = n(762374),
y = n(185445);

function A(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.CutWall = function(e) {

    function t(e, n, i) {

        var a;
        return (0, r.default)(this, t),
        (a = A(this, t, [e, n, i, !1]))._leftStartDimension = void 0,
        a._leftEndDimension = void 0,
        a._rightStartDimension = void 0,
        a._rightEndDimension = void 0,
        a._dims = [],
        a._leftRanges = [],
        a._leftPts = [],
        a._rightRanges = [],
        a._rightPts = [],
        a._hideDimensions = [],
        a._activeCutLineItem = void 0,
        a._activeGizmo = void 0,
        a._app = void 0,
        a._pos = void 0,
        a._refreshShowDimensionTimerId = void 0,
        a._app = g.HSApp.App.getApp(),
        a.context.application.getActive2DView().gizmoManager.getTypeGizmo(v.WallDimension).forEach((function(e) {

            return e.setVisible(!1)
        })),
    a._leftStartDimension = a._createLengthDimension(a.context),
    a._leftEndDimension = a._createLengthDimension(a.context),
    a._rightStartDimension = a._createLengthDimension(a.context),
    a._rightEndDimension = a._createLengthDimension(a.context),
    a._dims = [a._leftStartDimension,
        a._leftEndDimension,
        a._rightStartDimension,
        a._rightEndDimension],
    a._reorderDims(),
    a._activeCutLineItem = new f.PathItem(a.context).attr(m.ActiveCutLineAttr),
    a._initData(),
    a.signalHook.listen(a.getCanvas().signalViewBoxChanged, (function(e) {

        e.data  &&  (e.data.scaleChanged  ||  e.data.positionChanged)  &&  (a._refreshShowDimensionTimerId  &&  clearTimeout(a._refreshShowDimensionTimerId), a._elements.forEach((function(e) {

            return e.hide()
        })), a._refreshShowDimensionTimerId = setTimeout((function() {

        a._dims.forEach((function(e) {

            return e.update()
        })), a._elements.forEach((function(e) {

        return !a._hideDimensions.includes(e)  &&  e.show()
    }))
}), 400))
})),
a
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "_initData",
        value: function() {

            var e = this;
            this._leftPts.length = 0, this._rightPts.length = 0;
            var t = [this._wall.leftFaces, this._wall.rightFaces].map((function(t) {

                return Object.values(t).map((function(t) {

                    var n = t.faceInfo.curve,
                    i = [n.getStartPt(), n.getEndPt()].map((function(t) {

                        return e._wall.curve.getParamAt(t)
                    }));
                return {

                    min: Math.min.apply(Math, (0, a.default)(i)),
                    max: Math.max.apply(Math, (0, a.default)(i))
                }
        }))
})),
n = (0, o.default)(t, 2);
this._leftRanges = n[0], this._rightRanges = n[1], this._leftRanges.forEach((function(t) {

    return e._leftPts.push(t.min, t.max)
})), this._rightRanges.forEach((function(t) {

return e._rightPts.push(t.min, t.max)
})), this._leftPts.sort((function(e, t) {

return e - t
})), this._rightPts.sort((function(e, t) {

return e - t
}))
}
}, {

key: "_createLengthDimension",
value: function(e) {

    var t = new f.Dimension(e, {

        type: f.InputBoxType.Number,
        editable: !0,
        onEnter: this._onValueChangeCommit.bind(this),
        onTab: this._onInputSwitching.bind(this)
    }, {

    offset: this._wall.width / 2 + v.dimOffsetLength,
    offsetByScreen: !1
});
return t.show(), t
}
}, {

key: "_reorderDims",
value: function() {

    var e = v.sortTolerance / g.HSApp.View.SVG.Util.ModelToScreenFactor(this.context);
    this._dims.sort((function(t, n) {

        if (t.isShow  &&  n.isShow) {

            var i = t.inputPosition,
            a = n.inputPosition;
            return i.y - a.y > e ? -1 : a.y - i.y > e ? 1 : i.x - a.x
        }
    return t.isShow ? -1 : 1
})), this._setActiveDim(this._dims[0])
}
}, {

key: "_setActiveDim",
value: function(e) {

    this._activeGizmo = e, this._dims.forEach((function(t) {

        t   == =  e ? t.focus() : t.blur()
    }), this)
}
}, {

key: "_onValueChangeCommit",
value: function(e, t, n) {

    var i = this;
    if (this._pos) {

        var a = [n.curve.getStartPt(), n.curve.getEndPt()].find((function(e) {

            return !e.equals(i._pos)
        })),
    o = this._pos.subtracted(a).normalized();
    o.multiply(e / (0, y.getUnitParam)()), this._pos = a.added(o), this._cutWall()
}
}
}, {

key: "_onInputSwitching",
value: function(e, t) {

    if (this._activeGizmo) {

        if (t  &&  this._pos) {

            var n = new h.Vector2(this._wall.direction).normalized();
            this._activeGizmo  ! ==   this._leftEndDimension  &&  this._activeGizmo  ! ==   this._rightEndDimension  ||  n.reverse(), n.multiply(e / (0, y.getUnitParam)() - this._activeGizmo.curve.getLength()), this._mouseMove(this._pos.add(n))
        }
    var i = this._dims.filter((function(e) {

        return e.isShow
    })),
a = (i.indexOf(this._activeGizmo) + 1) % i.length;
this._setActiveDim(i[a])
}
}
}, {

key: "_getDestWall",
value: function(e) {

    for (var t = 0, n = [this._wall]; t < n.length; t++) {

        var i = n[t],
        a = i.path.map((function(e) {

            var t = e.getStartPt();
            return {

                X: t.x,
                Y: t.y
            }
    }));
if (ClipperLib.Clipper.PointInPolygon({

    X: e.x,
    Y: e.y
}, a)  &&  this._wall.curve.isLine2d()  &&  i.curve.isLine2d()  &&  this._wall.curve.isParallelTo(i.curve)  &&  p.HSCore.Util.Math.nearlyEquals(this._wall.width, i.width)) return i
}
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = g.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context);
    this._mouseMove(new h.Vector2(i[0], i[1]))
}
}, {

key: "_mouseMove",
value: function(e) {

    var t = this,
    n = this._getDestWall(e),
    i = this._wall.curve;
    if (n   == =  this._wall  &&  i.isLine2d()) {

        var a = i.getClosestPoint(e),
        r = i.getParamAt(a);
        if (this._leftRanges.every((function(e) {

            return r  <=  e.min  ||  r  >=  e.max
        }))  ||  this._rightRanges.every((function(e) {

        return r  <=  e.min  ||  r  >=  e.max
    }))) this._reset();
else {

    var l;
    this._leftRanges.concat(this._rightRanges).some((function(e) {

        return [e.max, e.min].some((function(e) {

            return Math.abs(e - r) < .03  &&  (l = e, !0)
        }))
})), void 0  ! ==   l ? (a = i.getPtAt(l), this._activeCutLineItem.attr(m.SnapAttr)) : this._activeCutLineItem.attr(m.ActiveCutLineAttr);
var s = this._leftPts.findIndex((function(e) {

    return e  >=  r
})),
c = [s - 1, s].map((function(e) {

    return i.getPtAt(t._leftPts[e])
})),
u = (0, o.default)(c, 2),
d = u[0],
p = u[1];
this._leftStartDimension.updateData({

    curve: new h.Line2d(a, d)
}), this._leftEndDimension.updateData({

curve: new h.Line2d(p, a)
});
var g = this._rightPts.findIndex((function(e) {

    return e  >=  r
})),
f = [g - 1, g].map((function(e) {

    return i.getPtAt(t._rightPts[e])
})),
v = (0, o.default)(f, 2),
y = v[0],
A = v[1];
this._rightStartDimension.updateData({

    curve: new h.Line2d(y, a)
}), this._rightEndDimension.updateData({

curve: new h.Line2d(a, A)
}), this._hideDimensions.length = 0, d.equals(y)  &&  (i.getDirection().y  >=  0 ? this._hideDimensions.push(this._rightStartDimension) : this._hideDimensions.push(this._leftStartDimension)), p.equals(A)  &&  (i.getDirection().y  >=  0 ? this._hideDimensions.push(this._rightEndDimension) : this._hideDimensions.push(this._leftEndDimension));
var C = !1;
this._dims.forEach((function(e) {

    t._hideDimensions.includes(e) ? e.isShow  &&  (e.hide(), C = !0) : e.isShow  ||  (e.show(), C = !0)
})), C  &&  this._reorderDims();
var S = i.getDirection().normalized().vecRotate(h.CONST.PI_2).multiplied(1.1 * this._wall.width * .7);
this._activeCutLineItem.path = new h.Line2d(a.added(S), a.subtracted(S)), this._activeCutLineItem.show(), this._pos = a
}
} else this._reset()
}
}, {

key: "_reset",
value: function() {

    this._pos = void 0, this._activeCutLineItem.hide(), this._elements.forEach((function(e) {

        return e.hide()
    }))
}
}, {

key: "_cutWall",
value: function() {

    if (this._pos  &&  this._isCutValid()) {

        var e = this._app.cmdManager,
        t = {

            position: this._pos,
            selectNewWall: this._activeGizmo   == =  this._leftEndDimension  ||  this._activeGizmo   == =  this._rightEndDimension
        };
    e.receive("gizmo.cutwall", t), this.refreshWallData()
}
}
}, {

key: "getParam",
value: function() {

    if (this._isCutValid()) return {

        position: this._pos,
        selectNewWall: this._activeGizmo   == =  this._leftEndDimension  ||  this._activeGizmo   == =  this._rightEndDimension
    }
}
}, {

key: "_isCutValid",
value: function() {

    if (!this._pos) return !1;
    var e = this._wall.curve.getParamAt(this._pos);
    return [this._leftPts[0], this._leftPts[this._leftPts.length - 1], this._rightPts[0], this._rightPts[this._rightPts.length - 1]].every((function(t) {

        return !h.MathUtil.isNearlyEqual(e, t)
    }))
}
}, {

key: "refreshWallData",
value: function() {

    this._reset(), this._initData()
}
}, {

key: "_elements",
get: function() {

    return [this._activeCutLineItem].concat(this._dims)
}
}, {

key: "_wall",
get: function() {

    return this.cmd.wall
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    this._reset(), this._elements.forEach((function(e) {

        return e.dispose()
    })), this.context.application.getActive2DView().gizmoManager.getTypeGizmo(v.WallDimension).forEach((function(e) {

    return e.setVisible(!0)
})), (e = t, n = "onCleanup", i = this, a = 3, o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

return o.apply(i, e)
} : o)([])
}
}])
}(g.HSApp.View.SVG.Temp)
}
