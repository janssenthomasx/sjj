/**
 * Module: Swatch
 * Original ID: 496626
 * Exports: Swatch
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Swatch = void 0;
var r = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
a = u(n(304883)),
o = u(n(338082)),
i = n(834781),
l = u(n(311982));

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = t.Swatch = function(e) {

    var t = e.color,
    n = e.style,
    i = e.onClick,
    u = void 0   == =  i ? function() {
    } : i,
c = e.onHover,
s = e.title,
f = void 0   == =  s ? t : s,
d = e.children,
p = e.focus,
v = e.focusStyle,
h = void 0   == =  v ? {
} : v,
y = "transparent"   == =  t,
m = (0, o.default)({

    default: {

        swatch: r({

            background: t,
            height: "100%",
            width: "100%",
            cursor: "pointer",
            position: "relative",
            outline: "none"
        }, n, p ? h : {
    })
}
}),
g = {
};
return c  &&  (g.onMouseOver = function(e) {

    return c(t, e)
}),
a.default.createElement("div", r({

    style: m.swatch,
    onClick: function(e) {

        return u(t, e)
    },
title: f,
tabIndex: 0,
onKeyDown: function(e) {

    return 13   == =  e.keyCode  &&  u(t, e)
}
}, g), d, y  &&  a.default.createElement(l.default, {

borderRadius: m.swatch.borderRadius,
boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.1)"
}))
};
t.default = (0, i.handleFocus)(c)
}
