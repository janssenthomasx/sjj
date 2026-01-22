/**
 * Module: CompactColor
 * Original ID: 841532
 * Exports: CompactColor
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CompactColor = void 0;
var r = l(n(304883)),
a = l(n(338082)),
o = l(n(922918)),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.CompactColor = function(e) {

    var t = e.color,
    n = e.onClick,
    l = void 0   == =  n ? function() {
    } : n,
u = e.onSwatchHover,
c = e.active,
s = (0, a.default)({

    default: {

        color: {

            background: t,
            width: "15px",
            height: "15px",
            float: "left",
            marginRight: "5px",
            marginBottom: "5px",
            position: "relative",
            cursor: "pointer"
        },
    dot: {

        absolute: "5px 5px 5px 5px",
        background: o.default.getContrastingColor(t),
        borderRadius: "50%",
        opacity: "0"
    }
},
active: {

    dot: {

        opacity: "1"
    }
},
"color-#FFFFFF": {

    color: {

        boxShadow: "inset 0 0 0 1px #ddd"
    },
dot: {

    background: "#000"
}
},
transparent: {

    dot: {

        background: "#000"
    }
}
}, {

active: c,
"color-#FFFFFF": "#FFFFFF"   == =  t,
transparent: "transparent"   == =  t
});
return r.default.createElement(i.Swatch, {

    style: s.color,
    color: t,
    onClick: l,
    onHover: u,
    focusStyle: {

        boxShadow: "0 0 4px " + t
    }
}, r.default.createElement("div", {

style: s.dot
}))
};
t.default = u
}
