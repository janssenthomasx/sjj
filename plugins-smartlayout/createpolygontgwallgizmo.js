/**
 * Module: CreatePolygonTgWallGizmo
 * Original ID: 844462
 * Exports: CreatePolygonTgWallGizmo
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreatePolygonTgWallGizmo = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = o(n(866687)),
d = n(815362),
p = n(623382),
g = n(635589),
m = n(518193),
h = n(756288);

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

function y(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CreatePolygonTgWallGizmo = function(e) {

    function t(e, n, o) {

        var i;
        (0, a.default)(this, t),
        (i = f(this, t, [e, n, o]))._pos = void 0,
        i._snapHelper = void 0,
        i._layer = void 0,
        i._rotation = void 0,
        i._roomItem = void 0,
        i._wallPath = void 0,
        i._mouseOffset = void 0,
        i._layer = g.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
        m.HSApp.App.getApp().hotkey.registerHotkey("esc", i.onESC.bind(i), i.cmd.type),
        i._snapHelper = new p.DrawPolygonRoomSnapHelper(e),
        i._updateSnapHelper(),
        i._rotation = 0;
        var r = new d.Loop(i.getWallPath()).getBoundingBox().getSize();
        return i._mouseOffset = new d.Vector2(-r.x / 2, r.y / 2),
        i.initElements(),
        i
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_wallMode",
        get: function() {

            return this.cmd.setting.wallMode
        }
}, {

key: "_wallWidth",
get: function() {

    return this.cmd.setting.wallWidth
}
}, {

key: "_offset",
get: function() {

    return this._pos ? this._pos.added(this._mouseOffset) : this._mouseOffset
}
}, {

key: "getWallPath",
value: function(e) {

    var t = this;
    if (e) return this._cmd.polygon.map((function(e) {

        return e.clone()
    }));
if (!this._wallPath) {

    var n = this._cmd.polygon;
    this._wallPath = n.map((function(e) {

        return e.clone().rotate(t._rotation, d.Vector2.O())
    }))
}
return this._wallPath.map((function(e) {

    return e.clone()
}))
}
}, {

key: "_updateSnapHelper",
value: function() {

    var e = Object.values(this._layer.walls);
    this._snapHelper.refreshForMoveWall(e, null, void 0), this._snapHelper.refreshForOutdoorPath(), this._snapHelper.hide()
}
}, {

key: "initElements",
value: function() {

    this.createWallPathElement(), this.dirtyGraph()
}
}, {

key: "getModeCurves",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = function(e) {

        return e   == =  g.HSCore.Model.WallMode.Inner ? 1 : e   == =  g.HSCore.Model.WallMode.Middle ? 2 : 3
    },
o = n(this._wallMode),
a = n(e),
i = .5 * this._wallWidth * (a - o);
if (d.MathUtil.isNearlyEqual(i, 0)) return this.getWallPath(t);
var r = HSPaveSDK.ServiceManager.getClipperService().offset([{

        outer: this.getWallPath(t)
    }], i);
return 1   == =  r.length ? r[0].outer : []
}
}, {

key: "createWallPathElement",
value: function() {

    var e = [],
    t = this.getModeCurves(g.HSCore.Model.WallMode.Outer, !0),
    n = this.getModeCurves(g.HSCore.Model.WallMode.Inner, !0);
    t  &&  t.length > 0  &&  e.push(t), n  &&  n.length > 0  &&  e.push(n.map((function(e) {

        return e.reverse()
    })).reverse()), this._roomItem = new m.HSApp.View.SVG.SketchDimension.PathItem(this.context, this.layer).attr(h.NormalWallAttr), this._roomItem.path = e
}
}, {

key: "onWallSettingChanged",
value: function() {

    this._roomItem  &&  this._roomItem.dispose(), this.createWallPathElement()
}
}, {

key: "onDraw",
value: function() {

    y(t, "onDraw", this, 3)([]), this._updatePreviewPath()
}
}, {

key: "_updatePreviewPath",
value: function() {

    if (this._pos) {

        var e = this._rotation / Math.PI * 180,
        t = m.HSApp.View.SVG.Util.ModelPointToCanvas(this._offset),
        n = (new u.default.Matrix).translate(t.x, t.y).rotate(-e, 0, 0);
        this._roomItem.attr({

            transform: n
        }), this._roomItem.show()
} else this._roomItem.hide()
}
}, {

key: "onMouseMove",
value: function(e, t, n) {

    var o, a = this,
    i = m.HSApp.View.SVG.Util.ScreenPointToModel([t, n], this.context),
    r = new d.Vector2(i);
    this._pos = r, null   == =  (o = this._snapHelper)  ||  void 0   == =  o  ||  o.hide();
    var l = this.getModeCurves(g.HSCore.Model.WallMode.Outer);
    if (l = (l = (l = l.concat(this.getModeCurves(g.HSCore.Model.WallMode.Middle))).concat(this.getModeCurves(g.HSCore.Model.WallMode.Inner))).map((function(e) {

        return e.translate(a._offset)
    })), !e.ctrlKey  &&  l  &&  l.length) {

    var s = this._snapHelper.snapByPolygon(l);
    s  &&  this._pos.add(s)
}
this.dirtyGraph()
}
}, {

key: "onMouseDown",
value: function(e) {

    var t = this;
    if (2  ! ==   e.button) {

        var n = this.getWallPath();
        n.map((function(e) {

            return e.translate(t._offset)
        })), this.cmd.onReceive("gizmo.drawRoom", {

        curves: n
    }), this._updateSnapHelper()
} else this.onESC()
}
}, {

key: "rotate",
value: function() {

    this._rotation = (this._rotation - Math.PI / 2) % (2 * Math.PI), this._wallPath = void 0, this.dirtyGraph()
}
}, {

key: "onESC",
value: function() {

    var e;
    null   == =  (e = this._snapHelper)  ||  void 0   == =  e  ||  e.hide(), this.cmd.onReceive("gizmo.Complete", {
    })
}
}, {

key: "onCleanup",
value: function() {

    this._roomItem  &&  (this._roomItem.dispose(), this._roomItem = void 0), this._snapHelper  &&  (this._snapHelper.dispose(), this._snapHelper = void 0), this._wallPath = void 0, m.HSApp.App.getApp().hotkey.unregisterCmdHotkey("esc", this.cmd.type), updateMouseTips(), y(t, "onCleanup", this, 3)([])
}
}])
}(m.HSApp.View.SVG.Temp)
}
