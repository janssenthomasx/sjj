/**
 * Module: module_785
 * Original ID: 785
 */

(e, t, i) => {

    var n = i(9414);

    function s(e) {

        var t = {
        },
    i = {
    },
s = [];
if (n.each(e.sinks(), (function r(a) {

    if (n.has(i, a)) throw new o;
    n.has(t, a)  ||  (i[a] = !0, t[a] = !0, n.each(e.predecessors(a), r), delete i[a], s.push(a))
})), n.size(t)  ! ==   e.nodeCount()) throw new o;
return s
}

function o() {
}
e.exports = s,
s.CycleException = o,
o.prototype = new Error
}
