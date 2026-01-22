/**
 * Module: module_42692
 * Original ID: 42692
 */

(e, t, n) => {

    "use strict";
    var r = n(504106),
    i = n(934897),
    o = n(19745),
    a = n(185138),
    u = n(86089)  ||  a  ||  o;
    e.exports = function() {

        var e,
        t = {

            assert: function(e) {

                if (!t.has(e)) throw new r("Side channel does not contain " + i(e))
            },
        delete: function(t) {

            return !!e  &&  e.delete(t)
        },
    get: function(t) {

        return e  &&  e.get(t)
    },
has: function(t) {

    return !!e  &&  e.has(t)
},
set: function(t, n) {

    e  ||  (e = u()),
    e.set(t, n)
}
};
return t
}
}
