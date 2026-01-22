/**
 * Module: CmdFreeCutWall
 * Original ID: 307167
 * Exports: CmdFreeCutWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdFreeCutWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = n(799429).FreeCutWall;
t.CmdFreeCutWall = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t)).signalRequestCommitted = new HSCore.Util.Signal(e),
        e
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "createGizmo",
        value: function() {

            var e = this.context.app.getActive2DView(),
            t = e.gizmoManager;
            this.gizmo = new p(e.context, e.displayLayers.temp, this, this.wall), t.addGizmo(this.gizmo)
        }
}, {

key: "destroyGizmo",
value: function() {

    this.context.app.getActive2DView().gizmoManager.removeGizmo(this.gizmo), this.gizmo.onCleanup(), this.gizmo = void 0
}
}, {

key: "onCleanup",
value: function(e) {

    this._session.commit({

        mergeRequest: !1
    }), this._session = void 0, this.destroyGizmo()
}
}, {

key: "onESC",
value: function() {

    this.gizmo  &&  this.gizmo.snapSelected ? this.gizmo.onESC() : HSApp.App.getApp().cmdManager.cancel()
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._session = e.startSession(), this.createGizmo()
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, c, u = !0;
    if ("gizmo.freecutwall"   == =  e) {

        var d = n.wall,
        p = d.getUniqueParent();
        this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.FreeCutWall, [p, d, n.lerp]), this.context.transManager.commit(this._request), this.signalRequestCommitted.dispatch(), this.splitPoint = this._request.splitPoint;
        var g = HSApp.Selection.Manager;
        g.unselectAll(), g.select(this.splitPoint)
    } else u = !!(i = t, a = "onReceive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(o, e)
} : c)([e, n]);
return u
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "切割墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
