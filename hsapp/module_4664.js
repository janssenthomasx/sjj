/**
 * Module: module_4664
 * Original ID: 4664
 */

(e, t, i) => {

    var n = i(9414);
    e.exports = function(e) {

        var t,
        i = {
        },
    s = [];

    function o(s) {

        n.has(i, s)  ||  (i[s] = !0, t.push(s), n.each(e.successors(s), o), n.each(e.predecessors(s), o))
    }
return n.each(e.nodes(), (function(e) {

    t = [], o(e), t.length  &&  s.push(t)
})),
s
}
}
