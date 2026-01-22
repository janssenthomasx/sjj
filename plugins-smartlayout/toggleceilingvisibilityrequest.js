/**
 * Module: ToggleCeilingVisibilityRequest
 * Original ID: 611760
 * Exports: ToggleCeilingVisibilityRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ToggleCeilingVisibilityRequest = void 0;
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
t.ToggleCeilingVisibilityRequest = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = c(this, t))._ceiling = e,
        o._slab = e.getMaster(),
        o.visible = n,
        o
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_toggleSlab",
        value: function(e) {

            var t = this;
            this._slab.forEachFace((function(n) {

                t._slab.getFaceType(n)   == =  HSCore.Model.SlabFaceType.bottom  &&  n  ! ==   t._ceiling  ||  (e ? n.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !1) : n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden, !1))
            }))
    }
}, {

key: "onCommit",
value: function() {

    this._toggleSlab(this.visible)
}
}, {

key: "onUndo",
value: function() {

    this._toggleSlab(!this.visible)
}
}, {

key: "onRedo",
value: function() {

    this.onCommit()
}
}])
}(HSCore.Transaction.Request)
}
