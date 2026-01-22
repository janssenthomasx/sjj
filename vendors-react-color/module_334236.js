/**
 * Module: module_334236
 * Original ID: 334236
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = u.useRef({
    }),
n = u.useState([]),
r = (0, l.default)(n, 2),
a = r[0],
s = r[1];
return [function(n) {

        var r = !0;
        e.add(n, (function(e, n) {

            var a = n.key;
            if (e  &&  (!t.current[a]  ||  r)) {

                var l = u.createElement(c.default, (0, i.default)({
                }, n, {

                holder: e
            }));
        t.current[a] = l, s((function(e) {

            var t = e.findIndex((function(e) {

                return e.key   == =  n.key
            }));
        if (-1   == =  t) return [].concat((0, o.default)(e), [l]);
        var r = (0, o.default)(e);
        return r[t] = l, r
    }))
}
r = !1
}))
},
u.createElement(u.Fragment, null, a)]
};
var o = a(n(420799)),
i = a(n(332541)),
l = a(n(416996)),
u = r(n(304883)),
c = a(n(869350))
}
