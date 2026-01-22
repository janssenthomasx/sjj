/**
 * Module: module_23557
 * Original ID: 23557
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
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
l = r(n(166861)),
u = r(n(730722));

function c(e, t) {

    var n,
    r = e.prefixCls,
    a = e.id,
    c = e.active,
    s = e.rtl,
    f = e.tab,
    d = f.key,
    p = f.tab,
    v = f.disabled,
    h = f.closeIcon,
    y = e.tabBarGutter,
    m = e.tabPosition,
    g = e.closable,
    b = e.renderWrapper,
    w = e.removeAriaLabel,
    k = e.editable,
    C = e.onClick,
    E = e.onRemove,
    x = e.onFocus,
    _ = "".concat(r, "-tab");
    i.useEffect((function() {

        return E
    }), []);
var O = {
};
"top"   == =  m  ||  "bottom"   == =  m ? O[s ? "marginLeft" : "marginRight"] = y : O.marginBottom = y;
var P = k  &&  !1  ! ==   g  &&  !v;

function M(e) {

    v  ||  C(e)
}
var S = i.createElement("div", {

    key: d,
    ref: t,
    className: (0, l.default)(_, (n = {
    }, (0, o.default)(n, "".concat(_, "-with-remove"), P), (0, o.default)(n, "".concat(_, "-active"), c), (0, o.default)(n, "".concat(_, "-disabled"), v), n)),
style: O,
onClick: M
}, i.createElement("div", {

role: "tab",
"aria-selected": c,
id: a  &&  "".concat(a, "-tab-").concat(d),
className: "".concat(_, "-btn"),
"aria-controls": a  &&  "".concat(a, "-panel-").concat(d),
"aria-disabled": v,
tabIndex: v ? null : 0,
onClick: function(e) {

    e.stopPropagation(), M(e)
},
onKeyDown: function(e) {

    [u.default.SPACE, u.default.ENTER].includes(e.which)  &&  (e.preventDefault(), M(e))
},
onFocus: x
}, p), P  &&  i.createElement("button", {

type: "button",
"aria-label": w  ||  "remove",
tabIndex: 0,
className: "".concat(_, "-remove"),
onClick: function(e) {

    var t;
    e.stopPropagation(), (t = e).preventDefault(), t.stopPropagation(), k.onEdit("remove", {

        key: d,
        event: t
    })
}
}, h  ||  k.removeIcon  ||  "×"));
return b  &&  (S = b(S)),
S
}
t.default = i.forwardRef(c)
}
