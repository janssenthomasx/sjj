/**
 * Module: module_494592
 * Original ID: 494592
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.prefixCls,
    n = e.components.optionList,
    r = e.convertChildrenToData,
    a = e.flattenOptions,
    D = e.getLabeledValue,
    j = e.filterOptions,
    T = e.isValueDisabled,
    R = e.findValueOption,
    A = (e.warningProps, e.fillOptionsWithMissingValue),
    I = e.omitDOMProps;

    function W(e, W) {

        var K,
        L = e.prefixCls,
        F = void 0   == =  L ? t : L,
        V = e.className,
        H = e.id,
        B = e.open,
        U = e.defaultOpen,
        z = e.options,
        Y = e.children,
        G = e.mode,
        X = e.value,
        $ = e.defaultValue,
        q = e.labelInValue,
        Q = e.showSearch,
        Z = e.inputValue,
        J = e.searchValue,
        ee = e.filterOption,
        te = e.filterSort,
        ne = e.optionFilterProp,
        re = void 0   == =  ne ? "value" : ne,
        ae = e.autoClearSearchValue,
        oe = void 0   == =  ae  ||  ae,
        ie = e.onSearch,
        le = e.allowClear,
        ue = e.clearIcon,
        ce = e.showArrow,
        se = e.inputIcon,
        fe = e.menuItemSelectedIcon,
        de = e.disabled,
        pe = e.loading,
        ve = e.defaultActiveFirstOption,
        he = e.notFoundContent,
        ye = void 0   == =  he ? "Not Found" : he,
        me = e.optionLabelProp,
        ge = e.backfill,
        be = (e.tabIndex, e.getInputElement),
        we = e.getRawInputElement,
        ke = e.getPopupContainer,
        Ce = e.listHeight,
        Ee = void 0   == =  Ce ? 200 : Ce,
        xe = e.listItemHeight,
        _e = void 0   == =  xe ? 20 : xe,
        Oe = e.animation,
        Pe = e.transitionName,
        Me = e.virtual,
        Se = e.dropdownStyle,
        Ne = e.dropdownClassName,
        De = e.dropdownMatchSelectWidth,
        je = e.dropdownRender,
        Te = e.dropdownAlign,
        Re = e.showAction,
        Ae = void 0   == =  Re ? [] : Re,
        Ie = e.direction,
        We = e.tokenSeparators,
        Ke = e.tagRender,
        Le = e.onPopupScroll,
        Fe = e.onDropdownVisibleChange,
        Ve = e.onFocus,
        He = e.onBlur,
        Be = e.onKeyUp,
        Ue = e.onKeyDown,
        ze = e.onMouseDown,
        Ye = e.onChange,
        Ge = e.onSelect,
        Xe = e.onDeselect,
        $e = e.onClear,
        qe = e.internalProps,
        Qe = void 0   == =  qe ? {
        } : qe,
    Ze = (0, s.default)(e, ["prefixCls", "className", "id", "open", "defaultOpen", "options", "children", "mode", "value", "defaultValue", "labelInValue", "showSearch", "inputValue", "searchValue", "filterOption", "filterSort", "optionFilterProp", "autoClearSearchValue", "onSearch", "allowClear", "clearIcon", "showArrow", "inputIcon", "menuItemSelectedIcon", "disabled", "loading", "defaultActiveFirstOption", "notFoundContent", "optionLabelProp", "backfill", "tabIndex", "getInputElement", "getRawInputElement", "getPopupContainer", "listHeight", "listItemHeight", "animation", "transitionName", "virtual", "dropdownStyle", "dropdownClassName", "dropdownMatchSelectWidth", "dropdownRender", "dropdownAlign", "showAction", "direction", "tokenSeparators", "tagRender", "onPopupScroll", "onDropdownVisibleChange", "onFocus", "onBlur", "onKeyUp", "onKeyDown", "onMouseDown", "onChange", "onSelect", "onDeselect", "onClear", "internalProps"]),
    Je = Qe.mark   == =  w.INTERNAL_PROPS_MARK,
    et = I ? I(Ze) : Ze;
    N.forEach((function(e) {

        delete et[e]
    }));
var tt = (0, f.useRef)(null),
nt = (0, f.useRef)(null),
rt = (0, f.useRef)(null),
at = (0, f.useRef)(null),
ot = (0, f.useMemo)((function() {

    return (We  ||  []).some((function(e) {

        return ["\n", "\r\n"].includes(e)
    }))
}), [We]),
it = (0, x.default)(),
lt = (0, c.default)(it, 3),
ut = lt[0],
ct = lt[1],
st = lt[2],
ft = (0, f.useState)(),
dt = (0, c.default)(ft, 2),
pt = dt[0],
vt = dt[1];
(0, f.useEffect)((function() {

    vt("rc_select_".concat((0, k.getUUID)()))
}), []);
var ht = H  ||  pt,
yt = me;
void 0   == =  yt  &&  (yt = z ? "label" : "children");
var mt = "combobox"  ! ==   G  &&  q,
gt = "tags"   == =  G  ||  "multiple"   == =  G,
bt = void 0  ! ==   Q ? Q : gt  ||  "combobox"   == =  G,
wt = (0, f.useState)(!1),
kt = (0, c.default)(wt, 2),
Ct = kt[0],
Et = kt[1];
(0, f.useEffect)((function() {

    Et((0, v.default)())
}), []);
var xt = (0, f.useRef)(null);
d.useImperativeHandle(W, (function() {

    var e, t, n;
    return {

        focus: null   == =  (e = rt.current)  ||  void 0   == =  e ? void 0 : e.focus,
        blur: null   == =  (t = rt.current)  ||  void 0   == =  t ? void 0 : t.blur,
        scrollTo: null   == =  (n = at.current)  ||  void 0   == =  n ? void 0 : n.scrollTo
    }
}));
var _t = (0, m.default)($, {

    value: X
}),
Ot = (0, c.default)(_t, 2),
Pt = Ot[0],
Mt = Ot[1],
St = (0, f.useMemo)((function() {

    return (0, k.toInnerValue)(Pt, {

        labelInValue: mt,
        combobox: "combobox"   == =  G
    })
}), [Pt, mt]),
Nt = (0, c.default)(St, 2),
Dt = Nt[0],
jt = Nt[1],
Tt = (0, f.useMemo)((function() {

    return new Set(Dt)
}), [Dt]),
Rt = (0, f.useState)(null),
At = (0, c.default)(Rt, 2),
It = At[0],
Wt = At[1],
Kt = (0, f.useState)(""),
Lt = (0, c.default)(Kt, 2),
Ft = Lt[0],
Vt = Lt[1],
Ht = Ft;
"combobox"   == =  G  &&  void 0  ! ==   Pt ? Ht = Pt : void 0  ! ==   J ? Ht = J : Z  &&  (Ht = Z);
var Bt = (0, f.useMemo)((function() {

    var e = z;
    return void 0   == =  e  &&  (e = r(Y)), "tags"   == =  G  &&  A  &&  (e = A(e, Pt, yt, q)), e  ||  []
}), [z, Y, G, Pt]),
Ut = (0, f.useMemo)((function() {

    return a(Bt, e)
}), [Bt]),
zt = (0, S.default)(Ut),
Yt = (0, f.useMemo)((function() {

    if (!Ht  ||  !bt) return (0, u.default)(Bt);
    var e = j(Ht, Bt, {

        optionFilterProp: re,
        filterOption: "combobox"   == =  G  &&  void 0   == =  ee ? function() {

            return !0
        } : ee
});
return "tags"   == =  G  &&  e.every((function(e) {

    return e[re]  ! ==   Ht
}))  &&  e.unshift({

value: Ht,
label: Ht,
key: "__RC_SELECT_TAG_PLACEHOLDER__"
}), te  &&  Array.isArray(e) ? (0, u.default)(e).sort(te) : e
}), [Bt, Ht, G, bt, te]),
Gt = (0, f.useMemo)((function() {

    return a(Yt, e)
}), [Yt]);
(0, f.useEffect)((function() {

    at.current  &&  at.current.scrollTo  &&  at.current.scrollTo(0)
}), [Ht]);
var Xt = (0, f.useMemo)((function() {

    var e = Dt.map((function(e) {

        var t = zt([e]),
        n = D(e, {

            options: t,
            prevValueMap: jt,
            labelInValue: mt,
            optionLabelProp: yt
        });
    return (0, l.default)((0, l.default)({
    }, n), {
}, {

disabled: T(e, t)
})
}));
return G  ||  1  ! ==   e.length  ||  null  ! ==   e[0].value  ||  null  ! ==   e[0].label ? e : []
}), [Pt, Bt, G]);
Xt = (0, M.default)(Xt);
var $t = function(e, t, n) {

    var r = zt([e]),
    a = R([e], r)[0];
    if (!Qe.skipTriggerSelect) {

        var o = mt ? D(e, {

            options: r,
            prevValueMap: jt,
            labelInValue: mt,
            optionLabelProp: yt
        }) : e;
    t  &&  Ge ? Ge(o, a) : !t  &&  Xe  &&  Xe(o, a)
}
Je  &&  (t  &&  Qe.onRawSelect ? Qe.onRawSelect(e, a, n) : !t  &&  Qe.onRawDeselect  &&  Qe.onRawDeselect(e, a, n))
},
qt = (0, f.useState)([]),
Qt = (0, c.default)(qt, 2),
Zt = Qt[0],
Jt = Qt[1],
en = function(e) {

    if (!Je  ||  !Qe.skipTriggerChange) {

        var t = zt(e),
        n = (0, k.toOuterValues)(Array.from(e), {

            labelInValue: mt,
            options: t,
            getLabeledValue: D,
            prevValueMap: jt,
            optionLabelProp: yt
        }),
    r = gt ? n : n[0];
    if (Ye  &&  (0  ! ==   Dt.length  ||  0  ! ==   n.length)) {

        var a = R(e, t, {

            prevValueOptions: Zt
        });
    Jt(a.map((function(t, n) {

        var r = (0, l.default)({
        }, t);
    return Object.defineProperty(r, "_INTERNAL_OPTION_VALUE_", {

        get: function() {

            return e[n]
        }
}), r
}))),
Ye(r, gt ? a : a[0])
}
Mt(r)
}
},
tn = function(e, t) {

    var n,
    r = t.selected,
    a = t.source;
    de  ||  (gt ? (n = new Set(Dt), r ? n.add(e) : n.delete(e)) : (n = new Set).add(e), (gt  ||  !gt  &&  Array.from(Dt)[0]  ! ==   e)  &&  en(Array.from(n)), $t(e, !gt  ||  r, a), "combobox"   == =  G ? (Vt(String(e)), Wt("")) : gt  &&  !oe  ||  (Vt(""), Wt("")))
},
nn = "combobox"   == =  G  &&  "function"  ==  typeof be  &&  be()  ||  null,
rn = "function"  ==  typeof we  &&  we(),
an = (0, m.default)(void 0, {

    defaultValue: U,
    value: B
}),
on = (0, c.default)(an, 2),
ln = on[0],
un = on[1],
cn = ln,
sn = !ye  &&  !Yt.length;
(de  ||  sn  &&  cn  &&  "combobox"   == =  G)  &&  (cn = !1);
var fn,
dn = !sn  &&  cn,
pn = function(e) {

    var t = void 0  ! ==   e ? e : !cn;
    ln   == =  t  ||  de  ||  (un(t), Fe  &&  Fe(t))
};
rn  &&  (fn = function(e) {

    pn(e)
}),
(0, P.default)((function() {

    var e;
    return [tt.current, null   == =  (e = nt.current)  ||  void 0   == =  e ? void 0 : e.getPopupElement()]
}), dn, pn);
var vn = function(e, t, n) {

    var r = !0,
    a = e;
    Wt(null);
    var o = n ? null : (0, O.getSeparatedContent)(e, We),
    i = o;
    if ("combobox"   == =  G) t  &&  en([a]);
    else if (o) {

        a = "",
        "tags"  ! ==   G  &&  (i = o.map((function(e) {

            var t = Ut.find((function(t) {

                return t.data[yt]   == =  e
            }));
        return t ? t.data.value : null
    })).filter((function(e) {

    return null  ! ==   e
})));
var l = Array.from(new Set([].concat((0, u.default)(Dt), (0, u.default)(i))));
en(l),
l.forEach((function(e) {

    $t(e, !0, "input")
})),
pn(!1),
r = !1
}
return Vt(a),
ie  &&  Ht  ! ==   a  &&  ie(a),
r
};
(0, f.useEffect)((function() {

    ln  &&  de  &&  un(!1)
}), [de]),
(0, f.useEffect)((function() {

    cn  ||  gt  ||  "combobox"   == =  G  ||  vn("", !1, !1)
}), [cn]);
var hn = (0, E.default)(),
yn = (0, c.default)(hn, 2),
mn = yn[0],
gn = yn[1],
bn = (0, f.useRef)(!1),
wn = [];
(0, f.useEffect)((function() {

    return function() {

        wn.forEach((function(e) {

            return clearTimeout(e)
        })), wn.splice(0, wn.length)
}
}), []);
var kn = (0, f.useState)(0),
Cn = (0, c.default)(kn, 2),
En = Cn[0],
xn = Cn[1],
_n = void 0  ! ==   ve ? ve : "combobox"  ! ==   G,
On = (0, f.useState)(null),
Pn = (0, c.default)(On, 2),
Mn = Pn[0],
Sn = Pn[1],
Nn = (0, f.useState)({
}),
Dn = (0, c.default)(Nn, 2)[1];
(0, _.default)((function() {

    if (dn) {

        var e, t = Math.ceil(null   == =  (e = tt.current)  ||  void 0   == =  e ? void 0 : e.offsetWidth);
        Mn   == =  t  ||  Number.isNaN(t)  ||  Sn(t)
    }
}), [dn]);
var jn,
Tn = d.createElement(n, {

    ref: at,
    prefixCls: F,
    id: ht,
    open: cn,
    childrenAsData: !z,
    options: Yt,
    flattenOptions: Gt,
    multiple: gt,
    values: Tt,
    height: Ee,
    itemHeight: _e,
    onSelect: function(e, t) {

        tn(e, (0, l.default)((0, l.default)({
        }, t), {
    }, {

    source: "option"
}))
},
onToggleOpen: pn,
onActiveValue: function(e, t) {

    var n = (arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    }).source,
r = void 0   == =  n ? "keyboard" : n;
xn(t), ge  &&  "combobox"   == =  G  &&  null  ! ==   e  &&  "keyboard"   == =  r  &&  Wt(String(e))
},
defaultActiveFirstOption: _n,
notFoundContent: ye,
onScroll: Le,
searchValue: Ht,
menuItemSelectedIcon: fe,
virtual: !1  ! ==   Me  &&  !1  ! ==   De,
onMouseEnter: function() {

    Dn({
    })
}
});
!de  &&  le  &&  (Dt.length  ||  Ht)  &&  (jn = d.createElement(C.default, {

    className: "".concat(F, "-clear"),
    onMouseDown: function() {

        Je  &&  Qe.onClear  &&  Qe.onClear(), $e  &&  $e(), en([]), vn("", !1, !1)
    },
customizeIcon: ue
}, "×"));
var Rn,
An = void 0  ! ==   ce ? ce : pe  ||  !gt  &&  "combobox"  ! ==   G;
An  &&  (Rn = d.createElement(C.default, {

    className: (0, y.default)("".concat(F, "-arrow"), (0, i.default)({
    }, "".concat(F, "-arrow-loading"), pe)),
customizeIcon: se,
customizeIconProps: {

    loading: pe,
    searchValue: Ht,
    open: cn,
    focused: ut,
    showSearch: bt
}
}));
var In = (0, y.default)(F, V, (K = {
}, (0, i.default)(K, "".concat(F, "-focused"), ut), (0, i.default)(K, "".concat(F, "-multiple"), gt), (0, i.default)(K, "".concat(F, "-single"), !gt), (0, i.default)(K, "".concat(F, "-allow-clear"), le), (0, i.default)(K, "".concat(F, "-show-arrow"), An), (0, i.default)(K, "".concat(F, "-disabled"), de), (0, i.default)(K, "".concat(F, "-loading"), pe), (0, i.default)(K, "".concat(F, "-open"), cn), (0, i.default)(K, "".concat(F, "-customize-input"), nn), (0, i.default)(K, "".concat(F, "-show-search"), bt), K)),
Wn = d.createElement(b.default, {

    ref: nt,
    disabled: de,
    prefixCls: F,
    visible: dn,
    popupElement: Tn,
    containerWidth: Mn,
    animation: Oe,
    transitionName: Pe,
    dropdownStyle: Se,
    dropdownClassName: Ne,
    direction: Ie,
    dropdownMatchSelectWidth: De,
    dropdownRender: je,
    dropdownAlign: Te,
    getPopupContainer: ke,
    empty: !Bt.length,
    getTriggerDOMNode: function() {

        return xt.current
    },
onPopupVisibleChange: fn
}, rn ? d.cloneElement(rn, {

ref: (0, h.composeRef)(xt, rn.props.ref)
}) : d.createElement(g.default, (0, o.default)({
}, e, {

domRef: xt,
prefixCls: F,
inputElement: nn,
ref: rt,
id: ht,
showSearch: bt,
mode: G,
accessibilityIndex: En,
multiple: gt,
tagRender: Ke,
values: Xt,
open: cn,
onToggleOpen: pn,
searchValue: Ht,
activeValue: It,
onSearch: vn,
onSearchSubmit: function(e) {

    if (e  &&  e.trim()) {

        var t = Array.from(new Set([].concat((0, u.default)(Dt), [e])));
        en(t), t.forEach((function(e) {

            $t(e, !0, "input")
        })), Vt("")
}
},
onSelect: function(e, t) {

    tn(e, (0, l.default)((0, l.default)({
    }, t), {
}, {

source: "selection"
}))
},
tokenWithEnter: ot
})));
return rn ? Wn : d.createElement("div", (0, o.default)({

    className: In
}, et, {

ref: tt,
onMouseDown: function(e) {

    var t, n = e.target,
    r = null   == =  (t = nt.current)  ||  void 0   == =  t ? void 0 : t.getPopupElement();
    if (r  &&  r.contains(n)) {

        var a = setTimeout((function() {

            var e, t = wn.indexOf(a);
            (-1  ! ==   t  &&  wn.splice(t, 1), st(), Ct  ||  r.contains(document.activeElement))  ||  (null   == =  (e = rt.current)  ||  void 0   == =  e  ||  e.focus())
        }));
    wn.push(a)
}
if (ze) {

    for (var o = arguments.length, i = new Array(o > 1 ? o - 1 : 0), l = 1; l < o; l++) i[l - 1] = arguments[l];
    ze.apply(void 0, [e].concat(i))
}
},
onKeyDown: function(e) {

    var t, n = mn(),
    r = e.which;
    if (r   == =  p.default.ENTER  &&  ("combobox"  ! ==   G  &&  e.preventDefault(), cn  ||  pn(!0)), gn(!!Ht), r   == =  p.default.BACKSPACE  &&  !n  &&  gt  &&  !Ht  &&  Dt.length) {

        var a = (0, k.removeLastEnabledValue)(Xt, Dt);
        null  ! ==   a.removedValue  &&  (en(a.values), $t(a.removedValue, !1, "input"))
    }
for (var o = arguments.length, i = new Array(o > 1 ? o - 1 : 0), l = 1; l < o; l++) i[l - 1] = arguments[l];
cn  &&  at.current  &&  (t = at.current).onKeyDown.apply(t, [e].concat(i));
Ue  &&  Ue.apply(void 0, [e].concat(i))
},
onKeyUp: function(e) {

    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    var a;
    cn  &&  at.current  &&  (a = at.current).onKeyUp.apply(a, [e].concat(n));
    Be  &&  Be.apply(void 0, [e].concat(n))
},
onFocus: function() {

    ct(!0), de  ||  (Ve  &&  !bn.current  &&  Ve.apply(void 0, arguments), Ae.includes("focus")  &&  pn(!0)), bn.current = !0
},
onBlur: function() {

    ct(!1, (function() {

        bn.current = !1, pn(!1)
    })), de  ||  (Ht  &&  ("tags"   == =  G ? (vn("", !1, !1), en(Array.from(new Set([].concat((0, u.default)(Dt), [Ht]))))) : "multiple"   == =  G  &&  Vt("")), He  &&  He.apply(void 0, arguments))
}
}), ut  &&  !cn  &&  d.createElement("span", {

style: {

    width: 0,
    height: 0,
    display: "flex",
    overflow: "hidden",
    opacity: 0
},
"aria-live": "polite"
}, "".concat(Dt.join(", "))), Wn, Rn, jn)
}
return d.forwardRef(W)
};
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
u = r(n(34197)),
c = r(n(33557)),
s = r(n(103002)),
f = function(e, t) {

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
d = f,
p = r(n(730722)),
v = r(n(926108)),
h = n(703701),
y = r(n(166861)),
m = r(n(915795)),
g = r(n(514185)),
b = r(n(690863)),
w = n(543862),
k = n(857612),
C = r(n(17965)),
E = r(n(871344)),
x = r(n(116853)),
_ = r(n(924060)),
O = n(402060),
P = r(n(90046)),
M = r(n(482646)),
S = r(n(474887));
var N = ["removeIcon",
    "placeholder",
    "autoFocus",
    "maxTagCount",
    "maxTagTextLength",
    "maxTagPlaceholder",
    "choiceTransitionName",
    "onInputKeyDown",
    "tabIndex"]
}
