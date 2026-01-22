/**
 * Module: module_988528
 * Original ID: 988528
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
l = r(t(564919)),
c = r(t(446170)),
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
d = r(t(950407)),
f = r(t(606595)),
p = r(t(166861)),
m = r(t(915795)),
h = r(t(606192)),
b = t(367524),
g = t(566576),
v = r(t(552160));
var y = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
w = u.forwardRef((function(e, n) {

    var t, r = e.prefixCls,
    a = e.bordered,
    w = void 0   == =  a  ||  a,
    x = e.showCount,
    k = void 0  ! ==   x  &&  x,
    O = e.maxLength,
    E = e.className,
    C = e.style,
    P = e.size,
    _ = y(e, ["prefixCls", "bordered", "showCount", "maxLength", "className", "style", "size"]),
    M = u.useContext(b.ConfigContext),
    j = M.getPrefixCls,
    S = M.direction,
    N = u.useContext(v.default),
    I = u.useRef(null),
    T = u.useRef(null),
    D = (0, m.default)(_.defaultValue, {

        value: _.value
    }),
R = (0, s.default)(D, 2),
z = R[0],
A = R[1],
W = u.useRef(_.value);
u.useEffect((function() {

    void 0   == =  _.value  &&  W.current   == =  _.value  ||  (A(_.value), W.current = _.value)
}), [_.value, W.current]);
var L = function(e, n) {

    void 0   == =  _.value  &&  (A(e), null  ==  n  ||  n())
},
F = j("input", r);
u.useImperativeHandle(n, (function() {

    var e;
    return {

        resizableTextArea: null   == =  (e = I.current)  ||  void 0   == =  e ? void 0 : e.resizableTextArea,
        focus: function(e) {

            var n, t;
            (0, g.triggerFocus)(null   == =  (t = null   == =  (n = I.current)  ||  void 0   == =  n ? void 0 : n.resizableTextArea)  ||  void 0   == =  t ? void 0 : t.textArea, e)
        },
    blur: function() {

        var e;
        return null   == =  (e = I.current)  ||  void 0   == =  e ? void 0 : e.blur()
    }
}
}));
var B = u.createElement(d.default, (0, l.default)({
}, (0, f.default)(_, ["allowClear"]), {

maxLength: O,
className: (0, p.default)((t = {
}, (0, c.default)(t, "".concat(F, "-borderless"), !w), (0, c.default)(t, E, E  &&  !k), (0, c.default)(t, "".concat(F, "-sm"), "small"   == =  N  ||  "small"   == =  P), (0, c.default)(t, "".concat(F, "-lg"), "large"   == =  N  ||  "large"   == =  P), t)),
style: k ? void 0 : C,
prefixCls: F,
onChange: function(e) {

    L(e.target.value), (0, g.resolveOnChange)(I.current, e, _.onChange)
},
ref: I
})),
U = (0, g.fixControlledValue)(z),
H = Number(O) > 0;
U = H ? (0, i.default)(U).slice(0, O).join("") : U;
var Y = u.createElement(h.default, (0, l.default)({
}, _, {

prefixCls: F,
direction: S,
inputType: "text",
value: U,
element: B,
handleReset: function(e) {

    L("", (function() {

        var e;
        null   == =  (e = I.current)  ||  void 0   == =  e  ||  e.focus()
    })), (0, g.resolveOnChange)(I.current, e, _.onChange)
},
ref: T,
bordered: w
}));
if (k) {

    var X = (0, i.default)(U).length,
    q = "";
    return q = "object"   == =  (0, o.default)(k) ? k.formatter({

        count: X,
        maxLength: O
    }) : "".concat(X).concat(H ? " / ".concat(O) : ""), u.createElement("div", {

    className: (0, p.default)("".concat(F, "-textarea"), (0, c.default)({
    }, "".concat(F, "-textarea-rtl"), "rtl"   == =  S), "".concat(F, "-textarea-show-count"), E),
style: C,
"data-count": q
}, Y)
}
return Y
}));
n.default = w
}
