/**
 * Module: module_336847
 * Original ID: 336847
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.className,
    t = e.direction,
    r = e.index,
    a = e.marginDirection,
    s = e.children,
    u = e.split,
    d = e.wrap,
    f = l.useContext(c.SpaceContext),
    p = f.horizontalSize,
    m = f.verticalSize,
    h = f.latestIndex,
    b = {
    };
"vertical"   == =  t ? r < h  &&  (b = {

    marginBottom: p / (u ? 2 : 1)
}) : b = (0, i.default)((0, i.default)({
}, r < h  &&  (0, o.default)({
}, a, p / (u ? 2 : 1))), d  &&  {

paddingBottom: m
});
if (null  ==  s) return null;
return l.createElement(l.Fragment, null, l.createElement("div", {

    className: n,
    style: b
}, s), r < h  &&  u  &&  l.createElement("span", {

className: "".concat(n, "-split"),
style: b
}, u))
};
var o = r(t(446170)),
i = r(t(564919)),
l = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
c = t(505654)
}
