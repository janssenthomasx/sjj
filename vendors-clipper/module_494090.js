/**
 * Module: module_494090
 * Original ID: 494090
 */

(A, t, e) => {

    var r = e(80732),
    n = e(834063);
    A.exports = function(A, t, e, i) {

        var o = e.length,
        a = o,
        g = !i;
        if (null  ==  A) return !a;
        for (A = Object(A); o--;) {

            var I = e[o];
            if (g  &&  I[2] ? I[1]  ! ==   A[I[0]] : !(I[0] in A)) return !1
        }
    for (; ++o < a;) {

        var s = (I = e[o])[0],
        u = A[s],
        C = I[1];
        if (g  &&  I[2]) {

            if (void 0   == =  u  &&  !(s in A)) return !1
        } else {

        var f = new r;
        if (i) var c = i(u, C, s, A, t, f);
        if (!(void 0   == =  c ? n(C, u, 3, i, f) : c)) return !1
    }
}
return !0
}
}
