/**
 * Module: module_892950
 * Original ID: 892950
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertChildrenToData = function e(t) {

    var n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return (0, u.default)(t).map((function(t, r) {

        if (!l.isValidElement(t)  ||  !t.type) return null;
        var a = t.type.isSelectOptGroup,
        u = t.key,
        c = t.props,
        s = c.children,
        f = (0, i.default)(c, ["children"]);
        return n  ||  !a ? function(e) {

            var t = e.key,
            n = e.props,
            r = n.children,
            a = n.value,
            l = (0, i.default)(n, ["children", "value"]);
            return (0, o.default)({

                key: t,
                value: void 0  ! ==   a ? a : t,
                children: r
            }, l)
    }(t) : (0, o.default)((0, o.default)({

    key: "__RC_SELECT_GRP__".concat(null   == =  u ? r : u, "__"),
    label: u
}, f), {
}, {

options: e(s)
})
})).filter((function(e) {

return e
}))
};
var o = r(n(1244)),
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
u = r(n(502504))
}
