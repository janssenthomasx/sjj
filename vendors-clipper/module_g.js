/**
 * Module: module_g
 * Original ID: g
 */

function(A, t, e, r, n, i, o, a, g, I, s, u, C) {

    s = CA(s),
    i = st(n, i),
    a  &&  (a = st(o, a)),
    I  &&  (I = st(g, I)),
    C = st(u, C);
    var f = EA(s);
    OA(f, (function() {

        ft("Cannot construct " + s + " due to unbound types", [r])
    })),
vA([A, t, e], r ? [r] : [], (function(t) {

    var e, n;
    t = t[0], n = r ? (e = t.registeredClass).instancePrototype : LA.prototype;
    var o = hA(f, (function() {

        if (Object.getPrototypeOf(this)  ! ==   g) throw new dA("Use 'new' to construct " + s);
        if (void 0   == =  u.constructor_body) throw new dA(s + " has no accessible constructor");
        var A = u.constructor_body[arguments.length];
        if (void 0   == =  A) throw new dA("Tried to invoke ctor of " + s + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(u.constructor_body).toString() + ") parameters instead!");
        return A.apply(this, arguments)
    })),
g = Object.create(n, {

    constructor: {

        value: o
    }
});
o.prototype = g;
var u = new HA(s, o, g, C, e, i, a, I),
c = new at(s, u, !0, !1, !1),
l = new at(s + "*", u, !1, !1, !1),
B = new at(s + " const*", u, !1, !0, !1);
return JA[A] = {

    pointerType: l,
    constPointerType: B
}, gt(f, o), [c, l, B]
}))
}
