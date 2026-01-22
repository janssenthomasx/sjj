/**
 * Module: ChangeSlabThicknessRequest
 * Original ID: 94623
 * Exports: ChangeSlabThicknessRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeSlabThicknessRequest = void 0;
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
t.ChangeSlabThicknessRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t))._slab = e,
        i._oldThickness = void 0,
        i._thickness = n,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            this._oldThickness = this._slab.thickness, this._slab.thickness = this._thickness
        }
}, {

key: "onUndo",
value: function() {

    this._slab.thickness = this._oldThickness
}
}, {

key: "onRedo",
value: function() {

    this.onCommit()
}
}])
}(HSCore.Transaction.Request)
}
