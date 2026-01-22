/**
 * Module: SaveSignal
 * Original ID: 269088
 * Exports: TaskSignal, Signal, SaveSignal
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskSignal = t.Signal = t.SaveSignal = void 0;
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

function f(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var g = t.Signal = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        d(this, t, [e])
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "dispatch",
        value: function(e) {

            return f(t, "dispatch", this, 3)([e])
        }
}, {

key: "listen",
value: function(e, n) {

    return f(t, "listen", this, 3)([e, n])
}
}, {

key: "unlisten",
value: function(e, n) {

    return f(t, "unlisten", this, 3)([e, n])
}
}])
}(c.HSCore.Util.Signal);
t.SaveSignal = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        d(this, t, [e])
    }
return (0, u.default)(t, e),
(0, o.default)(t)
}(g),
t.TaskSignal = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, o.default)(t)
}(g)
}
