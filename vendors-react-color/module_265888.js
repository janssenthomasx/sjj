/**
 * Module: module_265888
 * Original ID: 265888
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r = l.useState(0),
    a = (0, o.default)(r, 2),
    s = a[0],
    f = a[1],
    d = (0, i.useRef)(new Map),
    p = (0, i.useRef)(new u.default),
    v = (0, i.useRef)(0);

    function h() {

        v.current  +=  1
    }

function y() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    h();
    var t = function() {

        var e = !1;
        d.current.forEach((function(t, n) {

            if (t  &&  t.offsetParent) {

                var r = t.offsetHeight,
                a = getComputedStyle(t),
                o = a.marginTop,
                i = a.marginBottom,
                l = r + c(o) + c(i);
                p.current.get(n)  ! ==   l  &&  (p.current.set(n, l), e = !0)
            }
    })),
e  &&  f((function(e) {

    return e + 1
}))
};
if (e) t();
else {

    v.current  +=  1;
    var n = v.current;
    Promise.resolve().then((function() {

        n   == =  v.current  &&  t()
    }))
}
}
return (0, i.useEffect)((function() {

    return h
}), []),
[function(r, a) {

        var o = e(r),
        i = d.current.get(o);
        a ? (d.current.set(o, a), y()) : d.current.delete(o);
        !i  !=  !a  &&  (a ? null  ==  t  ||  t(r) : null  ==  n  ||  n(r))
    },
y,
p.current,
s]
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
l = i,
u = r(n(440106));

function c(e) {

    var t = parseFloat(e);
    return isNaN(t) ? 0 : t
}
}
