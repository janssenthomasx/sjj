/**
 * Module: module_566295
 * Original ID: 566295
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(33557)),
o = t(304883),
i = r(t(151191));
n.default = function() {

    var e = (0, o.useState)({
    }),
n = (0, a.default)(e, 2),
t = n[0],
r = n[1];
return (0, o.useEffect)((function() {

    var e = i.default.subscribe((function(e) {

        r(e)
    }));
return function() {

    return i.default.unsubscribe(e)
}
}), []),
t
}
}
