/**
 * Module: module_4160
 * Original ID: 4160
 */

function(e, t, n) {

    var r = n(8552),
    i = n(7071),
    o = n(3818),
    a = n(8525),
    u = n(577),
    s = n(4239),
    l = n(346),
    c = "[object Map]",
    f = "[object Promise]",
    d = "[object Set]",
    p = "[object WeakMap]",
    h = "[object DataView]",
    v = l(r),
    m = l(i),
    g = l(o),
    b = l(a),
    y = l(u),
    A = s;
    (r  &&  A(new r(new ArrayBuffer(1)))  !=  h  ||  i  &&  A(new i)  !=  c  ||  o  &&  A(o.resolve())  !=  f  ||  a  &&  A(new a)  !=  d  ||  u  &&  A(new u)  !=  p)  &&  (A = function(e) {

        var t = s(e),
        n = "[object Object]"  ==  t ? e.constructor : void 0,
        r = n ? l(n) : "";
        if (r) switch (r) {

            case v:
            return h;
            case m:
            return c;
            case g:
            return f;
            case b:
            return d;
            case y:
            return p
        }
    return t
}),
e.exports = A
}
