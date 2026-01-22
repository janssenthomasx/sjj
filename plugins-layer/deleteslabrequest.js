/**
 * Module: DeleteSlabRequest
 * Original ID: 186070
 * Exports: DeleteSlabRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteSlabRequest = void 0;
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
t.DeleteSlabRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._slab = e,
        n._layers = Object.values(e.parents),
        n._beforeData = {
        },
    n._afterData = {
    },
n
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = this;
            this._layers.forEach((function(t) {

                t.removeChild(e._slab)
            }), this)
    }
}, {

key: "onCommit",
value: function() {

    HSCore.Util.Transaction.saveEntityToData(this._layers, this._beforeData), this.doRequest(), HSCore.Util.Transaction.saveEntityToData(this._layers, this._afterData)
}
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Transaction.restoreEntityFromData(this._layers, this._beforeData)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Transaction.restoreEntityFromData(this._layers, this._afterData)
}
}])
}(HSCore.Transaction.Request)
}
