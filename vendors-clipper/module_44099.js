/**
 * Module: module_44099
 * Original ID: 44099
 */

A => {

    function t(A, t, e, r, n, i) {

        var o = (i - t) * (e - A) - (r - t) * (n - A);
        return o > 0  ||  !(o < 0)
    }
A.exports = function(A, e) {

    var r = A[0][0],
    n = A[0][1],
    i = A[1][0],
    o = A[1][1],
    a = e[0][0],
    g = e[0][1],
    I = e[1][0],
    s = e[1][1];
    return t(r, n, a, g, I, s)  ! ==   t(i, o, a, g, I, s)  &&  t(r, n, i, o, a, g)  ! ==   t(r, n, i, o, I, s)
}
}
