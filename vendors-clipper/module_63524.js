/**
 * Module: module_63524
 * Original ID: 63524
 */

(A, t, e) => {

    var r = e(959882);
    A.exports = function(A) {

        var t,
        e = {
        },
    n = [];

    function i(n) {

        r.has(e, n)  ||  (e[n] = !0, t.push(n), r.each(A.successors(n), i), r.each(A.predecessors(n), i))
    }
return r.each(A.nodes(), (function(A) {

    t = [], i(A), t.length  &&  n.push(t)
})),
n
}
}
