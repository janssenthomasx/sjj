/**
 * Module: module_857497
 * Original ID: 857497
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertChildrenToColumns = d,
t.default = void 0;
var o = r(n(446170)),
i = r(n(34197)),
l = r(n(1244)),
u = r(n(103002)),
c = function(e, t) {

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
s = (r(n(948284)), r(n(502504))),
f = n(460635);

function d(e) {

    return (0, s.default)(e).filter((function(e) {

        return c.isValidElement(e)
    })).map((function(e) {

    var t = e.key,
    n = e.props,
    r = n.children,
    a = (0, u.default)(n, ["children"]),
    o = (0, l.default)({

        key: t
    }, a);
return r  &&  (o.children = d(r)), o
}))
}

function p(e) {

    return e.reduce((function(e, t) {

        var n = t.fixed,
        r = !0   == =  n ? "left" : n,
        a = t.children;
        return a  &&  a.length > 0 ? [].concat((0, i.default)(e), (0, i.default)(p(a).map((function(e) {

            return (0, l.default)({

                fixed: r
            }, e)
    })))) : [].concat((0, i.default)(e), [(0, l.default)((0, l.default)({
    }, t), {
}, {

fixed: r
})])
}), [])
}
t.default = function(e, t) {

    var n = e.prefixCls,
    r = e.columns,
    a = e.children,
    i = e.expandable,
    s = e.expandedKeys,
    v = e.getRowKey,
    h = e.onTriggerExpand,
    y = e.expandIcon,
    m = e.rowExpandable,
    g = e.expandIconColumnIndex,
    b = e.direction,
    w = e.expandRowByClick,
    k = e.columnWidth,
    C = c.useMemo((function() {

        return r  ||  d(a)
    }), [r, a]),
E = c.useMemo((function() {

    if (i) {

        var e, t = g  ||  0,
        r = C[t],
        a = (e = {
        }, (0, o.default)(e, f.INTERNAL_COL_DEFINE, {

        className: "".concat(n, "-expand-icon-col")
    }), (0, o.default)(e, "title", ""), (0, o.default)(e, "fixed", r ? r.fixed : null), (0, o.default)(e, "className", "".concat(n, "-row-expand-icon-cell")), (0, o.default)(e, "width", k), (0, o.default)(e, "render", (function(e, t, r) {

    var a = v(t, r),
    o = s.has(a),
    i = !m  ||  m(t),
    l = y({

        prefixCls: n,
        expanded: o,
        expandable: i,
        record: t,
        onExpand: h
    });
return w ? c.createElement("span", {

    onClick: function(e) {

        return e.stopPropagation()
    }
}, l) : l
})), e),
l = C.slice();
return t  >=  0  &&  l.splice(t, 0, a), l
}
return C
}), [i, C, v, s, y, b]),
x = c.useMemo((function() {

    var e = E;
    return t  &&  (e = t(e)), e.length  ||  (e = [{

            render: function() {

                return null
            }
    }]), e
}), [t, E, b]),
_ = c.useMemo((function() {

    return "rtl"   == =  b ? function(e) {

        return e.map((function(e) {

            var t = e.fixed,
            n = (0, u.default)(e, ["fixed"]),
            r = t;
            return "left"   == =  t ? r = "right" : "right"   == =  t  &&  (r = "left"), (0, l.default)({

                fixed: r
            }, n)
    }))
}(p(x)) : p(x)
}), [x, b]);
return [x,
    _]
}
}
