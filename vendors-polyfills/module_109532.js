/**
 * Module: module_109532
 * Original ID: 109532
 */

(e, n, t) => {

    "use strict";
    var r = t(61177),
    a = TypeError,
    o = function(e) {

        var n,
        t;
        this.promise = new e((function(e, r) {

            if (void 0  ! ==   n  ||  void 0  ! ==   t) throw a("Bad Promise constructor");
            n = e, t = r
        })),
    this.resolve = r(n),
    this.reject = r(t)
};
e.exports.f = function(e) {

    return new o(e)
}
}
