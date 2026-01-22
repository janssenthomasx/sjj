/**
 * Module: module_28327
 * Original ID: 28327
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = (0, i.useState)(),
    r = (0, o.default)(n, 2),
    a = r[0],
    d = r[1],
    p = (0, i.useState)(0),
    v = (0, o.default)(p, 2),
    h = v[0],
    y = v[1],
    m = (0, i.useState)(0),
    g = (0, o.default)(m, 2),
    b = g[0],
    w = g[1],
    k = (0, i.useState)(),
    C = (0, o.default)(k, 2),
    E = C[0],
    x = C[1],
    _ = (0, i.useRef)();
    var O = (0, i.useRef)();
    var P = (0, i.useRef)(null);
    P.current = {

        onTouchStart: function(e) {

            var t = e.touches[0],
            n = t.screenX,
            r = t.screenY;
            d({

                x: n,
                y: r
            }),
        window.clearInterval(_.current)
    },
onTouchMove: function(e) {

    if (a) {

        e.preventDefault();
        var n = e.touches[0],
        r = n.screenX,
        o = n.screenY;
        d({

            x: r,
            y: o
        });
    var i = r - a.x,
    l = o - a.y;
    t(i, l);
    var u = Date.now();
    y(u),
    w(u - h),
    x({

        x: i,
        y: l
    })
}
},
onTouchEnd: function() {

    if (a  &&  (d(null), x(null), E)) {

        var e = E.x / b,
        n = E.y / b,
        r = Math.abs(e),
        o = Math.abs(n);
        if (Math.max(r, o) < u) return;
        var i = e,
        l = n;
        _.current = window.setInterval((function() {

            Math.abs(i) < c  &&  Math.abs(l) < c ? window.clearInterval(_.current) : t((i  *=  f) * s, (l  *=  f) * s)
        }), s)
}
},
onWheel: function(e) {

    var n = e.deltaX,
    r = e.deltaY,
    a = 0,
    o = Math.abs(n),
    i = Math.abs(r);
    o   == =  i ? a = "x"   == =  O.current ? n : r : o > i ? (a = n, O.current = "x") : (a = r, O.current = "y"),
    t(-a, -a)  &&  e.preventDefault()
}
},
l.useEffect((function() {

    function t(e) {

        P.current.onTouchMove(e)
    }

function n(e) {

    P.current.onTouchEnd(e)
}
return document.addEventListener("touchmove", t, {

    passive: !1
}), document.addEventListener("touchend", n, {

passive: !1
}), e.current.addEventListener("touchstart", (function(e) {

P.current.onTouchStart(e)
}), {

passive: !1
}), e.current.addEventListener("wheel", (function(e) {

P.current.onWheel(e)
})),
function() {

    document.removeEventListener("touchmove", t), document.removeEventListener("touchend", n)
}
}), [])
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
l = i;
var u = .1,
c = .01,
s = 20,
f = Math.pow(.995, s)
}
