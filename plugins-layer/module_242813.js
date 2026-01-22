/**
 * Module: module_242813
 * Original ID: 242813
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
l = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t))._content = e,
        r._originalMaterialMap = n,
        r._updatedMaterialMap = i,
        r
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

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
