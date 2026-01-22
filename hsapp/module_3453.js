/**
 * Module: module_3453
 * Original ID: 3453
 */

(e, t, i) => {

    var n = i(7517),
    s = i(6214);
    e.exports = function e(t, i, o, r, a) {

        var l = -1,
        c = t.length;
        for (o  ||  (o = s), a  ||  (a = []); ++l < c;) {

            var h = t[l];
            i > 0  &&  o(h) ? i > 1 ? e(h, i - 1, o, r, a) : n(a, h) : r  ||  (a[a.length] = h)
        }
    return a
}
}
