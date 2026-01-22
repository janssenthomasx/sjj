/**
 * Module: module_151518
 * Original ID: 151518
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = function(e, t) {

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
i = r(n(726073)),
l = r(n(111633));
t.default = function(e) {

    var t = e.prefixCls,
    n = e.children,
    r = e.component,
    a = e.cellComponent,
    u = e.fixHeader,
    c = e.fixColumn,
    s = e.horizonScroll,
    f = e.className,
    d = e.expanded,
    p = e.componentWidth,
    v = e.colSpan,
    h = o.useContext(l.default).scrollbarSize;
    return o.useMemo((function() {

        var e = n;
        return c  &&  (e = o.createElement("div", {

            style: {

                width: p - (u ? h : 0),
                position: "sticky",
                left: 0,
                overflow: "hidden"
            },
        className: "".concat(t, "-expanded-row-fixed")
    }, e)), o.createElement(r, {

    className: f,
    style: {

        display: d ? null : "none"
    }
}, o.createElement(i.default, {

component: a,
prefixCls: t,
colSpan: v
}, e))
}), [n, r, u, s, f, d, p, v, h])
}
}
