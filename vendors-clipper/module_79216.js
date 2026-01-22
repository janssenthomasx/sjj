/**
 * Module: module_79216
 * Original ID: 79216
 */

(A, t, e) => {

    var r = e(194243),
    n = /^(?:0|[1-9]\d*)$/;
    A.exports = function(A, t) {

        var e = r(A);
        return !!(t = null  ==  t ? 9007199254740991 : t)  &&  ("number"  ==  e  ||  "symbol"  !=  e  &&  n.test(A))  &&  A > -1  &&  A % 1  ==  0  &&  A < t
    }
}
