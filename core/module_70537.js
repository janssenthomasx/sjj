/**
 * Module: module_70537
 * Original ID: 70537
 */

(e, t, o) => {

    "use strict";
    var i = o(47730),
    n = o(50179),
    r = o(71154),
    a = o(14890),
    s = o(46976),
    l = o(86812),
    c = o(9087),
    d = o(30036).IteratorPrototype,
    h = o(1190),
    u = o(50002),
    g = s("toStringTag"),
    p = "IteratorHelper",
    f = "WrapForValidIterator",
    m = l.set,
    y = function (e) {

        var t = l.getterFor(e ? f : p);
        return a(n(d), {

            next: function () {

                var o = t(this);
                if (e) return o.nextHandler();
                try {

                    var i = o.done ? void 0 : o.nextHandler();
                    return h(i, o.done)
                } catch (e) {

                throw o.done = !0, e
            }
    },
return: function () {

    var o = t(this),
    n = o.iterator;
    if (o.done = !0, e) {

        var r = c(n, "return");
        return r ? i(r, n) : h(void 0, !0)
    }
if (o.inner) try {

    u(o.inner.iterator, "normal")
} catch (e) {

return u(n, "throw", e)
}
return u(n, "normal"), h(void 0, !0)
}
})
},
_ = y(!0),
C = y(!1);
r(C, g, "Iterator Helper"),
e.exports = function (e, t) {

    var o = function (o, i) {

        i ? (i.iterator = o.iterator, i.next = o.next) : i = o,
        i.type = t ? f : p,
        i.nextHandler = e,
        i.counter = 0,
        i.done = !1,
        m(this, i)
    };
return o.prototype = t ? _ : C,
o
}
}
