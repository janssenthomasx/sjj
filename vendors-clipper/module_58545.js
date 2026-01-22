/**
 * Module: module_58545
 * Original ID: 58545
 */

A => {

    A.exports = function(A) {

        var t = this.has(A)  &&  delete this.__data__[A];
        return this.size  -=  t ? 1 : 0,
        t
    }
}
