/**
 * Module: CircleSwatch
 * Original ID: 788377
 * Exports: CircleSwatch
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CircleSwatch = void 0;
var r = l(n(304883)),
a = n(338082),
o = l(a),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.CircleSwatch = function(e) {

    var t = e.color,
    n = e.onClick,
    a = e.onSwatchHover,
    l = e.hover,
    u = e.active,
    c = e.circleSize,
    s = e.circleSpacing,
    f = (0, o.default)({

        default: {

            swatch: {

                width: c,
                height: c,
                marginRight: s,
                marginBottom: s,
                transform: "scale(1)",
                transition: "100ms transform ease"
            },
        Swatch: {

            borderRadius: "50%",
            background: "transparent",
            boxShadow: "inset 0 0 0 " + c / 2 + "px " + t,
            transition: "100ms box-shadow ease"
        }
},
hover: {

    swatch: {

        transform: "scale(1.2)"
    }
},
active: {

    Swatch: {

        boxShadow: "inset 0 0 0 3px " + t
    }
}
}, {

hover: l,
active: u
});
return r.default.createElement("div", {

    style: f.swatch
}, r.default.createElement(i.Swatch, {

style: f.Swatch,
color: t,
onClick: n,
onHover: a,
focusStyle: {

    boxShadow: f.Swatch.boxShadow + ", 0 0 5px " + t
}
}))
};
u.defaultProps = {

    circleSize: 28,
    circleSpacing: 14
},
t.default = (0, a.handleHover)(u)
}
