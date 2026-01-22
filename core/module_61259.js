/**
 * Module: module_61259
 * Original ID: 61259
 */

(e, t, o) => {

    var i = o(67977),
    n = Function.prototype,
    r = n.call,
    a = i  &&  n.bind.bind(r, r);
    e.exports = i ? a : function (e) {

        return function () {

            return r.apply(e, arguments)
        }
}
}
