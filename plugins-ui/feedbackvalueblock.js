/**
 * Module: FeedbackValueBlock
 * Original ID: 790653
 * Exports: FeedbackValueBlock
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackValueBlock = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(941681);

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
t.FeedbackValueBlock = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        u(this, t, [e])
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getValue",
        value: function() {

            var e = this.props.data;
            return "function"  ==  typeof e ? e() : e
        }
}, {

key: "isEmpty",
value: function() {

    return !1
}
}, {

key: "render",
value: function() {

    return null
}
}])
}(c.FeedbackBlock)
}
