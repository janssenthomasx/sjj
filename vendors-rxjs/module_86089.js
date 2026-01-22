/**
 * Module: module_86089
 * Original ID: 86089
 */

(e, t, n) => {

    "use strict";
    var r = n(194243),
    i = n(833324),
    o = n(316941),
    a = n(934897),
    u = n(185138),
    s = n(504106),
    l = i("%WeakMap%", !0),
    c = o("WeakMap.prototype.get", !0),
    f = o("WeakMap.prototype.set", !0),
    d = o("WeakMap.prototype.has", !0),
    p = o("WeakMap.prototype.delete", !0);
    e.exports = l ? function() {

        var e,
        t,
        n = {

            assert: function(e) {

                if (!n.has(e)) throw new s("Side channel does not contain " + a(e))
            },
        delete: function(n) {

            if (l  &&  n  &&  ("object"   == =  r(n)  ||  "function"  ==  typeof n)) {

                if (e) return p(e, n)
            } else if (u  &&  t) return t.delete(n);
        return !1
    },
get: function(n) {

    return l  &&  n  &&  ("object"   == =  r(n)  ||  "function"  ==  typeof n)  &&  e ? c(e, n) : t  &&  t.get(n)
},
has: function(n) {

    return l  &&  n  &&  ("object"   == =  r(n)  ||  "function"  ==  typeof n)  &&  e ? d(e, n) : !!t  &&  t.has(n)
},
set: function(n, i) {

    l  &&  n  &&  ("object"   == =  r(n)  ||  "function"  ==  typeof n) ? (e  ||  (e = new l), f(e, n, i)) : u  &&  (t  ||  (t = u()), t.set(n, i))
}
};
return n
} : u
}
