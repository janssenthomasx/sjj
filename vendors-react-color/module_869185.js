/**
 * Module: module_869185
 * Original ID: 869185
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(446170)),
l = r(n(103002)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = function(e, t) {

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
p = r(n(502504)),
v = r(n(166861)),
h = r(n(768386));
var y = ["prefixCls",
    "style",
    "className",
    "children",
    "direction",
    "type",
    "labelPlacement",
    "iconPrefix",
    "status",
    "size",
    "current",
    "progressDot",
    "stepIcon",
    "initial",
    "icons",
    "onChange"],
m = t.default = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n() {

        var e;
        return (0, u.default)(this, n),
        (e = t.apply(this, arguments)).onStepClick = function(t) {

            var n = e.props,
            r = n.onChange,
            a = n.current;
            r  &&  a  ! ==   t  &&  r(t)
        },
    e
}
return (0, c.default)(n, [{

        key: "render",
        value: function() {

            var e, t = this,
            n = this.props,
            r = n.prefixCls,
            a = n.style,
            u = void 0   == =  a ? {
            } : a,
        c = n.className,
        s = n.children,
        f = n.direction,
        h = n.type,
        m = n.labelPlacement,
        g = n.iconPrefix,
        b = n.status,
        w = n.size,
        k = n.current,
        C = n.progressDot,
        E = n.stepIcon,
        x = n.initial,
        _ = n.icons,
        O = n.onChange,
        P = (0, l.default)(n, y),
        M = "navigation"   == =  h,
        S = C ? "vertical" : m,
        N = (0, v.default)(r, "".concat(r, "-").concat(f), c, (e = {
        }, (0, i.default)(e, "".concat(r, "-").concat(w), w), (0, i.default)(e, "".concat(r, "-label-").concat(S), "horizontal"   == =  f), (0, i.default)(e, "".concat(r, "-dot"), !!C), (0, i.default)(e, "".concat(r, "-navigation"), M), e));
    return d.default.createElement("div", Object.assign({

        className: N,
        style: u
    }, P), (0, p.default)(s).map((function(e, n) {

    var a = x + n,
    i = (0, o.default)({

        stepNumber: "".concat(a + 1),
        stepIndex: a,
        key: a,
        prefixCls: r,
        iconPrefix: g,
        wrapperStyle: u,
        progressDot: C,
        stepIcon: E,
        icons: _,
        onStepClick: O  &&  t.onStepClick
    }, e.props);
return "error"   == =  b  &&  n   == =  k - 1  &&  (i.className = "".concat(r, "-next-error")), e.props.status  ||  (i.status = a   == =  k ? b : a < k ? "finish" : "wait"), i.active = a   == =  k, (0, d.cloneElement)(e, i)
})))
}
}]),
n
}(d.default.Component);
m.Step = h.default,
m.defaultProps = {

    type: "default",
    prefixCls: "rc-steps",
    iconPrefix: "rc",
    direction: "horizontal",
    labelPlacement: "horizontal",
    initial: 0,
    current: 0,
    status: "process",
    size: "",
    progressDot: !1
}
}
