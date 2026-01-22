/**
 * Module: module_588441
 * Original ID: 588441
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
i = r(n(714109)),
l = r(n(111633)),
u = r(n(151518)),
c = r(n(26419)),
s = n(474151),
f = r(n(225607)),
d = r(n(721529));

function p(e) {

    var t = e.data,
    n = e.getRowKey,
    r = e.measureColumnWidth,
    a = e.expandedKeys,
    p = e.onRow,
    v = e.rowExpandable,
    h = e.emptyNode,
    y = e.childrenColumnName,
    m = o.useContext(f.default).onColumnResize,
    g = o.useContext(l.default),
    b = g.prefixCls,
    w = g.getComponent,
    k = o.useContext(c.default),
    C = k.fixHeader,
    E = k.horizonScroll,
    x = k.flattenColumns,
    _ = k.componentWidth;
    return o.useMemo((function() {

        var e, l = w(["body", "wrapper"], "tbody"),
        c = w(["body", "row"], "tr"),
        f = w(["body", "cell"], "td");
        e = t.length ? t.map((function(e, t) {

            var r = n(e, t);
            return o.createElement(i.default, {

                key: r,
                rowKey: r,
                record: e,
                recordKey: r,
                index: t,
                rowComponent: c,
                cellComponent: f,
                expandedKeys: a,
                onRow: p,
                getRowKey: n,
                rowExpandable: v,
                childrenColumnName: y
            })
    })) : o.createElement(u.default, {

    expanded: !0,
    className: "".concat(b, "-placeholder"),
    prefixCls: b,
    fixHeader: C,
    fixColumn: E,
    horizonScroll: E,
    component: c,
    componentWidth: _,
    cellComponent: f,
    colSpan: x.length
}, h);
var g = (0, s.getColumnsKey)(x);
return o.createElement(l, {

    className: "".concat(b, "-tbody")
}, r  &&  o.createElement("tr", {

"aria-hidden": "true",
className: "".concat(b, "-measure-row"),
style: {

    height: 0,
    fontSize: 0
}
}, g.map((function(e) {

return o.createElement(d.default, {

    key: e,
    columnKey: e,
    onColumnResize: m
})
}))), e)
}), [t, b, p, r, a, n, w, _, h, x])
}
var v = o.memo(p);
v.displayName = "Body";
t.default = v
}
