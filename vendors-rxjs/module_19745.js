/**
 * Module: module_19745
 * Original ID: 19745
 */

(e, t, n) => {

    "use strict";
    var r = n(934897),
    i = n(504106),
    o = function(e, t, n) {

        for (var r, i = e; null  !=  (r = i.next); i = r)
        if (r.key   == =  t) return i.next = r.next,
        n  ||  (r.next = e.next, e.next = r),
        r
    };
e.exports = function() {

    var e,
    t = {

        assert: function(e) {

            if (!t.has(e)) throw new i("Side channel does not contain " + r(e))
        },
    delete: function(t) {

        var n = e  &&  e.next,
        r = function(e, t) {

            if (e) return o(e, t, !0)
        }(e, t);
    return r  &&  n  &&  n   == =  r  &&  (e = void 0),
    !!r
},
get: function(t) {

    return function(e, t) {

        if (e) {

            var n = o(e, t);
            return n  &&  n.value
        }
}(e, t)
},
has: function(t) {

    return function(e, t) {

        return !!e  &&  !!o(e, t)
    }(e, t)
},
set: function(t, n) {

    e  ||  (e = {

        next: void 0
    }),
function(e, t, n) {

    var r = o(e, t);
    r ? r.value = n : e.next = {

        key: t,
        next: e.next,
        value: n
    }
}(e, t, n)
}
};
return t
}
}
