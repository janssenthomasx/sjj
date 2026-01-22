/**
 * Module: module_986671
 * Original ID: 986671
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = a(n(478186)),
d = a(n(300622)),
p = a(n(501113)),
f = n(635589);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var v = t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = g(this, t))._destroyMiniImagePreview = function() {

            a.miniImagePreviewCtrl  &&  (a.miniImagePreviewCtrl.destroy(), a.miniImagePreviewCtrl = null)
        },
    a._createMiniImagePreview = function(e) {

        var t = e.entity,
        n = function(e) {

            if (t instanceof f.HSCore.Model.CustomizedModelMolding) {

                var n = e.profileData,
                a = n.iconImg,
                r = n.iconSmallURI,
                o = n.thumbnail;
                return a ? {

                    icon: a
                } : r ? {

                icon: r
            } : !!o  &&  {

            icon: o
        }
}
if (t instanceof f.HSCore.Model.NCustomizedModelMolding) {

    var i = e.iconSmall;
    return !!i  &&  {

        icon: i
    }
}
}(e.moldingData);
a._destroyMiniImagePreview(),
a.miniImagePreviewCtrl = new MiniImagePreviewCtrl(n),
a.miniImagePreviewCtrl.init()
},
a._renderMiniImagePreview = function(e) {

    if (a.miniImagePreviewCtrl  &&  e  &&  e.event) {

        var t = e.event,
        n = {

            x: t.clientX,
            y: t.clientY
        };
    a.miniImagePreviewCtrl.render(n)
}
},
a._dependencies = e,
a._handler = n,
a._cmdState = void 0,
a._strategies = [],
a._leftMenuPlugin = a._dependencies[HSFPConstants.PluginType.LeftMenu],
a._signalHook = new f.HSCore.Util.SignalHook(a),
a.signalSuckedMoldingChanged = new f.HSCore.Util.Signal(a),
a._cursors = {

    suck_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_suck_cursor, ") 0 24, auto;
    "),
    suck_disable_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_suck_disable_cursor, ") 0 24, auto;
    "),
    brush_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_brush_cursor, ") 0 0, auto;
    "),
    brush_disable_cursor: "cursor: url(".concat(HSConstants.Resources.svgs.mat_brush_disable_cursor, ") 0 0, auto;
    ")
},
a._cursorEnabled = !0,
a.miniImagePreviewCtrl = null,
a._localStorage = new HSApp.Util.Storage("hsw.plugin.moldingbrush"),
a
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this.context.app.selectionManager.unselectAll();
            var e = this._leftMenuPlugin;
            e  &&  this._signalHook.listen(e.signalPopulateCustomizedItems, this._onPopulateLeftMenuItems), this._initStrategies(), this._switchToNextState(t.StateEnum.Suck)
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        return this._renderMiniImagePreview(n), this._makeCanvasFocused(), this._onEntityHovered(n), this._keyCodeData = n, !0;
        case "click":
        return !(!n  ||  !n.entity)  &&  (3   == =  n.event.which  &&  this.mgr.cancel(), 0   == =  n.event.button  &&  this._onEntitySelected(n), this._keyCodeData = null, !1);
        case "keydown":
        if ((null  ==  n ? void 0 : n.keyCode)   == =  HSApp.Util.Keyboard.KeyCodes.ALT) this._dependencies[HSFPConstants.PluginType.LeftMenu].hideLeftMenu(), this._switchToNextState(t.StateEnum.Suck), n.event.preventDefault();
        return !0;
        case "keyup":
        return !0;
        case "mouseup":
        return 3   == =  n.event.which  &&  this.mgr.cancel(), this._keyCodeData = null, !1;
        default:
        return !!(a = t, r = "onReceive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

            return u.apply(o, e)
        } : u)([e, n])
}
var a, r, o, i, u
}
}, {

key: "onCleanup",
value: function() {

    this._leftMenuPlugin.hideLeftMenu(), this._handler.clearSuckedMoldingData(), this._signalHook.unlistenAll(), this._updateViewCursor(HSApp.View.CursorEnum.default), this._destroyMiniImagePreview()
}
}, {

key: "onResume",
value: function() {

    this._updateCursor(), this._updateHint()
}
}, {

key: "complete",
value: function() {

    this.onCleanup()
}
}, {

key: "cancel",
value: function() {

    this.onCleanup()
}
}, {

key: "_updateCursor",
value: function() {

    var e;
    e = this._cmdState   == =  t.StateEnum.Brush ? this._cursorEnabled ? this._cursors.brush_cursor : this._cursors.brush_disable_cursor : this._cursorEnabled ? this._cursors.suck_cursor : this._cursors.suck_disable_cursor, this._updateViewCursor(e)
}
}, {

key: "_updateViewCursor",
value: function(e) {

    var t = this.context.app.getActive3DView();
    t  &&  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "_updateHint",
value: function() {

    var e = this;
    this._cmdState   == =  t.StateEnum.Brush  &&  (!this._localStorage.get(t.SUCK_AGAIN_NOT_SHOW_LIVEHINT)  &&  t._firstTime  &&  (t._firstTime = !1, LiveHint.show(ResourceManager.getString("plugin_moldingbrush_brush_hint_live"), void 0, (function() {

        e._localStorage.set(t.SUCK_AGAIN_NOT_SHOW_LIVEHINT, !0), LiveHint.hide()
    }), {

    append: ResourceManager.getString("plugin_moldingbrush_brush_hint_live_append"),
    canclose: !0
})))
}
}, {

key: "_makeCanvasFocused",
value: function() {

    var e = this.context.app.getActive3DView();
    document.activeElement  ! ==   e.context.domElement  &&  (e.context.domElement.focus(), this._updateCursor())
}
}, {

key: "_initStrategies",
value: function() {

    this._strategies = [new c.default, new p.default, new d.default]
}
}, {

key: "_switchToNextState",
value: function(e) {

    this._cmdState  ! ==   e  &&  (this._cmdState = e, this._updateCursor(), this._updateHint(), this._destroyMiniImagePreview(), this._strategies.forEach((function(e) {

        e.stopPreview  &&  e.stopPreview()
    })))
}
}, {

key: "_switchToEnableState",
value: function(e) {

    this._cursorEnabled  ! ==   e  &&  (this._cursorEnabled = e, this._updateCursor(), this._updateHint())
}
}, {

key: "_onEntityHovered",
value: function(e) {

    var n = this;
    if (!e  ||  !e.mouseOver  ||  e.mouseOver.length  <=  0) this._switchToEnableState(!1);
    else {

        var a, r = e.mouseOver[0];
        if (r.viewObject)
        if (r) a = this._cmdState   == =  t.StateEnum.Suck ? this._strategies.some((function(e) {

            return e.isSuckable(r.viewObject)
        })) : this._strategies.some((function(e) {

        return e.isAppliable(r.viewObject, n._handler.getSuckedMoldingData())
    })), this._switchToEnableState(a)
}
}
}, {

key: "_onEntitySelected",
value: function(e) {

    if (e  &&  e.entity)
    if (this._cmdState   == =  t.StateEnum.Suck) {

        var n = this._suckMoldingData(e);
        n  &&  (this._handler.setSuckedMoldingData(n), this.signalSuckedMoldingChanged.dispatch({

            moldingData: n
        }), this._switchToNextState(t.StateEnum.Brush), this._createMiniImagePreview({

        moldingData: n,
        entity: e.entity
    }))
} else this._applyMoldingData(e)
}
}, {

key: "_suckMoldingData",
value: function(e) {

    for (var t = 0, n = this._strategies.length; t < n; t++) {

        var a = this._strategies[t];
        if (a.isSuckable(e)) return a.suck(e)
    }
return !1
}
}, {

key: "_applyMoldingData",
value: function(e) {

    for (var t, n = this._handler.getSuckedMoldingData(), a = 0, r = this._strategies.length; a < r; a++) {

        var o = this._strategies[a];
        if (o.isAppliable(e, n)) {

            t = o;
            break
        }
}
if (!t  ||  void 0   == =  n) return !1;
var i = HSFPConstants.RequestType.MoldingBrush,
s = t.ClassName,
l = this.context.transManager.createRequest(i, [s, e, n]);
return this.context.transManager.commit(l), !0
}
}, {

key: "_onPopulateLeftMenuItems",
value: function(e) {

    var n = this,
    a = e.data;
    a.customizedItems.push({

        label: ResourceManager.getString("contextmenu_cancel"),
        src: "cancel",
        id: "cancel_molding_brush",
        showHotKey: !0,
        onClick: function() {

            n.mgr.complete()
        }
}), this._cmdState   == =  t.StateEnum.Brush  &&  a.customizedItems.push({

label: ResourceManager.getString("plugin_moldingbrush_resuck"),
src: "resuck_icon",
id: "resuck_molding",
showHotKey: !0,
onClick: function() {

    n._switchToNextState(t.StateEnum.Suck)
}
})
}
}, {

key: "isSuckState",
value: function() {

    return this._cmdState   == =  t.StateEnum.Suck
}
}, {

key: "isBrushState",
value: function() {

    return this._cmdState   == =  t.StateEnum.Brush
}
}, {

key: "switchToSuckState",
value: function() {

    this._switchToNextState(t.StateEnum.Suck)
}
}, {

key: "switchToBrushState",
value: function() {

    this._switchToNextState(t.StateEnum.Brush)
}
}, {

key: "getMode",
value: function() {

    return HSApp.App.getApp().activeEnvironmentId
}
}])
}(HSApp.Cmd.Command);
v.StateEnum = {

    Suck: "Suck",
    Brush: "Brush"
},
v.SUCK_AGAIN_NOT_SHOW_LIVEHINT = "moldingbrush.suckagain.notshowlivehint",
v._firstTime = !0
}
