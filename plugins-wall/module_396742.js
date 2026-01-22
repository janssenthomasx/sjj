/**
 * Module: module_396742
 * Original ID: 396742
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

        var o;
        return (0, a.default)(this, t),
        (o = c(this, t))._content = e,
        o._originalMaterialMap = n,
        o._updatedMaterialMap = i,
        o
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_updateMaterials",
        value: function(e) {

            this._content.setMaterialData(e), HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
        }
}, {

key: "onCommit",
value: function() {

    this._updateMaterials(this._updatedMaterialMap)
}
}, {

key: "onUndo",
value: function() {

    this._updateMaterials(this._originalMaterialMap)
}
}, {

key: "onRedo",
value: function() {

    this._updateMaterials(this._updatedMaterialMap)
}
}])
}(HSCore.Transaction.Request)
}
