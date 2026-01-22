/**
 * Module: module_77805
 * Original ID: 77805
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(47730),
    r = o(94743),
    a = o(77064),
    s = o(59468),
    l = o(70537),
    c = o(81258),
    d = l((function () {

        for (var e, t, o = this.iterator, i = this.predicate, r = this.next; ;) {

            if (e = a(n(r, o)), this.done = !!e.done) return;
            if (t = e.value, c(o, i, [t, this.counter++], !0)) return t
        }
}));
i({

    target: "Iterator",
    proto: !0,
    real: !0
}, {

filter: function (e) {

    return new d(s(this), {

        predicate: r(e)
    })
}
})
}
