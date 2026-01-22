/**
 * Module: module_715075
 * Original ID: 715075
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(929216)),
u = r(n(447006)),
c = r(n(556071)),
s = r(n(664245)),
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
d = r(n(166861)),
p = r(n(652917)),
v = r(n(345182)),
h = r(n(768122));
var y = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n() {

        var e;
        (0, l.default)(this, n);
        for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
        return (e = t.call.apply(t, [this].concat(a))).handleItemClick = function() {

            var t = e.props,
            n = t.onItemClick,
            r = t.panelKey;
            "function"  ==  typeof n  &&  n(r)
        },
    e.handleKeyPress = function(t) {

        "Enter"  ! ==   t.key  &&  13  ! ==   t.keyCode  &&  13  ! ==   t.which  ||  e.handleItemClick()
    },
e
}
return (0, u.default)(n, [{

        key: "shouldComponentUpdate",
        value: function(e) {

            return !(0, v.default)(this.props, e)
        }
}, {

key: "render",
value: function() {

    var e, t, n = this,
    r = this.props,
    a = r.className,
    l = r.id,
    u = r.style,
    c = r.prefixCls,
    s = r.header,
    v = r.headerClass,
    y = r.children,
    m = r.isActive,
    g = r.showArrow,
    b = r.destroyInactivePanel,
    w = r.accordion,
    k = r.forceRender,
    C = r.openMotion,
    E = r.expandIcon,
    x = r.extra,
    _ = r.collapsible,
    O = "disabled"   == =  _,
    P = (0, d.default)("".concat(c, "-header"), (e = {
    }, (0, i.default)(e, v, v), (0, i.default)(e, "".concat(c, "-header-collapsible-only"), "header"   == =  _), e)),
M = (0, d.default)((t = {
}, (0, i.default)(t, "".concat(c, "-item"), !0), (0, i.default)(t, "".concat(c, "-item-active"), m), (0, i.default)(t, "".concat(c, "-item-disabled"), O), t), a),
S = f.createElement("i", {

    className: "arrow"
});
g  &&  "function"  ==  typeof E  &&  (S = E(this.props));
var N = null  !=  x  &&  "boolean"  !=  typeof x;
return f.createElement("div", {

    className: M,
    style: u,
    id: l
}, f.createElement("div", {

className: P,
onClick: function() {

    return "header"  ! ==   _  &&  n.handleItemClick()
},
role: w ? "tab" : "button",
tabIndex: O ? -1 : 0,
"aria-expanded": m,
onKeyPress: this.handleKeyPress
}, g  &&  S, "header"   == =  _ ? f.createElement("span", {

onClick: this.handleItemClick,
className: "".concat(c, "-header-text")
}, s) : s, N  &&  f.createElement("div", {

className: "".concat(c, "-extra")
}, x)), f.createElement(p.default, (0, o.default)({

visible: m,
leavedClassName: "".concat(c, "-content-hidden")
}, C, {

forceRender: k,
removeOnLeave: b
}), (function(e, t) {

var n = e.className,
r = e.style;
return f.createElement(h.default, {

    ref: t,
    prefixCls: c,
    className: n,
    style: r,
    isActive: m,
    forceRender: k,
    role: w ? "tabpanel" : null
}, y)
})))
}
}]),
n
}(f.Component);
y.defaultProps = {

    showArrow: !0,
    isActive: !1,
    onItemClick: function() {
    },
headerClass: "",
forceRender: !1
};
t.default = y
}
