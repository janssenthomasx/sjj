/**
 * Module: module_407692
 * Original ID: 407692
 */

function(e, t, n) {

    "use strict";
    var r,
    a,
    i,
    s = n(684190),
    o = n(999944);
    a = [t],
    r = function(e) {

        Object.defineProperty(e, "__esModule", {

            value: !0
        });
    var t = e._cachedApplicationRef = Symbol("_cachedApplicationRef"),
    n = e._mixinRef = Symbol("_mixinRef"),
    r = e._originalMixin = Symbol("_originalMixin"),
    a = e.wrap = function(e, t) {

        return Object.setPrototypeOf(t, e),
        e[r]  ||  (e[r] = e),
        t
    },
i = e.Cached = function(e) {

    return a(e, (function(n) {

        var r = e[t];
        if (r  ||  (r = e[t] = Symbol(e.name)), n.hasOwnProperty(r)) return n[r];
        var a = e(n);
        return n[r] = a, a
    }))
},
d = e.HasInstance = function(e) {

    return Symbol.hasInstance  &&  !e.hasOwnProperty(Symbol.hasInstance)  &&  Object.defineProperty(e, Symbol.hasInstance, {

        value: function(e) {

            for (var t = this[r]; null  !=  e;) {

                if (e.hasOwnProperty(n)  &&  e[n]   == =  t) return !0;
                e = Object.getPrototypeOf(e)
            }
        return !1
    }
}),
e
},
l = e.BareMixin = function(e) {

    return a(e, (function(t) {

        var a = e(t);
        return a.prototype[n] = e[r], a
    }))
},
u = (e.Mixin = function(e) {

    return i(d(l(e)))
}, e.mix = function(e) {

return new u(e)
}, function() {

function e(t) {

    s(this, e), this.superclass = t
}
return o(e, [{

        key: "with",
        value: function() {

            return Array.from(arguments).reduce((function(e, t) {

                return t(e)
            }), this.superclass)
    }
}])
}())
},
void 0   == =  (i = "function"  ==  typeof r ? r.apply(t, a) : r)  ||  (e.exports = i)
}
