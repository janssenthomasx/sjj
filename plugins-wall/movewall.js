/**
 * Module: MoveWall
 * Original ID: 704904
 * Exports: MoveWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveWall = void 0;
var a = i(n(420799)),
o = i(n(416996)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(815362),
g = n(635589),
h = n(762374),
f = n(800128),
m = n(185445),
v = n(862993),
y = n(756288),
A = n(518193),
C = n(522201);

function S(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, w() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function w() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (w = function() {

    return !!e
})()
}
var _ = .001;
t.MoveWall = function(e) {

    function t(e, n, i, a) {

        var o;
        return (0, r.default)(this, t),
        (o = S(this, t, [e, n, i]))._beginPosition = void 0,
        o._wall = void 0,
        o._wallDims = [],
        o._referInfo = void 0,
        o._referDims = void 0,
        o._offset = p.Vector2.O(),
        o._snapHelper = void 0,
        o._activeDimension = void 0,
        o._onDimensionChange = function(e) {

            var t = e.data.offset,
            n = e.data.keyCode,
            i = void 0  ! ==   t;
            t  &&  o.cmdManager.receive("gizmo.mousemove", {

                offset: t.added(o._offset)
            }),
        n   == =  A.HSApp.Util.Keyboard.KeyCodes.ENTER ? i  &&  o.cmdManager.receive("gizmo.mouseup", {
        }) : n   == =  A.HSApp.Util.Keyboard.KeyCodes.TAB  &&  o._focusDimension(f.Dimension.getNextDimension(o._snapHelper.dimensions, o._activeDimension))
},
e.application.getActive2DView().gizmoManager.getTypeGizmo(h.WallDimension).forEach((function(e) {

    return e.setVisible(!1)
})),
o._wall = i.wall,
o._beginPosition = {

    x: a[0],
    y: a[1]
},
o._updateWallDimension(),
o._referDims = [0,
    0].map((function(t) {

    return new f.Dimension(e, {

        type: f.InputBoxType.Number
    }, {

    offset: 0,
    offsetByScreen: !0
})
})),
o._referInfo = {

    angle: 0,
    parallels: []
},
o._wall.curve.isLine2d()  &&  o._initReferInfo(),
o._initSnapHelper(e),
o
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "_updateWallDimension",
        value: function() {

            var e = this,
            t = [];
            if (this._wall.curve.isArc2d()) {

                var n = (0, m.getArcDimensionLines)(this._wall.positionCurve);
                t.push(n.length, n.height), this._wallDims.length  ||  (t.forEach((function(t) {

                    var n = new f.Dimension(e.context, {

                        type: f.InputBoxType.Number
                    }, {

                    offset: -.2,
                    offsetByScreen: !1
                });
            e._wallDims.push(n)
        })), this._wallDims.forEach((function(e) {

        return e.show()
    })))
} else if (this._wall.curve.isLine2d()) {

var i = p.OffsetCurve2d.makeByOffset(this._wall.curve, -this._wall.width / 2);
t.push(i);
var a = (0, m.getRadianArc)(i);
if (t.push(a), a ? t.push(new p.Line2d(a.getCenter(), a.getStartPt())) : t.push(void 0), !this._wallDims.length) {

    var o = new f.Dimension(this.context, {

        type: f.InputBoxType.Number
    }, {

    offset: -.2,
    offsetByScreen: !1
});
this._wallDims.push(o);
var r = new f.Dimension(this.context, {

    type: f.InputBoxType.Angle
});
this._wallDims.push(r);
var l = new f.PathItem(this.context).attr(y.DashAttr);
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

    var e = this._calReferLines();
    this._referDims.forEach((function(t, n) {

        e[n] ? (t.updateData({

            curve: e[n]
        }), t.show()) : t.hide()
})), this._updateWallDimension()
}
}, {

key: "_initReferInfo",
value: function() {

    var e = this,
    t = this._wall.curve;
    if (t.isLine2d()) {

        var n = t.getStartPt(),
        i = t.getEndPt(),
        a = t.getDirection().angle(p.Vector2.X()),
        r = this._wall.getUniqueParent().walls;
        Object.keys(r).forEach((function(t) {

            var l = r[t],
            s = l.curve,
            c = l.width;
            if (t  ! ==   e._wall.id  &&  s.isLine2d()  &&  g.HSCore.Util.Math.isParallel(s.getStartPt(), s.getEndPt(), n, i)) {

                var u = [s.getStartPt(), s.getEndPt()].map((function(e) {

                    return e.rotated(p.Vector2.O(), -a)
                })),
            d = (0, o.default)(u, 2),
            h = d[0],
            f = d[1],
            m = Math.min(h.x, f.x),
            v = Math.max(h.x, f.x);
            e._referInfo.parallels.push({

                left: m,
                right: v,
                y: h.y,
                width: c
            })
    }
})), this._referInfo.angle = a
}
}
}, {

key: "_calReferLines",
value: function() {

    var e = this._referInfo,
    t = e.parallels,
    n = e.angle;
    if (!t.length) return [];
    var i = [this._wall.curve.getStartPt(), this._wall.curve.getEndPt()].map((function(e) {

        return e.rotated(p.Vector2.O(), -n)
    })),
a = (0, o.default)(i, 2),
r = a[0],
l = a[1],
s = {

    left: Math.min(r.x, l.x),
    right: Math.max(r.x, l.x),
    y: r.y,
    width: this._wall.width
},
c = function(e) {

    return s.right > e.left + _  &&  s.left < e.right - _
},
u = t.filter((function(e) {

    return c(e)
})).sort((function(e, t) {

var n = [e, t].map(c),
i = (0, o.default)(n, 2),
a = i[0],
r = i[1];
return a  &&  !r ? -1 : !a  &&  r ? 1 : Math.abs(e.y - s.y) - Math.abs(t.y - s.y)
}));
return [u.filter((function(e) {

        return e.y > s.y
    }))[0], u.filter((function(e) {

    return e.y < s.y
}))[0]].filter((function(e) {

return e
})).map((function(e) {

var t = e.y,
i = s.y;
t > i + _ ? (t  -=  e.width / 2, i  +=  s.width / 2) : t < i - _  &&  (t  +=  e.width / 2, i  -=  s.width / 2);
var a = [s.left, s.right, e.left, e.right].sort((function(e, t) {

    return e - t
})),
r = (a[1] + a[2]) / 2,
l = [new p.Vector2(r, t), new p.Vector2(r, i)].map((function(e) {

    return e.rotate(p.Vector2.O(), n)
})),
c = (0, o.default)(l, 2),
u = c[0],
d = c[1];
return new p.Line2d(u, d)
}))
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = !e.ctrlKey,
    a = A.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    r = (0, o.default)(a, 2),
    l = r[0],
    s = r[1];
    if (this._offset = new p.Vector2({

        x: l - this._beginPosition.x,
        y: s - this._beginPosition.y
    }), this.cmdManager.receive("gizmo." + e.type, {

    offset: this._offset,
    event: e
}), this._snapHelper.hide(), i) {

var c, u = this._snapHelper.snapByWall(this._wall);
if (u) this.cmdManager.receive("gizmo." + e.type, {

    offset: u.added(this._offset),
    event: e
}), null  ! ==   (c = this._activeDimension)  &&  void 0  ! ==   c  &&  c.supportActive()  ||  this._focusDimension(f.Dimension.getNextDimension(this._snapHelper.dimensions, this._activeDimension))
}
this.draw()
}
}, {

key: "onMouseUp",
value: function(e, t, n) {

    var i = A.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    a = (0, o.default)(i, 2),
    r = a[0],
    l = a[1];
    this.cmdManager.receive("gizmo." + e.type, {

        position: {

            x: r,
            y: l
        },
    undefined: void 0,
    event: e
})
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, r;
    (e = t, n = "onCleanup", i = this, o = 3, r = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([]), [].concat((0, a.default)(this._wallDims), (0, a.default)(this._referDims)).forEach((function(e) {

    return e.dispose()
})), this.context.application.getActive2DView().gizmoManager.getTypeGizmo(h.WallDimension).forEach((function(e) {

return e.setVisible(!0)
})), this._snapHelper.dispose()
}
}, {

key: "cmdManager",
get: function() {

    return A.HSApp.App.getApp().cmdManager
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
    if (this._snapHelper = new v.SnapHelper(e), this._snapHelper.signal.listen(this._onDimensionChange), (0, C.getConstraintLine)(this._wall, g.HSCore.Model.JointPointType.from)  ||  (0, C.getConstraintLine)(this._wall, g.HSCore.Model.JointPointType.to)) {

        if (this._wall.curve instanceof p.Arc2d) return;
        this._wall.curve instanceof p.Line2d  &&  (t = this._wall.curve.getDirection())
    }
var i = this._wall.getUniqueParent(),
a = Object.values(i.walls).filter((function(e) {

    return e  ! ==   n._wall
}));
this._snapHelper.refreshForMoveWall(a, this._wall, t)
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
}(A.HSApp.View.SVG.Temp)
}
