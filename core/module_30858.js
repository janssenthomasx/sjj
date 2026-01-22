/**
 * Module: module_30858
 * Original ID: 30858
 * Dependencies: zxcasd
 */

(e, t, o) => {

    var i = o(61259),
    n = Error,
    r = i("".replace),
    a = String(n("zxcasd").stack),
    s = /\n\s*at [^:]*:[^\n]*/,
    l = s.test(a);
    e.exports = function (e, t) {

        if (l  &&  "string"  ==  typeof e  &&  !n.prepareStackTrace)
        for (; t--;) e = r(e, s, "");
        return e
    }
}
