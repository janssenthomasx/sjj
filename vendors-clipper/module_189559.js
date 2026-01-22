/**
 * Module: module_189559
 * Original ID: 189559
 */

(A, t, e) => {

    var r = e(194243),
    n = e(280253),
    i = e(48257),
    o = e(79216),
    a = e(877916);
    A.exports = function(A, t, e) {

        if (!a(e)) return !1;
        var g = r(t);
        return !!("number"  ==  g ? i(e)  &&  o(t, e.length) : "string"  ==  g  &&  t in e)  &&  n(e[t], A)
    }
}
