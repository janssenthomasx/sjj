/**
 * Module: module_72465
 * Original ID: 72465
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function f(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var h = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._app = void 0,
        n.gizmo3d = void 0,
        n._app = c.HSApp.App.getApp(),
        n.gizmo3d = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "onReceive",
value: function(e, n) {

    var i = !1;
    switch (e) {

        case "click":
        n  &&  this.gizmo3d.onClick(n), i = !0;
        break;
        case "mousemove":
        n  &&  this.gizmo3d.onMouseMove(n), i = !0;
        break;
        default:
        i = f(t, "onReceive", this, 3)([e, n])
    }
return i
}
}, {

key: "onExecute",
value: function() {

    var e = this._app.getActive3DView();
    if (!this.gizmo3d) {

        var t = e.context,
        n = t.hscanvas.displayLayers.gizmo,
        i = new c.HSApp.View.T3d.MeasureGizmo(t, n);
        i.dirty = !1, this.gizmo3d = i
    }
e.gizmoManager.addGizmo(this.gizmo3d)
}
}, {

key: "onCleanup",
value: function() {

    this.gizmo3d.context  &&  this.gizmo3d.onCleanup(), this._app.getActive3DView().gizmoManager.removeGizmo(this.gizmo3d), f(t, "onCleanup", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "3d标尺"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(c.HSApp.Cmd.Command);
t.default = h
}
