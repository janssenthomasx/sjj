/**
 * Module: module_514185
 * Original ID: 514185
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(33557)),
l = function(e, t) {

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
u = l,
c = r(n(730722)),
s = r(n(478816)),
f = r(n(304668)),
d = r(n(871344));
var p = function(e, t) {

    var n = (0, l.useRef)(null),
    r = (0, l.useRef)(!1),
    a = e.prefixCls,
    p = e.multiple,
    v = e.open,
    h = e.mode,
    y = e.showSearch,
    m = e.tokenWithEnter,
    g = e.onSearch,
    b = e.onSearchSubmit,
    w = e.onToggleOpen,
    k = e.onInputKeyDown,
    C = e.domRef;
    u.useImperativeHandle(t, (function() {

        return {

            focus: function() {

                n.current.focus()
            },
        blur: function() {

            n.current.blur()
        }
}
}));
var E = (0, d.default)(0),
x = (0, i.default)(E, 2),
_ = x[0],
O = x[1],
P = (0, l.useRef)(null),
M = function(e) {

    !1  ! ==   g(e, !0, r.current)  &&  w(!0)
},
S = {

    inputRef: n,
    onInputKeyDown: function(e) {

        var t = e.which;
        t  ! ==   c.default.UP  &&  t  ! ==   c.default.DOWN  ||  e.preventDefault(),
        k  &&  k(e),
        t  ! ==   c.default.ENTER  ||  "tags"  ! ==   h  ||  r.current  ||  v  ||  b(e.target.value),
        [c.default.SHIFT,
            c.default.TAB,
            c.default.BACKSPACE,
            c.default.ESC].includes(t)  ||  w(!0)
    },
onInputMouseDown: function() {

    O(!0)
},
onInputChange: function(e) {

    var t = e.target.value;
    if (m  &&  P.current  &&  /[\r\n]/.test(P.current)) {

        var n = P.current.replace(/[\r\n]+$/, "").replace(/\r\n/g, " ").replace(/[\r\n]/g, " ");
        t = t.replace(n, P.current)
    }
P.current = null,
M(t)
},
onInputPaste: function(e) {

    var t = e.clipboardData.getData("text");
    P.current = t
},
onInputCompositionStart: function() {

    r.current = !0
},
onInputCompositionEnd: function(e) {

    r.current = !1,
    "combobox"  ! ==   h  &&  M(e.target.value)
}
},
N = p ? u.createElement(s.default, (0, o.default)({
}, e, S)) : u.createElement(f.default, (0, o.default)({
}, e, S));
return u.createElement("div", {

    ref: C,
    className: "".concat(a, "-selector"),
    onClick: function(e) {

        e.target  ! ==   n.current  &&  (void 0  ! ==   document.body.style.msTouchAction ? setTimeout((function() {

            n.current.focus()
        })) : n.current.focus())
},
onMouseDown: function(e) {

    var t = _();
    e.target   == =  n.current  ||  t  ||  e.preventDefault(), ("combobox"   == =  h  ||  y  &&  t)  &&  v  ||  (v  &&  g("", !0, !1), w())
}
}, N)
},
v = u.forwardRef(p);
v.displayName = "Selector";
t.default = v
}
