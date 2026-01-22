/**
 * Module: module_451991
 * Original ID: 451991
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(336441)),
i = f(n(304883)),
l = f(n(948284)),
u = r(n(502504)),
c = n(892950),
s = n(857612);

function f(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (f = function(e, t) {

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
t.default = function(e) {

    var t = e.mode,
    n = e.options,
    r = e.children,
    a = e.backfill,
    f = e.allowClear,
    d = e.placeholder,
    p = e.getInputElement,
    v = e.showSearch,
    h = e.onSearch,
    y = e.defaultOpen,
    m = e.autoFocus,
    g = e.labelInValue,
    b = e.value,
    w = e.inputValue,
    k = e.optionLabelProp,
    C = "multiple"   == =  t  ||  "tags"   == =  t,
    E = void 0  ! ==   v ? v : C  ||  "combobox"   == =  t,
    x = n  ||  (0, c.convertChildrenToData)(r);
    if ((0, l.default)("tags"  ! ==   t  ||  x.every((function(e) {

        return !e.disabled
    })), "Please avoid setting option to disabled in tags mode since user can always type text as tag."), "tags"   == =  t  ||  "combobox"   == =  t) {

    var _ = x.some((function(e) {

        return e.options ? e.options.some((function(e) {

            return "number"  ==  typeof("value" in e ? e.value : e.key)
        })) : "number"  ==  typeof("value" in e ? e.value : e.key)
}));
(0, l.default)(!_, "`value` of Option should not use number type when `mode` is `tags` or `combobox`.")
}
if ((0, l.default)("combobox"  ! ==   t  ||  !k, "`combobox` mode not support `optionLabelProp`. Please set `value` on Option directly."), (0, l.default)("combobox"   == =  t  ||  !a, "`backfill` only works with `combobox` mode."), (0, l.default)("combobox"   == =  t  ||  !p, "`getInputElement` only work with `combobox` mode."), (0, l.noteOnce)("combobox"  ! ==   t  ||  !p  ||  !f  ||  !d, "Customize `getInputElement` should customize clear and placeholder logic instead of configuring `allowClear` and `placeholder`."), h  &&  !E  &&  "combobox"  ! ==   t  &&  "tags"  ! ==   t  &&  (0, l.default)(!1, "`onSearch` should work with `showSearch` instead of use alone."), (0, l.noteOnce)(!y  ||  m, "`defaultOpen` makes Select open without focus which means it will not close by click outside. You can set `autoFocus` if needed."), null  !=  b) {

    var O = (0, s.toArray)(b);
    (0, l.default)(!g  ||  O.every((function(e) {

        return "object"   == =  (0, o.default)(e)  &&  ("key" in e  ||  "value" in e)
    })), "`value` should in shape of `{

    value: string | number, label?: ReactNode
}` when you set `labelInValue` to `true`"),
(0, l.default)(!C  ||  Array.isArray(b), "`value` should be array when `mode` is `multiple` or `tags`")
}
if (r) {

    var P = null;
    (0, u.default)(r).some((function(e) {

        if (!i.isValidElement(e)  ||  !e.type) return !1;
        var t = e.type;
        return !t.isSelectOption  &&  (t.isSelectOptGroup ? !(0, u.default)(e.props.children).every((function(t) {

            return !(i.isValidElement(t)  &&  e.type  &&  !t.type.isSelectOption)  ||  (P = t.type, !1)
        })) : (P = t, !0))
})),
P  &&  (0, l.default)(!1, "`children` should be `Select.Option` or `Select.OptGroup` instead of `".concat(P.displayName  ||  P.name  ||  P, "`.")),
(0, l.default)(void 0   == =  w, "`inputValue` is deprecated, please use `searchValue` instead.")
}
}
}
