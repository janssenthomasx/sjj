/**
 * Module: module_725995
 * Original ID: 725995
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
l = i(n(690294)),
c = i(n(626776));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._component = e,
        a._position = n,
        a.dim = i,
        a._topPassembly = c.default.getTopPAssemblyInFp(a._component),
        a.gizmoManager = HSApp.App.getApp().activeView.gizmoManager,
        a.isAddedComponent = a._component.localId.indexOf("id_vertical") > -1  ||  a._component.localId.indexOf("id_horizontal") > -1  ||  a._component.localId.indexOf("id_passembly_lightstrip_board"),
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._topPassembly.states.ID_board_thickness.__value;
            if ("top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type) {

                if (this._position.z.toFixed(3) > (this._topPassembly.ZLength - 2 * e).toFixed(3)  ||  this._position.z.toFixed(3) < e) return LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_exceeding"), 6e3, void 0, {

                    status: LiveHint.statusEnum.warning,
                    canclose: !1
                }), setTimeout((function() {

                LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_mode"), void 0, null, {

                    canclose: !0,
                    status: LiveHint.statusEnum.canops
                })
        }), 6e3), void this.gizmoManager._onSelectionChanged()
} else if (("left"   == =  this.dim.type  ||  "right"   == =  this.dim.type)  &&  Math.abs(this._position.x).toFixed(3) > (this._topPassembly.XLength / 2 - 3 * e / 2).toFixed(3)) return LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_exceeding"), 6e3, void 0, {

status: LiveHint.statusEnum.warning,
canclose: !1
}), setTimeout((function() {

LiveHint.show(ResourceManager.getString("plugin_customizedcabinet_component_mode"), void 0, null, {

    canclose: !0,
    status: LiveHint.statusEnum.canops
})
}), 6e3), void this.gizmoManager._onSelectionChanged();
var t = this.context.transManager,
n = t.startSession({

    undoRedo: !0
}),
i = (HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.snapping"), t.createRequest(HSFPConstants.RequestType.ChangeComponentPositionRequest, [this._component, this._position, this.dim]));
t.commit(i), n.commit(), this.mgr.complete(this)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
