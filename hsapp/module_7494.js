/**
 * Module: module_7494
 * Original ID: 7494
 */

(e, t, i) => {

    var n = i(5277);
    e.exports = function(e, t) {

        return function(i, s) {

            if (null  ==  i) return i;
            if (!n(i)) return e(i, s);
            for (var o = i.length, r = t ? o : -1, a = Object(i);
            (t ? r-- : ++r < o)  &&  !1  ! ==   s(a[r], r, a););
            return i
        }
}
}
