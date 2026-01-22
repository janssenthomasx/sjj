/**
 * Module: Github
 * Original ID: 138743
 * Exports: Github
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Github = void 0;
var r = s(n(304883)),
a = s(n(526209)),
o = s(n(338082)),
i = s(n(845049)),
l = s(n(308579)),
u = n(581680),
c = s(n(314963));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.Github = function(e) {

    var t = e.width,
    n = e.colors,
    a = e.onChange,
    u = e.onSwatchHover,
    s = e.triangle,
    f = e.styles,
    d = void 0   == =  f ? {
    } : f,
p = e.className,
v = void 0   == =  p ? "" : p,
h = (0, o.default)((0, l.default)({

    default: {

        card: {

            width: t,
            background: "#fff",
            border: "1px solid rgba(0, 0, 0, 0.2)",
            boxShadow: "0 3px 12px rgba(0, 0, 0, 0.15)",
            borderRadius: "4px",
            position: "relative",
            padding: "5px",
            display: "flex",
            flexWrap: "wrap"
        },
    triangle: {

        position: "absolute",
        border: "7px solid transparent",
        borderBottomColor: "#fff"
    },
triangleShadow: {

    position: "absolute",
    border: "8px solid transparent",
    borderBottomColor: "rgba(0, 0, 0, 0.15)"
}
},
"hide-triangle": {

    triangle: {

        display: "none"
    },
triangleShadow: {

    display: "none"
}
},
"top-left-triangle": {

    triangle: {

        top: "-14px",
        left: "10px"
    },
triangleShadow: {

    top: "-16px",
    left: "9px"
}
},
"top-right-triangle": {

    triangle: {

        top: "-14px",
        right: "10px"
    },
triangleShadow: {

    top: "-16px",
    right: "9px"
}
},
"bottom-left-triangle": {

    triangle: {

        top: "35px",
        left: "10px",
        transform: "rotate(180deg)"
    },
triangleShadow: {

    top: "37px",
    left: "9px",
    transform: "rotate(180deg)"
}
},
"bottom-right-triangle": {

    triangle: {

        top: "35px",
        right: "10px",
        transform: "rotate(180deg)"
    },
triangleShadow: {

    top: "37px",
    right: "9px",
    transform: "rotate(180deg)"
}
}
}, d), {

"hide-triangle": "hide"   == =  s,
"top-left-triangle": "top-left"   == =  s,
"top-right-triangle": "top-right"   == =  s,
"bottom-left-triangle": "bottom-left"   == =  s,
"bottom-right-triangle": "bottom-right"   == =  s
}),
y = function(e, t) {

    return a({

        hex: e,
        source: "hex"
    }, t)
};
return r.default.createElement("div", {

    style: h.card,
    className: "github-picker " + v
}, r.default.createElement("div", {

style: h.triangleShadow
}), r.default.createElement("div", {

style: h.triangle
}), (0, i.default)(n, (function(e) {

return r.default.createElement(c.default, {

    color: e,
    key: e,
    onClick: y,
    onSwatchHover: u
})
})))
};
f.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    colors: a.default.arrayOf(a.default.string),
    triangle: a.default.oneOf(["hide", "top-left", "top-right", "bottom-left", "bottom-right"]),
    styles: a.default.object
},
f.defaultProps = {

    width: 200,
    colors: ["#B80000",
        "#DB3E00",
        "#FCCB00",
        "#008B02",
        "#006B76",
        "#1273DE",
        "#004DCF",
        "#5300EB",
        "#EB9694",
        "#FAD0C3",
        "#FEF3BD",
        "#C1E1C5",
        "#BEDADC",
        "#C4DEF6",
        "#BED3F3",
        "#D4C4FB"],
    triangle: "top-left",
    styles: {
    }
},
t.default = (0, u.ColorWrap)(f)
}
