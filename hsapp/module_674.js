/**
 * Module: module_674
 * Original ID: 674
 */

(e, t, i) => {

    var n = i(4987),
    s = i(4718),
    o = i(3129),
    r = i(9116),
    a = i(1722),
    l = i(7943),
    c = i(7262),
    h = "[object Map]",
    d = "[object Promise]",
    u = "[object Set]",
    p = "[object WeakMap]",
    g = "[object DataView]",
    m = c(n),
    f = c(s),
    y = c(o),
    C = c(r),
    S = c(a),
    _ = l;
    (n  &&  _(new n(new ArrayBuffer(1)))  !=  g  ||  s  &&  _(new s)  !=  h  ||  o  &&  _(o.resolve())  !=  d  ||  r  &&  _(new r)  !=  u  ||  a  &&  _(new a)  !=  p)  &&  (_ = function(e) {

        var t = l(e),
        i = "[object Object]"  ==  t ? e.constructor : void 0,
        n = i ? c(i) : "";
        if (n) switch (n) {

            case m:
            return g;
            case f:
            return h;
            case y:
            return d;
            case C:
            return u;
            case S:
            return p
        }
    return t
}),
e.exports = _
}
