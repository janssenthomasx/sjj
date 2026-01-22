/**
 * Module: module_899524
 * Original ID: 899524
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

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

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = c(this, t))._content = e,
        i._component = n,
        i._materialMeta = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._materialMeta,
            t = !e  ||  e.instanceOf  &&  e.instanceOf(HSConstants.ModelClass.NgMaterial) ? e : HSCore.Material.Material.create(e);
            this._changeMaterial(t)
        }
}, {

key: "onUndo",
value: function() {

    this._changeMaterial(this._savedMaterial)
}
}, {

key: "onRedo",
value: function() {

    this._changeMaterial(this._savedMaterial)
}
}, {

key: "_changeMaterial",
value: function(e) {

    var t = this._content,
    n = this._component;
    this._savedMaterial = t.getMaterial(n), t.setMaterial(n, e)
}
}])
}(HSCore.Transaction.Request)
}
