/**
 * Module: module_9278
 * Original ID: 9278
 */

(A, t, e) => {

    var r = e(100156),
    n = e(721468),
    i = e(629348),
    o = e(351504),
    a = e(240896),
    g = e(519636);
    A.exports = function(A, t, e) {

        var I = -1,
        s = n,
        u = A.length,
        C = !0,
        f = [],
        c = f;
        if (e) C = !1,
        s = i;
        else if (u  >=  200) {

            var l = t ? null : a(A);
            if (l) return g(l);
            C = !1,
            s = o,
            c = new r
        } else c = t ? [] : f;
    A: for (; ++I < u;) {

        var B = A[I],
        Q = t ? t(B) : B;
        if (B = e  ||  0  ! ==   B ? B : 0, C  &&  Q  ==  Q) {

            for (var E = c.length; E--;)
            if (c[E]   == =  Q) continue A;
            t  &&  c.push(Q),
            f.push(B)
        } else s(c, Q, e)  ||  (c  ! ==   f  &&  c.push(Q), f.push(B))
}
return f
}
}
