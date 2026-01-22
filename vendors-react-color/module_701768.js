/**
 * Module: module_701768
 * Original ID: 701768
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.open,
    n = e.value,
    r = e.isClickOutside,
    u = e.triggerOpen,
    c = e.forwardKeyDown,
    s = e.onKeyDown,
    f = e.blurToCancel,
    d = e.onSubmit,
    p = e.onCancel,
    v = e.onFocus,
    h = e.onBlur,
    y = (0, o.useState)(!1),
    m = (0, a.default)(y, 2),
    g = m[0],
    b = m[1],
    w = (0, o.useState)(!1),
    k = (0, a.default)(w, 2),
    C = k[0],
    E = k[1],
    x = (0, o.useRef)(!1),
    _ = (0, o.useRef)(!1),
    O = (0, o.useRef)(!1),
    P = {

        onMouseDown: function() {

            b(!0),
            u(!0)
        },
    onKeyDown: function(e) {

        if (s(e, (function() {

            O.current = !0
        })), !O.current) {

        switch (e.which) {

            case i.default.ENTER:
            return t ? !1  ! ==   d()  &&  b(!0) : u(!0),
            void e.preventDefault();
            case i.default.TAB:
            return void(g  &&  t  &&  !e.shiftKey ? (b(!1), e.preventDefault()) : !g  &&  t  &&  !c(e)  &&  e.shiftKey  &&  (b(!0), e.preventDefault()));
            case i.default.ESC:
            return b(!0),
            void p()
        }
    t  ||  [i.default.SHIFT].includes(e.which) ? g  ||  c(e) : u(!0)
}
},
onFocus: function(e) {

    b(!0),
    E(!0),
    v  &&  v(e)
},
onBlur: function(e) {

    !x.current  &&  r(document.activeElement) ? (f ? setTimeout((function() {

        for (var e = document.activeElement; e  &&  e.shadowRoot;) e = e.shadowRoot.activeElement;
        r(e)  &&  p()
    }), 0) : t  &&  (u(!1), _.current  &&  d()), E(!1), h  &&  h(e)) : x.current = !1
}
};
return (0, o.useEffect)((function() {

    _.current = !1
}), [t]),
(0, o.useEffect)((function() {

    _.current = !0
}), [n]),
(0, o.useEffect)((function() {

    return (0, l.addGlobalMouseDownEvent)((function(e) {

        var n = (0, l.getTargetFromEvent)(e);
        if (t) {

            var a = r(n);
            a ? C  &&  !a  ||  u(!1) : (x.current = !0, requestAnimationFrame((function() {

                x.current = !1
            })))
    }
}))
})),
[P,
    {

        focused: C,
        typing: g
    }]
};
var a = r(n(33557)),
o = n(304883),
i = r(n(730722)),
l = n(438214)
}
