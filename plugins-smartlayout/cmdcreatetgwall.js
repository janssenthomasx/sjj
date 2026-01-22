/**
 * Module: CmdCreateTgWall
 * Original ID: 223503
 * Exports: WallType, CmdCreateTgWall
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallType = t.CmdCreateTgWall = void 0;
var a = o(n(416996)),
i = o(n(797560)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(713688)),
d = o(n(690294)),
p = n(891449),
g = n(815362),
m = n(635589),
h = n(800128),
f = n(518193),
v = n(862993),
y = n(762374),
b = n(105693),
_ = n(170708);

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
var C = t.WallType = function(e) {

    return e.Line = "Line",
    e.ArcThree = "ArcThree",
    e.ArcHeight = "ArcHeight",
    e
}({
});
t.CmdCreateTgWall = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = S(this, t))._drawArc = e,
        n._gizmo = void 0,
        n._snapHelper = void 0,
        n._pos = void 0,
        n._start = void 0,
        n._end = void 0,
        n._posItem = void 0,
        n._startItem = void 0,
        n._endItem = void 0,
        n._noActionItem = void 0,
        n._headToolComp = void 0,
        n._activeDimension = void 0,
        n._isSnapWidth = !0,
        n._perfLog = log.logger(b.PerformanceLogCategory.Operation),
        n.onKeyDown = function(e) {

            switch (e) {

                case f.HSApp.Util.Keyboard.KeyCodes.SPACE:
                var t = m.HSCore.Model.WallMode;
                n.updateSetting({

                    wallMode: (0, i.default)((0, i.default)((0, i.default)({
                    }, t.Inner, t.Middle), t.Middle, t.Outer), t.Outer, t.Inner)[n.setting.wallMode]
            });
        break;
        case f.HSApp.Util.Keyboard.KeyCodes.SHIFT:
        n.updateSetting({

            orthoModeOn: !n.setting.orthoModeOn
        });
    break;
    case f.HSApp.Util.Keyboard.KeyCodes.ALT:
    n._drawArc  &&  n.updateSetting({

        wallArcHeight: !n.setting.wallArcHeight
    });
break;
case f.HSApp.Util.Keyboard.KeyCodes.DELETE:
n._reset()
}
},
n._updateByGlobal = function(e) {

    var t;
    if ("wallWidth"   == =  (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.fieldName)) {

        var o = n.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
        o  &&  o.update()
    }
},
n._onDimensionChange = function(e) {

    var t = e.data.point,
    o = e.data.keyCode,
    a = e.data.fromSnap,
    i = void 0  ! ==   t;
    if (t) {

        n._snapHelper.clearFirstData(),
        n._snapHelper.hide();
        var r = h.EndPointType.Active;
        a  &&  (r = h.EndPointType.Snap),
        n._setPos(t, r),
        n._gizmo.curve = n._getWallCurve()
    }
o   == =  f.HSApp.Util.Keyboard.KeyCodes.ENTER ? i  &&  n._pos  &&  n._next(n._pos) : o   == =  f.HSApp.Util.Keyboard.KeyCodes.TAB  &&  n._focusDimension(h.Dimension.getNextDimension(n.dimensions, n._activeDimension))
},
n._onViewBoxChanged = function() {

    n._start  &&  n._startItem.updateData({

        position: n._start
    }),
n._end  &&  n._endItem.updateData({

    position: n._end
}),
n._pos  &&  n._posItem.updateData({

    position: n._pos
})
},
n
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "step",
        get: function() {

            return this._start ? this._end ? 2 : 1 : 0
        }
}, {

key: "wallType",
get: function() {

    return this._drawArc ? this.setting.wallArcHeight ? C.ArcHeight : C.ArcThree : C.Line
}
}, {

key: "setting",
get: function() {

    return appSettingsUtil
}
}, {

key: "canvas",
get: function() {

    return this.context.app.getActive2DView()
}
}, {

key: "dimensions",
get: function() {

    return this._gizmo.dimensions.concat(this._snapHelper.dimensions)
}
}, {

key: "onExecute",
value: function() {

    var e = this.canvas,
    t = e.gizmoManager,
    n = e.context,
    o = e.displayLayers;
    this.context.app.selectionManager.unselectAll(), this.context.app.appSettings.signalValueChanged.listen(this._updateByGlobal), n.hscanvas.signalViewBoxChanged.listen(this._onViewBoxChanged), this._gizmo = new p.CreateTgWallGizmo(n, o.temp, this), this._gizmo.signal.listen(this._onDimensionChange), t.addGizmo(this._gizmo), this._posItem = new h.EndPointItem(n), this._startItem = new h.EndPointItem(n), this._endItem = new h.EndPointItem(n), this._noActionItem = new h.EndPointItem(n), this._snapHelper = new v.SnapHelper(n, {

        orthoModeOn: !0,
        prePointOrthoSnap: !0
    }), this._snapHelper.signal.listen(this._onDimensionChange), this._refreshSnapHelper(), this._initHeadTool(), this._hideOthers(), _.OperationTip.create(ResourceManager.getString("create_wall_esc_tip"))
}
}, {

key: "onReceive",
value: function(e, n) {

    var o = n.event;
    switch (e) {

        case "mousedown":
        return !1;
        case "mousemove":
        return "mouseup"   == =  o.type  ||  this.onMouseMove(o), !1;
        case "click":
        return this.onClick(o), !1;
        case "keydown":
        return this.onKeyDown(n.keyCode), !0
    }
return !! function(e, t, n, o) {

    var a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}(t, "onReceive", this, 3)([e, n])
}
}, {

key: "onMouseMove",
value: function(e) {

    var t;
    this._snapHelper.hide();
    var n = this._getModelPoint(e),
    o = h.EndPointType.Active,
    a = !1;
    if (!e.ctrlKey) {

        var i = this._snapHelper.snap(n, this.step, this._start),
        r = i ? i.offset : void 0;
        if (r  &&  (n.add(r), o = h.EndPointType.Snap), (!r  ||  r  &&  !this._snapHelper.isPointSnap)  &&  (r = this._snapHelper.snapCadPoints(n))  &&  (n.add(r), o = h.EndPointType.Snap, a = !0), i  &&  i.type   == =  v.SnapType.FootPoint) {

            var l = ResourceManager.getString("auxiliary_contextmenu_".concat(v.SnapType.FootPoint));
            updateMouseTips(l, {

                x: e.clientX,
                y: e.clientY + 25
            }, {

            background: "rgba(60, 60, 60, 0.85)",
            txtColor: "rgba(255, 255, 255, 1)"
        })
} else updateMouseTips()
}
this._setPos(n, o, a, e), this._gizmo.curve = this._getWallCurve();
var s = this._gizmo.wallPath;
this._gizmo.middleCurve  &&  s.push(this._gizmo.middleCurve), this._snapHelper.hideDimensionByCurves(s), null  ! ==   (t = this._activeDimension)  &&  void 0  ! ==   t  &&  t.supportActive() ? this._focusDimension(this._activeDimension) : 1   == =  this.step  &&  this._gizmo.lineDimension.supportActive() ? this._focusDimension(this._gizmo.lineDimension) : this._focusDimension(h.Dimension.getNextDimension(this.dimensions, this._activeDimension))
}
}, {

key: "onClick",
value: function(e) {

    2  ! ==   e.button ? this._pos  &&  0   == =  e.button  &&  this._next(this._pos.clone()) : this._back()
}
}, {

key: "onCleanup",
value: function() {

    var e;
    this.canvas.context.hscanvas.signalViewBoxChanged.unlisten(this._onViewBoxChanged), this.context.app.appSettings.signalValueChanged.unlisten(this._updateByGlobal), this._gizmo  &&  (this.canvas.gizmoManager.removeGizmo(this._gizmo), this._gizmo.onCleanup()), this._startItem.dispose(), this._endItem.dispose(), this._posItem.dispose(), this._noActionItem.dispose(), this._snapHelper.dispose(), null   == =  (e = this._headToolComp)  ||  void 0   == =  e  ||  e.dispose(), updateMouseTips(), this._showOthers(), _.OperationTip.destroy()
}
}, {

key: "canUndoRedoInCommand",
value: function() {

    return !0
}
}, {

key: "_setPos",
value: function(e, t, n, o) {

    this._pos = e, this._posItem.updateData({

        position: this._pos,
        hoverOn: !0,
        type: t
    }), this._start  ||  this._posItem.type   == =  h.EndPointType.Snap ? this._posItem.show() : this._posItem.hide(), this._noActionItem.updateData({

    position: this._pos,
    hoverOn: !0,
    type: h.EndPointType.Static
}), this._start  ||  this._end  ||  this._posItem.type   == =  h.EndPointType.Snap ? this._noActionItem.hide() : (this._noActionItem.show(), o  &&  updateMouseTips(ResourceManager.getString("draw_wall_tip"), {

x: o.clientX,
y: o.clientY + 10
}));
var i = 0,
r = void 0;
if (n  &&  this._isSnapWidth  &&  this.setting.wallMode  ! ==   m.HSCore.Model.WallMode.Middle  &&  this._start  &&  this._snapHelper.snapCadPoints(this._start)) {

    var l = [this._start, e].map((function(e) {

        return f.HSApp.View.SVG.Util.ModelPointToCanvas(e)
    })),
s = (0, a.default)(l, 2),
c = s[0],
u = s[1],
d = f.HSApp.Util.Underlay.calculateWallWidth(this.context.app.floorplan.scene.activeLayer.underlay, c, u);
if (d  &&  d.wallWidth > 0) {

    var p = d.perpendicularLine,
    v = p.x1,
    y = p.y1,
    b = new g.Vector2(c, new g.Vector2(v, y)).cross(new g.Vector2(c, u)) > 0,
    _ = this.setting.wallMode   == =  m.HSCore.Model.WallMode.Inner;
    b  ! ==   _  &&  (r = _ ? m.HSCore.Model.WallMode.Outer : m.HSCore.Model.WallMode.Inner), i = d.wallWidth
}
}
this._gizmo.setWallSnapData({

    width: i,
    mode: r
})
}
}, {

key: "_setStart",
value: function(e) {

    this._start = e, this._snapHelper.prePoint = e, e ? (this._startItem.updateData({

        position: e
    }), this._startItem.show()) : this._startItem.hide()
}
}, {

key: "_setEnd",
value: function(e) {

    this._end = e, this._snapHelper.prePoint = void 0, e ? (this._endItem.updateData({

        position: e
    }), this._endItem.show()) : this._endItem.hide()
}
}, {

key: "_back",
value: function() {

    var e;
    this._end  ||  this._start ? (this._end ? this._setEnd() : this._start  &&  this._setStart(), this._gizmo.curve = this._getWallCurve(), this._snapHelper.prePoint = this._start, this._snapHelper.hide(), this._posItem.updateData({

        type: h.EndPointType.Active
    })) : null   == =  (e = this.mgr)  ||  void 0   == =  e  ||  e.cancel()
}
}, {

key: "_next",
value: function(e) {

    if (!this._start) return this._setStart(e), this._posItem.updateData({

        position: e,
        hoverOn: !0,
        type: h.EndPointType.Active
    }), this._posItem.show(), this._snapHelper.hide(), void this._focusDimension(this._gizmo.lineDimension);
if (!this._start.equals(e))
if (this._end) this.wallType  ! ==   C.ArcHeight  &&  this._end.equals(e)  ||  (this.wallType  ! ==   C.ArcHeight ? this.wallType   == =  C.ArcThree  &&  this._finish() : this._finish());
else {

    if (this._setEnd(e), this._posItem.updateData({

        position: e,
        hoverOn: !0,
        type: h.EndPointType.Active
    }), this._posItem.show(), this._snapHelper.hide(), this.wallType   == =  C.Line) return void this._finish();
if (this.wallType   == =  C.ArcHeight) {

    var t = new g.Line2d(this._start, this._end),
    n = t.getMidPt().subtracted(t.getRightNormal().multiply(t.getLength() / 2));
    this._gizmo.curve = this._getWallCurve(n), this._focusDimension(this._gizmo.archHeightDimension)
} else this.wallType   == =  C.ArcThree  &&  this._focusDimension(this._gizmo.lineDimension)
}
}
}, {

key: "_finish",
value: function() {

    var e = this._gizmo.middleCurve;
    if (e  &&  this._gizmo.curve) {

        var t = this._gizmo.curve.getEndPt().clone();
        this._commit(e), this._back(), this._back(), this._next(t)
    }
}
}, {

key: "_reset",
value: function() {

    this._setEnd(), this._setStart(), this._gizmo.curve = void 0, this._snapHelper.prePoint = void 0, this._snapHelper.hide(), this._posItem.hide(), this._noActionItem.hide()
}
}, {

key: "_focusDimension",
value: function(e) {

    var t;
    this._activeDimension = e, this.dimensions.forEach((function(e) {

        return e.blur()
    })), null   == =  (t = this._activeDimension)  ||  void 0   == =  t  ||  t.focus()
}
}, {

key: "_getWallCurve",
value: function(e) {

    var t = e  ||  this._pos;
    if (this._start  &&  t) return this._end  &&  this.wallType  ! ==   C.Line ? this.wallType   == =  C.ArcThree ? g.Arc2d.makeArcByThreePoints(this._start, this._end, t) : this.wallType   == =  C.ArcHeight ? g.Arc2d.makeArcByThreePoints(this._start, t, this._end) : void 0 : m.HSCore.Util.TgWall.getWallCurve(this._start, t)
}
}, {

key: "_commit",
value: function(e) {

    this._perfLog.time(b.PerformanceOperationTypes.WallCreated);
    var t = f.HSApp.App.getApp().transManager;
    t.commit(t.createRequest(HSFPConstants.RequestType.CreateTgWall, [e, this._gizmo.wallWidth, this._gizmo.wallMode, this.setting.wallIsBearing])), this._refreshSnapHelper(), this._hideOthers(), this._perfLog.timeEnd(b.PerformanceOperationTypes.WallCreated, !0)
}
}, {

key: "_getModelPoint",
value: function(e) {

    var t = [e.clientX, e.clientY];
    return new g.Vector2(f.HSApp.View.SVG.Util.ScreenPointToModel(t, this.canvas.context))
}
}, {

key: "_refreshSnapHelper",
value: function() {

    var e = f.HSApp.App.getApp().floorplan.scene.activeLayer,
    t = Object.values(e.walls);
    this._snapHelper.refreshForMovePoint(t)
}
}, {

key: "_showOthers",
value: function() {

    this.canvas.context.application.getActive2DView().gizmoManager.getTypeGizmo(y.WallDimension).forEach((function(e) {

        return e.setVisible(!0)
    })), Object.values(this.canvas.context.application.getActive2DView().displayList).filter((function(e) {

    return e instanceof f.HSApp.View.SVG.Vertex
})).forEach((function(e) {

return e.show()
}))
}
}, {

key: "_hideOthers",
value: function() {

    this.canvas.context.application.getActive2DView().gizmoManager.getTypeGizmo(y.WallDimension).forEach((function(e) {

        return e.setVisible(!1)
    })), Object.values(this.canvas.context.application.getActive2DView().displayList).filter((function(e) {

    return e instanceof f.HSApp.View.SVG.Vertex
})).forEach((function(e) {

return e.hide()
}))
}
}, {

key: "_initHeadTool",
value: function() {

    var e, t = this;
    if (!this._drawArc  &&  null  ! ==   (e = this.context.app.floorplan.scene.activeLayer.underlay)  &&  void 0  ! ==   e  &&  e.show) {

        var n = [{

                checkBox: {

                    checked: this._isSnapWidth,
                    name: ResourceManager.getString("plugin_wallproperty_autowallwidth"),
                    onChange: function(e) {

                        t._isSnapWidth = e
                    }
            }
    }];
this._headToolComp = new h.HeadToolComp(this.canvas.context, {

    items: n
})
}
}
}, {

key: "updateSetting",
value: function() {

    var e, t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
n = t.wallIsBearing,
o = t.wallWidth,
a = t.wallMode,
i = t.orthoModeOn,
r = t.wallArcHeight;
void 0  ! ==   o  &&  (this.setting.wallWidth = o), void 0  ! ==   a  &&  (this.setting.wallMode = a), void 0  ! ==   n  &&  (this.setting.wallIsBearing = n), void 0  ! ==   i  &&  (this.setting.orthoModeOn = i), void 0  ! ==   r  &&  (this.setting.wallArcHeight = r), this.setting.save(), this._gizmo.curve = this._getWallCurve(), this._gizmo.draw(), null  ! ==   (e = this._activeDimension)  &&  void 0  ! ==   e  &&  e.supportActive() ? this._focusDimension(this._activeDimension) : this._focusDimension(h.Dimension.getNextDimension(this.dimensions, this._activeDimension));
var l = this.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
l  &&  l.update()
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "画".concat(this.wallType   == =  C.Line ? "直" : "弧", "墙")
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "drawWall",
            name: "画墙",
            subItem: {

                id: this.wallType   == =  C.Line ? "drawLineWall" : "drawArcWall",
                name: this.wallType   == =  C.Line ? "画直墙" : "画弧墙"
            }
    }
}
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "getMode",
value: function() {

    return this.wallType   == =  C.Line ? C.Line : "Arc"
}
}])
}(f.HSApp.Cmd.Command)
}
