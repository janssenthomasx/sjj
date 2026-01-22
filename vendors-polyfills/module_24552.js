/**
 * Module: module_24552
 * Original ID: 24552
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(564919)),
l = function(e, n) {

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
c = r(t(728160)),
s = r(t(166861)),
u = t(703701),
d = t(367524),
f = r(t(490640)),
p = r(t(420020));
var m = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
h = function(e, n) {

    var t,
    r = l.useContext(f.default),
    a = l.useContext(d.ConfigContext),
    h = a.getPrefixCls,
    b = a.direction,
    g = l.useRef(),
    v = (0, u.composeRef)(n, g);
    l.useEffect((function() {

        (0, p.default)(!("optionType" in e), "Radio", "`optionType` is only support in Radio.Group.")
    }), []);
var y = e.prefixCls,
w = e.className,
x = e.children,
k = e.style,
O = m(e, ["prefixCls", "className", "children", "style"]),
E = h("radio", y),
C = (0, i.default)({
}, O);
r  &&  (C.name = r.name, C.onChange = function(n) {

    e.onChange  &&  e.onChange(n), (null  ==  r ? void 0 : r.onChange)  &&  r.onChange(n)
}, C.checked = e.value   == =  r.value, C.disabled = e.disabled  ||  r.disabled);
var P = (0, s.default)("".concat(E, "-wrapper"), (t = {
}, (0, o.default)(t, "".concat(E, "-wrapper-checked"), C.checked), (0, o.default)(t, "".concat(E, "-wrapper-disabled"), C.disabled), (0, o.default)(t, "".concat(E, "-wrapper-rtl"), "rtl"   == =  b), t), w);
return l.createElement("label", {

    className: P,
    style: k,
    onMouseEnter: e.onMouseEnter,
    onMouseLeave: e.onMouseLeave
}, l.createElement(c.default, (0, i.default)({
}, C, {

prefixCls: E,
ref: v
})), void 0  ! ==   x ? l.createElement("span", null, x) : null)
},
b = l.forwardRef(h);
b.displayName = "Radio",
b.defaultProps = {

    type: "radio"
};
n.default = b
}
