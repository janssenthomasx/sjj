/**
 * Module: FeedbackBlock
 * Original ID: 941681
 * Exports: FeedbackBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(59063);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
}(t.FeedbackBlock = function(e) {

function t() {

    return (0, o.default)(this, t), d(this, t, arguments)
}
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "getValue",
        value: function() {

            return ""
        }
}, {

key: "dataExtend",
value: function() {

    return !1
}
}, {

key: "isEmpty",
value: function() {

    return !0
}
}])
}(c.default.Component)).contextType = u.ThemeContext
}
