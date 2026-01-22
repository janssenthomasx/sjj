/**
 * Module: DeleteStructureRequest
 * Original ID: 829407
 * Exports: DeleteStructureRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteStructureRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.DeleteStructureRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._structure = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i, r = u.HSCore.Util.Layer.getEntityLayer(this._structure);
            u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(r), this._structure.delete(), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
