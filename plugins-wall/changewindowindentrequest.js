/**
 * Module: ChangeWindowIndentRequest
 * Original ID: 741822
 * Exports: ChangeWindowIndentRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWindowIndentRequest = void 0;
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
t.ChangeWindowIndentRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t))._entities = e,
        i._indent = n,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o, r = this;
            this._entities.forEach((function(e) {

                return e.indent = r._indent
            })), (e = t, n = "onCommit", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

            return o.apply(i, e)
        } : o)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
