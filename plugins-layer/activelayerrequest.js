/**
 * Module: ActiveLayerRequest
 * Original ID: 968188
 * Exports: ActiveLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ActiveLayerRequest = void 0;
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
t.ActiveLayerRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._layer = e,
        n
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._layer) {

                var e = this._layer.doc  &&  this._layer.doc.scene;
                e  &&  (e.activeLayer = this._layer)
            }
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
