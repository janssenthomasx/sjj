/**
 * Module: module_17534
 * Original ID: 17534
 */

(e, n, t) => {

    var r = t(194243),
    a = t(789191),
    o = Function.prototype,
    i = o.apply,
    l = o.call;
    e.exports = "object"  ==  ("undefined"  ==  typeof Reflect ? "undefined" : r(Reflect))  &&  Reflect.apply  ||  (a ? l.bind(i) : function() {

        return l.apply(i, arguments)
    })
}
