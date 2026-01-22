/**
 * Module: module_530199
 * Original ID: 530199
 */

(e, t, n) => {

    var i = n(684190),
    a = n(999944),
    o = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        o(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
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
var u = function(e) {

    "use strict";

    function t(e, n, a, o, r) {

        var l;
        return i(this, t),
        (l = s(this, t)).materialData = e,
        l.face = n,
        l.faceType = a,
        l.moldingType = o,
        l._savedMaterial = void 0,
        l.molding = r,
        l
    }
return l(t, e),
a(t, [{

        key: "onCommit",
        value: function() {

            this._changeMaterial(HSCore.Material.Material.create(this.materialData))
        }
}, {

key: "onUndo",
value: function() {

    this._savedMaterial  &&  this._changeMaterial(this._savedMaterial)
}
}, {

key: "onRedo",
value: function() {

    this._savedMaterial  &&  this._changeMaterial(this._savedMaterial)
}
}, {

key: "_changeMaterial",
value: function(e) {

    this._savedMaterial = this.molding.material, this.molding.material = e;
    var t = {

        type: HSCore.Model.EntityEventType.Material
    };
this.molding.signalDirty.dispatch(t)
}
}])
}(HSCore.Transaction.Request);
e.exports = {

    ChangeFaceMoldingTextureRequest: u
}
}
