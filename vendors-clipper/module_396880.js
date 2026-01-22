/**
 * Module: module_396880
 * Original ID: 396880
 */

(A, t, e) => {

    var r = e(778427),
    n = function(A) {

        var t = "",
        e = Object.keys(A);
        return e.forEach((function(n, i) {

            var o = A[n];
            (function(A) {

                return /[height|width]$/.test(A)
            })(n = r(n))  &&  "number"  ==  typeof o  &&  (o  +=  "px"), t  +=  !0   == =  o ? n : !1   == =  o ? "not " + n : "(" + n + ": " + o + ")", i < e.length - 1  &&  (t  +=  " and ")
    })),
t
};
A.exports = function(A) {

    var t = "";
    return "string"  ==  typeof A ? A : A instanceof Array ? (A.forEach((function(e, r) {

        t  +=  n(e), r < A.length - 1  &&  (t  +=  ", ")
    })), t) : n(A)
}
}
