/**
 * Module: module_614450
 * Original ID: 614450
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(336441)),
l = r(n(448206)),
u = n(703701),
c = function(e, t) {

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
s = n(55219),
f = n(21739),
d = r(n(749943));

function p(e, t) {

    var n = e.children,
    r = e.disabled,
    a = c.useRef(null),
    p = c.useRef(null),
    v = c.useContext(s.CollectionContext),
    h = "function"  ==  typeof n,
    y = h ? n(a) : n,
    m = c.useRef({

        width: -1,
        height: -1,
        offsetWidth: -1,
        offsetHeight: -1
    }),
g = !h  &&  c.isValidElement(y)  &&  (0, u.supportRef)(y),
b = g ? (0, u.getNodeRef)(y) : null,
w = (0, u.useComposeRef)(b, a),
k = function() {

    var e;
    return (0, l.default)(a.current)  ||  (a.current  &&  "object"   == =  (0, i.default)(a.current) ? (0, l.default)(null   == =  (e = a.current)  ||  void 0   == =  e ? void 0 : e.nativeElement) : null)  ||  (0, l.default)(p.current)
};
c.useImperativeHandle(t, (function() {

    return k()
}));
var C = c.useRef(e);
C.current = e;
var E = c.useCallback((function(e) {

    var t = C.current,
    n = t.onResize,
    r = t.data,
    a = e.getBoundingClientRect(),
    i = a.width,
    l = a.height,
    u = e.offsetWidth,
    c = e.offsetHeight,
    s = Math.floor(i),
    f = Math.floor(l);
    if (m.current.width  ! ==   s  ||  m.current.height  ! ==   f  ||  m.current.offsetWidth  ! ==   u  ||  m.current.offsetHeight  ! ==   c) {

        var d = {

            width: s,
            height: f,
            offsetWidth: u,
            offsetHeight: c
        };
    m.current = d;
    var p = u   == =  Math.round(i) ? i : u,
    h = c   == =  Math.round(l) ? l : c,
    y = (0, o.default)((0, o.default)({
    }, d), {
}, {

offsetWidth: p,
offsetHeight: h
});
null  ==  v  ||  v(y, e, r), n  &&  Promise.resolve().then((function() {

    n(y, e)
}))
}
}), []);
return c.useEffect((function() {

    var e = k();
    return e  &&  !r  &&  (0, f.observe)(e, E),
    function() {

        return (0, f.unobserve)(e, E)
    }
}), [a.current, r]),
c.createElement(d.default, {

    ref: p
}, g ? c.cloneElement(y, {

ref: w
}) : y)
}
var v = c.forwardRef(p);
t.default = v
}
