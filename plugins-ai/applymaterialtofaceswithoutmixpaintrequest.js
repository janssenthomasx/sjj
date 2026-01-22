/**
 * Module: ApplyMaterialToFacesWithoutMixpaintRequest
 * Original ID: 609606
 * Exports: ApplyMaterialToFacesWithoutMixpaintRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyMaterialToFacesWithoutMixpaintRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ApplyMaterialToFacesWithoutMixpaintRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t))._material = void 0,
        a._faces = void 0,
        a._material = e,
        a._faces = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i, r = this;
            return this._faces.forEach((function(e) {

                var t = r._material.clone();
                e.material = t, e.refreshMaterialUniquePolygon()
            })), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

            return i.apply(a, e)
        } : i)([]), this._faces
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
