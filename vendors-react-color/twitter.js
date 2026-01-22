/**
 * Module: Twitter
 * Original ID: 565307
 * Exports: Twitter
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Twitter = void 0;
var r = s(n(304883)),
a = s(n(526209)),
o = s(n(338082)),
i = s(n(845049)),
l = s(n(308579)),
u = s(n(922918)),
c = n(581680);

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.Twitter = function(e) {

    var t = e.onChange,
    n = e.onSwatchHover,
    a = e.hex,
    s = e.colors,
    f = e.width,
    d = e.triangle,
    p = e.styles,
    v = void 0   == =  p ? {
    } : p,
h = e.className,
y = void 0   == =  h ? "" : h,
m = (0, o.default)((0, l.default)({

    default: {

        card: {

            width: f,
            background: "#fff",
            border: "0 solid rgba(0, 0, 0, 0.25)",
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.25)",
            borderRadius: "4px",
            position: "relative"
        },
    body: {

        padding: "15px 9px 9px 15px"
    },
label: {

    fontSize: "18px",
    color: "#fff"
},
triangle: {

    width: "0px",
    height: "0px",
    borderStyle: "solid",
    borderWidth: "0 9px 10px 9px",
    borderColor: "transparent transparent #fff transparent",
    position: "absolute"
},
triangleShadow: {

    width: "0px",
    height: "0px",
    borderStyle: "solid",
    borderWidth: "0 9px 10px 9px",
    borderColor: "transparent transparent rgba(0, 0, 0, .1) transparent",
    position: "absolute"
},
hash: {

    background: "#F0F0F0",
    height: "30px",
    width: "30px",
    borderRadius: "4px 0 0 4px",
    float: "left",
    color: "#98A1A4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
},
input: {

    width: "100px",
    fontSize: "14px",
    color: "#666",
    border: "0px",
    outline: "none",
    height: "28px",
    boxShadow: "inset 0 0 0 1px #F0F0F0",
    boxSizing: "content-box",
    borderRadius: "0 4px 4px 0",
    float: "left",
    paddingLeft: "8px"
},
swatch: {

    width: "30px",
    height: "30px",
    float: "left",
    borderRadius: "4px",
    margin: "0 6px 6px 0"
},
clear: {

    clear: "both"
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

        top: "-10px",
        left: "12px"
    },
triangleShadow: {

    top: "-11px",
    left: "12px"
}
},
"top-right-triangle": {

    triangle: {

        top: "-10px",
        right: "12px"
    },
triangleShadow: {

    top: "-11px",
    right: "12px"
}
}
}, v), {

"hide-triangle": "hide"   == =  d,
"top-left-triangle": "top-left"   == =  d,
"top-right-triangle": "top-right"   == =  d
}),
g = function(e, n) {

    u.default.isValidHex(e)  &&  t({

        hex: e,
        source: "hex"
    }, n)
};
return r.default.createElement("div", {

    style: m.card,
    className: "twitter-picker " + y
}, r.default.createElement("div", {

style: m.triangleShadow
}), r.default.createElement("div", {

style: m.triangle
}), r.default.createElement("div", {

style: m.body
}, (0, i.default)(s, (function(e, t) {

return r.default.createElement(c.Swatch, {

    key: t,
    color: e,
    hex: e,
    style: m.swatch,
    onClick: g,
    onHover: n,
    focusStyle: {

        boxShadow: "0 0 4px " + e
    }
})
})), r.default.createElement("div", {

style: m.hash
}, "#"), r.default.createElement(c.EditableInput, {

label: null,
style: {

    input: m.input
},
value: a.replace("#", ""),
onChange: g
}), r.default.createElement("div", {

style: m.clear
})))
};
f.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    triangle: a.default.oneOf(["hide", "top-left", "top-right"]),
    colors: a.default.arrayOf(a.default.string),
    styles: a.default.object
},
f.defaultProps = {

    width: 276,
    colors: ["#FF6900",
        "#FCB900",
        "#7BDCB5",
        "#00D084",
        "#8ED1FC",
        "#0693E3",
        "#ABB8C3",
        "#EB144C",
        "#F78DA7",
        "#9900EF"],
    triangle: "top-left",
    styles: {
    }
},
t.default = (0, c.ColorWrap)(f)
}
