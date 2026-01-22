/**
 * Module: OpUnspportedControl
 * Original ID: 360412
 * Exports: OpUnspportedControl
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpUnspportedControl = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(75631);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.OpUnspportedControl = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n = t.getRecommendedOperationTypes(t.getId());
            e.recommendedOperationTypes = n, this.onFinish("success", e.reply, e)
        }
}], [{

key: "getId",
value: function() {

    return c.OperationId.Others
}
}])
}(c.BaseOperation)
}
