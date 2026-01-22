/**
 * Module: module_33302
 * Original ID: 33302
 */

(A, t, e) => {

    var r = e(770751),
    n = e(660234),
    i = e(184917),
    o = e(979280),
    a = e(468662),
    g = e(631619),
    I = e(635090),
    s = "[object Map]",
    u = "[object Promise]",
    C = "[object Set]",
    f = "[object WeakMap]",
    c = "[object DataView]",
    l = I(r),
    B = I(n),
    Q = I(i),
    E = I(o),
    h = I(a),
    p = g;
    (r  &&  p(new r(new ArrayBuffer(1)))  !=  c  ||  n  &&  p(new n)  !=  s  ||  i  &&  p(i.resolve())  !=  u  ||  o  &&  p(new o)  !=  C  ||  a  &&  p(new a)  !=  f)  &&  (p = function(A) {

        var t = g(A),
        e = "[object Object]"  ==  t ? A.constructor : void 0,
        r = e ? I(e) : "";
        if (r) switch (r) {

            case l:
            return c;
            case B:
            return s;
            case Q:
            return u;
            case E:
            return C;
            case h:
            return f
        }
    return t
}),
A.exports = p
}
