/**
 * Module: module_379081
 * Original ID: 379081
 */

(A, t, e) => {

    var r = e(959882);

    function n(A, t, e, i, o, a) {

        r.has(i, t)  ||  (i[t] = !0, e  ||  a.push(t), r.each(o(t), (function(t) {

            n(A, t, e, i, o, a)
        })), e  &&  a.push(t))
}
A.exports = function(A, t, e) {

    r.isArray(t)  ||  (t = [t]);
    var i = (A.isDirected() ? A.successors : A.neighbors).bind(A),
    o = [],
    a = {
    };
return r.each(t, (function(t) {

    if (!A.hasNode(t)) throw new Error("Graph does not have node: " + t);
    n(A, t, "post"   == =  e, a, i, o)
})),
o
}
}
