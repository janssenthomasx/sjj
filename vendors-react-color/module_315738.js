/**
 * Module: module_315738
 * Original ID: 315738
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(103002)),
l = r(n(564919)),
u = r(n(33557)),
c = function(e, t) {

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
s = r(n(730722)),
f = r(n(779255)),
d = r(n(645954)),
p = r(n(166861)),
v = r(n(9430)),
h = r(n(17965));
var y = function(e, t) {

    var n = e.prefixCls,
    r = e.id,
    a = e.flattenOptions,
    y = e.childrenAsData,
    m = e.values,
    g = e.searchValue,
    b = e.multiple,
    w = e.defaultActiveFirstOption,
    k = e.height,
    C = e.itemHeight,
    E = e.notFoundContent,
    x = e.open,
    _ = e.menuItemSelectedIcon,
    O = e.virtual,
    P = e.onSelect,
    M = e.onToggleOpen,
    S = e.onActiveValue,
    N = e.onScroll,
    D = e.onMouseEnter,
    j = "".concat(n, "-item"),
    T = (0, d.default)((function() {

        return a
    }), [x, a], (function(e, t) {

    return t[0]  &&  e[1]  ! ==   t[1]
})),
R = c.useRef(null),
A = function(e) {

    e.preventDefault()
},
I = function(e) {

    R.current  &&  R.current.scrollTo({

        index: e
    })
},
W = function(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1, n = T.length, r = 0; r < n; r  +=  1) {

        var a = (e + r * t + n) % n,
        o = T[a],
        i = o.group,
        l = o.data;
        if (!i  &&  !l.disabled) return a
    }
return -1
},
K = c.useState((function() {

    return W(0)
})),
L = (0, u.default)(K, 2),
F = L[0],
V = L[1],
H = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    V(e);
    var n = {

        source: t ? "keyboard" : "mouse"
    },
r = T[e];
r ? S(r.data.value, e, n) : S(null, -1, n)
};
c.useEffect((function() {

    H(!1  ! ==   w ? W(0) : -1)
}), [T.length, g]),
c.useEffect((function() {

    var e, t = setTimeout((function() {

        if (!b  &&  x  &&  1   == =  m.size) {

            var e = Array.from(m)[0],
            t = T.findIndex((function(t) {

                return t.data.value   == =  e
            }));
        H(t), I(t)
    }
}));
x  &&  (null   == =  (e = R.current)  ||  void 0   == =  e  ||  e.scrollTo(void 0));
return function() {

    return clearTimeout(t)
}
}), [x]);
var B = function(e) {

    void 0  ! ==   e  &&  P(e, {

        selected: !m.has(e)
    }),
b  ||  M(!1)
};
if (c.useImperativeHandle(t, (function() {

    return {

        onKeyDown: function(e) {

            var t = e.which;
            switch (t) {

                case s.default.UP:
                case s.default.DOWN:
                var n = 0;
                if (t   == =  s.default.UP ? n = -1 : t   == =  s.default.DOWN  &&  (n = 1), 0  ! ==   n) {

                    var r = W(F + n, n);
                    I(r), H(r, !0)
                }
            break;
            case s.default.ENTER:
            var a = T[F];
            a  &&  !a.data.disabled ? B(a.data.value) : B(void 0), x  &&  e.preventDefault();
            break;
            case s.default.ESC:
            M(!1), x  &&  e.stopPropagation()
        }
},
onKeyUp: function() {
},
scrollTo: function(e) {

    I(e)
}
}
})), 0   == =  T.length) return c.createElement("div", {

role: "listbox",
id: "".concat(r, "_list"),
className: "".concat(j, "-empty"),
onMouseDown: A
}, E);

function U(e) {

    var t = T[e];
    if (!t) return null;
    var n = t.data  ||  {
    },
a = n.value,
o = n.label,
i = n.children,
u = (0, f.default)(n, !0),
s = y ? i : o;
return t ? c.createElement("div", (0, l.default)({

    "aria-label": "string"  ==  typeof s ? s : null
}, u, {

key: e,
role: "option",
id: "".concat(r, "_list_").concat(e),
"aria-selected": m.has(a)
}), a) : null
}
return c.createElement(c.Fragment, null, c.createElement("div", {

    role: "listbox",
    id: "".concat(r, "_list"),
    style: {

        height: 0,
        width: 0,
        overflow: "hidden"
    }
}, U(F - 1), U(F), U(F + 1)), c.createElement(v.default, {

itemKey: "key",
ref: R,
data: T,
height: k,
itemHeight: C,
fullHeight: !1,
onMouseDown: A,
onScroll: N,
virtual: O,
onMouseEnter: D
}, (function(e, t) {

var n, r = e.group,
a = e.groupOption,
u = e.data,
s = u.label,
f = u.key;
if (r) return c.createElement("div", {

    className: (0, p.default)(j, "".concat(j, "-group"))
}, void 0  ! ==   s ? s : f);
var d = u.disabled,
v = u.value,
g = u.title,
b = u.children,
w = u.style,
k = u.className,
C = (0, i.default)(u, ["disabled", "value", "title", "children", "style", "className"]),
E = m.has(v),
x = "".concat(j, "-option"),
O = (0, p.default)(j, x, k, (n = {
}, (0, o.default)(n, "".concat(x, "-grouped"), a), (0, o.default)(n, "".concat(x, "-active"), F   == =  t  &&  !d), (0, o.default)(n, "".concat(x, "-disabled"), d), (0, o.default)(n, "".concat(x, "-selected"), E), n)),
P = !_  ||  "function"  ==  typeof _  ||  E,
M = (y ? b : s)  ||  v,
S = "string"  ==  typeof M  ||  "number"  ==  typeof M ? M.toString() : void 0;
return void 0  ! ==   g  &&  (S = g), c.createElement("div", (0, l.default)({
}, C, {

"aria-selected": E,
className: O,
title: S,
onMouseMove: function() {

    F   == =  t  ||  d  ||  H(t)
},
onClick: function() {

    d  ||  B(v)
},
style: w
}), c.createElement("div", {

className: "".concat(x, "-content")
}, M), c.isValidElement(_)  ||  E, P  &&  c.createElement(h.default, {

className: "".concat(j, "-option-state"),
customizeIcon: _,
customizeIconProps: {

    isSelected: E
}
}, E ? "✓" : null))
})))
},
m = c.forwardRef(y);
m.displayName = "OptionList";
t.default = m
}
