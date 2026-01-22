/**
 * Module: module_434072
 * Original ID: 434072
 */

(A, t, e) => {

    var r = e(631619),
    n = e(710160),
    i = e(522355),
    o = Function.prototype,
    a = Object.prototype,
    g = o.toString,
    I = a.hasOwnProperty,
    s = g.call(Object);
    A.exports = function(A) {

        if (!i(A)  ||  "[object Object]"  !=  r(A)) return !1;
        var t = n(A);
        if (null   == =  t) return !0;
        var e = I.call(t, "constructor")  &&  t.constructor;
        return "function"  ==  typeof e  &&  e instanceof e  &&  g.call(e)  ==  s
    }
}
