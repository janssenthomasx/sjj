/**
 * Module: module_166514
 * Original ID: 166514
 */

(A, t, e) => {

    var r = e(115536),
    n = Math.max;
    A.exports = function(A, t, e) {

        return t = n(void 0   == =  t ? A.length - 1 : t, 0),
        function() {

            for (var i = arguments, o = -1, a = n(i.length - t, 0), g = Array(a); ++o < a;) g[o] = i[t + o];
            o = -1;
            for (var I = Array(t + 1); ++o < t;) I[o] = i[o];
            return I[t] = e(g),
            r(A, this, I)
        }
}
}
