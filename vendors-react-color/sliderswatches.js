/**
 * Module: SliderSwatches
 * Original ID: 402003
 * Exports: SliderSwatches
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SliderSwatches = void 0;
var r = i(n(304883)),
a = i(n(338082)),
o = i(n(227567));

function i(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var l = t.SliderSwatches = function(e) {

    var t = e.onClick,
    n = e.hsl,
    i = (0, a.default)({

        default: {

            swatches: {

                marginTop: "20px"
            },
        swatch: {

            boxSizing: "border-box",
            width: "20%",
            paddingRight: "1px",
            float: "left"
        },
    clear: {

        clear: "both"
    }
}
}),
l = .1;
return r.default.createElement("div", {

    style: i.swatches
}, r.default.createElement("div", {

style: i.swatch
}, r.default.createElement(o.default, {

hsl: n,
offset: ".80",
active: Math.abs(n.l - .8) < l  &&  Math.abs(n.s - .5) < l,
onClick: t,
first: !0
})), r.default.createElement("div", {

style: i.swatch
}, r.default.createElement(o.default, {

hsl: n,
offset: ".65",
active: Math.abs(n.l - .65) < l  &&  Math.abs(n.s - .5) < l,
onClick: t
})), r.default.createElement("div", {

style: i.swatch
}, r.default.createElement(o.default, {

hsl: n,
offset: ".50",
active: Math.abs(n.l - .5) < l  &&  Math.abs(n.s - .5) < l,
onClick: t
})), r.default.createElement("div", {

style: i.swatch
}, r.default.createElement(o.default, {

hsl: n,
offset: ".35",
active: Math.abs(n.l - .35) < l  &&  Math.abs(n.s - .5) < l,
onClick: t
})), r.default.createElement("div", {

style: i.swatch
}, r.default.createElement(o.default, {

hsl: n,
offset: ".20",
active: Math.abs(n.l - .2) < l  &&  Math.abs(n.s - .5) < l,
onClick: t,
last: !0
})), r.default.createElement("div", {

style: i.clear
}))
};
t.default = l
}
