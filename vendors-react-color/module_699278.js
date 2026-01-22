/**
 * Module: module_699278
 * Original ID: 699278
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    if (!e) return !1;
    if (e.contains) return e.contains(t);
    var n = t;
    for (; n;) {

        if (n   == =  e) return !0;
        n = n.parentNode
    }
return !1
}
}
