/**
 * Module: module_5591
 * Original ID: 5591
 */

(e, t, i) => {

    var n = i(5490),
    s = i(8847),
    o = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    r = /^\w*$/;
    e.exports = function(e, t) {

        if (n(e)) return !1;
        var i = typeof e;
        return !("number"  !=  i  &&  "symbol"  !=  i  &&  "boolean"  !=  i  &&  null  !=  e  &&  !s(e))  ||  r.test(e)  ||  !o.test(e)  ||  null  !=  t  &&  e in Object(t)
    }
}
