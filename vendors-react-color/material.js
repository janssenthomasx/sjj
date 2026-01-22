/**
 * Module: Material
 * Original ID: 508787
 * Exports: Material
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Material = void 0;
var r = u(n(304883)),
a = u(n(338082)),
o = u(n(308579)),
i = u(n(922918)),
l = n(581680);

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = t.Material = function(e) {

    var t = e.onChange,
    n = e.hex,
    u = e.rgb,
    c = e.styles,
    s = void 0   == =  c ? {
    } : c,
f = e.className,
d = void 0   == =  f ? "" : f,
p = (0, a.default)((0, o.default)({

    default: {

        material: {

            width: "98px",
            height: "98px",
            padding: "16px",
            fontFamily: "Roboto"
        },
    HEXwrap: {

        position: "relative"
    },
HEXinput: {

    width: "100%",
    marginTop: "12px",
    fontSize: "15px",
    color: "#333",
    padding: "0px",
    border: "0px",
    borderBottom: "2px solid " + n,
    outline: "none",
    height: "30px"
},
HEXlabel: {

    position: "absolute",
    top: "0px",
    left: "0px",
    fontSize: "11px",
    color: "#999999",
    textTransform: "capitalize"
},
Hex: {

    style: {
    }
},
RGBwrap: {

    position: "relative"
},
RGBinput: {

    width: "100%",
    marginTop: "12px",
    fontSize: "15px",
    color: "#333",
    padding: "0px",
    border: "0px",
    borderBottom: "1px solid #eee",
    outline: "none",
    height: "30px"
},
RGBlabel: {

    position: "absolute",
    top: "0px",
    left: "0px",
    fontSize: "11px",
    color: "#999999",
    textTransform: "capitalize"
},
split: {

    display: "flex",
    marginRight: "-10px",
    paddingTop: "11px"
},
third: {

    flex: "1",
    paddingRight: "10px"
}
}
}, s)),
v = function(e, n) {

    e.hex ? i.default.isValidHex(e.hex)  &&  t({

        hex: e.hex,
        source: "hex"
    }, n) : (e.r  ||  e.g  ||  e.b)  &&  t({

    r: e.r  ||  u.r,
    g: e.g  ||  u.g,
    b: e.b  ||  u.b,
    source: "rgb"
}, n)
};
return r.default.createElement(l.Raised, {

    styles: s
}, r.default.createElement("div", {

style: p.material,
className: "material-picker " + d
}, r.default.createElement(l.EditableInput, {

style: {

    wrap: p.HEXwrap,
    input: p.HEXinput,
    label: p.HEXlabel
},
label: "hex",
value: n,
onChange: v
}), r.default.createElement("div", {

style: p.split,
className: "flexbox-fix"
}, r.default.createElement("div", {

style: p.third
}, r.default.createElement(l.EditableInput, {

style: {

    wrap: p.RGBwrap,
    input: p.RGBinput,
    label: p.RGBlabel
},
label: "r",
value: u.r,
onChange: v
})), r.default.createElement("div", {

style: p.third
}, r.default.createElement(l.EditableInput, {

style: {

    wrap: p.RGBwrap,
    input: p.RGBinput,
    label: p.RGBlabel
},
label: "g",
value: u.g,
onChange: v
})), r.default.createElement("div", {

style: p.third
}, r.default.createElement(l.EditableInput, {

style: {

    wrap: p.RGBwrap,
    input: p.RGBinput,
    label: p.RGBlabel
},
label: "b",
value: u.b,
onChange: v
})))))
};
t.default = (0, l.ColorWrap)(c)
}
