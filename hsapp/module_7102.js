/**
 * Module: module_7102
 * Original ID: 7102
 */

(e, t, i) => {

    var n = i(9414),
    s = i(5244);
    e.exports = function(e, t, i, n) {

        return function(e, t, i, n) {

            var o,
            r,
            a = {
            },
        l = new s,
        c = function(e) {

            var t = e.v  ! ==   o ? e.v : e.w,
            n = a[t],
            s = i(e),
            c = r.distance + s;
            if (s < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + e + " Weight: " + s);
            c < n.distance  &&  (n.distance = c, n.predecessor = o, l.decrease(t, c))
        };
    for (e.nodes().forEach((function(e) {

        var i = e   == =  t ? 0 : Number.POSITIVE_INFINITY;
        a[e] = {

            distance: i
        }, l.add(e, i)
})); l.size() > 0  &&  (o = l.removeMin(), (r = a[o]).distance  ! ==   Number.POSITIVE_INFINITY);) n(o).forEach(c);
return a
}(e, String(t), i  ||  o, n  ||  function(t) {

return e.outEdges(t)
})
};
var o = n.constant(1)
}
