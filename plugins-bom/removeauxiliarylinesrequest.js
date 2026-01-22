/**
 * Module: RemoveAuxiliaryLinesRequest
 * Original ID: 630636
 * Exports: RemoveAuxiliaryLinesRequest
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RemoveAuxiliaryLinesRequest = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(635589);

function d(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.RemoveAuxiliaryLinesRequest = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = d(this, t))._entitys = e,
        a
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._entitys.forEach((function(e) {

                return e  &&  e.remove()
            })), (e = t, a = "onCommit", n = this, r = 3, o = (0, c.default)((0, l.default)(1 & r ? e.prototype : e), a, n), 2 & r  &&  "function"  ==  typeof o ? function(e) {

            return o.apply(n, e)
        } : o)([]);
    var e, a, n, r, o
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
