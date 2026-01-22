/**
 * Module: module_613200
 * Original ID: 613200
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.SELECTION_NONE = n.SELECTION_INVERT = n.SELECTION_ALL = void 0,
n.default = function(e, n) {

    var t = e  ||  {
    },
r = t.preserveSelectedRowKeys,
a = t.selectedRowKeys,
u = t.getCheckboxProps,
j = t.onChange,
S = t.onSelect,
N = t.onSelectAll,
I = t.onSelectInvert,
T = t.onSelectNone,
D = t.onSelectMultiple,
R = t.columnWidth,
z = t.type,
A = t.selections,
W = t.fixed,
L = t.renderCell,
F = t.hideSelectAll,
B = t.checkStrictly,
U = void 0   == =  B  ||  B,
H = n.prefixCls,
Y = n.data,
X = n.pageData,
q = n.getRecordByKey,
V = n.getRowKey,
K = n.expandType,
$ = n.childrenColumnName,
Z = n.locale,
G = n.expandIconColumnIndex,
J = n.getPopupContainer,
Q = f.useRef(new Map),
ee = (0, v.default)(a  ||  [], {

    value: a
}),
ne = (0, c.default)(ee, 2),
te = ne[0],
re = ne[1],
ae = (0, d.useMemo)((function() {

    return U ? {

        keyEntities: null
    } : (0, m.convertDataToEntities)(Y, {

    externalGetKey: V,
    childrenPropName: $
})
}), [Y, V, U, $]).keyEntities,
oe = (0, d.useMemo)((function() {

    return M(X, $)
}), [X, $]),
ie = (0, d.useMemo)((function() {

    var e = new Map;
    return oe.forEach((function(n, t) {

        var r = V(n, t),
        a = (u ? u(n) : null)  ||  {
        };
    e.set(r, a)
})), e
}), [oe, V, u]),
le = (0, d.useCallback)((function(e) {

    var n;
    return !!(null   == =  (n = ie.get(V(e)))  ||  void 0   == =  n ? void 0 : n.disabled)
}), [ie, V]),
ce = (0, d.useMemo)((function() {

    if (U) return [te  ||  [],
        []
    ];
var e = (0, h.conductCheck)(te, !0, ae, le);
return [e.checkedKeys  ||  [], e.halfCheckedKeys]
}), [te, U, ae, le]),
se = (0, c.default)(ce, 2),
ue = se[0],
de = se[1],
fe = (0, d.useMemo)((function() {

    var e = "radio"   == =  z ? ue.slice(0, 1) : ue;
    return new Set(e)
}), [ue, z]),
pe = (0, d.useMemo)((function() {

    return "radio"   == =  z ? new Set : new Set(de)
}), [de, z]),
me = (0, d.useState)(null),
he = (0, c.default)(me, 2),
be = he[0],
ge = he[1];
f.useEffect((function() {

    e  ||  re([])
}), [!!e]);
var ve = (0, d.useCallback)((function(e) {

    var n, t;
    if (r) {

        var a = new Map;
        n = e, t = e.map((function(e) {

            var n = q(e);
            return !n  &&  Q.current.has(e)  &&  (n = Q.current.get(e)), a.set(e, n), n
        })), Q.current = a
} else n = [], t = [], e.forEach((function(e) {

var r = q(e);
void 0  ! ==   r  &&  (n.push(e), t.push(r))
}));
re(n), j  &&  j(n, t)
}), [re, q, j, r]),
ye = (0, d.useCallback)((function(e, n, t, r) {

    if (S) {

        var a = t.map((function(e) {

            return q(e)
        }));
    S(q(e), n, a, r)
}
ve(t)
}), [S, q, ve]),
we = (0, d.useMemo)((function() {

    return !A  ||  F ? null : (!0   == =  A ? [E, C, P] : A).map((function(e) {

        return e   == =  E ? {

            key: "all",
            text: Z.selectionAll,
            onSelect: function() {

                ve(Y.map((function(e, n) {

                    return V(e, n)
                })))
        }
} : e   == =  C ? {

key: "invert",
text: Z.selectInvert,
onSelect: function() {

    var e = new Set(fe);
    X.forEach((function(n, t) {

        var r = V(n, t);
        e.has(r) ? e.delete(r) : e.add(r)
    }));
var n = Array.from(e);
ve(n), I  &&  ((0, O.default)(!1, "Table", "`onSelectInvert` will be removed in future. Please use `onChange` instead."), I(n))
}
} : e   == =  P ? {

key: "none",
text: Z.selectNone,
onSelect: function() {

    ve([]), T  &&  T()
}
} : e
}))
}), [A, fe, X, V, I, ve]);
return [(0, d.useCallback)((function(n) {

        if (!e) return n;
        var t, r, a = new Set(fe),
        c = oe.map(V).filter((function(e) {

            return !ie.get(e).disabled
        })),
    u = c.every((function(e) {

        return a.has(e)
    })),
d = c.some((function(e) {

    return a.has(e)
}));
if ("radio"  ! ==   z) {

    var m;
    if (we) {

        var v = f.createElement(x.default, {

            getPopupContainer: J
        }, we.map((function(e, n) {

        var t = e.key,
        r = e.text,
        a = e.onSelect;
        return f.createElement(x.default.Item, {

            key: t  ||  n,
            onClick: function() {

                a  &&  a(c)
            }
    }, r)
})));
m = f.createElement("div", {

    className: "".concat(H, "-selection-extra")
}, f.createElement(w.default, {

overlay: v,
getPopupContainer: J
}, f.createElement("span", null, f.createElement(p.default, null))))
}
var E = oe.every((function(e, n) {

    var t = V(e, n);
    return (ie.get(t)  ||  {
    }).disabled
}));
t = !F  &&  f.createElement("div", {

    className: "".concat(H, "-selection")
}, f.createElement(y.default, {

checked: !E  &&  !!oe.length  &&  u,
indeterminate: !u  &&  d,
onChange: function() {

    var e = [];
    u ? c.forEach((function(n) {

        a.delete(n), e.push(n)
    })) : c.forEach((function(n) {

    a.has(n)  ||  (a.add(n), e.push(n))
}));
var n = Array.from(a);
ve(n), N  &&  N(!u, n.map((function(e) {

    return q(e)
})), e.map((function(e) {

return q(e)
})))
},
disabled: 0   == =  oe.length  ||  E,
skipGroup: !0
}), m)
}
r = "radio"   == =  z ? function(e, n, t) {

    var r = V(n, t),
    o = a.has(r);
    return {

        node: f.createElement(k.default, (0, l.default)({
        }, ie.get(r), {

        checked: o,
        onClick: function(e) {

            return e.stopPropagation()
        },
    onChange: function(e) {

        a.has(r)  ||  ye(r, !0, [r], e.nativeEvent)
    }
})),
checked: o
}
} : function(e, n, t) {

var r, o, i = V(n, t),
u = a.has(i),
d = pe.has(i),
p = ie.get(i);
return "nest"   == =  K ? (o = d, (0, O.default)(!("boolean"  ==  typeof(null  ==  p ? void 0 : p.indeterminate)), "Table", "set `indeterminate` using `rowSelection.getCheckboxProps` is not allowed with tree structured dataSource.")) : o = null  ! ==   (r = null  ==  p ? void 0 : p.indeterminate)  &&  void 0  ! ==   r ? r : d, {

    node: f.createElement(y.default, (0, l.default)({
    }, p, {

    indeterminate: o,
    checked: u,
    skipGroup: !0,
    onClick: function(e) {

        return e.stopPropagation()
    },
onChange: function(e) {

    var n = e.nativeEvent,
    t = n.shiftKey,
    r = -1,
    o = -1;
    if (t  &&  U) {

        var l = new Set([be, i]);
        c.some((function(e, n) {

            if (l.has(e)) {

                if (-1  ! ==   r) return o = n, !0;
                r = n
            }
        return !1
    }))
}
if (-1  ! ==   o  &&  r  ! ==   o  &&  U) {

    var d = c.slice(r, o + 1),
    f = [];
    u ? d.forEach((function(e) {

        a.has(e)  &&  (f.push(e), a.delete(e))
    })) : d.forEach((function(e) {

    a.has(e)  ||  (f.push(e), a.add(e))
}));
var p = Array.from(a);
ve(p), D  &&  D(!u, p.map((function(e) {

    return q(e)
})), f.map((function(e) {

return q(e)
})))
} else {

var m = ue;
if (U) {

    var g = u ? (0, b.arrDel)(m, i) : (0, b.arrAdd)(m, i);
    ye(i, !u, g, n)
} else {

var v = (0, h.conductCheck)([].concat((0, s.default)(m), [i]), !0, ae, le),
y = v.checkedKeys,
w = v.halfCheckedKeys,
x = y;
if (u) {

    var k = new Set(y);
    k.delete(i), x = (0, h.conductCheck)(Array.from(k), {

        checked: !1,
        halfCheckedKeys: w
    }, ae, le).checkedKeys
}
ye(i, !u, x, n)
}
}
ge(i)
}
})),
checked: u
}
};
var C = (0, i.default)({

    width: R,
    className: "".concat(H, "-selection-column"),
    title: e.columnTitle  ||  t,
    render: function(e, n, t) {

        var a = r(e, n, t),
        o = a.node,
        i = a.checked;
        return L ? L(i, n, t, o) : o
    }
}, g.INTERNAL_COL_DEFINE, {

className: "".concat(H, "-selection-col")
});
if ("row"   == =  K  &&  n.length  &&  !G) {

    var P = (0, o.default)(n),
    M = P[0],
    j = P.slice(1),
    S = W  ||  _(j[0]);
    return S  &&  (M.fixed = S), [M, (0, l.default)((0, l.default)({
        }, C), {

        fixed: S
    })].concat((0, s.default)(j))
}
return [(0, l.default)((0, l.default)({
    }, C), {

    fixed: W  ||  _(n[0])
})].concat((0, s.default)(n))
}), [V, oe, e, ue, fe, pe, R, we, K, be, ie, D, ye, le]),
fe]
};
var o = r(t(534956)),
i = r(t(446170)),
l = r(t(564919)),
c = r(t(33557)),
s = r(t(34197)),
u = r(t(336441)),
d = function(e, n) {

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
f = d,
p = r(t(847783)),
m = t(984649),
h = t(596081),
b = t(10619),
g = t(694820),
v = r(t(915795)),
y = r(t(338117)),
w = r(t(695305)),
x = r(t(697159)),
k = r(t(167227)),
O = r(t(420020));
var E = n.SELECTION_ALL = "SELECT_ALL",
C = n.SELECTION_INVERT = "SELECT_INVERT",
P = n.SELECTION_NONE = "SELECT_NONE";

function _(e) {

    return e  &&  e.fixed
}

function M(e, n) {

    var t = [];
    return (e  ||  []).forEach((function(e) {

        t.push(e), e  &&  "object"   == =  (0, u.default)(e)  &&  n in e  &&  (t = [].concat((0, s.default)(t), (0, s.default)(M(e[n], n))))
    })),
t
}
}
