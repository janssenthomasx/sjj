/**
 * Module: module_127517
 * Original ID: 127517
 */

(A, t, e) => {

    var r = e(872165),
    n = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    i = /\\(\\)?/g,
    o = r((function(A) {

        var t = [];
        return 46   == =  A.charCodeAt(0)  &&  t.push(""), A.replace(n, (function(A, e, r, n) {

            t.push(r ? n.replace(i, "$1") : e  ||  A)
        })), t
}));
A.exports = o
}
