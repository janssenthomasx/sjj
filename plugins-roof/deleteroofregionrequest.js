/**
 * Module: DeleteRoofRegionRequest
 * Original ID: 227389
 * Exports: DeleteRoofRegionRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteRoofRegionRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.DeleteRoofRegionRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).roofRegion = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, r, o;
            this.roofRegion.remove(), (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
