/**
 * Module: module_286551
 * Original ID: 286551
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
l = r(n(726073)),
u = r(n(111633)),
c = n(411921),
s = n(474151);

function f(e) {

    var t,
    n = e.cells,
    r = e.stickyOffsets,
    a = e.flattenColumns,
    f = e.rowComponent,
    d = e.cellComponent,
    p = e.onHeaderRow,
    v = e.index,
    h = i.useContext(u.default),
    y = h.prefixCls,
    m = h.direction;
    p  &&  (t = p(n.map((function(e) {

        return e.column
    })), v));
var g = (0, s.getColumnsKey)(n.map((function(e) {

    return e.column
})));
return i.createElement(f, t, n.map((function(e, t) {

    var n, u = e.column,
    s = (0, c.getCellFixedInfo)(e.colStart, e.colEnd, a, r, m);
    return u  &&  u.onHeaderCell  &&  (n = e.column.onHeaderCell(u)), i.createElement(l.default, (0, o.default)({
    }, e, {

    ellipsis: u.ellipsis,
    align: u.align,
    component: d,
    prefixCls: y,
    key: g[t]
}, s, {

additionalProps: n,
rowType: "header"
}))
})))
}
f.displayName = "HeaderRow";
t.default = f
}
