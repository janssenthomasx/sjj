/**
 * Module: module_910592
 * Original ID: 910592
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.allPromiseFinish = function(e) {

    var t = !1,
    n = e.length,
    r = [];
    if (!e.length) return Promise.resolve([]);
    return new Promise((function(a, o) {

        e.forEach((function(e, i) {

            e.catch((function(e) {

                return t = !0, e
            })).then((function(e) {

            n  -=  1, r[i] = e, n > 0  ||  (t  &&  o(r), a(r))
        }))
}))
}))
}
}
