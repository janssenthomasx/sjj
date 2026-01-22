/**
 * Module: PositionTooltip
 * Original ID: 625860
 * Exports: PositionTooltip
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PositionTooltip = function(e) {

    var t = e.targetRect,
    n = e.children,
    o = e.className,
    r = e.arrowClassName,
    l = e.hideArrow,
    s = void 0  ! ==   l  &&  l,
    c = e.visible,
    u = e.onClosed,
    d = e.arrowWidth,
    p = void 0   == =  d ? 22 : d,
    g = e.transitionDuration,
    m = void 0   == =  g ? 400 : g,
    h = (0, i.useState)({

        left: 0,
        top: 0,
        arrowLeft: 0
    }),
f = (0, a.default)(h, 2),
v = f[0],
y = f[1],
b = (0, i.useState)(!1),
_ = (0, a.default)(b, 2),
S = _[0],
w = _[1],
C = (0, i.useRef)(null),
k = (0, i.useMemo)((function() {

    return C.current ? {

        wrapperStyle: {

            left: v.left,
            top: S ? v.top : (null  ==  t ? void 0 : t.y) + (null  ==  t ? void 0 : t.height) / 2,
            transformOrigin: "".concat(v.arrowLeft + p / 2, "px 0%"),
            opacity: S ? 1 : 0,
            transitionDuration: "".concat(m, "ms")
        },
    arrowStyle: {

        left: v.arrowLeft,
        width: p / Math.sqrt(2),
        height: p / Math.sqrt(2)
    }
} : {
}
}), [v, S, t]);
return (0, i.useEffect)((function() {

    ! function() {

        if (C.current) {

            var e = C.current.clientWidth,
            n = document.body.clientWidth;
            if (!t) return void y({

                left: n - e - 10,
                top: 48,
                arrowLeft: 0
            });
        var o = t.x + t.width / 2 - e / 2;
        o < 0  &&  (o = 0), o + e > n - 10  &&  (o = n - 10 - e);
        var a = t.y + t.height + 6,
        i = t.x + t.width / 2 - o - p / 2 + 2;
        y({

            left: o,
            top: a,
            arrowLeft: i
        })
}
}(), setTimeout((function() {

w(c)
}), 10)
}), [t]),
(0, i.useEffect)((function() {

    if (!c) {

        var e = function() {

            var t;
            null   == =  (t = C.current)  ||  void 0   == =  t  ||  t.removeEventListener("transitionend", e), null  ==  u  ||  u()
        };
    w(!1), setTimeout((function() {

        e()
    }), m + 100)
}
}), [c]),
React.createElement("div", {

    className: "position-tooltip-wrapper ".concat(o, " ").concat(S ? "show" : ""),
    ref: C,
    style: k.wrapperStyle
}, !s  &&  React.createElement("div", {

className: "position-tooltip-arrow ".concat(r  ||  ""),
style: k.arrowStyle
}), n)
};
var a = o(n(416996));
n(845110);
var i = n(304883)
}
