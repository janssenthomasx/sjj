/**
 * Module: Compact
 * Original ID: 401511
 * Exports: Compact
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Compact = void 0;
var r = d(n(304883)),
a = d(n(526209)),
o = d(n(338082)),
i = d(n(845049)),
l = d(n(308579)),
u = d(n(922918)),
c = n(581680),
s = d(n(841532)),
f = d(n(821702));

function d(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var p = t.Compact = function(e) {

    var t = e.onChange,
    n = e.onSwatchHover,
    a = e.colors,
    d = e.hex,
    p = e.rgb,
    v = e.styles,
    h = void 0   == =  v ? {
    } : v,
y = e.className,
m = void 0   == =  y ? "" : y,
g = (0, o.default)((0, l.default)({

    default: {

        Compact: {

            background: "#f6f6f6",
            radius: "4px"
        },
    compact: {

        paddingTop: "5px",
        paddingLeft: "5px",
        boxSizing: "initial",
        width: "240px"
    },
clear: {

    clear: "both"
}
}
}, h)),
b = function(e, n) {

    e.hex ? u.default.isValidHex(e.hex)  &&  t({

        hex: e.hex,
        source: "hex"
    }, n) : t(e, n)
};
return r.default.createElement(c.Raised, {

    style: g.Compact,
    styles: h
}, r.default.createElement("div", {

style: g.compact,
className: "compact-picker " + m
}, r.default.createElement("div", null, (0, i.default)(a, (function(e) {

return r.default.createElement(s.default, {

    key: e,
    color: e,
    active: e.toLowerCase()   == =  d,
    onClick: b,
    onSwatchHover: n
})
})), r.default.createElement("div", {

style: g.clear
})), r.default.createElement(f.default, {

hex: d,
rgb: p,
onChange: b
})))
};
p.propTypes = {

    colors: a.default.arrayOf(a.default.string),
    styles: a.default.object
},
p.defaultProps = {

    colors: ["#4D4D4D",
        "#999999",
        "#FFFFFF",
        "#F44E3B",
        "#FE9200",
        "#FCDC00",
        "#DBDF00",
        "#A4DD00",
        "#68CCCA",
        "#73D8FF",
        "#AEA1FF",
        "#FDA1FF",
        "#333333",
        "#808080",
        "#cccccc",
        "#D33115",
        "#E27300",
        "#FCC400",
        "#B0BC00",
        "#68BC00",
        "#16A5A5",
        "#009CE0",
        "#7B64FF",
        "#FA28FF",
        "#000000",
        "#666666",
        "#B3B3B3",
        "#9F0500",
        "#C45100",
        "#FB9E00",
        "#808900",
        "#194D33",
        "#0C797D",
        "#0062B1",
        "#653294",
        "#AB149E"],
    styles: {
    }
},
t.default = (0, c.ColorWrap)(p)
}
