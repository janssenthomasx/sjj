/**
 * Module: module_185138
 * Original ID: 185138
 */

(e, t, n) => {

    "use strict";
    var r = n(833324),
    i = n(316941),
    o = n(934897),
    a = n(504106),
    u = r("%Map%", !0),
    s = i("Map.prototype.get", !0),
    l = i("Map.prototype.set", !0),
    c = i("Map.prototype.has", !0),
    f = i("Map.prototype.delete", !0),
    d = i("Map.prototype.size", !0);
    e.exports = !!u  &&  function() {

        var e,
        t = {

            assert: function(e) {

                if (!t.has(e)) throw new a("Side channel does not contain " + o(e))
            },
        delete: function(t) {

            if (e) {

                var n = f(e, t);
                return 0   == =  d(e)  &&  (e = void 0),
                n
            }
        return !1
    },
get: function(t) {

    if (e) return s(e, t)
},
has: function(t) {

    return !!e  &&  c(e, t)
},
set: function(t, n) {

    e  ||  (e = new u),
    l(e, t, n)
}
};
return t
}
}
