/**
 * Module: Immediate
 * Original ID: 808075
 * Exports: TestTools, Immediate
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TestTools = t.Immediate = void 0;
var n,
r = 1,
i = {
};

function o(e) {

    return e in i  &&  (delete i[e], !0)
}
t.Immediate = {

    setImmediate: function(e) {

        var t = r++;
        return i[t] = !0,
        n  ||  (n = Promise.resolve()),
        n.then((function() {

            return o(t)  &&  e()
        })),
    t
},
clearImmediate: function(e) {

    o(e)
}
},
t.TestTools = {

    pending: function() {

        return Object.keys(i).length
    }
}
}
