/**
 * Module: AlignWall
 * Original ID: 238568
 * Exports: AlignWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AlignWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(815362),
g = n(800128),
h = n(756288);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.AlignWall = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = f(this, t, [e, n, i, !1]))._app = void 0,
        r._wall = void 0,
        r._layer = void 0,
        r._pathItems = [],
        r._selfItem = void 0,
        r._activeItem = void 0,
        r._wall = o,
        r._layer = o.getUniqueParent(),
        r._app = d.HSApp.App.getApp(),
        r._updatePathItems([o]),
        r
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_updatePathItems",
        value: function(e) {

            var t = this;
            this._pathItems.forEach((function(e) {

                return e.gizmo.dispose()
            })), this._pathItems.length = 0, e.forEach((function(e) {

            [u.HSCore.Model.WallMode.Inner, u.HSCore.Model.WallMode.Middle, u.HSCore.Model.WallMode.Outer].forEach((function(n) {

                var i = new g.PathItem(t.context).attr(h.SnapAttr);
                i.path = t._getCurveByMode(e, n), i.hide(), t._pathItems.push({

                    gizmo: i,
                    wall: e,
                    mode: n
                })
        }))
}))
}
}, {

key: "_getCurveByMode",
value: function(e, t) {

    var n;
    switch (t) {

        case u.HSCore.Model.WallMode.Inner:
        n = e.leftCurve;
        break;
        case u.HSCore.Model.WallMode.Outer:
        n = e.rightCurve;
        break;
        default:
        n = e.curve
    }
return n instanceof p.Line2d ? n : new p.Line2d
}
}, {

key: "_updateTips",
value: function(e) {

    var t = void 0   == =  this._selfItem ? "wall_contextmenu_align_first" : "wall_contextmenu_align_next",
    n = ResourceManager.getString(t);
    updateMouseTips(n, {

        x: e.clientX,
        y: e.clientY + 25
    }, {

    background: "rgba(60, 60, 60, 0.85)",
    txtColor: "rgba(255, 255, 255, 1)"
})
}
}, {

key: "_deleteTips",
value: function() {

    updateMouseTips()
}
}, {

key: "_getNearPath",
value: function(e, t) {

    var n = this,
    i = d.HSApp.View.SVG.Util.ScreenPointToModel([e, t], this.context),
    a = new p.Vector2(i[0], i[1]);
    return this._pathItems.find((function(e) {

        var t = n._getCurveByMode(e.wall, e.mode).getClosestPoint(a);
        return a.distanceTo(t) < .03
    }))
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var i = this._getNearPath(t, n);
    this._activeItem  ! ==   i  &&  (this._activeItem  &&  this._activeItem.gizmo.hide(), this._activeItem = i, this._activeItem  &&  this._activeItem.gizmo.show()), this._updateTips(e)
}
}, {

key: "onMouseDown",
value: function(e) {

    var t = this;
    if (e  &&  3   == =  e.which  &&  this.cmd.onESC(), this._activeItem) {

        var n = this._wall.curve;
        if (void 0   == =  this._selfItem  &&  n instanceof p.Line2d) {

            var i = this._activeItem,
            a = i.wall,
            o = i.mode,
            r = new g.PathItem(this.context).attr(h.SnapAttr);
            r.path = this._getCurveByMode(a, o), this._selfItem = {

                gizmo: r,
                wall: a,
                mode: o
            };
        var l = Object.values(this._layer.walls).filter((function(e) {

            return e  ! ==   t._wall  &&  e.curve instanceof p.Line2d  &&  e.curve.isParallelTo(n)
        }));
    return this._updatePathItems(l), void this._updateTips(e)
}
var s = this._getCurveByMode(this._wall, this._selfItem.mode),
c = this._getCurveByMode(this._activeItem.wall, this._activeItem.mode),
d = s.getStartPt(),
f = c.getProjectedPtBy(d).subtracted(d);
if (!u.HSCore.Util.Math.nearlyEquals(f.getLength(), 0)) {

    var m = [c.getStartPt(), c.getEndPt()].map((function(e) {

        return s.getParamAt(e)
    })),
v = 0  ! ==   s.getRange().intersected(new p.Interval(m[0], m[1])).length,
y = this._wall.width   == =  this._activeItem.wall.width  &&  v;
if (y) {

    var A = this._activeItem.wall.curve.clone();
    A.setRangeInfinit();
    var C = this._wall.curve.getStartPt().added(f);
    y = A.containsPoint(C)
}
this._app.cmdManager.receive("gizmo.alignwall", {

    offset: f,
    wall: y ? this._activeItem.wall : void 0
}), this._selfItem.gizmo.dispose();
var S = new g.PathItem(this.context).attr(h.SnapAttr);
S.path = this._getCurveByMode(this._wall, this._selfItem.mode), this._selfItem.gizmo = S, y  &&  this.cmd.onESC()
}
}
}
}, {

key: "onDraw",
value: function() {
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, a, o, r;
    this._deleteTips(), this._updatePathItems([]), null   == =  (e = this._selfItem)  ||  void 0   == =  e  ||  e.gizmo.dispose(), (n = t, i = "onCleanup", a = this, o = 3, r = (0, s.default)((0, l.default)(1 & o ? n.prototype : n), i, a), 2 & o  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(a, e)
    } : r)([])
}
}])
}(d.HSApp.View.SVG.Temp)
}
