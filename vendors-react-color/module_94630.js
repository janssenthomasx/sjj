/**
 * Module: module_94630
 * Original ID: 94630
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r, a, d, p, v) {

    var h = u.useRef(),
    y = u.useState(null),
    m = (0, l.default)(y, 2),
    g = m[0],
    b = m[1];
    return (0, s.default)((function() {

        if (g  &&  g.times < f) {

            if (!e.current) return void b((function(e) {

                return (0, i.default)({
                }, e)
        }));
    d();
    var o = g.targetAlign,
    l = g.originAlign,
    u = g.index,
    c = g.offset,
    s = e.current.clientHeight,
    v = !1,
    h = o,
    y = null;
    if (s) {

        for (var m = o  ||  l, w = 0, k = 0, C = 0, E = Math.min(t.length - 1, u), x = 0; x  <=  E; x  +=  1) {

            var _ = a(t[x]);
            k = w;
            var O = n.get(_);
            w = C = k + (void 0   == =  O ? r : O)
        }
    for (var P = "top"   == =  m ? c : s - c, M = E; M  >=  0; M  -=  1) {

        var S = a(t[M]),
        N = n.get(S);
        if (void 0   == =  N) {

            v = !0;
            break
        }
    if ((P  -=  N)  <=  0) break
}
switch (m) {

    case "top":
    y = k - c;
    break;
    case "bottom":
    y = C - s + c;
    break;
    default:
    var D = e.current.scrollTop;
    k < D ? h = "top" : C > D + s  &&  (h = "bottom")
}
null  ! ==   y  &&  p(y), y  ! ==   g.lastTop  &&  (v = !0)
}
v  &&  b((0, i.default)((0, i.default)({
}, g), {
}, {

times: g.times + 1,
targetAlign: h,
lastTop: y
}))
} else 0
}), [g, e.current]),
function(e) {

    if (null  !=  e) {

        if (c.default.cancel(h.current), "number"  ==  typeof e) p(e);
        else if (e  &&  "object"   == =  (0, o.default)(e)) {

            var n,
            r = e.align;
            n = "index" in e ? e.index : t.findIndex((function(t) {

                return a(t)   == =  e.key
            }));
        var i = e.offset;
        b({

            times: 0,
            index: n,
            offset: void 0   == =  i ? 0 : i,
            originAlign: r
        })
}
} else v()
}
};
var o = r(n(336441)),
i = r(n(1244)),
l = r(n(33557)),
u = function(e, t) {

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
c = r(n(967297)),
s = r(n(851395));
n(980296);
var f = 10
}
