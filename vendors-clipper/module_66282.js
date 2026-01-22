/**
 * Module: module_66282
 * Original ID: 66282
 */

(A, t, e) => {

    var r = e(423027),
    n = e(33302),
    i = e(412995),
    o = e(962726),
    a = e(48257),
    g = e(109565),
    I = e(172834),
    s = e(989514),
    u = Object.prototype.hasOwnProperty;
    A.exports = function(A) {

        if (null  ==  A) return !0;
        if (a(A)  &&  (o(A)  ||  "string"  ==  typeof A  ||  "function"  ==  typeof A.splice  ||  g(A)  ||  s(A)  ||  i(A))) return !A.length;
        var t = n(A);
        if ("[object Map]"  ==  t  ||  "[object Set]"  ==  t) return !A.size;
        if (I(A)) return !r(A).length;
        for (var e in A)
        if (u.call(A, e)) return !1;
        return !0
    }
}
