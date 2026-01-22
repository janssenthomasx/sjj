/**
 * Module: module_966387
 * Original ID: 966387
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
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
c = r(n(755039)),
s = n(458880);
t.default = function(e) {

    var t = e.prefixCls,
    n = e.generateConfig,
    r = e.locale,
    a = e.value,
    f = "".concat(t, "-cell"),
    d = "".concat(t, "-week-panel-row");
    return l.createElement(c.default, (0, o.default)({
    }, e, {

    panelName: "week",
    prefixColumn: function(e) {

        return l.createElement("td", {

            key: "week",
            className: (0, u.default)(f, "".concat(f, "-week"))
        }, n.locale.getWeek(r.locale, e))
},
rowClassName: function(e) {

    return (0, u.default)(d, (0, i.default)({
    }, "".concat(d, "-selected"), (0, s.isSameWeek)(n, r.locale, a, e)))
},
keyboardConfig: {

    onLeftRight: null
}
}))
}
}
