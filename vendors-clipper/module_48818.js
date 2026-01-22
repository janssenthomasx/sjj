/**
 * Module: module_48818
 * Original ID: 48818
 */

(A, t, e) => {

    var r = e(959882),
    n = e(147616);
    A.exports = function(A, t, e, r) {

        return function(A, t, e, r) {

            var i,
            o,
            a = {
            },
        g = new n,
        I = function(A) {

            var t = A.v  ! ==   i ? A.v : A.w,
            r = a[t],
            n = e(A),
            I = o.distance + n;
            if (n < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + A + " Weight: " + n);
            I < r.distance  &&  (r.distance = I, r.predecessor = i, g.decrease(t, I))
        };
    A.nodes().forEach((function(A) {

        var e = A   == =  t ? 0 : Number.POSITIVE_INFINITY;
        a[A] = {

            distance: e
        }, g.add(A, e)
}));
for (; g.size() > 0  &&  (i = g.removeMin(), (o = a[i]).distance  ! ==   Number.POSITIVE_INFINITY);) r(i).forEach(I);
return a
}(A, String(t), e  ||  i, r  ||  function(t) {

return A.outEdges(t)
})
};
var i = r.constant(1)
}
