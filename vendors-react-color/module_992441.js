/**
 * Module: module_992441
 * Original ID: 992441
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.values,
    n = e.picker,
    r = e.defaultDates,
    a = e.generateConfig,
    c = i.useState((function() {

        return [(0, l.getValue)(r, 0), (0, l.getValue)(r, 1)]
    })),
s = (0, o.default)(c, 2),
f = s[0],
d = s[1],
p = i.useState(null),
v = (0, o.default)(p, 2),
h = v[0],
y = v[1],
m = (0, l.getValue)(t, 0),
g = (0, l.getValue)(t, 1);
return [function(e) {

        return f[e] ? f[e] : (0, l.getValue)(h, e)  ||  function(e, t, n, r) {

            var a = (0, l.getValue)(e, 0),
            o = (0, l.getValue)(e, 1);
            if (0   == =  t) return a;
            if (a  &&  o) {

                var i = function(e, t, n, r) {

                    var a = (0, u.getClosingViewDate)(e, n, r, 1);

                    function o(n) {

                        return n(e, t) ? "same" : n(a, t) ? "closing" : "far"
                    }
                switch (n) {

                    case "year":
                    return o((function(e, t) {

                        return (0, u.isSameDecade)(r, e, t)
                    }));
                case "quarter":
                case "month":
                return o((function(e, t) {

                    return (0, u.isSameYear)(r, e, t)
                }));
            default:
            return o((function(e, t) {

                return (0, u.isSameMonth)(r, e, t)
            }))
    }
}(a, o, n, r);
switch (i) {

    case "same":
    case "closing":
    return a;
    default:
    return (0, u.getClosingViewDate)(o, n, r, -1)
}
}
return a
}(t, e, n, a)  ||  m  ||  g  ||  a.getNow()
},
function(e, n) {

    if (e) {

        var r = (0, l.updateValues)(h, e, n);
        d((0, l.updateValues)(f, null, n)  ||  [null, null]);
        var a = (n + 1) % 2;
        (0, l.getValue)(t, a)  ||  (r = (0, l.updateValues)(r, e, a)),
        y(r)
    } else(m  ||  g)  &&  y(null)
}]
};
var o = r(n(33557)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
l = n(465792),
u = n(458880)
}
