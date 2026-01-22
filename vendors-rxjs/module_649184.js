/**
 * Module: module_649184
 * Original ID: 649184
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.onErrorResumeNext = void 0;
var r = n(514496),
i = n(113989),
o = n(257029),
a = n(642956),
u = n(267411);
t.onErrorResumeNext = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = i.argsOrArgArray(e);
    return new r.Observable((function(e) {

        var t = 0,
        r = function() {

            if (t < n.length) {

                var i = void 0;
                try {

                    i = u.innerFrom(n[t++])
                } catch (e) {

                return void r()
            }
        var s = new o.OperatorSubscriber(e, void 0, a.noop, a.noop);
        i.subscribe(s), s.add(r)
    } else e.complete()
};
r()
}))
}
}
