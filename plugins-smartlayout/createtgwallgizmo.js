/**
 * Module: CreateTgWallGizmo
 * Original ID: 399176
 * Exports: CreateTgWallGizmo
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateTgWallGizmo = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(815362),
d = n(736202),
p = n(635589),
g = n(800128),
m = n(756288),
h = n(518193),
f = n(185445);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.CreateTgWallGizmo = function(e) {

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = v(this, t, [e, n, o, !1])).signal = new p.HSCore.Util.Signal,
        i.lineDimension = void 0,
        i.curveDimension = void 0,
        i.archHeightDimension = void 0,
        i._curve = void 0,
        i._wallItem = void 0,
        i._horizontalItem = void 0,
        i._snapWidth = 0,
        i._snapMode = void 0,
        i._onViewBoxChanged = function() {

            i.setDirty()
        },
    i._onLineDimensionTab = function(e, t) {

        i.signal.dispatch({

            point: t ? i._getLineDimChanged(e) : void 0,
            keyCode: h.HSApp.Util.Keyboard.KeyCodes.TAB
        })
},
i._onLineDimensionEnter = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getLineDimChanged(e) : void 0,
        keyCode: h.HSApp.Util.Keyboard.KeyCodes.ENTER
    })
},
i._onCurveDimensionTab = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getCurveDimChanged(e) : void 0,
        keyCode: h.HSApp.Util.Keyboard.KeyCodes.TAB
    })
},
i._onCurveDimensionEnter = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getCurveDimChanged(e) : void 0,
        keyCode: h.HSApp.Util.Keyboard.KeyCodes.ENTER
    })
},
i._onArcHeightDimensionTab = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getArchDimChanged(e) : void 0,
        keyCode: h.HSApp.Util.Keyboard.KeyCodes.TAB
    })
},
i._onArcHeightDimensionEnter = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getArchDimChanged(e) : void 0,
        keyCode: h.HSApp.Util.Keyboard.KeyCodes.ENTER
    })
},
i._wallItem = new g.PathItem(e).attr(m.NormalWallAttr),
i._horizontalItem = new g.PathItem(e).attr(m.DashAttr),
i.lineDimension = new g.Dimension(e, {

    type: g.InputBoxType.Number,
    editable: !0,
    onEnter: i._onLineDimensionEnter,
    onTab: i._onLineDimensionTab,
    onKeyDown: o.onKeyDown
}),
i.curveDimension = new g.Dimension(e, {

    type: g.InputBoxType.Angle,
    editable: !0,
    onEnter: i._onCurveDimensionEnter,
    onTab: i._onCurveDimensionTab,
    onKeyDown: o.onKeyDown
}),
i.archHeightDimension = new g.Dimension(e, {

    type: g.InputBoxType.Number,
    editable: !0,
    onEnter: i._onArcHeightDimensionEnter,
    onTab: i._onArcHeightDimensionTab,
    onKeyDown: o.onKeyDown
}),
i.archHeightDimension.updateData({

    offset: 0
}),
i.signalHook.listen(i.context.hscanvas.signalViewBoxChanged, i._onViewBoxChanged),
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "dimensions",
        get: function() {

            return [this.lineDimension, this.curveDimension, this.archHeightDimension]
        }
}, {

key: "curve",
get: function() {

    return this._curve
},
set: function(e) {

    this._curve = e, this.setDirty()
}
}, {

key: "middleCurve",
get: function() {

    if (this._curve) {

        var e = this._curve.clone();
        return this.wallMode   == =  p.HSCore.Model.WallMode.Middle  ||  e.offset(this.wallMode   == =  p.HSCore.Model.WallMode.Inner ? -this.wallWidth / 2 : this.wallWidth / 2), e
    }
}
}, {

key: "wallPath",
get: function() {

    return this.middleCurve ? p.HSCore.Util.TgWall.getWallPath(this.middleCurve, this.wallWidth) : []
}
}, {

key: "setting",
get: function() {

    return appSettingsUtil
}
}, {

key: "wallWidth",
get: function() {

    return this._snapWidth  ||  this.setting.wallWidth
}
}, {

key: "wallMode",
get: function() {

    return this._snapMode  ||  this.setting.wallMode
}
}, {

key: "_wallType",
get: function() {

    return this.cmd.wallType
}
}, {

key: "onDraw",
value: function() {

    var e = this.visible,
    t = this._curve;
    e  &&  t ? (this._handleWallItem(this.wallPath), this._handleHorizontalItem(t), this._handleLineDimension(t), this._handleCurveDimension(t), this._handleArchHeightDimension(t)) : this._elements.forEach((function(e) {

        return e.hide()
    }))
}
}, {

key: "_handleArchHeightDimension",
value: function(e) {

    if (e.isArc2d()) {

        var t = new u.Line2d(e.getStartPt(), e.getEndPt()).getMidPt(),
        n = e.getMidPt();
        this.archHeightDimension.updateData({

            curve: new u.Line2d(t, n)
        }), this.archHeightDimension.editable = !(this._wallType   == =  d.WallType.ArcThree  &&  2   == =  this.cmd.step), this.archHeightDimension.show()
} else this.archHeightDimension.hide()
}
}, {

key: "onCleanup",
value: function() {

    var e, n, o, a, i;
    this._elements.forEach((function(e) {

        return e.dispose()
    })), this.signal.dispose(), (e = t, n = "onCleanup", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

    return i.apply(o, e)
} : i)([])
}
}, {

key: "setWallSnapData",
value: function(e) {

    var t = e.width,
    n = e.mode;
    if (this._snapWidth  ! ==   t) {

        this._snapWidth = t;
        var o = t ? m.FitWallAttr : m.NormalWallAttr;
        this._wallItem.attr(o)
    }
this._snapMode  ! ==   n  &&  (this._snapMode = n), this.draw()
}
}, {

key: "_elements",
get: function() {

    return [this._wallItem, this._horizontalItem].concat(this.dimensions)
}
}, {

key: "_handleWallItem",
value: function(e) {

    e.length ? (this._wallItem.path = e, this._wallItem.show()) : this._wallItem.hide()
}
}, {

key: "_handleHorizontalItem",
value: function(e) {

    if (e.isLine2d()  &&  !this._isOrtho(e)) {

        var t = e.getDirection(),
        n = e.getStartPt().added(u.Vector2.X(e.getLength()).multiplied(t.x > 0 ? 1 : -1));
        this._horizontalItem.path = new u.Line2d(e.getStartPt(), n), this._horizontalItem.show()
    } else this._horizontalItem.hide()
}
}, {

key: "_handleLineDimension",
value: function(e) {

    var t = (e.isLine2d() ? e : new u.Line2d(e.getStartPt(), e.getEndPt())).clone();
    t.offset(this.wallWidth / 2), this.lineDimension.updateData({

        curve: t
    }), this.lineDimension.editable = !(this._wallType   == =  d.WallType.ArcHeight  &&  2   == =  this.cmd.step), this.lineDimension.show()
}
}, {

key: "_handleCurveDimension",
value: function(e) {

    if (e.isLine2d()  &&  !this._isOrtho(e)) {

        var t = (0, f.getRadianArc)(e);
        this.curveDimension.updateData({

            curve: t
        }), this.curveDimension.show()
} else this.curveDimension.hide()
}
}, {

key: "_isOrtho",
value: function(e) {

    if (!e.isLine2d()) return !1;
    var t = e.getDirection();
    return t.isParallel(u.Vector2.X())  ||  t.isParallel(u.Vector2.Y())
}
}, {

key: "_getLineDimChanged",
value: function(e) {

    var t = this._curve,
    n = new u.Line2d(t.getStartPt(), t.getEndPt());
    return this._getUpdateCurve(n, e / (0, f.getUnitParam)()).getEndPt()
}
}, {

key: "_getCurveDimChanged",
value: function(e) {

    var t = this.curveDimension.curve;
    return this._getUpdateCurve(t, e * Math.PI / 180).getEndPt()
}
}, {

key: "_getArchDimChanged",
value: function(e) {

    var t = this._curve,
    n = new u.Line2d(t.getStartPt(), t.getEndPt()),
    o = t.getMidPt(),
    a = n.getMidPt();
    return o.subtracted(a).normalized().multiplied(e / (0, f.getUnitParam)()).added(a)
}
}, {

key: "_getUpdateCurve",
value: function(e, t) {

    var n = e.getRange();
    return e.clone().setRange(n.min, n.min + t)
}
}])
}(h.HSApp.View.SVG.Temp)
}
