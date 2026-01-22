/**
 * Module: module_9137
 * Original ID: 9137
 */

(e, t, i) => {

    var n = i(9414);
    e.exports = function(e, t, i) {

        return function(e, t, i) {

            var n = {
            },
        s = e.nodes();
        return s.forEach((function(e) {

            n[e] = {
            }, n[e][e] = {

            distance: 0
        }, s.forEach((function(t) {

        e  ! ==   t  &&  (n[e][t] = {

            distance: Number.POSITIVE_INFINITY
        })
})), i(e).forEach((function(i) {

var s = i.v   == =  e ? i.w : i.v,
o = t(i);
n[e][s] = {

    distance: o,
    predecessor: e
}
}))
})),
s.forEach((function(e) {

    var t = n[e];
    s.forEach((function(i) {

        var o = n[i];
        s.forEach((function(i) {

            var n = o[e],
            s = t[i],
            r = o[i],
            a = n.distance + s.distance;
            a < r.distance  &&  (r.distance = a, r.predecessor = s.predecessor)
        }))
}))
})),
n
}(e, t  ||  s, i  ||  function(t) {

return e.outEdges(t)
})
};
var s = n.constant(1)
}
