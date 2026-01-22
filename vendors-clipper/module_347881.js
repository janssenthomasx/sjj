/**
 * Module: module_347881
 * Original ID: 347881
 */

(A, t, e) => {

    var r = e(509924),
    n = e(990323),
    i = e(534131),
    o = e(280873),
    a = e(396450),
    g = e(263437),
    I = Math.ceil;
    A.exports = function(A, t) {

        var e = (t = void 0   == =  t ? " " : n(t)).length;
        if (e < 2) return e ? r(t, A) : t;
        var s = r(t, I(A / a(t)));
        return o(t) ? i(g(s), 0, A).join("") : s.slice(0, A)
    }
}
