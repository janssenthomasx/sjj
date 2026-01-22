/**
 * Module: module_8985
 * Original ID: 8985
 */

(e, t, o) => {

    "use strict";
    var i,
    n = o(51545),
    r = o(81482),
    a = o(61259),
    s = o(14890),
    l = o(1540),
    c = o(16257),
    d = o(99622),
    h = o(17029),
    u = o(86812).enforce,
    g = o(87524),
    p = o(67711),
    f = Object,
    m = Array.isArray,
    y = f.isExtensible,
    _ = f.isFrozen,
    C = f.isSealed,
    S = f.freeze,
    P = f.seal,
    E = {
    },
M = {
},
v = !r.ActiveXObject  &&  "ActiveXObject" in r,
b = function (e) {

    return function () {

        return e(this, arguments.length ? arguments[0] : void 0)
    }
},
T = c("WeakMap", b, d),
x = T.prototype,
I = a(x.set);
if (p)
if (v) {

    i = d.getConstructor(b, "WeakMap", !0),
    l.enable();
    var w = a(x.delete),
    D = a(x.has),
    H = a(x.get);
    s(x, {

        delete: function (e) {

            if (h(e)  &&  !y(e)) {

                var t = u(this);
                return t.frozen  ||  (t.frozen = new i), w(this, e)  ||  t.frozen.delete(e)
            }
        return w(this, e)
    },
has: function (e) {

    if (h(e)  &&  !y(e)) {

        var t = u(this);
        return t.frozen  ||  (t.frozen = new i), D(this, e)  ||  t.frozen.has(e)
    }
return D(this, e)
},
get: function (e) {

    if (h(e)  &&  !y(e)) {

        var t = u(this);
        return t.frozen  ||  (t.frozen = new i), D(this, e) ? H(this, e) : t.frozen.get(e)
    }
return H(this, e)
},
set: function (e, t) {

    if (h(e)  &&  !y(e)) {

        var o = u(this);
        o.frozen  ||  (o.frozen = new i), D(this, e) ? I(this, e, t) : o.frozen.set(e, t)
    } else I(this, e, t);
return this
}
})
} else n  &&  g((function () {

var e = S([]);
return I(new T, e, 1), !_(e)
}))  &&  s(x, {

set: function (e, t) {

    var o;
    return m(e)  &&  (_(e) ? o = E : C(e)  &&  (o = M)), I(this, e, t), o  ==  E  &&  S(e), o  ==  M  &&  P(e), this
}
})
}
