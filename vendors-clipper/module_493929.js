/**
 * Module: module_493929
 * Original ID: 493929
 */

(A, t, e) => {

    var r = e(673184),
    n = e(472123),
    i = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
    o = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
    A.exports = function(A) {

        return (A = n(A))  &&  A.replace(i, r).replace(o, "")
    }
}
