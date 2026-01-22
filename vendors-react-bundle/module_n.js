/**
 * Module: module_N
 * Original ID: N
 */

function(e, t, r, n, i, o, a, s, u, c, l, p, f) {

    l = ee(l),
    o = Ye(i, o),
    s = s  &&  Ye(a, s),
    c = c  &&  Ye(u, c),
    f = Ye(p, f);
    var d = ae(l);
    Ce(d, (function() {

        Je("Cannot construct " + l + " due to unbound types", [n])
    })),
de([e, t, r], n ? [n] : [], (function(t) {

    t = t[0], t = n ? (u = t.registeredClass).instancePrototype : Ee.prototype;
    var r = se(d, (function() {

        if (Object.getPrototypeOf(this)  ! ==   i) throw new ce("Use 'new' to construct " + l);
        if (void 0   == =  a.constructor_body) throw new ce(l + " has no accessible constructor");
        var e = a.constructor_body[arguments.length];
        if (void 0   == =  e) throw new ce("Tried to invoke ctor of " + l + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(a.constructor_body).toString() + ") parameters instead!");
        return e.apply(this, arguments)
    })),
i = Object.create(t, {

    constructor: {

        value: r
    }
}),
a = (r.prototype = i, new Ae(l, r, i, f, u, o, s, c)),
u = (t = new qe(l, a, !0, !1, !1), new qe(l + "*", a, !1, !1, !1)),
p = new qe(l + " const*", a, !1, !0, !1);
return Me[e] = {

    pointerType: u,
    constPointerType: p
}, Qe(d, r), [t, u, p]
}))
}
