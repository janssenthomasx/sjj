/**
 * Module: Predicate
 * Original ID: 335778
 * Exports: Predicate, OrPredicate, NotPredicate, ExpressionPredicate, AndPredicate
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Predicate = t.OrPredicate = t.NotPredicate = t.ExpressionPredicate = t.AndPredicate = void 0,
t.and = h,
t.not = g,
t.or = y;
var r = n(a(126007)),
o = n(a(474653)),
i = n(a(690294)),
l = n(a(684190)),
c = n(a(999944));

function s(e, t, a) {

    return t = (0, o.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, a  ||  [], (0, o.default)(e).constructor) : t.apply(e, a))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = t.Predicate = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e)
    }), [{

        key: "not",
        value: function() {

            return g(this)
        }
}, {

key: "and",
value: function(e) {

    for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) a[n - 1] = arguments[n];
    return h.apply(void 0, [this, e].concat(a))
}
}, {

key: "or",
value: function(e) {

    for (var t = arguments.length, a = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) a[n - 1] = arguments[n];
    return y.apply(void 0, [this, e].concat(a))
}
}])
}(),
p = t.NotPredicate = function(e) {

    function t(e) {

        var a;
        return (0, l.default)(this, t),
        (a = s(this, t)).source = e,
        a
    }
return (0, i.default)(t, e),
(0, c.default)(t, [{

        key: "execute",
        value: function(e) {

            return !this.source.execute(e)
        }
}])
}(d),
f = t.AndPredicate = function(e) {

    function t(e) {

        var a;
        return (0, l.default)(this, t),
        (a = s(this, t)).sources = e,
        a
    }
return (0, i.default)(t, e),
(0, c.default)(t, [{

        key: "execute",
        value: function(e) {

            return this.sources.every((function(t) {

                return t.execute(e)
            }))
    }
}])
}(d),
m = t.OrPredicate = function(e) {

    function t(e) {

        var a;
        return (0, l.default)(this, t),
        (a = s(this, t)).sources = e,
        a
    }
return (0, i.default)(t, e),
(0, c.default)(t, [{

        key: "execute",
        value: function(e) {

            return this.sources.some((function(t) {

                return t.execute(e)
            }))
    }
}])
}(d);

function g(e) {

    return new p(e)
}

function h(e, t) {

    for (var a = arguments.length, n = new Array(a > 2 ? a - 2 : 0), r = 2; r < a; r++) n[r - 2] = arguments[r];
    return new f([e, t].concat(n))
}

function y(e, t) {

    for (var a = arguments.length, n = new Array(a > 2 ? a - 2 : 0), r = 2; r < a; r++) n[r - 2] = arguments[r];
    return new m([e, t].concat(n))
}
t.ExpressionPredicate = function(e) {

    function t(e) {

        var a;
        return (0, l.default)(this, t),
        (a = s(this, t)).expression = e,
        a
    }
return (0, i.default)(t, e),
(0, c.default)(t, [{

        key: "execute",
        value: function(e) {

            return this.expression(e)
        }
}])
}(d)
}
