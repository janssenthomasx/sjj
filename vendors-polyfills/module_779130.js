/**
 * Module: module_779130
 * Original ID: 779130
 */

(e, n, t) => {

    var r = t(948496),
    a = t(808535),
    o = t(112776),
    i = t(547193),
    l = t(573079),
    c = t(446898),
    s = TypeError,
    u = c("toPrimitive");
    e.exports = function(e, n) {

        if (!a(e)  ||  o(e)) return e;
        var t,
        c = i(e, u);
        if (c) {

            if (void 0   == =  n  &&  (n = "default"), t = r(c, e, n), !a(t)  ||  o(t)) return t;
            throw s("Can't convert object to primitive value")
        }
    return void 0   == =  n  &&  (n = "number"),
    l(e, n)
}
}
