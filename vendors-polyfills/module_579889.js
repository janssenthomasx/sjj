/**
 * Module: module_579889
 * Original ID: 579889
 */

(e, n, t) => {

    var r = t(194243);

    function a(e) {

        var n,
        t,
        o = "";
        if ("string"  ==  typeof e  ||  "number"  ==  typeof e) o  +=  e;
        else if ("object"  ==  r(e))
        if (Array.isArray(e)) {

            var i = e.length;
            for (n = 0; n < i; n++) e[n]  &&  (t = a(e[n]))  &&  (o  &&  (o  +=  " "), o  +=  t)
        } else
    for (t in e) e[t]  &&  (o  &&  (o  +=  " "), o  +=  t);
    return o
}

function o() {

    for (var e, n, t = 0, r = "", o = arguments.length; t < o; t++)(e = arguments[t])  &&  (n = a(e))  &&  (r  &&  (r  +=  " "), r  +=  n);
    return r
}
e.exports = o,
e.exports.clsx = o
}
