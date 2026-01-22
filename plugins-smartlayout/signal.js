/**
 * Module: Signal
 * Original ID: 265612
 * Exports: Signal
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Signal = void 0;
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

function g(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.Signal = function(e) {

    function t(e) {

        return (0, a.default)(this, t),
        d(this, t, [e])
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "dispatch",
        value: function(e) {

            return g(t, "dispatch", this, 3)([e])
        }
}, {

key: "listen",
value: function(e, n) {

    return g(t, "listen", this, 3)([e, n])
}
}, {

key: "unlisten",
value: function(e, n) {

    return g(t, "unlisten", this, 3)([e, n])
}
}])
}(u.HSCore.Util.Signal)
}
