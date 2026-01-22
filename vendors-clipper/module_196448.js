/**
 * Module: module_196448
 * Original ID: 196448
 */

(A, t, e) => {

    var r = e(877916),
    n = e(172834),
    i = e(965442),
    o = Object.prototype.hasOwnProperty;
    A.exports = function(A) {

        if (!r(A)) return i(A);
        var t = n(A),
        e = [];
        for (var a in A)("constructor"  !=  a  ||  !t  &&  o.call(A, a))  &&  e.push(a);
        return e
    }
}
