/**
 * Module: module_375318
 * Original ID: 375318
 */

(A, t, e) => {

    var r = e(534131),
    n = e(280873),
    i = e(263437),
    o = e(472123);
    A.exports = function(A) {

        return function(t) {

            t = o(t);
            var e = n(t) ? i(t) : void 0,
            a = e ? e[0] : t.charAt(0),
            g = e ? r(e, 1).join("") : t.slice(1);
            return a[A]() + g
        }
}
}
