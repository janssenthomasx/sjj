/**
 * Module: module_2254
 * Original ID: 2254
 */

(e, t, i) => {

    var n = i(3524),
    s = Math.max;
    e.exports = function(e, t, i) {

        return t = s(void 0   == =  t ? e.length - 1 : t, 0),
        function() {

            for (var o = arguments, r = -1, a = s(o.length - t, 0), l = Array(a); ++r < a;) l[r] = o[t + r];
            r = -1;
            for (var c = Array(t + 1); ++r < t;) c[r] = o[r];
            return c[t] = i(l),
            n(e, this, c)
        }
}
}
