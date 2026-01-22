/**
 * Module: module_750583
 * Original ID: 750583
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
        a.parentPassembly = Object.values(a._component.parents)[0],
        a._app = HSApp.App.getApp(),
        a.dim = i,
        a.componentIndex = a._component.ID,
        a.gizmoManager = HSApp.App.getApp().activeView.gizmoManager,
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            this.prePrePosition = this._component.z, this._move(this._position.z), this.parentPassembly.compute(), this.gizmoManager._onSelectionChanged()
        }
}, {

key: "onUndo",
value: function() {

    this._move(this.prePrePosition), this.parentPassembly.compute(), this.gizmoManager._onSelectionChanged()
}
}, {

key: "onRedo",
value: function() {

    this._move(this._position.z), this.parentPassembly.compute(), this.gizmoManager._onSelectionChanged()
}
}, {

key: "_move",
value: function(e) {

    var t = null;
    this._component.localId.indexOf("id_param_drawer") > -1  &&  (t = "id_param_drawer");
    var n = this.parentPassembly.states[t + this.componentIndex + "_z"]  ||  this.parentPassembly.states[this._component.localId + "_z"];
    n ? (n.value = e, this.parentPassembly.removeConstraintsByOutputStateId(n.localId)) : this._component.__z.value = e
}
}])
}(HSCore.Transaction.Request)
}
