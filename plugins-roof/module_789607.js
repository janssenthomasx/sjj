/**
 * Module: module_789607
 * Original ID: 789607
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, c() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = u(this, t)).materialData = e,
        o.face = n,
        o.moldingType = a,
        o._savedMaterial = void 0,
        o
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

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

    var t = this.face.getMolding(this.moldingType);
    t  &&  0  ! ==   t.length  &&  (this._savedMaterial = t[0].material, t.forEach((function(t) {

        return t.material = e
    })), this.face.onEntityDirty())
}
}])
}(HSCore.Transaction.Request)
}
