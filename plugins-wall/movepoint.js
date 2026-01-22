/**
 * Module: MovePoint
 * Original ID: 659580
 * Exports: MovePoint
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MovePoint = void 0;
var a = i(n(416996)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(815362),
p = n(635589),
g = n(800128),
h = n(756288),
f = n(862993),
m = n(185445),
v = n(518193);

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}
t.MovePoint = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = y(this, t, [e, n, i]))._wall = void 0,
        a._wallDims = [],
        a._mouseBeginPosition = void 0,
        a._modelBeginPosition = void 0,
        a._pointType = void 0,
        a._snapHelper = void 0,
        a._offset = d.Vector2.O(),
        a._activeDimension = void 0,
        a._rotateCenter = d.Vector2.O(),
        a._onDimensionChange = function(e) {

            var t = e.data.point,
            n = e.data.keyCode,
            i = void 0  ! ==   t;
            if (t) {

                var o = a._getOriginPoint();
                a.cmdManager.receive("gizmo.mousemove", {

                    offset: t.subtracted(o).added(a._offset)
                })
        }
    n   == =  v.HSApp.Util.Keyboard.KeyCodes.ENTER ? i  &&  a.cmdManager.receive("gizmo.mouseup", {
    }) : n   == =  v.HSApp.Util.Keyboard.KeyCodes.TAB  &&  a._focusDimension(g.Dimension.getNextDimension(a._snapHelper.dimensions, a._activeDimension))
},
a._wall = i.wall,
a._modelBeginPosition = new d.Vector2(i.moveBeginPosition),
a._mouseBeginPosition = new d.Vector2(i.mouseBeginPosition),
a._pointType = i.pointType,
a._updateWallDimension(),
a._initSnapHelper(e),
a
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_updateWallDimension",
        value: function() {

            var e = this,
            t = [];
            if (this._wall.curve.isArc2d()) {

                var n = (0, m.getArcDimensionLines)(this._wall.positionCurve);
                t.push(n.length, n.height), this._wallDims.length  ||  (t.forEach((function(t) {

                    var n = new g.Dimension(e.context, {

                        type: g.InputBoxType.Number
                    }, {

                    offset: -.2,
                    offsetByScreen: !1
                });
            e._wallDims.push(n)
        })), this._wallDims.forEach((function(e) {

        return e.show()
    })))
} else if (this._wall.curve.isLine2d()) {

var i = p.HSCore.Util.TgWall.makeByOffseted(this._wall.curve, -this._wall.width / 2);
t.push(i);
var a = (0, m.getRadianArc)(i);
if (t.push(a), a ? t.push(new d.Line2d(a.getCenter(), a.getStartPt())) : t.push(void 0), !this._wallDims.length) {

    var o = new g.Dimension(this.context, {

        type: g.InputBoxType.Number
    }, {

    offset: -.2,
    offsetByScreen: !1
});
this._wallDims.push(o);
var r = new g.Dimension(this.context, {

    type: g.InputBoxType.Angle
});
this._wallDims.push(r);
var l = new g.PathItem(this.context).attr(h.DashAttr);
this._wallDims.push(l), this._wallDims.forEach((function(e) {

    return e.show()
}))
}
}
this._wallDims.forEach((function(e, n) {

    t[n] ? (e.path = t[n], e.show()) : e.hide()
}))
}
}, {

key: "onDraw",
value: function() {

    this._updateWallDimension()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = v.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    o = (0, a.default)(i, 2),
    r = o[0],
    l = o[1];
    this._offset = new d.Vector2(r - this._mouseBeginPosition.x, l - this._mouseBeginPosition.y);
    var s = this._offset;
    if (this.cmdManager.receive("gizmo." + e.type, {

        offset: s,
        event: e
    }), this._snapHelper.hide(), !e.ctrlKey) {

    var c = this._getOriginPoint(),
    u = this._snapHelper.snap(c, 1, this._rotateCenter);
    if (u  &&  u.offset) {

        var p, h = u.offset,
        m = u.type;
        if (h.add(this._offset), this.cmdManager.receive("gizmo." + e.type, {

            offset: h,
            event: e,
            snap: !0
        }), null  ! ==   (p = this._activeDimension)  &&  void 0  ! ==   p  &&  p.supportActive()  ||  this._focusDimension(g.Dimension.getNextDimension(this._snapHelper.dimensions, this._activeDimension)), m   == =  f.SnapType.FootPoint) {

        var y = ResourceManager.getString("auxiliary_contextmenu_".concat(f.SnapType.FootPoint));
        updateMouseTips(y, {

            x: e.clientX,
            y: e.clientY + 25
        }, {

        background: "rgba(60, 60, 60, 0.85)",
        txtColor: "rgba(255, 255, 255, 1)"
    })
} else updateMouseTips()
}
}
this.draw()
}
}, {

key: "onMouseUp",
value: function(e, t, n) {

    this.cmdManager.receive("gizmo." + e.type, {

        event: e
    })
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o;
    (e = t, n = "onCleanup", i = this, a = 3, o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(i, e)
    } : o)([]), this._wallDims.forEach((function(e) {

    return e.dispose()
})), this._snapHelper.dispose(), updateMouseTips()
}
}, {

key: "cmdManager",
get: function() {

    return v.HSApp.App.getApp().cmdManager
}
}, {

key: "dimensions",
get: function() {

    return this._snapHelper.dimensions
}
}, {

key: "_initSnapHelper",
value: function(e) {

    var t, n = this;
    this._snapHelper = new f.SnapHelper(e, {

        prePointOrthoSnap: !0
    }), this._snapHelper.signal.listen(this._onDimensionChange), this._wall.curve instanceof d.Arc2d  &&  ![p.HSCore.Model.JointPointType.from, p.HSCore.Model.JointPointType.to].includes(this._pointType)  &&  (t = this._modelBeginPosition.subtracted(this._wall.curve.getCenter()).normalized().vecRotate(d.CONST.PI_2));
var i = this._wall.getUniqueParent(),
a = Object.values(i.walls).filter((function(e) {

    return e  ! ==   n._wall
}));
this._snapHelper.refreshForMovePoint(a, void 0, this._wall, t), this._rotateCenter = this._pointType   == =  p.HSCore.Model.JointPointType.from ? new d.Vector2(this._wall.toPoint) : new d.Vector2(this._wall.fromPoint), this._snapHelper.prePoint = this._rotateCenter
}
}, {

key: "_getOriginPoint",
value: function() {

    return this._pointType   == =  p.HSCore.Model.JointPointType.from ? new d.Vector2(this._wall.fromPoint) : this._pointType   == =  p.HSCore.Model.JointPointType.to ? new d.Vector2(this._wall.toPoint) : new d.Vector2(this._wall.midPoint)
}
}, {

key: "_focusDimension",
value: function(e) {

    var t, n = this;
    this._activeDimension = e, this.dimensions.forEach((function(e) {

        return e  ! ==   n._activeDimension  &&  e.blur()
    })), null   == =  (t = this._activeDimension)  ||  void 0   == =  t  ||  t.focus()
}
}])
}(v.HSApp.View.SVG.Temp)
}
