/**
 * Module: module_94394
 * Original ID: 94394
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(103002)),
l = function(e, t) {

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
u = r(n(166861)),
c = r(n(48560)),
s = n(193484);
var f = ["component"],
d = ["className"],
p = ["className"],
v = function(e, t) {

    var n = l.useContext(s.OverflowContext);
    if (!n) {

        var r = e.component,
        a = void 0   == =  r ? "div" : r,
        v = (0, i.default)(e, f);
        return l.createElement(a, (0, o.default)({
        }, v, {

        ref: t
    }))
}
var h = n.className,
y = (0, i.default)(n, d),
m = e.className,
g = (0, i.default)(e, p);
return l.createElement(s.OverflowContext.Provider, {

    value: null
}, l.createElement(c.default, (0, o.default)({

ref: t,
className: (0, u.default)(h, m)
}, y, g)))
},
h = l.forwardRef(v);
h.displayName = "RawItem";
t.default = h
}
