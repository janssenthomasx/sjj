/**
 * Module: module_43989
 * Original ID: 43989
 */

(e, t, o) => {

    var i = o(81482),
    n = o(87524),
    r = o(61259),
    a = o(24200),
    s = o(76305).trim,
    l = o(11667),
    c = r("".charAt),
    d = i.parseFloat,
    h = i.Symbol,
    u = h  &&  h.iterator,
    g = 1 / d(l + "-0")  !=  -1 / 0  ||  u  &&  !n((function () {

        d(Object(u))
    }));
e.exports = g ? function (e) {

    var t = s(a(e)),
    o = d(t);
    return 0   == =  o  &&  "-"  ==  c(t, 0) ? -0 : o
} : d
}
