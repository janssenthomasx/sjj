/**
 * Module: DeleteLayerSlabHoles
 * Original ID: 403054
 * Exports: DeleteLayerSlabHoles
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteLayerSlabHoles = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.DeleteLayerSlabHoles = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t)).layer = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, r;
            return this.layer.slabSketch2dGuildLines = [], this.layer.slabSketch2dHoles = [], (e = t, n = "onCommit", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(i, e)
            } : r)([]), !0
    }
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
