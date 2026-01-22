/**
 * Module: CompactFields
 * Original ID: 821702
 * Exports: CompactFields
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CompactFields = void 0;
var r = i(n(304883)),
a = i(n(338082)),
o = n(581680);

function i(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var l = t.CompactFields = function(e) {

    var t = e.hex,
    n = e.rgb,
    i = e.onChange,
    l = (0, a.default)({

        default: {

            fields: {

                display: "flex",
                paddingBottom: "6px",
                paddingRight: "5px",
                position: "relative"
            },
        active: {

            position: "absolute",
            top: "6px",
            left: "5px",
            height: "9px",
            width: "9px",
            background: t
        },
    HEXwrap: {

        flex: "6",
        position: "relative"
    },
HEXinput: {

    width: "80%",
    padding: "0px",
    paddingLeft: "20%",
    border: "none",
    outline: "none",
    background: "none",
    fontSize: "12px",
    color: "#333",
    height: "16px"
},
HEXlabel: {

    display: "none"
},
RGBwrap: {

    flex: "3",
    position: "relative"
},
RGBinput: {

    width: "70%",
    padding: "0px",
    paddingLeft: "30%",
    border: "none",
    outline: "none",
    background: "none",
    fontSize: "12px",
    color: "#333",
    height: "16px"
},
RGBlabel: {

    position: "absolute",
    top: "3px",
    left: "0px",
    lineHeight: "16px",
    textTransform: "uppercase",
    fontSize: "12px",
    color: "#999"
}
}
}),
u = function(e, t) {

    e.r  ||  e.g  ||  e.b ? i({

        r: e.r  ||  n.r,
        g: e.g  ||  n.g,
        b: e.b  ||  n.b,
        source: "rgb"
    }, t) : i({

    hex: e.hex,
    source: "hex"
}, t)
};
return r.default.createElement("div", {

    style: l.fields,
    className: "flexbox-fix"
}, r.default.createElement("div", {

style: l.active
}), r.default.createElement(o.EditableInput, {

style: {

    wrap: l.HEXwrap,
    input: l.HEXinput,
    label: l.HEXlabel
},
label: "hex",
value: t,
onChange: u
}), r.default.createElement(o.EditableInput, {

style: {

    wrap: l.RGBwrap,
    input: l.RGBinput,
    label: l.RGBlabel
},
label: "r",
value: n.r,
onChange: u
}), r.default.createElement(o.EditableInput, {

style: {

    wrap: l.RGBwrap,
    input: l.RGBinput,
    label: l.RGBlabel
},
label: "g",
value: n.g,
onChange: u
}), r.default.createElement(o.EditableInput, {

style: {

    wrap: l.RGBwrap,
    input: l.RGBinput,
    label: l.RGBlabel
},
label: "b",
value: n.b,
onChange: u
}))
};
t.default = l
}
