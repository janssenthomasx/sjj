/**
 * Module: module_68614
 * Original ID: 68614
 * Dependencies: Bad Promise constructor
 */

(e, t, o) => {

    "use strict";
    var i = o(94743),
    n = TypeError,
    r = function (e) {

        var t,
        o;
        this.promise = new e((function (e, i) {

            if (void 0  ! ==   t  ||  void 0  ! ==   o) throw n("Bad Promise constructor");
            t = e, o = i
        })),
    this.resolve = i(t),
    this.reject = i(o)
};
e.exports.f = function (e) {

    return new r(e)
}
}
