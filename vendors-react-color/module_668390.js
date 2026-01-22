/**
 * Module: module_668390
 * Original ID: 668390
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
u = n(538243),
c = r(n(324139));
t.default = function(e) {

    var t = e.prefixCls,
    n = e.generateConfig,
    r = e.viewDate,
    a = e.onPrevDecades,
    s = e.onNextDecades;
    if (i.useContext(c.default).hideHeader) return null;
    var f = "".concat(t, "-header"),
    d = n.getYear(r),
    p = Math.floor(d / u.DECADE_DISTANCE_COUNT) * u.DECADE_DISTANCE_COUNT,
    v = p + u.DECADE_DISTANCE_COUNT - 1;
    return i.createElement(l.default, (0, o.default)({
    }, e, {

    prefixCls: f,
    onSuperPrev: a,
    onSuperNext: s
}), p, "-", v)
}
}
