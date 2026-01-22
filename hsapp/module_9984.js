/**
 * Module: module_9984
 * Original ID: 9984
 */

(e, t, i) => {

    var n = i(9414),
    s = i(6431),
    o = i(5244);
    e.exports = function(e, t) {

        var i,
        r = new s,
        a = {
        },
    l = new o;

    function c(e) {

        var n = e.v   == =  i ? e.w : e.v,
        s = l.priority(n);
        if (void 0  ! ==   s) {

            var o = t(e);
            o < s  &&  (a[n] = i, l.decrease(n, o))
        }
}
if (0   == =  e.nodeCount()) return r;
n.each(e.nodes(), (function(e) {

    l.add(e, Number.POSITIVE_INFINITY), r.setNode(e)
})),
l.decrease(e.nodes()[0], 0);
for (var h = !1; l.size() > 0;) {

    if (i = l.removeMin(), n.has(a, i)) r.setEdge(i, a[i]);
    else {

        if (h) throw new Error("Input graph is not connected: " + e);
        h = !0
    }
e.nodeEdges(i).forEach(c)
}
return r
}
}
