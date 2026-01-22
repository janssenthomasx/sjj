/**
 * Module: SketchFields
 * Original ID: 499640
 * Exports: SketchFields
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SketchFields = void 0;
var r = l(n(304883)),
a = l(n(338082)),
o = l(n(922918)),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.SketchFields = function(e) {

    var t = e.onChange,
    n = e.rgb,
    l = e.hsl,
    u = e.hex,
    c = e.disableAlpha,
    s = (0, a.default)({

        default: {

            fields: {

                display: "flex",
                paddingTop: "4px"
            },
        single: {

            flex: "1",
            paddingLeft: "6px"
        },
    alpha: {

        flex: "1",
        paddingLeft: "6px"
    },
double: {

    flex: "2"
},
input: {

    width: "80%",
    padding: "4px 10% 3px",
    border: "none",
    boxShadow: "inset 0 0 0 1px #ccc",
    fontSize: "11px"
},
label: {

    display: "block",
    textAlign: "center",
    fontSize: "11px",
    color: "#222",
    paddingTop: "3px",
    paddingBottom: "4px",
    textTransform: "capitalize"
}
},
disableAlpha: {

    alpha: {

        display: "none"
    }
}
}, {

disableAlpha: c
}),
f = function(e, r) {

    e.hex ? o.default.isValidHex(e.hex)  &&  t({

        hex: e.hex,
        source: "hex"
    }, r) : e.r  ||  e.g  ||  e.b ? t({

    r: e.r  ||  n.r,
    g: e.g  ||  n.g,
    b: e.b  ||  n.b,
    a: n.a,
    source: "rgb"
}, r) : e.a  &&  (e.a < 0 ? e.a = 0 : e.a > 100  &&  (e.a = 100), e.a  /=  100, t({

h: l.h,
s: l.s,
l: l.l,
a: e.a,
source: "rgb"
}, r))
};
return r.default.createElement("div", {

    style: s.fields,
    className: "flexbox-fix"
}, r.default.createElement("div", {

style: s.double
}, r.default.createElement(i.EditableInput, {

style: {

    input: s.input,
    label: s.label
},
label: "hex",
value: u.replace("#", ""),
onChange: f
})), r.default.createElement("div", {

style: s.single
}, r.default.createElement(i.EditableInput, {

style: {

    input: s.input,
    label: s.label
},
label: "r",
value: n.r,
onChange: f,
dragLabel: "true",
dragMax: "255"
})), r.default.createElement("div", {

style: s.single
}, r.default.createElement(i.EditableInput, {

style: {

    input: s.input,
    label: s.label
},
label: "g",
value: n.g,
onChange: f,
dragLabel: "true",
dragMax: "255"
})), r.default.createElement("div", {

style: s.single
}, r.default.createElement(i.EditableInput, {

style: {

    input: s.input,
    label: s.label
},
label: "b",
value: n.b,
onChange: f,
dragLabel: "true",
dragMax: "255"
})), r.default.createElement("div", {

style: s.alpha
}, r.default.createElement(i.EditableInput, {

style: {

    input: s.input,
    label: s.label
},
label: "a",
value: Math.round(100 * n.a),
onChange: f,
dragLabel: "true",
dragMax: "100"
})))
};
t.default = u
}
