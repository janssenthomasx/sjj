/**
 * Module: module_92617
 * Original ID: 92617
 */

(e, n, t) => {

    var r = t(789191),
    a = Function.prototype,
    o = a.call,
    i = r  &&  a.bind.bind(o, o);
    e.exports = r ? i : function(e) {

        return function() {

            return o.apply(e, arguments)
        }
}
}
