/**
 * Module: SketchPresetColors
 * Original ID: 695306
 * Exports: SketchPresetColors
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SketchPresetColors = void 0;
var r = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
a = u(n(304883)),
o = u(n(526209)),
i = u(n(338082)),
l = n(581680);

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = t.SketchPresetColors = function(e) {

    var t = e.colors,
    n = e.onClick,
    o = void 0   == =  n ? function() {
    } : n,
u = e.onSwatchHover,
c = (0, i.default)({

    default: {

        colors: {

            margin: "0 -10px",
            padding: "10px 0 0 10px",
            borderTop: "1px solid #eee",
            display: "flex",
            flexWrap: "wrap",
            position: "relative"
        },
    swatchWrap: {

        width: "16px",
        height: "16px",
        margin: "0 10px 10px 0"
    },
swatch: {

    borderRadius: "3px",
    boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, .15)"
}
},
"no-presets": {

    colors: {

        display: "none"
    }
}
}, {

"no-presets": !t  ||  !t.length
}),
s = function(e, t) {

    o({

        hex: e,
        source: "hex"
    }, t)
};
return a.default.createElement("div", {

    style: c.colors,
    className: "flexbox-fix"
}, t.map((function(e) {

var t = "string"  ==  typeof e ? {

    color: e
} : e,
n = "" + t.color + (t.title  ||  "");
return a.default.createElement("div", {

    key: n,
    style: c.swatchWrap
}, a.default.createElement(l.Swatch, r({
}, t, {

style: c.swatch,
onClick: s,
onHover: u,
focusStyle: {

    boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, .15), 0 0 4px " + t.color
}
})))
})))
};
c.propTypes = {

    colors: o.default.arrayOf(o.default.oneOfType([o.default.string, o.default.shape({

            color: o.default.string,
            title: o.default.string
        })])).isRequired
},
t.default = c
}
