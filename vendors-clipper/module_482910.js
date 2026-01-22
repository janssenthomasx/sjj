/**
 * Module: module_482910
 * Original ID: 482910
 */

(A, t, e) => {

    var r = e(190585),
    n = Object.prototype.hasOwnProperty;
    A.exports = function(A, t, e, i, o, a) {

        var g = 1 & e,
        I = r(A),
        s = I.length;
        if (s  !=  r(t).length  &&  !g) return !1;
        for (var u = s; u--;) {

            var C = I[u];
            if (!(g ? C in t : n.call(t, C))) return !1
        }
    var f = a.get(A),
    c = a.get(t);
    if (f  &&  c) return f  ==  t  &&  c  ==  A;
    var l = !0;
    a.set(A, t),
    a.set(t, A);
    for (var B = g; ++u < s;) {

        var Q = A[C = I[u]],
        E = t[C];
        if (i) var h = g ? i(E, Q, C, t, A, a) : i(Q, E, C, A, t, a);
        if (!(void 0   == =  h ? Q   == =  E  ||  o(Q, E, e, i, a) : h)) {

            l = !1;
            break
        }
    B  ||  (B = "constructor"  ==  C)
}
if (l  &&  !B) {

    var p = A.constructor,
    d = t.constructor;
    p  ==  d  ||  !("constructor" in A)  ||  !("constructor" in t)  ||  "function"  ==  typeof p  &&  p instanceof p  &&  "function"  ==  typeof d  &&  d instanceof d  ||  (l = !1)
}
return a.delete(A),
a.delete(t),
l
}
}
