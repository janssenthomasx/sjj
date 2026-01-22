/**
 * Module: module_732992
 * Original ID: 732992
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(34197)),
l = r(n(33557)),
u = function(e, t) {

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
c = r(n(730722)),
s = r(n(645954)),
f = r(n(201987)),
d = n(616818),
p = r(n(667407)),
v = r(n(196727));
var h = {

    width: 0,
    height: 0,
    display: "flex",
    overflow: "hidden",
    opacity: 0,
    border: 0,
    padding: 0,
    margin: 0
},
y = function(e, t) {

    var n = e.prefixCls,
    r = e.height,
    a = e.itemHeight,
    y = e.virtual,
    m = e.options,
    g = e.flattenOptions,
    b = e.multiple,
    w = e.searchValue,
    k = e.onSelect,
    C = e.onToggleOpen,
    E = e.open,
    x = e.notFoundContent,
    _ = e.onMouseEnter,
    O = u.useContext(d.SelectContext),
    P = O.checkable,
    M = O.checkedKeys,
    S = O.halfCheckedKeys,
    N = O.treeExpandedKeys,
    D = O.treeDefaultExpandAll,
    j = O.treeDefaultExpandedKeys,
    T = O.onTreeExpand,
    R = O.treeIcon,
    A = O.showTreeIcon,
    I = O.switcherIcon,
    W = O.treeLine,
    K = O.treeNodeFilterProp,
    L = O.loadData,
    F = O.treeLoadedKeys,
    V = O.treeMotion,
    H = O.onTreeLoad,
    B = u.useRef(),
    U = (0, s.default)((function() {

        return m
    }), [E, m], (function(e, t) {

    return t[0]  &&  e[1]  ! ==   t[1]
})),
z = (0, v.default)(g),
Y = (0, l.default)(z, 2),
G = Y[0],
X = Y[1],
$ = (0, p.default)(G, X),
q = (0, l.default)($, 2),
Q = q[0],
Z = q[1],
J = u.useMemo((function() {

    return M.map((function(e) {

        var t = Z(e);
        return t ? t.key : null
    }))
}), [M, Z]),
ee = u.useMemo((function() {

    return P ? {

        checked: J,
        halfChecked: S
    } : null
}), [J, S, P]);
u.useEffect((function() {

    var e;
    E  &&  !b  &&  J.length  &&  (null   == =  (e = B.current)  ||  void 0   == =  e  ||  e.scrollTo({

        key: J[0]
    }))
}), [E]);
var te = String(w).toLowerCase(),
ne = u.useState(j),
re = (0, l.default)(ne, 2),
ae = re[0],
oe = re[1],
ie = u.useState(null),
le = (0, l.default)(ie, 2),
ue = le[0],
ce = le[1],
se = u.useMemo((function() {

    return N ? (0, i.default)(N) : w ? ue : ae
}), [ae, ue, te, N]);
u.useEffect((function() {

    w  &&  ce(g.map((function(e) {

        return e.key
    })))
}), [w]);
var fe = function(e) {

    e.preventDefault()
},
de = function(e, t) {

    var n = t.node.key,
    r = Q(n, P ? "checkbox" : "select");
    null  ! ==   r  &&  k(r.data.value, {

        selected: !M.includes(r.data.value)
    }),
b  ||  C(!1)
},
pe = u.useState(null),
ve = (0, l.default)(pe, 2),
he = ve[0],
ye = ve[1],
me = Q(he);
if (u.useImperativeHandle(t, (function() {

    var e;
    return {

        scrollTo: null   == =  (e = B.current)  ||  void 0   == =  e ? void 0 : e.scrollTo,
        onKeyDown: function(e) {

            var t;
            switch (e.which) {

                case c.default.UP:
                case c.default.DOWN:
                case c.default.LEFT:
                case c.default.RIGHT:
                null   == =  (t = B.current)  ||  void 0   == =  t  ||  t.onKeyDown(e);
                break;
                case c.default.ENTER:
                var n = (null  ==  me ? void 0 : me.data)  ||  {
                },
            r = n.selectable,
            a = n.value;
            !1  ! ==   r  &&  de(0, {

                node: {

                    key: he
                },
            selected: !M.includes(a)
        });
    break;
    case c.default.ESC:
    C(!1)
}
},
onKeyUp: function() {
}
}
})), 0   == =  U.length) return u.createElement("div", {

role: "listbox",
className: "".concat(n, "-empty"),
onMouseDown: fe
}, x);
var ge = {
};
return F  &&  (ge.loadedKeys = F),
se  &&  (ge.expandedKeys = se),
u.createElement("div", {

    onMouseDown: fe,
    onMouseEnter: _
}, me  &&  E  &&  u.createElement("span", {

style: h,
"aria-live": "assertive"
}, me.data.value), u.createElement(f.default, (0, o.default)({

ref: B,
focusable: !1,
prefixCls: "".concat(n, "-tree"),
treeData: U,
height: r,
itemHeight: a,
virtual: y,
multiple: b,
icon: R,
showIcon: A,
switcherIcon: I,
showLine: W,
loadData: w ? null : L,
motion: V,
checkable: P,
checkStrictly: !0,
checkedKeys: ee,
selectedKeys: P ? [] : J,
defaultExpandAll: D
}, ge, {

onActiveChange: ye,
onSelect: de,
onCheck: de,
onExpand: function(e) {

    oe(e), ce(e), T  &&  T(e)
},
onLoad: H,
filterTreeNode: function(e) {

    return !!te  &&  String(e[K]).toLowerCase().includes(te)
}
})))
},
m = u.forwardRef(y);
m.displayName = "OptionList";
t.default = m
}
