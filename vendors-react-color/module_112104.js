/**
 * Module: module_112104
 * Original ID: 112104
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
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
l = r(n(455825)),
u = r(n(324139)),
c = n(458880);
t.default = function(e) {

    var t = e.prefixCls,
    n = e.generateConfig,
    r = e.locale,
    a = e.viewDate,
    s = e.onNextYear,
    f = e.onPrevYear,
    d = e.onYearClick;
    if (i.useContext(u.default).hideHeader) return null;
    var p = "".concat(t, "-header");
    return i.createElement(l.default, (0, o.default)({
    }, e, {

    prefixCls: p,
    onSuperPrev: f,
    onSuperNext: s
}), i.createElement("button", {

type: "button",
onClick: d,
className: "".concat(t, "-year-btn")
}, (0, c.formatValue)(a, {

locale: r,
format: r.yearFormat,
generateConfig: n
})))
}
}
