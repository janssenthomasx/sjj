/**
 * Module: CmdCreatePolygonTgWall
 * Original ID: 573727
 * Exports: CmdCreatePolygonTgWall
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreatePolygonTgWall = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(844462);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function g(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdCreatePolygonTgWall = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).polygon = e,
        n._gizmo = void 0,
        n.onKeyDown = function(e) {

            if (e   == =  HSApp.Util.Keyboard.KeyCodes.SPACE) n._gizmo  &&  n._gizmo.rotate()
        },
    n._updateByGlobal = function(e) {

        var t;
        if ("wallWidth"   == =  (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.fieldName)) {

            var o = n.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
            o  &&  o.update()
        }
},
n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "setting",
        get: function() {

            return appSettingsUtil
        }
}, {

key: "onExecute",
value: function() {

    this.context.app.selectionManager.unselectAll(), this.context.app.appSettings.signalValueChanged.listen(this._updateByGlobal), this.createGizmo()
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("click"   == =  e) {

        if (n.event  &&  2   == =  n.event.button) return this._gizmo  &&  this._gizmo.onESC(), !0
    } else if ("gizmo.drawRoom"   == =  e) {

    var o = n.curves;
    o.length  &&  this.doRequest(o)
} else {

var a;
if ("gizmo.Complete"   == =  e) return null   == =  (a = this.mgr)  ||  void 0   == =  a  ||  a.complete(this), !0;
if ("keydown"   == =  e) return this.onKeyDown(n.keyCode), !0
}
return !!g(t, "onReceive", this, 3)([e, n])
}
}, {

key: "doRequest",
value: function(e) {

    var t = this;
    this.setting.wallMode   == =  HSCore.Model.WallMode.Inner ? e.forEach((function(e) {

        return e.offset(t.setting.wallWidth / 2)
    })) : this.setting.wallMode   == =  HSCore.Model.WallMode.Outer  &&  e.forEach((function(e) {

    return e.offset(-t.setting.wallWidth / 2)
})), e.reverse().forEach((function(e) {

return e.reverse()
}));
var n = this.context.app.floorplan,
o = [n, n.scene.activeLayer, e, this.setting.wallWidth, {

        wallIsBearing: this.setting.wallIsBearing,
        wallMode: this.setting.wallMode
    }],
a = this.context.transManager.createRequest(HSFPConstants.RequestType.CreateRectWalls, o);
this.context.transManager.commit(a)
}
}, {

key: "getCanvas2d",
value: function() {

    var e = this.context.app,
    t = e.activeEnvironment;
    return t  &&  t.getCanvas2d ? t.getCanvas2d() : e.getActive2DView()
}
}, {

key: "createGizmo",
value: function() {

    var e = this.getCanvas2d();
    if (e) {

        var t = e.gizmoManager;
        this._gizmo = this._create2DGizmo(e), this._gizmo  &&  t.addGizmo(this._gizmo)
    }
}
}, {

key: "_create2DGizmo",
value: function(e) {

    return new u.CreatePolygonTgWallGizmo(e.context, e.displayLayers.temp, this)
}
}, {

key: "destroyGizmo",
value: function() {

    if (this._gizmo) {

        var e = this.getCanvas2d();
        if (e) e.gizmoManager.removeGizmo(this._gizmo), this._gizmo.onCleanup(), this._gizmo = void 0
    }
}
}, {

key: "onCleanup",
value: function() {

    this.destroyGizmo(), this.context.app.appSettings.signalValueChanged.unlisten(this._updateByGlobal), g(t, "onCleanup", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "画多边形房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "updateSetting",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    },
t = e.wallIsBearing,
n = e.wallWidth,
o = e.wallMode;
void 0  ! ==   n  &&  (this.setting.wallWidth = n), void 0  ! ==   o  &&  (this.setting.wallMode = o), void 0  ! ==   t  &&  (this.setting.wallIsBearing = t), this.setting.save(), this._gizmo.onWallSettingChanged(), this._gizmo.dirtyGraph();
var a = this.context.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
a  &&  a.update()
}
}])
}(HSApp.Cmd.Command)
}
