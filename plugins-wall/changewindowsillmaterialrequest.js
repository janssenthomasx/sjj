/**
 * Module: ChangeWindowSillMaterialRequest
 * Original ID: 276036
 * Exports: ChangeWindowSillMaterialRotationRequest, ChangeWindowSillMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWindowSillMaterialRotationRequest = t.ChangeWindowSillMaterialRequest = void 0;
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
t.ChangeWindowSillMaterialRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._windowSill = e,
        i._materialMeta = n,
        i._beforeMaterialData = i._windowSill.parameters.materialData,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._materialMeta,
            t = (!e  ||  e.instanceOf  &&  e.instanceOf(HSConstants.ModelClass.NgMaterial) ? e : HSCore.Material.Material.create(e)).getMaterialData();
            this._changeMaterial(t), this._afterMaterialData = t
        }
}, {

key: "_changeMaterial",
value: function(e) {

    var t = this._windowSill;
    t.parameters.materialData = e, t.onParametersChanged(), t.dirtyMaterial()
}
}, {

key: "onUndo",
value: function() {

    this._changeMaterial(this._beforeMaterialData)
}
}, {

key: "onRedo",
value: function() {

    this._changeMaterial(this._afterMaterialData)
}
}])
}(HSCore.Transaction.Request),
t.ChangeWindowSillMaterialRotationRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t))._windowSill = e,
        n._beforeRotation = e.parameters.materialData.rotation,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._windowSill;
            this._beforeRotation = e.parameters.materialData.rotation;
            var t = (this._beforeRotation + 45) % 360;
            this._changeRotation(t), this._afterRotation = t
        }
}, {

key: "onUndo",
value: function() {

    this._changeRotation(this._beforeRotation)
}
}, {

key: "onRedo",
value: function() {

    this._changeRotation(this._afterRotation)
}
}, {

key: "_changeRotation",
value: function(e) {

    var t = this._windowSill;
    t.parameters.materialData.rotation = e, t.onParametersChanged(), t.dirtyGeometry()
}
}])
}(HSCore.Transaction.Request)
}
