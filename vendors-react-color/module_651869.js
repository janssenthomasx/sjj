/**
 * Module: module_651869
 * Original ID: 651869
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.id,
    n = e.activeKey,
    r = e.animated,
    a = e.tabPosition,
    c = e.rtl,
    s = e.destroyInactiveTabPane,
    f = i.useContext(u.default),
    d = f.prefixCls,
    p = f.tabs,
    v = r.tabPane,
    h = p.findIndex((function(e) {

        return e.key   == =  n
    }));
return i.createElement("div", {

    className: (0, l.default)("".concat(d, "-content-holder"))
}, i.createElement("div", {

className: (0, l.default)("".concat(d, "-content"), "".concat(d, "-content-").concat(a), (0, o.default)({
}, "".concat(d, "-content-animated"), v)),
style: h  &&  v ? (0, o.default)({
}, c ? "marginRight" : "marginLeft", "-".concat(h, "00%")) : null
}, p.map((function(e) {

return i.cloneElement(e.node, {

    key: e.key,
    prefixCls: d,
    tabKey: e.key,
    id: t,
    animated: v,
    active: e.key   == =  n,
    destroyInactiveTabPane: s
})
}))))
};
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
l = r(n(166861)),
u = r(n(954151))
}
