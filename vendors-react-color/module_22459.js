/**
 * Module: module_22459
 * Original ID: 22459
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
i = r(n(286551)),
l = r(n(111633));
t.default = function(e) {

    var t = e.stickyOffsets,
    n = e.columns,
    r = e.flattenColumns,
    a = e.onHeaderRow,
    u = o.useContext(l.default),
    c = u.prefixCls,
    s = u.getComponent,
    f = o.useMemo((function() {

        return function(e) {

            var t = [];
            ! function e(n, r) {

                var a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0;
                t[a] = t[a]  ||  [];
                var o = r;
                return n.filter(Boolean).map((function(n) {

                    var r = {

                        key: n.key,
                        className: n.className  ||  "",
                        children: n.title,
                        column: n,
                        colStart: o
                    },
                i = 1,
                l = n.children;
                return l  &&  l.length > 0  &&  (i = e(l, o, a + 1).reduce((function(e, t) {

                    return e + t
                }), 0), r.hasSubColumns = !0), "colSpan" in n  &&  (i = n.colSpan), "rowSpan" in n  &&  (r.rowSpan = n.rowSpan), r.colSpan = i, r.colEnd = r.colStart + i - 1, t[a].push(r), o  +=  i, i
        }))
}(e, 0);
for (var n = t.length, r = function(e) {

    t[e].forEach((function(t) {

        "rowSpan" in t  ||  t.hasSubColumns  ||  (t.rowSpan = n - e)
    }))
}, a = 0; a < n; a  +=  1) r(a);
return t
}(n)
}), [n]),
d = s(["header", "wrapper"], "thead"),
p = s(["header", "row"], "tr"),
v = s(["header", "cell"], "th");
return o.createElement(d, {

    className: "".concat(c, "-thead")
}, f.map((function(e, n) {

return o.createElement(i.default, {

    key: n,
    flattenColumns: r,
    cells: e,
    stickyOffsets: t,
    rowComponent: p,
    cellComponent: v,
    onHeaderRow: a,
    index: n
})
})))
}
}
