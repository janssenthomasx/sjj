/**
 * Module: module_38357
 * Original ID: 38357
 */

A => {

    var t = /[a-z][A-Z]|[A-Z]{
        2
    }[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
A.exports = function(A) {

    return t.test(A)
}
}
