/**
 * Module: module_912145
 * Original ID: 912145
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = (0, o.default)(e).map((function(n) {

        return (0, a.default)(n, e[n], t)
    })),
r = i.default.apply(void 0, function(e) {

    if (Array.isArray(e)) {

        for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
        return n
    }
return Array.from(e)
}(n));
return function(e, t) {

    return r(e, t)
}
};
var a = r(n(539218)),
o = r(n(947716)),
i = r(n(260703))
}
