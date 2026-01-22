/**
 * Module: SwatchesColor
 * Original ID: 377806
 * Exports: SwatchesColor
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SwatchesColor = void 0;
var r = u(n(304883)),
a = u(n(338082)),
o = u(n(922918)),
i = n(581680),
l = u(n(295669));

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = t.SwatchesColor = function(e) {

    var t = e.color,
    n = e.onClick,
    u = void 0   == =  n ? function() {
    } : n,
c = e.onSwatchHover,
s = e.first,
f = e.last,
d = e.active,
p = (0, a.default)({

    default: {

        color: {

            width: "40px",
            height: "24px",
            cursor: "pointer",
            background: t,
            marginBottom: "1px"
        },
    check: {

        color: o.default.getContrastingColor(t),
        marginLeft: "8px",
        display: "none"
    }
},
first: {

    color: {

        overflow: "hidden",
        borderRadius: "2px 2px 0 0"
    }
},
last: {

    color: {

        overflow: "hidden",
        borderRadius: "0 0 2px 2px"
    }
},
active: {

    check: {

        display: "block"
    }
},
"color-#FFFFFF": {

    color: {

        boxShadow: "inset 0 0 0 1px #ddd"
    },
check: {

    color: "#333"
}
},
transparent: {

    check: {

        color: "#333"
    }
}
}, {

first: s,
last: f,
active: d,
"color-#FFFFFF": "#FFFFFF"   == =  t,
transparent: "transparent"   == =  t
});
return r.default.createElement(i.Swatch, {

    color: t,
    style: p.color,
    onClick: u,
    onHover: c,
    focusStyle: {

        boxShadow: "0 0 4px " + t
    }
}, r.default.createElement("div", {

style: p.check
}, r.default.createElement(l.default, null)))
};
t.default = c
}
