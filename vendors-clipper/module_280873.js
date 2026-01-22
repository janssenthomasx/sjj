/**
 * Module: module_280873
 * Original ID: 280873
 */

A => {

    var t = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    A.exports = function(A) {

        return t.test(A)
    }
}
