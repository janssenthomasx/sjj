/**
 * Module: CmdCreateOutdoorSpace
 * Original ID: 179560
 * Exports: CmdCreateOutdoorSpace
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCreateOutdoorSpace = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(173524);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var h = n(539988);
t.CmdCreateOutdoorSpace = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t))._signalHook = new c.HSCore.Util.SignalHook(e),
        e.cmdManager = HSApp.App.getApp().cmdManager,
        e
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this.gizmo = new d.CreateOutdoorSpace(e.context, e.displayLayers.temp, this), t.addGizmo(this.gizmo)
        }
}, {

key: "destroyGizmo",
value: function() {

    this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0
}
}, {

key: "_init",
value: function() {

    this._endUISession()
}
}, {

key: "_updateCursorStatus",
value: function(e) {

    HSApp.App.getApp().activeView.context.cursorStatus.unlock(), HSApp.App.getApp().activeView.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._signalHook.listen(e.signalUndone, this._onTransactionStateChanged), this.context.app.selectionManager.unselectAll(), this.createGizmo()
}
}, {

key: "_endUISession",
value: function() {

    this._UISession  &&  (this._UISession.end(), this._UISession = void 0)
}
}, {

key: "_onTransactionStateChanged",
value: function() {

    var e = this.context.transManager;
    3  ! ==   e.getSessionCount()  ||  e.canUndo()  ||  this._endUISession()
}
}, {

key: "isCenterMode",
value: function() {

    return !0
}
}, {

key: "_onComplete",
value: function() {

    var e = this.context.transManager,
    t = e.startSession(),
    n = e.createRequest(HSFPConstants.RequestType.CreateOutdoorSpace, [this.gizmo.tempEdges]);
    e.commit(n), this.gizmo.reset(), t.commit({

        mergeRequest: !1
    })
}
}, {

key: "_onCancel",
value: function() {

    this.context.transManager.cancel()
}
}, {

key: "onCleanup",
value: function() {

    this._endUISession(), this.destroyGizmo(), this._updateCursorStatus(HSApp.View.CursorEnum.default), this._signalHook.dispose(), this._signalHook = void 0
}
}, {

key: "onESC",
value: function() {

    this.gizmo  &&  this.gizmo.path.length > 0 ? this.gizmo.onESC() : HSApp.App.getApp().cmdManager.cancel()
}
}, {

key: "onReceive",
value: function(e, n) {

    if (this._updateCursorStatus("cursor: url(".concat(h, ") 0 24, auto;
    ")), "gizmo.createoutdoorspace"   == =  e) {

        var i = n.path;
        return !i  ||  i.length < 2 ? this._onCancel() : (this._init(), this._onComplete()), !0
    }
return "gizmo.createuirequest"   == =  e  ||  "click"   == =  e  &&  n.event  &&  3   == =  n.event.which  &&  this.onESC(), !!(a = t, r = "onReceive", o = this, u = 3, c = (0, l.default)((0, s.default)(1 & u ? a.prototype : a), r, o), 2 & u  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(o, e)
} : c)([e, n]);
var a, r, o, u, c
}
}, {

key: "getDescription",
value: function() {

    return "绘制外部区域"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
