/**
 * Module: module_965113
 * Original ID: 965113
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0,
n.getFilterData = function(e, n) {

    return n.reduce((function(e, n) {

        var t = n.column,
        r = t.onFilter,
        a = t.filters,
        o = n.filteredKeys;
        return r  &&  o  &&  o.length ? e.filter((function(e) {

            return o.some((function(n) {

                var t = p(a),
                o = t.findIndex((function(e) {

                    return String(e)   == =  String(n)
                })),
            i = -1  ! ==   o ? t[o] : n;
            return r(i, e)
        }))
})) : e
}), e)
};
var o = r(t(33557)),
i = r(t(564919)),
l = r(t(34197)),
c = function(e, n) {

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
s = t(893434),
u = r(t(874922));

function d(e, n, t) {

    var r = [];
    return (e  ||  []).forEach((function(e, a) {

        var o, i = (0, s.getColumnPos)(a, t);
        if ("children" in e) r = [].concat((0, l.default)(r), (0, l.default)(d(e.children, n, i)));
        else if (e.filters  ||  "filterDropdown" in e  ||  "onFilter" in e)
        if ("filteredValue" in e) {

            var c = e.filteredValue;
            "filterDropdown" in e  ||  (c = null  ! ==   (o = null  ==  c ? void 0 : c.map(String))  &&  void 0  ! ==   o ? o : c), r.push({

                column: e,
                key: (0, s.getColumnKey)(e, i),
                filteredKeys: c,
                forceFiltered: e.filtered
            })
    } else r.push({

    column: e,
    key: (0, s.getColumnKey)(e, i),
    filteredKeys: n  &&  e.defaultFilteredValue ? e.defaultFilteredValue : void 0,
    forceFiltered: e.filtered
})
})),
r
}

function f(e, n, t, r, a, o, l, d) {

    return t.map((function(t, p) {

        var m = (0, s.getColumnPos)(p, d),
        h = t.filterMultiple,
        b = void 0   == =  h  ||  h,
        g = t;
        if (g.filters  ||  g.filterDropdown) {

            var v = (0, s.getColumnKey)(g, m),
            y = r.find((function(e) {

                var n = e.key;
                return v   == =  n
            }));
        g = (0, i.default)((0, i.default)({
        }, g), {

        title: function(r) {

            return c.createElement(u.default, {

                prefixCls: "".concat(e, "-filter"),
                dropdownPrefixCls: n,
                column: g,
                columnKey: v,
                filterState: y,
                filterMultiple: b,
                triggerFilter: a,
                locale: l,
                getPopupContainer: o
            }, (0, s.renderColumnTitle)(t.title, r))
    }
})
}
return "children" in g  &&  (g = (0, i.default)((0, i.default)({
}, g), {

children: f(e, n, g.children, r, a, o, l, m)
})), g
}))
}

function p(e) {

    var n = [];
    return (e  ||  []).forEach((function(e) {

        var t = e.value,
        r = e.children;
        n.push(t), r  &&  (n = [].concat((0, l.default)(n), (0, l.default)(p(r))))
    })),
n
}

function m(e) {

    var n = {
    };
return e.forEach((function(e) {

    var t = e.key,
    r = e.filteredKeys,
    a = e.column,
    o = a.filters;
    if (a.filterDropdown) n[t] = r  ||  null;
    else if (Array.isArray(r)) {

        var i = p(o);
        n[t] = i.filter((function(e) {

            return r.includes(String(e))
        }))
} else n[t] = null
})),
n
}
n.default = function(e) {

    var n = e.prefixCls,
    t = e.dropdownPrefixCls,
    r = e.mergedColumns,
    a = e.onFilterChange,
    i = e.getPopupContainer,
    l = e.locale,
    s = c.useState(d(r, !0)),
    u = (0, o.default)(s, 2),
    p = u[0],
    h = u[1],
    b = c.useMemo((function() {

        var e = d(r, !1);
        return e.every((function(e) {

            return void 0   == =  e.filteredKeys
        })) ? p : e
}), [r, p]),
g = c.useCallback((function() {

    return m(b)
}), [b]),
v = function(e) {

    var n = b.filter((function(n) {

        return n.key  ! ==   e.key
    }));
n.push(e),
h(n),
a(m(n), n)
};
return [function(e) {

        return f(n, t, e, b, v, i, l)
    },
b,
g]
}
}
