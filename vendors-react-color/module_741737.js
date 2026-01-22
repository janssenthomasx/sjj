/**
 * Module: module_741737
 * Original ID: 741737
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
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
l = r(n(166861));
t.default = function(e) {

    for (var t = e.prefixCls, n = e.level, r = e.isStart, a = e.isEnd, u = "".concat(t, "-indent-unit"), c = [], s = 0; s < n; s  +=  1) {

        var f;
        c.push(i.createElement("span", {

            key: s,
            className: (0, l.default)(u, (f = {
            }, (0, o.default)(f, "".concat(u, "-start"), r[s]), (0, o.default)(f, "".concat(u, "-end"), a[s]), f))
    }))
}
return i.createElement("span", {

    "aria-hidden": "true",
    className: "".concat(t, "-indent")
}, c)
}
}
