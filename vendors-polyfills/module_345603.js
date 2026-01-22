/**
 * Module: module_345603
 * Original ID: 345603
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n) {

    var t = (0, a.useRef)(e),
    r = (0, i.default)(),
    l = (0, a.useRef)();

    function c(e) {

        t.current = e,
        r()
    }

function s() {

    o.default.cancel(l.current)
}
return (0, a.useEffect)((function() {

    var e;
    n  &&  (e = n, s(), l.current = (0, o.default)((function() {

        c(e)
    })))
}), [n]),
(0, a.useEffect)((function() {

    return function() {

        s()
    }
}), []),
[function() {

        if (arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0]) return n  ||  t.current;
        return t.current
    },
c]
};
var a = t(304883),
o = r(t(967297)),
i = r(t(952791))
}
