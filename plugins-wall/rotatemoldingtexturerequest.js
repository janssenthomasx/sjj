/**
 * Module: RotateMoldingTextureRequest
 * Original ID: 969076
 * Exports: RotateMoldingTextureRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateMoldingTextureRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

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

function p(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.RotateMoldingTextureRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._entity = e,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._entity.getMaterial();
            e.rotation = (e.rotation + 45) % 360, this._entity.dirtyMaterial(), p(t, "onCommit", this, 3)([])
        }
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this._entity.dirtyMaterial()
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this._entity.dirtyMaterial()
}
}, {

key: "getDescription",
value: function() {

    return "旋转石膏线/踢脚线材质"
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
