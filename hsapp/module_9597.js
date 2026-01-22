/**
 * Module: module_9597
 * Original ID: 9597
 */

(e, t, i) => {

    var n = i(9414);

    function s(e, t, i, o, r, a) {

        n.has(o, t)  ||  (o[t] = !0, i  ||  a.push(t), n.each(r(t), (function(t) {

            s(e, t, i, o, r, a)
        })), i  &&  a.push(t))
}
e.exports = function(e, t, i) {

    n.isArray(t)  ||  (t = [t]);
    var o = (e.isDirected() ? e.successors : e.neighbors).bind(e),
    r = [],
    a = {
    };
return n.each(t, (function(t) {

    if (!e.hasNode(t)) throw new Error("Graph does not have node: " + t);
    s(e, t, "post"   == =  i, a, o, r)
})),
r
}
}
