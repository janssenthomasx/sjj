/**
 * Module: module_418347
 * Original ID: 418347
 */

A => {

    A.exports = function(A, t, e, r) {

        var n = -1,
        i = null  ==  A ? 0 : A.length;
        for (r  &&  i  &&  (e = A[++n]); ++n < i;) e = t(e, A[n], n, A);
        return e
    }
}
