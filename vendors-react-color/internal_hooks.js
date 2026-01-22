/**
 * Module: INTERNAL_HOOKS
 * Original ID: 846656
 * Exports: INTERNAL_HOOKS
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.INTERNAL_HOOKS = void 0;
var o = r(n(446170)),
i = r(n(564919)),
l = r(n(1244)),
u = r(n(34197)),
c = r(n(336441)),
s = r(n(33557)),
f = K(n(304883)),
d = r(n(535913)),
p = r(n(166861)),
v = r(n(345182)),
h = r(n(948284)),
y = r(n(922411)),
m = r(n(460849)),
g = r(n(38424)),
b = r(n(422351)),
w = r(n(32063)),
k = r(n(22459)),
C = r(n(111633)),
E = r(n(26419)),
x = r(n(588441)),
_ = r(n(857497)),
O = n(310183),
P = n(474151),
M = r(n(225607)),
S = r(n(799067)),
N = r(n(721323)),
D = n(460635),
j = r(n(762009)),
T = K(n(594738)),
R = n(270256),
A = n(411921),
I = r(n(556391)),
W = r(n(722315));

function K(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (K = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}
var L = [],
F = {
},
V = t.INTERNAL_HOOKS = "rc-table-internal-hook",
H = f.memo((function(e) {

    return e.children
}), (function(e, t) {

return !!(0, v.default)(e.props, t.props)  &&  (e.pingLeft  ! ==   t.pingLeft  ||  e.pingRight  ! ==   t.pingRight)
}));

function B(e) {

    var t,
    n = e.prefixCls,
    r = e.className,
    a = e.rowClassName,
    v = e.style,
    g = e.data,
    b = e.rowKey,
    K = e.scroll,
    B = e.tableLayout,
    U = e.direction,
    z = e.title,
    Y = e.footer,
    G = e.summary,
    X = e.id,
    $ = e.showHeader,
    q = e.components,
    Q = e.emptyText,
    Z = e.onRow,
    J = e.onHeaderRow,
    ee = e.internalHooks,
    te = e.transformColumns,
    ne = e.internalRefs,
    re = e.sticky,
    ae = g  ||  L,
    oe = !!ae.length,
    ie = f.useState(0),
    le = (0, s.default)(ie, 2),
    ue = le[0],
    ce = le[1];
    f.useEffect((function() {

        ce((0, m.default)())
    }));
var se,
fe,
de,
pe = f.useMemo((function() {

    return (0, P.mergeObject)(q, {
    })
}), [q]),
ve = f.useCallback((function(e, t) {

    return (0, P.getPathValue)(pe, e)  ||  t
}), [pe]),
he = f.useMemo((function() {

    return "function"  ==  typeof b ? b : function(e) {

        return e  &&  e[b]
    }
}), [b]),
ye = (0, D.getExpandableProps)(e),
me = ye.expandIcon,
ge = ye.expandedRowKeys,
be = ye.defaultExpandedRowKeys,
we = ye.defaultExpandAllRows,
ke = ye.expandedRowRender,
Ce = ye.onExpand,
Ee = ye.onExpandedRowsChange,
xe = ye.expandRowByClick,
_e = ye.rowExpandable,
Oe = ye.expandIconColumnIndex,
Pe = ye.expandedRowClassName,
Me = ye.childrenColumnName,
Se = ye.indentSize,
Ne = me  ||  R.renderExpandIcon,
De = Me  ||  "children",
je = f.useMemo((function() {

    return ke ? "row" : !!(e.expandable  &&  ee   == =  V  &&  e.expandable.__PARENT_RENDER_ICON__  ||  ae.some((function(e) {

        return e  &&  "object"   == =  (0, c.default)(e)  &&  e[De]
    })))  &&  "nest"
}), [!!ke, ae]),
Te = f.useState((function() {

    return be  ||  (we ? (0, R.findAllChildrenKeys)(ae, he, De) : [])
})),
Re = (0, s.default)(Te, 2),
Ae = Re[0],
Ie = Re[1],
We = f.useMemo((function() {

    return new Set(ge  ||  Ae  ||  [])
}), [ge, Ae]),
Ke = f.useCallback((function(e) {

    var t, n = he(e, ae.indexOf(e)),
    r = We.has(n);
    r ? (We.delete(n), t = (0, u.default)(We)) : t = [].concat((0, u.default)(We), [n]), Ie(t), Ce  &&  Ce(!r, e), Ee  &&  Ee(t)
}), [he, We, ae, Ce, Ee]),
Le = f.useState(0),
Fe = (0, s.default)(Le, 2),
Ve = Fe[0],
He = Fe[1],
Be = (0, _.default)((0, l.default)((0, l.default)((0, l.default)({
}, e), ye), {
}, {

expandable: !!ke,
expandedKeys: We,
getRowKey: he,
onTriggerExpand: Ke,
expandIcon: Ne,
expandIconColumnIndex: Oe,
direction: U
}), ee   == =  V ? te : null),
Ue = (0, s.default)(Be, 2),
ze = Ue[0],
Ye = Ue[1],
Ge = f.useMemo((function() {

    return {

        columns: ze,
        flattenColumns: Ye
    }
}), [ze, Ye]),
Xe = f.useRef(),
$e = f.useRef(),
qe = f.useRef(),
Qe = f.useState(!1),
Ze = (0, s.default)(Qe, 2),
Je = Ze[0],
et = Ze[1],
tt = f.useState(!1),
nt = (0, s.default)(tt, 2),
rt = nt[0],
at = nt[1],
ot = (0, O.useLayoutState)(new Map),
it = (0, s.default)(ot, 2),
lt = it[0],
ut = it[1],
ct = (0, P.getColumnsKey)(Ye).map((function(e) {

    return lt.get(e)
})),
st = f.useMemo((function() {

    return ct
}), [ct.join("_")]),
ft = (0, S.default)(st, Ye.length, U),
dt = K  &&  (0, P.validateValue)(K.y),
pt = K  &&  (0, P.validateValue)(K.x),
vt = pt  &&  Ye.some((function(e) {

    return e.fixed
})),
ht = f.useRef(),
yt = (0, W.default)(re, n),
mt = yt.isSticky,
gt = yt.offsetHeader,
bt = yt.offsetScroll,
wt = yt.stickyClassName,
kt = yt.container;
dt  &&  (fe = {

    overflowY: "scroll",
    maxHeight: K.y
}),
pt  &&  (se = {

    overflowX: "auto"
}, dt  ||  (fe = {

overflowY: "hidden"
}), de = {

width: !0   == =  K.x ? "auto" : K.x,
minWidth: "100%"
});
var Ct = f.useCallback((function(e, t) {

    (0, d.default)(Xe.current)  &&  ut((function(n) {

        if (n.get(e)  ! ==   t) {

            var r = new Map(n);
            return r.set(e, t), r
        }
    return n
}))
}), []),
Et = (0, O.useTimeoutLock)(null),
xt = (0, s.default)(Et, 2),
_t = xt[0],
Ot = xt[1];

function Pt(e, t) {

    t  &&  ("function"  ==  typeof t ? t(e) : t.scrollLeft  ! ==   e  &&  (t.scrollLeft = e))
}
var Mt = function(e) {

    var t,
    n = e.currentTarget,
    r = e.scrollLeft,
    a = "rtl"   == =  U,
    o = "number"  ==  typeof r ? r : n.scrollLeft,
    i = n  ||  F;
    Ot()  &&  Ot()  ! ==   i  ||  (_t(i), Pt(o, $e.current), Pt(o, qe.current), Pt(o, null   == =  (t = ht.current)  ||  void 0   == =  t ? void 0 : t.setScrollLeft));
    if (n) {

        var l = n.scrollWidth,
        u = n.clientWidth;
        a ? (et(-o < l - u), at(-o > 0)) : (et(o > 0), at(o < l - u))
    }
},
St = function() {

    qe.current  &&  Mt({

        currentTarget: qe.current
    })
};
f.useEffect((function() {

    return St
}), []),
f.useEffect((function() {

    pt  &&  St()
}), [pt]),
f.useEffect((function() {

    ee   == =  V  &&  ne  &&  (ne.body.current = qe.current)
}));
var Nt,
Dt,
jt = ve(["table"], "table"),
Tt = f.useMemo((function() {

    return B  ||  (vt ? "max-content"   == =  K.x ? "auto" : "fixed" : dt  ||  mt  ||  Ye.some((function(e) {

        return e.ellipsis
    })) ? "fixed" : "auto")
}), [dt, vt, Ye, B, mt]),
Rt = {

    colWidths: st,
    columCount: Ye.length,
    stickyOffsets: ft,
    onHeaderRow: J,
    fixHeader: dt
},
At = f.useMemo((function() {

    return oe ? null : "function"  ==  typeof Q ? Q() : Q
}), [oe, Q]),
It = f.createElement(x.default, {

    data: ae,
    measureColumnWidth: dt  ||  pt  ||  mt,
    expandedKeys: We,
    rowExpandable: _e,
    getRowKey: he,
    onRow: Z,
    emptyNode: At,
    childrenColumnName: De
}),
Wt = f.createElement(N.default, {

    colWidths: Ye.map((function(e) {

        return e.width
    })),
columns: Ye
}),
Kt = G  &&  f.createElement(T.default, null, G(ae)),
Lt = ve(["body"]);
dt  ||  mt ? ("function"  ==  typeof Lt ? (Dt = Lt(ae, {

    scrollbarSize: ue,
    ref: qe,
    onScroll: Mt
}), Rt.colWidths = Ye.map((function(e, t) {

var n = e.width,
r = t   == =  ze.length - 1 ? n - ue : n;
return "number"  !=  typeof r  ||  Number.isNaN(r) ? ((0, h.default)(!1, "When use `components.body` with render props. Each column should have a fixed `width` value."), 0) : r
}))) : Dt = f.createElement("div", {

style: (0, l.default)((0, l.default)({
}, se), fe),
onScroll: Mt,
ref: qe,
className: (0, p.default)("".concat(n, "-body"))
}, f.createElement(jt, {

style: (0, l.default)((0, l.default)({
}, de), {
}, {

tableLayout: Tt
})
}, Wt, It, Kt)), Nt = f.createElement(f.Fragment, null, !1  ! ==   $  &&  f.createElement(w.default, (0, i.default)({

noData: !ae.length
}, Rt, Ge, {

direction: U,
offsetHeader: gt,
stickyClassName: wt,
ref: $e,
onScroll: Mt
})), Dt, mt  &&  f.createElement(I.default, {

ref: ht,
offsetScroll: bt,
scrollBodyRef: qe,
onScroll: Mt,
container: kt
}))) : Nt = f.createElement("div", {

style: (0, l.default)((0, l.default)({
}, se), fe),
className: (0, p.default)("".concat(n, "-content")),
onScroll: Mt,
ref: qe
}, f.createElement(jt, {

style: (0, l.default)((0, l.default)({
}, de), {
}, {

tableLayout: Tt
})
}, Wt, !1  ! ==   $  &&  f.createElement(k.default, (0, i.default)({
}, Rt, Ge)), It, Kt));
var Ft = (0, D.getDataAndAriaProps)(e),
Vt = f.createElement("div", (0, i.default)({

    className: (0, p.default)(n, r, (t = {
    }, (0, o.default)(t, "".concat(n, "-rtl"), "rtl"   == =  U), (0, o.default)(t, "".concat(n, "-ping-left"), Je), (0, o.default)(t, "".concat(n, "-ping-right"), rt), (0, o.default)(t, "".concat(n, "-layout-fixed"), "fixed"   == =  B), (0, o.default)(t, "".concat(n, "-fixed-header"), dt), (0, o.default)(t, "".concat(n, "-fixed-column"), vt), (0, o.default)(t, "".concat(n, "-scroll-horizontal"), pt), (0, o.default)(t, "".concat(n, "-has-fix-left"), Ye[0]  &&  Ye[0].fixed), (0, o.default)(t, "".concat(n, "-has-fix-right"), Ye[Ye.length - 1]  &&  "right"   == =  Ye[Ye.length - 1].fixed), t)),
style: v,
id: X,
ref: Xe
}, Ft), f.createElement(H, {

pingLeft: Je,
pingRight: rt,
props: (0, l.default)((0, l.default)({
}, e), {
}, {

stickyOffsets: ft,
mergedExpandedKeys: We
})
}, z  &&  f.createElement(j.default, {

className: "".concat(n, "-title")
}, z(ae)), f.createElement("div", {

className: "".concat(n, "-container")
}, Nt), Y  &&  f.createElement(j.default, {

className: "".concat(n, "-footer")
}, Y(ae))));
pt  &&  (Vt = f.createElement(y.default, {

    onResize: function(e) {

        var t = e.width;
        St(), He(Xe.current ? Xe.current.offsetWidth : t)
    }
}, Vt));
var Ht = f.useMemo((function() {

    return {

        prefixCls: n,
        getComponent: ve,
        scrollbarSize: ue,
        direction: U,
        fixedInfoList: Ye.map((function(e, t) {

            return (0, A.getCellFixedInfo)(t, t, Ye, ft, U)
        })),
    isSticky: mt
}
}), [n, ve, ue, U, Ye, ft, U, mt]),
Bt = f.useMemo((function() {

    return (0, l.default)((0, l.default)({
    }, Ge), {
}, {

tableLayout: Tt,
rowClassName: a,
expandedRowClassName: Pe,
componentWidth: Ve,
fixHeader: dt,
fixColumn: vt,
horizonScroll: pt,
expandIcon: Ne,
expandableType: je,
expandRowByClick: xe,
expandedRowRender: ke,
onTriggerExpand: Ke,
expandIconColumnIndex: Oe,
indentSize: Se
})
}), [Ge, Tt, a, Pe, Ve, dt, vt, pt, Ne, je, xe, ke, Ke, Oe, Se]),
Ut = f.useMemo((function() {

    return {

        onColumnResize: Ct
    }
}), [Ct]);
return f.createElement(C.default.Provider, {

    value: Ht
}, f.createElement(E.default.Provider, {

value: Bt
}, f.createElement(M.default.Provider, {

value: Ut
}, Vt)))
}
B.Column = b.default,
B.ColumnGroup = g.default,
B.Summary = T.FooterComponents,
B.defaultProps = {

    rowKey: "key",
    prefixCls: "rc-table",
    emptyText: function() {

        return "No Data"
    }
};
t.default = B
}
