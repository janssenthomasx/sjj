/**
 * Module: Slider
 * Original ID: 726105
 * Exports: Slider
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Slider = function(e) {

    var t = e.width,
    n = e.height,
    o = e.children,
    l = e.theme,
    s = void 0   == =  l ? "light" : l,
    c = e.autoSlider,
    u = void 0   == =  c  ||  c;
    if (!o) return null;
    var d = (0, i.useMemo)((function() {

        return React.Children.count(o)
    }), [o]),
p = (0, i.useMemo)((function() {

    var e = React.Children.toArray(o),
    a = e.map((function(e) {

        return React.createElement("div", {

            className: "slider-item-wrapper",
            style: {

                width: t,
                height: n
            }
    }, e)
}));
return a.splice(0, 0, React.createElement("div", {

    className: "slider-item-wrapper",
    style: {

        width: t,
        height: n
    }
}, e[e.length - 1])), a.push(React.createElement("div", {

className: "slider-item-wrapper",
style: {

    width: t,
    height: n
}
}, e[0])), a
}), [o]),
g = (0, i.useState)(0),
m = (0, a.default)(g, 2),
h = m[0],
f = m[1],
v = (0, i.useState)(!1),
y = (0, a.default)(v, 2),
b = y[0],
_ = y[1],
S = (0, i.createRef)();

function w() {

    f((function(e) {

        return e + 1
    }))
}(0, i.useEffect)((function() {

b  &&  (_(!1), x())
}), [h]);
var C = (0, i.useState)({
}),
k = (0, a.default)(C, 1)[0];

function x() {

    if (!k.timer  &&  u) return k.timer = window.setInterval((function() {

        w()
    }), 5e3),
P
}

function P() {

    clearInterval(k.timer),
    k.timer = void 0
}(0, i.useEffect)((function() {

return u ? x() : P(), P
}), [u]);
var E = (0, i.useMemo)((function() {

    return new Array(d).fill(1).map((function(e, t) {

        var n = h;
        return n  <=  -1  &&  (n = d - 1), n  >=  d  &&  (n = 0), React.createElement("div", {

            onMouseEnter: function() {

                P(), f(t)
            },
        onMouseLeave: function() {

            x()
        },
    className: "bar ".concat(n   == =  t ? "current" : "")
})
}))
}), [d, h]),
T = {

    transform: "translate(".concat(-t * (h + 1), "px, 0)"),
    transition: b ? "none" : "transform ".concat(300, "ms linear")
};
return React.createElement("div", {

    className: "slider-wrapper ".concat(s)
}, React.createElement("div", {

className: "slider-content",
style: {

    width: t,
    height: n
}
}, React.createElement("div", {

className: "slider-items-wrapper",
ref: S,
onTransitionEnd: function() {

    h  >=  d ? (P(), _(!0), f(0)) : h  <=  -1  &&  (P(), _(!0), f(d - 1))
},
style: T
}, p)), 1   == =  d ? "" : React.createElement(React.Fragment, null, React.createElement("div", {

className: "left-arrow arrow",
onMouseEnter: function() {

    P()
},
onMouseLeave: function() {

    x()
},
onClick: function() {

    f((function(e) {

        return e - 1
    }))
}
}, React.createElement(r.Icons, {

type: "hs_xiao_danjiantou_zuo"
})), React.createElement("div", {

className: "right-arrow arrow",
onMouseEnter: function() {

    P()
},
onMouseLeave: function() {

    x()
},
onClick: function() {

    return w()
}
}, React.createElement(r.Icons, {

type: "hs_xiao_danjiantou_you"
}))), 1   == =  d ? "" : React.createElement("div", {

className: "slider-navigation"
}, E))
};
var a = o(n(416996)),
i = n(304883),
r = n(678797);
n(986205)
}
