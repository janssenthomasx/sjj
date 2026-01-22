/**
 * Module: CmdCreateRectTgWall
 * Original ID: 271945
 * Exports: CmdCreateRectTgWall
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreateRectTgWall = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = n(891449),
p = n(815362),
g = n(635589),
m = n(800128),
h = n(518193),
f = n(862993),
v = n(762374),
y = n(223503),
b = n(170708);

function _(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.CmdCreateRectTgWall = function(e) {

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = _(this, t))._gizmo = void 0,
        e._snapHelper = void 0,
        e._pos = void 0,
        e._start = void 0,
        e._end = void 0,
        e._posItem = void 0,
        e._startItem = void 0,
        e._noActionItem = void 0,
        e._activeDimension = void 0,
        e.onKeyDown = function(t) {

            switch (t) {

                case h.HSApp.Util.Keyboard.KeyCodes.SPACE:
                var n = g.HSCore.Model.WallMode;
                e.updateSetting({

                    wallMode: (0, a.default)((0, a.default)((0, a.default)({
                    }, n.Inner, n.Middle), n.Middle, n.Outer), n.Outer, n.Inner)[e.setting.wallMode]
            });
        break;
        case h.HSApp.Util.Keyboard.KeyCodes.DELETE:
        e._reset()
    }
},
e._updateByGlobal = function(t) {

    var n;
    if ("wallWidth"   == =  (null   == =  (n = t.data)  ||  void 0   == =  n ? void 0 : n.fieldName)) {

        var o = e.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
        o  &&  o.update()
    }
},
e._onDimensionChange = function(t) {

    var n = t.data.point,
    o = t.data.keyCode,
    a = t.data.fromSnap,
    i = void 0  ! ==   n;
    if (n) {

        e._snapHelper.clearFirstData(),
        e._snapHelper.hide();
        var r = m.EndPointType.Active;
        a  &&  (r = m.EndPointType.Snap),
        e._setPos(n, r),
        e._gizmo.pointData = e._getPointData()
    }
o   == =  h.HSApp.Util.Keyboard.KeyCodes.ENTER ? i  &&  e._pos  &&  e._next(e._pos) : o   == =  h.HSApp.Util.Keyboard.KeyCodes.TAB  &&  e._focusDimension(m.Dimension.getNextDimension(e.dimensions, e._activeDimension))
},
e._onViewBoxChanged = function() {

    e._pos  &&  e._posItem.updateData({

        position: e._pos
    })
},
e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "step",
        get: function() {

            return this._start ? 1 : 0
        }
}, {

key: "wallType",
get: function() {

    return y.WallType.Line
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
    this.context.app.selectionManager.unselectAll(), this.context.app.appSettings.signalValueChanged.listen(this._updateByGlobal), n.hscanvas.signalViewBoxChanged.listen(this._onViewBoxChanged), this._gizmo = new d.CreateRectTgWallGizmo(n, o.temp, this), this._gizmo.signal.listen(this._onDimensionChange), t.addGizmo(this._gizmo), this._posItem = new m.EndPointItem(n), this._startItem = new m.EndPointItem(n), this._noActionItem = new m.EndPointItem(n), this._snapHelper = new f.SnapHelper(n), this._snapHelper.signal.listen(this._onDimensionChange), this._refreshSnapHelper(), this._hideOthers(), b.OperationTip.create(ResourceManager.getString("create_wall_esc_tip"))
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

    var a = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), t, n);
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
    var n = m.EndPointType.Active,
    o = this._getModelPoint(e);
    if (!e.ctrlKey) {

        var a = this._snapHelper.snap(o, this.step);
        a  &&  a.offset  &&  (o.add(a.offset), n = m.EndPointType.Snap)
    }
this._setPos(o, n, e), this._gizmo.pointData = this._getPointData(), null  ! ==   (t = this._activeDimension)  &&  void 0  ! ==   t  &&  t.supportActive() ? this._focusDimension(this._activeDimension) : this._gizmo.topDimension.supportActive() ? this._focusDimension(this._gizmo.topDimension) : this._focusDimension(m.Dimension.getNextDimension(this.dimensions, this._activeDimension))
}
}, {

key: "onClick",
value: function(e) {

    2  ! ==   e.button ? this._pos  &&  0   == =  e.button  &&  this._next(this._pos.clone()) : this._back()
}
}, {

key: "onCleanup",
value: function() {

    this.canvas.context.hscanvas.signalViewBoxChanged.unlisten(this._onViewBoxChanged), this.context.app.appSettings.signalValueChanged.unlisten(this._updateByGlobal), this._gizmo  &&  (this.canvas.gizmoManager.removeGizmo(this._gizmo), this._gizmo.onCleanup()), this._posItem.dispose(), this._startItem.dispose(), this._snapHelper.dispose(), this._noActionItem.dispose(), updateMouseTips(), this._showOthers(), b.OperationTip.destroy()
}
}, {

key: "_setPos",
value: function(e, t, n) {

    this._pos = e, this._posItem.updateData({

        position: this._pos,
        hoverOn: !0,
        type: t
    }), this._start  ||  this._posItem.type   == =  m.EndPointType.Snap ? this._posItem.show() : this._posItem.hide(), this._noActionItem.updateData({

    position: this._pos,
    hoverOn: !0,
    type: m.EndPointType.Static
}), this._start  ||  this._end  ||  this._posItem.type   == =  m.EndPointType.Snap ? (this._noActionItem.hide(), updateMouseTips()) : (this._noActionItem.show(), n  &&  updateMouseTips(ResourceManager.getString("draw_wall_tip"), {

x: n.clientX,
y: n.clientY + 10
}))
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

    this._end = e, this._snapHelper.prePoint = void 0
}
}, {

key: "_back",
value: function() {

    var e;
    this._end  ||  this._start ? (this._end ? this._setEnd() : this._start  &&  this._setStart(), this._gizmo.pointData = void 0, this._snapHelper.prePoint = this._start, this._snapHelper.hide(), this._posItem.updateData({

        type: m.EndPointType.Active
    })) : null   == =  (e = this.mgr)  ||  void 0   == =  e  ||  e.cancel()
}
}, {

key: "_next",
value: function(e) {

    if (!this._start) return this._setStart(e), this._posItem.updateData({

        position: e,
        hoverOn: !0,
        type: m.EndPointType.Active
    }), this._posItem.show(), void this._snapHelper.hide();
this._finish(e)
}
}, {

key: "_finish",
value: function(e) {

    var t, n = this,
    o = this._gizmo.getModeCurves(g.HSCore.Model.WallMode.Inner, e);
    if (new HSMath.Loop(o).isValid(new HSMath.Tolerance(.01))  &&  (this.setting.wallMode   == =  g.HSCore.Model.WallMode.Inner ? (t = o).forEach((function(e) {

        return e.offset(n.setting.wallWidth / 2)
    })) : this.setting.wallMode   == =  g.HSCore.Model.WallMode.Middle ? t = this._gizmo.getModeCurves(g.HSCore.Model.WallMode.Middle, e) : this.setting.wallMode   == =  g.HSCore.Model.WallMode.Outer  &&  (t = this._gizmo.getModeCurves(g.HSCore.Model.WallMode.Outer, e)).forEach((function(e) {

    return e.offset(-n.setting.wallWidth / 2)
})), t)) {

t.reverse().forEach((function(e) {

    return e.reverse()
}));
var a = t.findIndex((function(e) {

    return e.getDirection().normalized().equals(p.Vector2.X(1))
}));
a  >=  0  &&  t.splice(0, a).forEach((function(e) {

    return t.push(e)
})), this._commit(t), this._back()
}
}
}, {

key: "_reset",
value: function() {

    this._setEnd(), this._setStart(), this._snapHelper.prePoint = void 0, this._snapHelper.hide(), this._posItem.hide(), this._noActionItem.hide()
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

key: "_commit",
value: function(e) {

    var t = h.HSApp.App.getApp().transManager,
    n = this.context.app.floorplan,
    o = this.context.transManager.createRequest(HSFPConstants.RequestType.CreateRectWalls, [n, n.scene.activeLayer, e, this.setting.wallWidth, {

            wallIsBearing: this.setting.wallIsBearing,
            wallMode: this.setting.wallMode
        }]);
t.commit(o), this._refreshSnapHelper(), this._hideOthers()
}
}, {

key: "_getModelPoint",
value: function(e) {

    var t = [e.clientX, e.clientY];
    return new p.Vector2(h.HSApp.View.SVG.Util.ScreenPointToModel(t, this.canvas.context))
}
}, {

key: "_refreshSnapHelper",
value: function() {

    var e = h.HSApp.App.getApp().floorplan.scene.activeLayer,
    t = Object.values(e.walls);
    this._snapHelper.refreshForMovePoint(t)
}
}, {

key: "_showOthers",
value: function() {

    this.canvas.context.application.getActive2DView().gizmoManager.getTypeGizmo(v.WallDimension).forEach((function(e) {

        return e.setVisible(!0)
    })), Object.values(this.canvas.context.application.getActive2DView().displayList).filter((function(e) {

    return e instanceof h.HSApp.View.SVG.Vertex
})).forEach((function(e) {

return e.show()
}))
}
}, {

key: "_hideOthers",
value: function() {

    this.canvas.context.application.getActive2DView().gizmoManager.getTypeGizmo(v.WallDimension).forEach((function(e) {

        return e.setVisible(!1)
    })), Object.values(this.canvas.context.application.getActive2DView().displayList).filter((function(e) {

    return e instanceof h.HSApp.View.SVG.Vertex
})).forEach((function(e) {

return e.hide()
}))
}
}, {

key: "updateSetting",
value: function() {

    var e, t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
n = t.wallIsBearing,
o = t.wallWidth,
a = t.wallMode;
void 0  ! ==   o  &&  (this.setting.wallWidth = o), void 0  ! ==   a  &&  (this.setting.wallMode = a), void 0  ! ==   n  &&  (this.setting.wallIsBearing = n), this.setting.save(), this._gizmo.draw(), null  ! ==   (e = this._activeDimension)  &&  void 0  ! ==   e  &&  e.supportActive() ? this._focusDimension(this._activeDimension) : this._focusDimension(m.Dimension.getNextDimension(this.dimensions, this._activeDimension));
var i = this.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
i  &&  i.update()
}
}, {

key: "_getPointData",
value: function() {

    if (this._start  &&  this._pos) return {

        start: this._start,
        end: this._pos
    }
}
}, {

key: "getDescription",
value: function() {

    return "画房间"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "drawRoom",
            name: "画房间"
        }
}
}
}])
}(h.HSApp.Cmd.Command)
}
