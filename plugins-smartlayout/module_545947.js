/**
 * Module: module_545947
 * Original ID: 545947
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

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

    function t(e, n, o) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._content = e,
        i._originalMaterialMap = n,
        i._updatedMaterialMap = o,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_updateMaterials",
        value: function(e) {

            this._content.setMaterialData(e)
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
