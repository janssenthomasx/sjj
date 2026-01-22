/**
 * Module: module_471677
 * Original ID: 471677
 */

(A, t, e) => {

    var r = e(959882);

    function n(A) {

        var t = {
        },
    e = {
    },
n = [];
if (r.each(A.sinks(), (function o(a) {

    if (r.has(e, a)) throw new i;
    r.has(t, a)  ||  (e[a] = !0, t[a] = !0, r.each(A.predecessors(a), o), delete e[a], n.push(a))
})), r.size(t)  ! ==   A.nodeCount()) throw new i;
return n
}

function i() {
}
A.exports = n,
n.CycleException = i,
i.prototype = new Error
}
