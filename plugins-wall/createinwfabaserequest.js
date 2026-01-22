/**
 * Module: CreateInWFABaseRequest
 * Original ID: 791973
 * Exports: CreateInWFABaseRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateInWFABaseRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(635589);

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
t.CreateInWFABaseRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t)).params = e,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "canTransactField",
        value: function() {

            return !0
        }
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
