/**
 * Module: module_404097
 * Original ID: 404097
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(336441)),
i = r(t(34197)),
l = r(t(446170)),
c = r(t(564919)),
s = r(t(33557)),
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
d = u,
f = r(t(808119)),
p = r(t(166861)),
m = t(426206),
h = r(t(156839)),
b = t(703701),
g = r(t(606595)),
v = r(t(427652)),
y = t(367524),
w = t(784745),
x = r(t(420020)),
k = r(t(130979)),
O = r(t(609901)),
E = t(650081),
C = t(278104),
P = t(608650),
_ = r(t(815304)),
M = r(t(677116));
var j = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
S = ((0, w.tuple)("success", "warning", "error", "validating", ""), d.memo((function(e) {

    return e.children
}), (function(e, n) {

return e.value   == =  n.value  &&  e.update   == =  n.update
})));
n.default = function(e) {

    var n = e.name,
    t = e.fieldKey,
    r = e.noStyle,
    a = e.dependencies,
    w = e.prefixCls,
    N = e.style,
    I = e.className,
    T = e.shouldUpdate,
    D = e.hasFeedback,
    R = e.help,
    z = e.rules,
    A = e.validateStatus,
    W = e.children,
    L = e.required,
    F = e.label,
    B = e.messageVariables,
    U = e.trigger,
    H = void 0   == =  U ? "onChange" : U,
    Y = e.validateTrigger,
    X = e.hidden,
    q = j(e, ["name", "fieldKey", "noStyle", "dependencies", "prefixCls", "style", "className", "shouldUpdate", "hasFeedback", "help", "rules", "validateStatus", "children", "required", "label", "messageVariables", "trigger", "validateTrigger", "hidden"]),
    V = (0, u.useRef)(!1),
    K = (0, u.useContext)(y.ConfigContext).getPrefixCls,
    $ = (0, u.useContext)(E.FormContext),
    Z = $.name,
    G = $.requiredMark,
    J = (0, u.useContext)(E.FormItemContext).updateItemErrors,
    Q = d.useState(!!R),
    ee = (0, s.default)(Q, 2),
    ne = ee[0],
    te = ee[1],
    re = (0, _.default)({
    }),
ae = (0, s.default)(re, 2),
oe = ae[0],
ie = ae[1],
le = (0, u.useContext)(h.default).validateTrigger,
ce = void 0  ! ==   Y ? Y : le;

function se(e) {

    V.current  ||  te(e)
}
var ue = function(e) {

    return null   == =  e  &&  (0, x.default)(!1, "Form.Item", "`null` is passed as `name` property"),
    !(null  ==  e)
}(n),
de = (0, u.useRef)([]);
d.useEffect((function() {

    return function() {

        V.current = !0, J(de.current.join("__SPLIT__"), [])
    }
}), []);
var fe = K("form", w),
pe = r ? J : function(e, n) {

    ie((function() {

        var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
        };
    return (0, f.default)(t[e], n) ? t : (0, c.default)((0, c.default)({
    }, t), (0, l.default)({
}, e, n))
}))
},
me = (0, M.default)();

function he(n, t, a, o) {

    var s,
    u;
    if (r  &&  !X) return n;
    var f,
    m = [];
    Object.keys(oe).forEach((function(e) {

        m = [].concat((0, i.default)(m), (0, i.default)(oe[e]  ||  []))
    })),
null  !=  R ? f = (0, C.toArray)(R) : (f = a ? a.errors : [], f = [].concat((0, i.default)(f), (0, i.default)(m)));
var h = "";
void 0  ! ==   A ? h = A : (null  ==  a ? void 0 : a.validating) ? h = "validating" : (null   == =  (u = null  ==  a ? void 0 : a.errors)  ||  void 0   == =  u ? void 0 : u.length)  ||  m.length ? h = "error" : (null  ==  a ? void 0 : a.touched)  &&  (h = "success");
var b = (s = {
}, (0, l.default)(s, "".concat(fe, "-item"), !0), (0, l.default)(s, "".concat(fe, "-item-with-help"), ne  ||  R), (0, l.default)(s, "".concat(I), !!I), (0, l.default)(s, "".concat(fe, "-item-has-feedback"), h  &&  D), (0, l.default)(s, "".concat(fe, "-item-has-success"), "success"   == =  h), (0, l.default)(s, "".concat(fe, "-item-has-warning"), "warning"   == =  h), (0, l.default)(s, "".concat(fe, "-item-has-error"), "error"   == =  h), (0, l.default)(s, "".concat(fe, "-item-is-validating"), "validating"   == =  h), (0, l.default)(s, "".concat(fe, "-item-hidden"), X), s);
return d.createElement(v.default, (0, c.default)({

    className: (0, p.default)(b),
    style: N,
    key: "row"
}, (0, g.default)(q, ["colon", "extra", "getValueFromEvent", "getValueProps", "htmlFor", "id", "initialValue", "isListField", "labelAlign", "labelCol", "normalize", "preserve", "tooltip", "validateFirst", "valuePropName", "wrapperCol", "_internalItemRender"])), d.createElement(k.default, (0, c.default)({

htmlFor: t,
required: o,
requiredMark: G
}, e, {

prefixCls: fe
})), d.createElement(O.default, (0, c.default)({
}, e, a, {

errors: f,
prefixCls: fe,
status: h,
onDomErrorVisibleChange: se,
validateStatus: h
}), d.createElement(E.FormItemContext.Provider, {

value: {

    updateItemErrors: pe
}
}, n)))
}
var be = "function"  ==  typeof W,
ge = (0, u.useRef)(0);
if (ge.current  +=  1, !ue  &&  !be  &&  !a) return he(W);
var ve = {
};
return "string"  ==  typeof F  &&  (ve.label = F),
B  &&  (ve = (0, c.default)((0, c.default)({
}, ve), B)),
d.createElement(m.Field, (0, c.default)({
}, e, {

messageVariables: ve,
trigger: H,
validateTrigger: ce,
onReset: function() {

    se(!1)
}
}), (function(l, s, u) {

var f = s.errors,
p = (0, C.toArray)(n).length  &&  s ? s.name : [],
m = (0, C.getFieldId)(p, Z);
if (r) {

    if (de.current = (0, i.default)(p), t) {

        var h = Array.isArray(t) ? t : [t];
        de.current = [].concat((0, i.default)(p.slice(0, -1)), (0, i.default)(h))
    }
J(de.current.join("__SPLIT__"), f)
}
var g = void 0  ! ==   L ? L : !(!z  ||  !z.some((function(e) {

    if (e  &&  "object"   == =  (0, o.default)(e)  &&  e.required) return !0;
    if ("function"  ==  typeof e) {

        var n = e(u);
        return n  &&  n.required
    }
return !1
}))),
v = (0, c.default)({
}, l),
y = null;
if ((0, x.default)(!(T  &&  a), "Form.Item", "`shouldUpdate` and `dependencies` shouldn't be used together. See https://ant.design/components/form/#dependencies."), Array.isArray(W)  &&  ue)(0, x.default)(!1, "Form.Item", "`children` is array of render props cannot have `name`."), y = W;
else if (be  &&  (!T  &&  !a  ||  ue))(0, x.default)(!(!T  &&  !a), "Form.Item", "`children` of render props only work with `shouldUpdate` or `dependencies`."), (0, x.default)(!ue, "Form.Item", "Do not use `name` with `children` of render props since it's not a field.");
else if (!a  ||  be  ||  ue)
if ((0, P.isValidElement)(W)) {

    (0, x.default)(void 0   == =  W.props.defaultValue, "Form.Item", "`defaultValue` will not work on controlled Field. You should use `initialValues` of Form instead.");
    var w = (0, c.default)((0, c.default)({
    }, W.props), v);
w.id  ||  (w.id = m), (0, b.supportRef)(W)  &&  (w.ref = me(p, W)), new Set([].concat((0, i.default)((0, C.toArray)(H)), (0, i.default)((0, C.toArray)(ce)))).forEach((function(e) {

    w[e] = function() {

        for (var n, t, r, a, o, i = arguments.length, l = new Array(i), c = 0; c < i; c++) l[c] = arguments[c];
        null   == =  (r = v[e])  ||  void 0   == =  r  ||  (n = r).call.apply(n, [v].concat(l)), null   == =  (o = (a = W.props)[e])  ||  void 0   == =  o  ||  (t = o).call.apply(t, [a].concat(l))
    }
})), y = d.createElement(S, {

value: v[e.valuePropName  ||  "value"],
update: ge.current
}, (0, P.cloneElement)(W, w))
} else be  &&  (T  ||  a)  &&  !ue ? y = W(u) : ((0, x.default)(!p.length, "Form.Item", "`name` is only used for validate React element. If you are using Form.Item as layout display, please remove `name` instead."), y = W);
else(0, x.default)(!1, "Form.Item", "Must set `name` or use render props when `dependencies` is set.");
return he(y, m, s, g)
}))
}
}
