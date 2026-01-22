/**
 * Module: module_191766
 * Original ID: 191766
 */

A => {

    var t = Object.prototype.hasOwnProperty;
    A.exports = function(A) {

        var e = A.length,
        r = new A.constructor(e);
        return e  &&  "string"  ==  typeof A[0]  &&  t.call(A, "index")  &&  (r.index = A.index, r.input = A.input),
        r
    }
}
