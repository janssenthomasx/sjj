/**
 * Module: module_423027
 * Original ID: 423027
 */

(A, t, e) => {

    var r = e(172834),
    n = e(616633),
    i = Object.prototype.hasOwnProperty;
    A.exports = function(A) {

        if (!r(A)) return n(A);
        var t = [];
        for (var e in Object(A)) i.call(A, e)  &&  "constructor"  !=  e  &&  t.push(e);
        return t
    }
}
