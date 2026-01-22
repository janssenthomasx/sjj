/**
 * Module: module_303020
 * Original ID: 303020
 * Dependencies: List
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.ListContext = n.ListConsumer = void 0;
var o = r(t(34197)),
i = r(t(564919)),
l = r(t(446170)),
c = r(t(33557)),
s = r(t(336441)),
u = function(e, n) {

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
d = r(t(166861)),
f = r(t(9804)),
p = r(t(566295)),
m = t(151191),
h = t(367524),
b = r(t(241596)),
g = t(966100),
v = r(t(694493));
var y = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
w = n.ListContext = u.createContext({
});
n.ListConsumer = w.Consumer;

function x(e) {

    var n,
    t = e.pagination,
    r = void 0  ! ==   t  &&  t,
    a = e.prefixCls,
    v = e.bordered,
    x = void 0  ! ==   v  &&  v,
    k = e.split,
    O = void 0   == =  k  ||  k,
    E = e.className,
    C = e.children,
    P = e.itemLayout,
    _ = e.loadMore,
    M = e.grid,
    j = e.dataSource,
    S = void 0   == =  j ? [] : j,
    N = e.size,
    I = e.header,
    T = e.footer,
    D = e.loading,
    R = void 0  ! ==   D  &&  D,
    z = e.rowKey,
    A = e.renderItem,
    W = e.locale,
    L = y(e, ["pagination", "prefixCls", "bordered", "split", "className", "children", "itemLayout", "loadMore", "grid", "dataSource", "size", "header", "footer", "loading", "rowKey", "renderItem", "locale"]),
    F = r  &&  "object"   == =  (0, s.default)(r) ? r : {
    },
B = u.useState(F.defaultCurrent  ||  1),
U = (0, c.default)(B, 2),
H = U[0],
Y = U[1],
X = u.useState(F.defaultPageSize  ||  10),
q = (0, c.default)(X, 2),
V = q[0],
K = q[1],
$ = u.useContext(h.ConfigContext),
Z = $.getPrefixCls,
G = $.renderEmpty,
J = $.direction,
Q = {
},
ee = function(e) {

    return function(n, t) {

        Y(n),
        K(t),
        r  &&  r[e]  &&  r[e](n, t)
    }
},
ne = ee("onChange"),
te = ee("onShowSizeChange"),
re = Z("list", a),
ae = R;
"boolean"  ==  typeof ae  &&  (ae = {

    spinning: ae
});
var oe = ae  &&  ae.spinning,
ie = "";
switch (N) {

    case "large":
    ie = "lg";
    break;
    case "small":
    ie = "sm"
}
var le = (0, d.default)(re, (n = {
}, (0, l.default)(n, "".concat(re, "-vertical"), "vertical"   == =  P), (0, l.default)(n, "".concat(re, "-").concat(ie), ie), (0, l.default)(n, "".concat(re, "-split"), O), (0, l.default)(n, "".concat(re, "-bordered"), x), (0, l.default)(n, "".concat(re, "-loading"), oe), (0, l.default)(n, "".concat(re, "-grid"), M), (0, l.default)(n, "".concat(re, "-something-after-last-item"), !!(_  ||  r  ||  T)), (0, l.default)(n, "".concat(re, "-rtl"), "rtl"   == =  J), n), E),
ce = (0, i.default)((0, i.default)((0, i.default)({
}, {

current: 1,
total: 0
}), {

total: S.length,
current: H,
pageSize: V
}), r  ||  {
}),
se = Math.ceil(ce.total / ce.pageSize);
ce.current > se  &&  (ce.current = se);
var ue = r ? u.createElement("div", {

    className: "".concat(re, "-pagination")
}, u.createElement(b.default, (0, i.default)({
}, ce, {

onChange: ne,
onShowSizeChange: te
}))) : null,
de = (0, o.default)(S);
r  &&  S.length > (ce.current - 1) * ce.pageSize  &&  (de = (0, o.default)(S).splice((ce.current - 1) * ce.pageSize, ce.pageSize));
var fe = (0, p.default)(),
pe = u.useMemo((function() {

    for (var e = 0; e < m.responsiveArray.length; e  +=  1) {

        var n = m.responsiveArray[e];
        if (fe[n]) return n
    }
}), [fe]),
me = u.useMemo((function() {

    if (M) {

        var e = pe  &&  M[pe] ? M[pe] : M.column;
        return e ? {

            width: "".concat(100 / e, "%"),
            maxWidth: "".concat(100 / e, "%")
        } : void 0
}
}), [null  ==  M ? void 0 : M.column, pe]),
he = oe  &&  u.createElement("div", {

    style: {

        minHeight: 53
    }
});
if (de.length > 0) {

    var be = de.map((function(e, n) {

        return function(e, n) {

            return A ? ((t = "function"  ==  typeof z ? z(e) : "string"  ==  typeof z ? e[z] : e.key)  ||  (t = "list-item-".concat(n)), Q[n] = t, A(e, n)) : null;
            var t
        }(e, n)
})),
ge = u.Children.map(be, (function(e, n) {

    return u.createElement("div", {

        key: Q[n],
        style: me
    }, e)
}));
he = M ? u.createElement(g.Row, {

    gutter: M.gutter
}, ge) : u.createElement("ul", {

className: "".concat(re, "-items")
}, be)
} else C  ||  oe  ||  (he = function(e, n) {

return u.createElement("div", {

    className: "".concat(e, "-empty-text")
}, W  &&  W.emptyText  ||  n("List"))
}(re, G));
var ve = ce.position  ||  "bottom";
return u.createElement(w.Provider, {

    value: {

        grid: M,
        itemLayout: P
    }
}, u.createElement("div", (0, i.default)({

className: le
}, L), ("top"   == =  ve  ||  "both"   == =  ve)  &&  ue, I  &&  u.createElement("div", {

className: "".concat(re, "-header")
}, I), u.createElement(f.default, ae, he, C), T  &&  u.createElement("div", {

className: "".concat(re, "-footer")
}, T), _  ||  ("bottom"   == =  ve  ||  "both"   == =  ve)  &&  ue))
}
x.Item = v.default;
n.default = x
}
