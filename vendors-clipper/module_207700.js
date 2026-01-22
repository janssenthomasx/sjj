/**
 * Module: module_207700
 * Original ID: 207700
 */

A => {

    var t = /\w*$/;
    A.exports = function(A) {

        var e = new A.constructor(A.source, t.exec(A));
        return e.lastIndex = A.lastIndex,
        e
    }
}
