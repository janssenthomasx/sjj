/**
 * Module: Block
 * Original ID: 500659
 * Exports: Block
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Block = void 0;
var r = s(n(304883)),
a = s(n(526209)),
o = s(n(338082)),
i = s(n(308579)),
l = s(n(922918)),
u = n(581680),
c = s(n(846275));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.Block = function(e) {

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
m = "transparent"   == =  a,
g = function(e, n) {

    l.default.isValidHex(e)  &&  t({

        hex: e,
        source: "hex"
    }, n)
},
b = (0, o.default)((0, i.default)({

    default: {

        card: {

            width: f,
            background: "#fff",
            boxShadow: "0 1px rgba(0, 0, 0, .1)",
            borderRadius: "6px",
            position: "relative"
        },
    head: {

        height: "110px",
        background: a,
        borderRadius: "6px 6px 0 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"
    },
body: {

    padding: "10px"
},
label: {

    fontSize: "18px",
    color: l.default.getContrastingColor(a),
    position: "relative"
},
triangle: {

    width: "0px",
    height: "0px",
    borderStyle: "solid",
    borderWidth: "0 10px 10px 10px",
    borderColor: "transparent transparent " + a + " transparent",
    position: "absolute",
    top: "-10px",
    left: "50%",
    marginLeft: "-10px"
},
input: {

    width: "100%",
    fontSize: "12px",
    color: "#666",
    border: "0px",
    outline: "none",
    height: "22px",
    boxShadow: "inset 0 0 0 1px #ddd",
    borderRadius: "4px",
    padding: "0 7px",
    boxSizing: "border-box"
}
},
"hide-triangle": {

    triangle: {

        display: "none"
    }
}
}, v), {

"hide-triangle": "hide"   == =  d
});
return r.default.createElement("div", {

    style: b.card,
    className: "block-picker " + y
}, r.default.createElement("div", {

style: b.triangle
}), r.default.createElement("div", {

style: b.head
}, m  &&  r.default.createElement(u.Checkboard, {

borderRadius: "6px 6px 0 0"
}), r.default.createElement("div", {

style: b.label
}, a)), r.default.createElement("div", {

style: b.body
}, r.default.createElement(c.default, {

colors: s,
onClick: g,
onSwatchHover: n
}), r.default.createElement(u.EditableInput, {

style: {

    input: b.input
},
value: a,
onChange: g
})))
};
f.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    colors: a.default.arrayOf(a.default.string),
    triangle: a.default.oneOf(["top", "hide"]),
    styles: a.default.object
},
f.defaultProps = {

    width: 170,
    colors: ["#D9E3F0",
        "#F47373",
        "#697689",
        "#37D67A",
        "#2CCCE4",
        "#555555",
        "#dce775",
        "#ff8a65",
        "#ba68c8"],
    triangle: "top",
    styles: {
    }
},
t.default = (0, u.ColorWrap)(f)
}
