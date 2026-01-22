/**
 * Module: module_881315
 * Original ID: 881315
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    return Object.keys(e).reduce((function(n, t) {

        return "data-"  ! ==   t.substr(0, 5)  &&  "aria-"  ! ==   t.substr(0, 5)  &&  "role"  ! ==   t  ||  "data-__"   == =  t.substr(0, 7)  ||  (n[t] = e[t]), n
    }), {
})
}
}
