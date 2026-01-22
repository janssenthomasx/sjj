/**
 * Module: CmdCopyPasteRooms
 * Original ID: 804488
 * Exports: CmdCopyPasteRooms
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCopyPasteRooms = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(462236),
p = n(368710),
f = n(321509);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function y(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CmdCopyPasteRooms = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = h(this, t)).copyFloors = e,
        n.gizmo = void 0,
        n.signalHook = void 0,
        n._isToastShow = void 0,
        n.session = void 0,
        n.copied = void 0,
        n.gizmo = void 0,
        n.signalHook = new c.HSCore.Util.SignalHook(n),
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e, t = this.context.app;
            t.selectionManager.unselectAll();
            var n, i = t.floorplan.scene.activeLayer;
            if (!Object.values(i.faces).some((function(e) {

                return e instanceof c.HSCore.Model.Floor
            }))) return (0, p.showLiveHint)(ResourceManager.getString("ngwall_defineroomfirst"), 2e3), void(null   == =  (n = this.mgr)  ||  void 0   == =  n  ||  n.cancel(this));
        this.session = this.context.transManager.startSession(), null  ! ==   (e = this.copyFloors)  &&  void 0  ! ==   e  &&  e.length  &&  (this.copied = (0, f.copyFromRooms)(this.copyFloors)), this.createGizmo(), this.showToast()
    }
}, {

key: "onReceive",
value: function(e, n) {

    if ("click"   == =  e) {

        if (n.event  &&  2   == =  n.event.button) return this.gizmo  &&  this.gizmo.onESC(), !0
    } else if ("gizmo.CopyRooms"   == =  e) {

    var i = n.rooms,
    a = n.slab;
    i.length  &&  (this.copied = (0, f.copyFromRooms)(i, a))
} else if ("gizmo.PasteRooms"   == =  e) {

var r = n.translation;
if (this.copied) {

    var o = HSApp.App.getApp().transManager,
    s = o.createRequest(HSFPConstants.RequestType.CopyPasteRooms, [this.copied, r]);
    return o.commit(s), !0
}
} else if ("gizmo.Complete"   == =  e) {

var l;
return null   == =  (l = this.mgr)  ||  void 0   == =  l  ||  l.complete(this), this.session.commit(), !0
}
return y(t, "onReceive", this, 3)([e, n])
}
}, {

key: "getCanvas2d",
value: function() {

    var e = this.context.app,
    t = e.activeEnvironment;
    return t  &&  t.getCanvas2d ? t.getCanvas2d() : e.getActive2DView()
}
}, {

key: "showToast",
value: function() {

    var e, t = this;
    t._isToastShow = !0;
    var n = (null   == =  (e = this.copyFloors)  ||  void 0   == =  e ? void 0 : e.length) > 0 ? ResourceManager.getString("plugin_layeredit_mousetips_exit_copy_room") : ResourceManager.getString("plugin_layeredit_mousetips_exit_copy_floorPlan");
    LiveHint.show(n, 0, void 0, {

        canclose: !0,
        onClose: function() {

            t._isToastShow = !1
        }
})
}
}, {

key: "hideToast",
value: function() {

    this._isToastShow  &&  (LiveHint.hide(), this._isToastShow = !1)
}
}, {

key: "createGizmo",
value: function() {

    var e = this.getCanvas2d();
    if (e) {

        var t = e.gizmoManager;
        this.gizmo = this._create2DGizmo(e), this.gizmo  &&  t.addGizmo(this.gizmo)
    }
}
}, {

key: "destroyGizmo",
value: function() {

    if (this.gizmo) {

        var e = this.getCanvas2d();
        if (e) e.gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0
    }
}
}, {

key: "_create2DGizmo",
value: function(e) {

    return new d.CopyPasteRoomsGizmo(e.context, e.displayLayers.temp, this)
}
}, {

key: "onCleanup",
value: function() {

    (0, f.disposeCopied)(this.copied), this.copied = void 0, this.destroyGizmo(), this.signalHook.dispose(), this.hideToast(), y(t, "onCleanup", this, 3)([])
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ExtraordinarySketch2d
}
}])
}(HSApp.Cmd.Command)
}
