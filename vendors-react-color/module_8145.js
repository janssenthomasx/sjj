/**
 * Module: module_8145
 * Original ID: 8145
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r = n.getLabelProp,
    a = n.simpleMode,
    o = l.useRef({
    });
e ? (o.current.formatTreeData = o.current.treeData   == =  e ? o.current.formatTreeData : c(a ? function(e, t) {

    var n = t.id,
    r = t.pId,
    a = t.rootPId,
    o = {
    },
l = [],
u = e.map((function(e) {

    var t = (0, i.default)({
    }, e),
r = t[n];
return o[r] = t, t.key = t.key  ||  r, t
}));
return u.forEach((function(e) {

    var t = e[r],
    n = o[t];
    n  &&  (n.children = n.children  ||  [], n.children.push(e)), (t   == =  a  ||  !n  &&  null   == =  a)  &&  l.push(e)
})), l
}(e, (0, i.default)({

id: "id",
pId: "pId",
rootPId: null
}, !0  ! ==   a ? a : {
})) : e, r), o.current.treeData = e) : o.current.formatTreeData = o.current.children   == =  t ? o.current.formatTreeData : c((0, u.convertChildrenToData)(t), r);
return o.current.formatTreeData
};
var o = r(n(103002)),
i = r(n(1244)),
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
u = (r(n(948284)), n(168276));

function c(e, t) {

    new Set;
    return function e(n) {

        return (n  ||  []).map((function(n) {

            var r = n.key,
            a = n.value,
            l = n.children,
            u = (0, o.default)(n, ["key", "value", "children"]),
            c = "value" in n ? a : r,
            s = (0, i.default)((0, i.default)({
            }, u), {
        }, {

        key: null  !=  r ? r : c,
        value: c,
        title: t(n)
    });
return "children" in n  &&  (s.children = e(l)), s
}))
}(e)
}
}
