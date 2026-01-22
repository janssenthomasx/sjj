/**
 * Module: module_290415
 * Original ID: 290415
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = c(this, t))._component = e,
        a._position = n,
        a._dim = i,
        a.parentPassembly = Object.values(a._component.parents)[0],
        a.gizmoManager = HSApp.App.getApp().activeView.gizmoManager,
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function() {

            this.parentPassembly.states.ID_door_thickness.__value;
            if (this._position.z.toFixed(3) > (this.parentPassembly.ZLength - this._component.ZLength).toFixed(3)  ||  this._position.z.toFixed(3) < 0) return LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_exceeding"), 6e3, void 0, {

                status: LiveHint.statusEnum.warning,
                canclose: !1
            }), setTimeout((function() {

            LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_mode"), void 0, null, {

                canclose: !0,
                status: LiveHint.statusEnum.canops
            })
    }), 6e3), void this.gizmoManager._onSelectionChanged();
var e = this.context.transManager,
t = e.startSession({

    undoRedo: !0
}),
n = e.createRequest(HSFPConstants.RequestType.ChangeDrawerPositionRequest, [this._component, this._position, this._dim]);
e.commit(n), t.commit(), this.mgr.complete(this)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
