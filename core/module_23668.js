/**
 * Module: module_23668
 * Original ID: 23668
 */

(e, t, o) => {

    var i = o(47730),
    n = o(17029),
    r = o(69650),
    a = o(9087),
    s = o(49869),
    l = o(46976),
    c = TypeError,
    d = l("toPrimitive");
    e.exports = function (e, t) {

        if (!n(e)  ||  r(e)) return e;
        var o,
        l = a(e, d);
        if (l) {

            if (void 0   == =  t  &&  (t = "default"), o = i(l, e, t), !n(o)  ||  r(o)) return o;
            throw c("Can't convert object to primitive value")
        }
    return void 0   == =  t  &&  (t = "number"),
    s(e, t)
}
}
