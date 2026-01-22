/**
 * Module: Sketch
 * Original ID: 241233
 * Exports: Sketch
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch = void 0;
var r = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
a = f(n(304883)),
o = f(n(526209)),
i = f(n(338082)),
l = f(n(308579)),
u = n(581680),
c = f(n(499640)),
s = f(n(695306));

function f(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var d = t.Sketch = function(e) {

    var t = e.width,
    n = e.rgb,
    o = e.hex,
    f = e.hsv,
    d = e.hsl,
    p = e.onChange,
    v = e.onSwatchHover,
    h = e.disableAlpha,
    y = e.presetColors,
    m = e.renderers,
    g = e.styles,
    b = void 0   == =  g ? {
    } : g,
w = e.className,
k = void 0   == =  w ? "" : w,
C = (0, i.default)((0, l.default)({

    default: r({

        picker: {

            width: t,
            padding: "10px 10px 0",
            boxSizing: "initial",
            background: "#fff",
            borderRadius: "4px",
            boxShadow: "0 0 0 1px rgba(0, 0, 0, .15), 0 8px 16px rgba(0, 0, 0, .15)"
        },
    saturation: {

        width: "100%",
        paddingBottom: "75%",
        position: "relative",
        overflow: "hidden"
    },
Saturation: {

    radius: "3px",
    shadow: "inset 0 0 0 1px rgba(0, 0, 0, .15), inset 0 0 4px rgba(0, 0, 0, .25)"
},
controls: {

    display: "flex"
},
sliders: {

    padding: "4px 0",
    flex: "1"
},
color: {

    width: "24px",
    height: "24px",
    position: "relative",
    marginTop: "4px",
    marginLeft: "4px",
    borderRadius: "3px"
},
activeColor: {

    absolute: "0px 0px 0px 0px",
    borderRadius: "2px",
    background: "rgba(" + n.r + ", " + n.g + ", " + n.b + ", " + n.a + ")",
    boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, .15), inset 0 0 4px rgba(0, 0, 0, .25)"
},
hue: {

    position: "relative",
    height: "10px",
    overflow: "hidden"
},
Hue: {

    radius: "2px",
    shadow: "inset 0 0 0 1px rgba(0, 0, 0, .15), inset 0 0 4px rgba(0, 0, 0, .25)"
},
alpha: {

    position: "relative",
    height: "10px",
    marginTop: "4px",
    overflow: "hidden"
},
Alpha: {

    radius: "2px",
    shadow: "inset 0 0 0 1px rgba(0, 0, 0, .15), inset 0 0 4px rgba(0, 0, 0, .25)"
}
}, b),
disableAlpha: {

    color: {

        height: "10px"
    },
hue: {

    height: "10px"
},
alpha: {

    display: "none"
}
}
}, b), {

disableAlpha: h
});
return a.default.createElement("div", {

    style: C.picker,
    className: "sketch-picker " + k
}, a.default.createElement("div", {

style: C.saturation
}, a.default.createElement(u.Saturation, {

style: C.Saturation,
hsl: d,
hsv: f,
onChange: p
})), a.default.createElement("div", {

style: C.controls,
className: "flexbox-fix"
}, a.default.createElement("div", {

style: C.sliders
}, a.default.createElement("div", {

style: C.hue
}, a.default.createElement(u.Hue, {

style: C.Hue,
hsl: d,
onChange: p
})), a.default.createElement("div", {

style: C.alpha
}, a.default.createElement(u.Alpha, {

style: C.Alpha,
rgb: n,
hsl: d,
renderers: m,
onChange: p
}))), a.default.createElement("div", {

style: C.color
}, a.default.createElement(u.Checkboard, null), a.default.createElement("div", {

style: C.activeColor
}))), a.default.createElement(c.default, {

rgb: n,
hsl: d,
hex: o,
onChange: p,
disableAlpha: h
}), a.default.createElement(s.default, {

colors: y,
onClick: p,
onSwatchHover: v
}))
};
d.propTypes = {

    disableAlpha: o.default.bool,
    width: o.default.oneOfType([o.default.string, o.default.number]),
    styles: o.default.object
},
d.defaultProps = {

    disableAlpha: !1,
    width: 200,
    styles: {
    },
presetColors: ["#D0021B",
    "#F5A623",
    "#F8E71C",
    "#8B572A",
    "#7ED321",
    "#417505",
    "#BD10E0",
    "#9013FE",
    "#4A90E2",
    "#50E3C2",
    "#B8E986",
    "#000000",
    "#4A4A4A",
    "#9B9B9B",
    "#FFFFFF"]
},
t.default = (0, u.ColorWrap)(d)
}
