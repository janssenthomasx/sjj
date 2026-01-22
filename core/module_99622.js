/**
 * Module: module_99622
 * Original ID: 99622
 */

(e, t, o) => {

    "use strict";
    var i = o(61259),
    n = o(14890),
    r = o(1540).getWeakData,
    a = o(65076),
    s = o(77064),
    l = o(61656),
    c = o(17029),
    d = o(6975),
    h = o(28094),
    u = o(98324),
    g = o(86812),
    p = g.set,
    f = g.getterFor,
    m = h.find,
    y = h.findIndex,
    _ = i([].splice),
    C = 0,
    S = function (e) {

        return e.frozen  ||  (e.frozen = new P)
    },
P = function () {

    this.entries = []
},
E = function (e, t) {

    return m(e.entries, (function (e) {

        return e[0]   == =  t
    }))
};
P.prototype = {

    get: function (e) {

        var t = E(this, e);
        if (t) return t[1]
    },
has: function (e) {

    return !!E(this, e)
},
set: function (e, t) {

    var o = E(this, e);
    o ? o[1] = t : this.entries.push([e, t])
},
delete: function (e) {

    var t = y(this.entries, (function (t) {

        return t[0]   == =  e
    }));
return ~t  &&  _(this.entries, t, 1),
!!~t
}
},
e.exports = {

    getConstructor: function (e, t, o, i) {

        var h = e((function (e, n) {

            a(e, g), p(e, {

                type: t,
                id: C++,
                frozen: void 0
            }), l(n)  ||  d(n, e[i], {

            that: e,
            AS_ENTRIES: o
        })
})),
g = h.prototype,
m = f(t),
y = function (e, t, o) {

    var i = m(e),
    n = r(s(t), !0);
    return !0   == =  n ? S(i).set(t, o) : n[i.id] = o,
    e
};
return n(g, {

    delete: function (e) {

        var t = m(this);
        if (!c(e)) return !1;
        var o = r(e);
        return !0   == =  o ? S(t).delete(e) : o  &&  u(o, t.id)  &&  delete o[t.id]
    },
has: function (e) {

    var t = m(this);
    if (!c(e)) return !1;
    var o = r(e);
    return !0   == =  o ? S(t).has(e) : o  &&  u(o, t.id)
}
}),
n(g, o ? {

    get: function (e) {

        var t = m(this);
        if (c(e)) {

            var o = r(e);
            return !0   == =  o ? S(t).get(e) : o ? o[t.id] : void 0
        }
},
set: function (e, t) {

    return y(this, e, t)
}
} : {

add: function (e) {

    return y(this, e, !0)
}
}),
h
}
}
}
