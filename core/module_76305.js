/**
 * Module: module_76305
 * Original ID: 76305
 */

(e, t, o) => {

    var i = o(61259),
    n = o(39943),
    r = o(24200),
    a = o(11667),
    s = i("".replace),
    l = RegExp("^[" + a + "]+"),
    c = RegExp("(^|[^" + a + "])[" + a + "]+$"),
    d = function (e) {

        return function (t) {

            var o = r(n(t));
            return 1 & e  &&  (o = s(o, l, "")),
            2 & e  &&  (o = s(o, c, "$1")),
            o
        }
};
e.exports = {

    start: d(1),
    end: d(2),
    trim: d(3)
}
}
