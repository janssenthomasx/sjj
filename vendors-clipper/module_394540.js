/**
 * Module: module_394540
 * Original ID: 394540
 */

(A, t, e) => {

    var r = e(959882),
    n = e(347483),
    i = e(147616);
    A.exports = function(A, t) {

        var e,
        o = new n,
        a = {
        },
    g = new i;

    function I(A) {

        var r = A.v   == =  e ? A.w : A.v,
        n = g.priority(r);
        if (void 0  ! ==   n) {

            var i = t(A);
            i < n  &&  (a[r] = e, g.decrease(r, i))
        }
}
if (0   == =  A.nodeCount()) return o;
r.each(A.nodes(), (function(A) {

    g.add(A, Number.POSITIVE_INFINITY), o.setNode(A)
})),
g.decrease(A.nodes()[0], 0);
var s = !1;
for (; g.size() > 0;) {

    if (e = g.removeMin(), r.has(a, e)) o.setEdge(e, a[e]);
    else {

        if (s) throw new Error("Input graph is not connected: " + A);
        s = !0
    }
A.nodeEdges(e).forEach(I)
}
return o
}
}
