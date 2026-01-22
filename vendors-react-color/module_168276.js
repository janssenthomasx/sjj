/**
 * Module: module_168276
 * Original ID: 168276
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertChildrenToData = function e(t) {

    return (0, u.default)(t).map((function(t) {

        if (!l.isValidElement(t)  ||  !t.type) return null;
        var n = t.key,
        r = t.props,
        a = r.children,
        u = r.value,
        c = (0, i.default)(r, ["children", "value"]),
        s = (0, o.default)({

            key: n,
            value: u
        }, c),
    f = e(a);
    return f.length  &&  (s.children = f), s
})).filter((function(e) {

return e
}))
},
t.fillAdditionalInfo = function(e, t, n, r, a) {

    var o = null,
    i = null;

    function u() {

        i  ||  (i = [], function e(r) {

            var a = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "0",
            u = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
            return r.map((function(r, c) {

                var f = "".concat(a, "-").concat(c),
                d = n.includes(r.value),
                p = e(r.children  ||  [], f, d),
                v = l.createElement(s.default, r, p.map((function(e) {

                    return e.node
                })));
            if (t   == =  r.value  &&  (o = v), d) {

                var h = {

                    pos: f,
                    node: v,
                    children: p
                };
            return u  ||  i.push(h), h
        }
    return null
})).filter((function(e) {

return e
}))
}(r), i.sort((function(e, t) {

var r = e.node.props.value,
a = t.node.props.value;
return n.indexOf(r) - n.indexOf(a)
})))
}
Object.defineProperty(e, "triggerNode", {

    get: function() {

        return (0, c.default)(!1, "`triggerNode` is deprecated. Please consider decoupling data with node."), u(), o
    }
}),
Object.defineProperty(e, "allCheckedNodes", {

    get: function() {

        return (0, c.default)(!1, "`allCheckedNodes` is deprecated. Please consider decoupling data with node."), u(), a ? i : i.map((function(e) {

            return e.node
        }))
}
})
},
t.fillLegacyProps = function(e) {

    if (!e) return e;
    var t = (0, o.default)({
    }, e);
"props" in t  ||  Object.defineProperty(t, "props", {

    get: function() {

        return (0, c.default)(!1, "New `rc-tree-select` not support return node instance as argument anymore. Please consider to remove `props` access."), t
    }
});
return t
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
u = r(n(502504)),
c = r(n(948284)),
s = r(n(775505))
}
