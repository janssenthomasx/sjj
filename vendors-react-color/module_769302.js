/**
 * Module: module_769302
 * Original ID: 769302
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
i = r(n(455825)),
l = r(n(324139)),
u = n(458880);
t.default = function(e) {

    if (o.useContext(l.default).hideHeader) return null;
    var t = e.prefixCls,
    n = e.generateConfig,
    r = e.locale,
    a = e.value,
    c = e.format,
    s = "".concat(t, "-header");
    return o.createElement(i.default, {

        prefixCls: s
    }, a ? (0, u.formatValue)(a, {

    locale: r,
    format: c,
    generateConfig: n
}) : " ")
}
}
