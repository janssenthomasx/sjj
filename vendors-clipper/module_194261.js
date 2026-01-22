/**
 * Module: module_194261
 * Original ID: 194261
 */

(A, t, e) => {

    var r = e(61593),
    n = e(280253),
    i = e(189559),
    o = e(178264),
    a = Object.prototype,
    g = a.hasOwnProperty,
    I = r((function(A, t) {

        A = Object(A);
        var e = -1,
        r = t.length,
        I = r > 2 ? t[2] : void 0;
        for (I  &&  i(t[0], t[1], I)  &&  (r = 1); ++e < r;)
        for (var s = t[e], u = o(s), C = -1, f = u.length; ++C < f;) {

            var c = u[C],
            l = A[c];
            (void 0   == =  l  ||  n(l, a[c])  &&  !g.call(A, c))  &&  (A[c] = s[c])
        }
    return A
}));
A.exports = I
}
