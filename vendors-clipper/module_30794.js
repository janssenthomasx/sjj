/**
 * Module: module_30794
 * Original ID: 30794
 */

(A, t, e) => {

    var r = e(423027),
    n = e(33302),
    i = e(48257),
    o = e(793818),
    a = e(396450);
    A.exports = function(A) {

        if (null  ==  A) return 0;
        if (i(A)) return o(A) ? a(A) : A.length;
        var t = n(A);
        return "[object Map]"  ==  t  ||  "[object Set]"  ==  t ? A.size : r(A).length
    }
}
