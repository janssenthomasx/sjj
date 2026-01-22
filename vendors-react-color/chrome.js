/**
 * Module: Chrome
 * Original ID: 575133
 * Exports: Chrome
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Chrome = void 0;
var r = f(n(304883)),
a = f(n(526209)),
o = f(n(338082)),
i = f(n(308579)),
l = n(581680),
u = f(n(630276)),
c = f(n(759608)),
s = f(n(985216));

function f(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var d = t.Chrome = function(e) {

    var t = e.width,
    n = e.onChange,
    a = e.disableAlpha,
    f = e.rgb,
    d = e.hsl,
    p = e.hsv,
    v = e.hex,
    h = e.renderers,
    y = e.styles,
    m = void 0   == =  y ? {
    } : y,
g = e.className,
b = void 0   == =  g ? "" : g,
w = (0, o.default)((0, i.default)({

    default: {

        picker: {

            width: t,
            background: "#fff",
            borderRadius: "2px",
            boxShadow: "0 0 2px rgba(0, 0, 0, .3), 0 4px 8px rgba(0, 0, 0, .3)",
            boxSizing: "initial",
            fontFamily: "Menlo"
        },
    saturation: {

        width: "100%",
        paddingBottom: "55%",
        position: "relative",
        borderRadius: "2px 2px 0 0",
        overflow: "hidden"
    },
Saturation: {

    radius: "2px 2px 0 0"
},
body: {

    padding: "16px 16px 12px"
},
controls: {

    display: "flex"
},
color: {

    width: "32px"
},
swatch: {

    marginTop: "6px",
    width: "16px",
    height: "16px",
    borderRadius: "8px",
    position: "relative",
    overflow: "hidden"
},
active: {

    absolute: "0px 0px 0px 0px",
    borderRadius: "8px",
    boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, .1)",
    background: "rgba(" + f.r + ", " + f.g + ", " + f.b + ", " + f.a + ")",
    zIndex: "2"
},
toggles: {

    flex: "1"
},
hue: {

    height: "10px",
    position: "relative",
    marginBottom: "8px"
},
Hue: {

    radius: "2px"
},
alpha: {

    height: "10px",
    position: "relative"
},
Alpha: {

    radius: "2px"
}
},
disableAlpha: {

    color: {

        width: "22px"
    },
alpha: {

    display: "none"
},
hue: {

    marginBottom: "0px"
},
swatch: {

    width: "10px",
    height: "10px",
    marginTop: "0px"
}
}
}, m), {

disableAlpha: a
});
return r.default.createElement("div", {

    style: w.picker,
    className: "chrome-picker " + b
}, r.default.createElement("div", {

style: w.saturation
}, r.default.createElement(l.Saturation, {

style: w.Saturation,
hsl: d,
hsv: p,
pointer: s.default,
onChange: n
})), r.default.createElement("div", {

style: w.body
}, r.default.createElement("div", {

style: w.controls,
className: "flexbox-fix"
}, r.default.createElement("div", {

style: w.color
}, r.default.createElement("div", {

style: w.swatch
}, r.default.createElement("div", {

style: w.active
}), r.default.createElement(l.Checkboard, {

renderers: h
}))), r.default.createElement("div", {

style: w.toggles
}, r.default.createElement("div", {

style: w.hue
}, r.default.createElement(l.Hue, {

style: w.Hue,
hsl: d,
pointer: c.default,
onChange: n
})), r.default.createElement("div", {

style: w.alpha
}, r.default.createElement(l.Alpha, {

style: w.Alpha,
rgb: f,
hsl: d,
pointer: c.default,
renderers: h,
onChange: n
})))), r.default.createElement(u.default, {

rgb: f,
hsl: d,
hex: v,
onChange: n,
disableAlpha: a
})))
};
d.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    disableAlpha: a.default.bool,
    styles: a.default.object
},
d.defaultProps = {

    width: 225,
    disableAlpha: !1,
    styles: {
    }
},
t.default = (0, l.ColorWrap)(d)
}
