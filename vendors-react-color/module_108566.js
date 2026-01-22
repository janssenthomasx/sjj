/**
 * Module: module_108566
 * Original ID: 108566
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(33557)),
u = r(n(103002)),
c = v(n(304883)),
s = r(n(453847)),
f = v(n(156839)),
d = r(n(188211)),
p = n(880593);

function v(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (v = function(e, t) {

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
t.default = function(e, t) {

    var n = e.name,
    r = e.initialValues,
    a = e.fields,
    v = e.form,
    h = e.preserve,
    y = e.children,
    m = e.component,
    g = void 0   == =  m ? "form" : m,
    b = e.validateMessages,
    w = e.validateTrigger,
    k = void 0   == =  w ? "onChange" : w,
    C = e.onValuesChange,
    E = e.onFieldsChange,
    x = e.onFinish,
    _ = e.onFinishFailed,
    O = (0, u.default)(e, ["name", "initialValues", "fields", "form", "preserve", "children", "component", "validateMessages", "validateTrigger", "onValuesChange", "onFieldsChange", "onFinish", "onFinishFailed"]),
    P = c.useContext(d.default),
    M = (0, s.default)(v),
    S = (0, l.default)(M, 1)[0],
    N = S.getInternalHooks(f.HOOK_MARK),
    D = N.useSubscribe,
    j = N.setInitialValues,
    T = N.setCallbacks,
    R = N.setValidateMessages,
    A = N.setPreserve;
    c.useImperativeHandle(t, (function() {

        return S
    })),
c.useEffect((function() {

    return P.registerForm(n, S),
    function() {

        P.unregisterForm(n)
    }
}), [P, S, n]),
R((0, i.default)((0, i.default)({
}, P.validateMessages), b)),
T({

    onValuesChange: C,
    onFieldsChange: function(e) {

        if (P.triggerFormChange(n, e), E) {

            for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) r[a - 1] = arguments[a];
            E.apply(void 0, [e].concat(r))
        }
},
onFinish: function(e) {

    P.triggerFormFinish(n, e), x  &&  x(e)
},
onFinishFailed: _
}),
A(h);
var I = c.useRef(null);
j(r, !I.current),
I.current  ||  (I.current = !0);
var W = y,
K = "function"  ==  typeof y;
K  &&  (W = y(S.getFieldsValue(!0), S));
D(!K);
var L = c.useRef();
c.useEffect((function() {

    (0, p.isSimilar)(L.current  ||  [], a  ||  [])  ||  S.setFields(a  ||  []), L.current = a
}), [a, S]);
var F = c.useMemo((function() {

    return (0, i.default)((0, i.default)({
    }, S), {
}, {

validateTrigger: k
})
}), [S, k]),
V = c.createElement(f.default.Provider, {

    value: F
}, W);
return !1   == =  g ? V : c.createElement(g, (0, o.default)({
}, O, {

onSubmit: function(e) {

    e.preventDefault(), e.stopPropagation(), S.submit()
}
}), V)
}
}
