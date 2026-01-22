/**
 * Module: module_317613
 * Original ID: 317613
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
i = r(t(33557)),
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
c = r(t(166861)),
s = r(t(730722)),
u = r(t(465925)),
d = r(t(988528));
n.default = function(e) {

    var n = e.prefixCls,
    t = e["aria-label"],
    r = e.className,
    a = e.style,
    f = e.direction,
    p = e.maxLength,
    m = e.autoSize,
    h = void 0   == =  m  ||  m,
    b = e.value,
    g = e.onSave,
    v = e.onCancel,
    y = l.useRef(),
    w = l.useRef(!1),
    x = l.useRef(),
    k = l.useState(b),
    O = (0, i.default)(k, 2),
    E = O[0],
    C = O[1];
    l.useEffect((function() {

        C(b)
    }), [b]),
l.useEffect((function() {

    if (y.current  &&  y.current.resizableTextArea) {

        var e = y.current.resizableTextArea.textArea;
        e.focus();
        var n = e.value.length;
        e.setSelectionRange(n, n)
    }
}), []);
var P = function() {

    g(E.trim())
},
_ = (0, c.default)(n, "".concat(n, "-edit-content"), (0, o.default)({
}, "".concat(n, "-rtl"), "rtl"   == =  f), r);
return l.createElement("div", {

    className: _,
    style: a
}, l.createElement(d.default, {

ref: y,
maxLength: p,
value: E,
onChange: function(e) {

    var n = e.target;
    C(n.value.replace(/[\n\r]/g, ""))
},
onKeyDown: function(e) {

    var n = e.keyCode;
    w.current  ||  (x.current = n)
},
onKeyUp: function(e) {

    var n = e.keyCode,
    t = e.ctrlKey,
    r = e.altKey,
    a = e.metaKey,
    o = e.shiftKey;
    x.current  ! ==   n  ||  w.current  ||  t  ||  r  ||  a  ||  o  ||  (n   == =  s.default.ENTER ? P() : n   == =  s.default.ESC  &&  v())
},
onCompositionStart: function() {

    w.current = !0
},
onCompositionEnd: function() {

    w.current = !1
},
onBlur: function() {

    P()
},
"aria-label": t,
autoSize: h
}), l.createElement(u.default, {

className: "".concat(n, "-edit-content-confirm")
}))
}
}
