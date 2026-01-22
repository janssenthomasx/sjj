/**
 * Module: module_89845
 * Original ID: 89845
 */

(A, t, e) => {

    var r = e(959882);
    A.exports = function(A, t, e) {

        return function(A, t, e) {

            var r = {
            },
        n = A.nodes();
        return n.forEach((function(A) {

            r[A] = {
            }, r[A][A] = {

            distance: 0
        }, n.forEach((function(t) {

        A  ! ==   t  &&  (r[A][t] = {

            distance: Number.POSITIVE_INFINITY
        })
})), e(A).forEach((function(e) {

var n = e.v   == =  A ? e.w : e.v,
i = t(e);
r[A][n] = {

    distance: i,
    predecessor: A
}
}))
})),
n.forEach((function(A) {

    var t = r[A];
    n.forEach((function(e) {

        var i = r[e];
        n.forEach((function(e) {

            var r = i[A],
            n = t[e],
            o = i[e],
            a = r.distance + n.distance;
            a < o.distance  &&  (o.distance = a, o.predecessor = n.predecessor)
        }))
}))
})),
r
}(A, t  ||  n, e  ||  function(t) {

return A.outEdges(t)
})
};
var n = r.constant(1)
}
