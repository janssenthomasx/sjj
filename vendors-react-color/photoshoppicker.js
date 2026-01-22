/**
 * Module: PhotoshopPicker
 * Original ID: 139682
 * Exports: PhotoshopPicker
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PhotoshopPicker = void 0;
var r = l(n(304883)),
a = l(n(338082)),
o = l(n(922918)),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.PhotoshopPicker = function(e) {

    var t = e.onChange,
    n = e.rgb,
    l = e.hsv,
    u = e.hex,
    c = (0, a.default)({

        default: {

            fields: {

                paddingTop: "5px",
                paddingBottom: "9px",
                width: "80px",
                position: "relative"
            },
        divider: {

            height: "5px"
        },
    RGBwrap: {

        position: "relative"
    },
RGBinput: {

    marginLeft: "40%",
    width: "40%",
    height: "18px",
    border: "1px solid #888888",
    boxShadow: "inset 0 1px 1px rgba(0, 0, 0, .1), 0 1px 0 0 #ECECEC",
    marginBottom: "5px",
    fontSize: "13px",
    paddingLeft: "3px",
    marginRight: "10px"
},
RGBlabel: {

    left: "0px",
    width: "34px",
    textTransform: "uppercase",
    fontSize: "13px",
    height: "18px",
    lineHeight: "22px",
    position: "absolute"
},
HEXwrap: {

    position: "relative"
},
HEXinput: {

    marginLeft: "20%",
    width: "80%",
    height: "18px",
    border: "1px solid #888888",
    boxShadow: "inset 0 1px 1px rgba(0, 0, 0, .1), 0 1px 0 0 #ECECEC",
    marginBottom: "6px",
    fontSize: "13px",
    paddingLeft: "3px"
},
HEXlabel: {

    position: "absolute",
    top: "0px",
    left: "0px",
    width: "14px",
    textTransform: "uppercase",
    fontSize: "13px",
    height: "18px",
    lineHeight: "22px"
},
fieldSymbols: {

    position: "absolute",
    top: "5px",
    right: "-7px",
    fontSize: "13px"
},
symbol: {

    height: "20px",
    lineHeight: "22px",
    paddingBottom: "7px"
}
}
}),
s = function(e, r) {

    e["#"] ? o.default.isValidHex(e["#"])  &&  t({

        hex: e["#"],
        source: "hex"
    }, r) : e.r  ||  e.g  ||  e.b ? t({

    r: e.r  ||  n.r,
    g: e.g  ||  n.g,
    b: e.b  ||  n.b,
    source: "rgb"
}, r) : (e.h  ||  e.s  ||  e.v)  &&  t({

h: e.h  ||  l.h,
s: e.s  ||  l.s,
v: e.v  ||  l.v,
source: "hsv"
}, r)
};
return r.default.createElement("div", {

    style: c.fields
}, r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "h",
value: Math.round(l.h),
onChange: s
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "s",
value: Math.round(100 * l.s),
onChange: s
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "v",
value: Math.round(100 * l.v),
onChange: s
}), r.default.createElement("div", {

style: c.divider
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "r",
value: n.r,
onChange: s
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "g",
value: n.g,
onChange: s
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.RGBwrap,
    input: c.RGBinput,
    label: c.RGBlabel
},
label: "b",
value: n.b,
onChange: s
}), r.default.createElement("div", {

style: c.divider
}), r.default.createElement(i.EditableInput, {

style: {

    wrap: c.HEXwrap,
    input: c.HEXinput,
    label: c.HEXlabel
},
label: "#",
value: u.replace("#", ""),
onChange: s
}), r.default.createElement("div", {

style: c.fieldSymbols
}, r.default.createElement("div", {

style: c.symbol
}, "°"), r.default.createElement("div", {

style: c.symbol
}, "%"), r.default.createElement("div", {

style: c.symbol
}, "%")))
};
t.default = u
}
