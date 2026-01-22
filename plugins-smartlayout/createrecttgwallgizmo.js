/**
 * Module: CreateRectTgWallGizmo
 * Original ID: 108982
 * Exports: CreateRectTgWallGizmo
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateRectTgWallGizmo = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(815362),
d = n(635589),
p = n(800128),
g = n(756288),
m = n(518193),
h = n(185445);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CreateRectTgWallGizmo = function(e) {

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = f(this, t, [e, n, o, !1])).signal = new d.HSCore.Util.Signal,
        i.topDimension = void 0,
        i.leftDimension = void 0,
        i._pointData = void 0,
        i._roomItem = void 0,
        i._onViewBoxChanged = function() {

            i.setDirty()
        },
    i._onTopDimensionTab = function(e, t) {

        i.signal.dispatch({

            point: t ? i._getEndPoint(e, i.topDimension) : void 0,
            keyCode: m.HSApp.Util.Keyboard.KeyCodes.TAB
        })
},
i._onTopDimensionEnter = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getEndPoint(e, i.topDimension) : void 0,
        keyCode: m.HSApp.Util.Keyboard.KeyCodes.ENTER
    })
},
i._onLeftDimensionTab = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getEndPoint(e, i.leftDimension) : void 0,
        keyCode: m.HSApp.Util.Keyboard.KeyCodes.TAB
    })
},
i._onLeftDimensionEnter = function(e, t) {

    i.signal.dispatch({

        point: t ? i._getEndPoint(e, i.leftDimension) : void 0,
        keyCode: m.HSApp.Util.Keyboard.KeyCodes.ENTER
    })
},
i._roomItem = new p.PathItem(e).attr(g.NormalWallAttr),
i.topDimension = new p.Dimension(e, {

    type: p.InputBoxType.Number,
    editable: !0,
    onEnter: i._onTopDimensionEnter,
    onTab: i._onTopDimensionTab,
    onKeyDown: o.onKeyDown
}),
i.leftDimension = new p.Dimension(e, {

    type: p.InputBoxType.Number,
    editable: !0,
    onEnter: i._onLeftDimensionEnter,
    onTab: i._onLeftDimensionTab,
    onKeyDown: o.onKeyDown
}),
i.signalHook.listen(i.context.hscanvas.signalViewBoxChanged, i._onViewBoxChanged),
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "dimensions",
        get: function() {

            return [this.topDimension, this.leftDimension]
        }
}, {

key: "pointData",
set: function(e) {

    this._pointData = e, this.setDirty()
}
}, {

key: "setting",
get: function() {

    return appSettingsUtil
}
}, {

key: "_wallMode",
get: function() {

    return this.setting.wallMode
}
}, {

key: "_wallWidth",
get: function() {

    return this.setting.wallWidth
}
}, {

key: "_getOffsetCurves",
value: function(e, t) {

    if (!this._pointData) return [];
    var n = this._pointData,
    o = n.start,
    a = n.end,
    i = u.Loop.createByRectangle(o, t  ||  a).getAllCurves();
    if (!e) return i;
    var r = d.HSPaveSDK.ServiceManager.getClipperService().offset([{

            outer: i
        }], e);
return 1   == =  r.length ? r[0].outer : []
}
}, {

key: "getModeCurves",
value: function(e, t) {

    if (this._wallMode   == =  e) return this._getOffsetCurves(void 0, t);
    if (this._wallMode   == =  d.HSCore.Model.WallMode.Inner) {

        if (e   == =  d.HSCore.Model.WallMode.Middle) return this._getOffsetCurves(this._wallWidth / 2, t);
        if (e   == =  d.HSCore.Model.WallMode.Outer) return this._getOffsetCurves(this._wallWidth, t)
    } else if (this._wallMode   == =  d.HSCore.Model.WallMode.Middle) {

    if (e   == =  d.HSCore.Model.WallMode.Inner) return this._getOffsetCurves(-this._wallWidth / 2, t);
    if (e   == =  d.HSCore.Model.WallMode.Outer) return this._getOffsetCurves(this._wallWidth / 2, t)
} else if (this._wallMode   == =  d.HSCore.Model.WallMode.Outer) {

if (e   == =  d.HSCore.Model.WallMode.Inner) return this._getOffsetCurves(-this._wallWidth, t);
if (e   == =  d.HSCore.Model.WallMode.Middle) return this._getOffsetCurves(-this._wallWidth / 2, t)
}
return []
}
}, {

key: "onDraw",
value: function() {

    var e = this.visible,
    t = this._pointData;
    if (e  &&  t) {

        this._handleRoomItem();
        var n = new u.Box2;
        n.expandByPoint(t.start, t.end), this._handleDimensions(n)
    } else this._elements.forEach((function(e) {

    return e.hide()
}))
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

key: "_elements",
get: function() {

    return [this._roomItem].concat(this.dimensions)
}
}, {

key: "_handleRoomItem",
value: function() {

    var e = this.getModeCurves(d.HSCore.Model.WallMode.Outer);
    if (e.length) {

        var t = [e],
        n = this.getModeCurves(d.HSCore.Model.WallMode.Inner);
        n.length  &&  t.push(n.map((function(e) {

            return e.reversed()
        })).reverse()), this._roomItem.path = t, this._roomItem.show()
} else this._roomItem.hide()
}
}, {

key: "_handleDimensions",
value: function(e) {

    var t = e.min,
    n = e.max,
    o = new u.Line2d({

        x: t.x,
        y: n.y
    }, n);
u.MathUtil.isNearlyBiggerOrEqual(o.getLength(), .001) ? (this.topDimension.updateData({

    curve: o
}), this.topDimension.show()) : this.topDimension.hide();
var a = new u.Line2d(t, {

    x: t.x,
    y: n.y
});
u.MathUtil.isNearlyBiggerOrEqual(a.getLength(), .001) ? (this.leftDimension.updateData({

    curve: a
}), this.leftDimension.show()) : this.leftDimension.hide()
}
}, {

key: "_getEndPoint",
value: function(e, t) {

    var n, o = this._pointData,
    a = o.start,
    i = o.end.subtracted(a);
    return t   == =  this.topDimension ? n = u.Matrix3.makeScale(u.Vector2.O(), {

        x: e / (0, h.getUnitParam)() / Math.abs(i.x),
        y: 1
    }) : t   == =  this.leftDimension  &&  (n = u.Matrix3.makeScale(u.Vector2.O(), {

    x: 1,
    y: e / (0, h.getUnitParam)() / Math.abs(i.y)
})), n  &&  i.transform(n), a.added(i)
}
}])
}(m.HSApp.View.SVG.Temp)
}
