/**
 * Module: module_71881
 * Original ID: 71881
 */

(e, t, o) => {

    var i = o(90762),
    n = Math.floor,
    r = function (e, t) {

        var o = e.length,
        l = n(o / 2);
        return o < 8 ? a(e, t) : s(e, r(i(e, 0, l), t), r(i(e, l), t), t)
    },
a = function (e, t) {

    for (var o, i, n = e.length, r = 1; r < n;) {

        for (i = r, o = e[r]; i  &&  t(e[i - 1], o) > 0;) e[i] = e[--i];
        i  ! ==   r++  &&  (e[i] = o)
    }
return e
},
s = function (e, t, o, i) {

    for (var n = t.length, r = o.length, a = 0, s = 0; a < n  ||  s < r;) e[a + s] = a < n  &&  s < r ? i(t[a], o[s])  <=  0 ? t[a++] : o[s++] : a < n ? t[a++] : o[s++];
    return e
};
e.exports = r
}
