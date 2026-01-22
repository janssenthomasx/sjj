/**
 * Module: AlphaPicker
 * Original ID: 439739
 * Exports: AlphaPicker
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AlphaPicker = void 0;
var r = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
a = u(n(304883)),
o = u(n(338082)),
i = n(581680),
l = u(n(838918));

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = t.AlphaPicker = function(e) {

    var t = e.rgb,
    n = e.hsl,
    l = e.width,
    u = e.height,
    c = e.onChange,
    s = e.direction,
    f = e.style,
    d = e.renderers,
    p = e.pointer,
    v = e.className,
    h = void 0   == =  v ? "" : v,
    y = (0, o.default)({

        default: {

            picker: {

                position: "relative",
                width: l,
                height: u
            },
        alpha: {

            radius: "2px",
            style: f
        }
}
});
return a.default.createElement("div", {

    style: y.picker,
    className: "alpha-picker " + h
}, a.default.createElement(i.Alpha, r({
}, y.alpha, {

rgb: t,
hsl: n,
pointer: p,
renderers: d,
onChange: c,
direction: s
})))
};
c.defaultProps = {

    width: "316px",
    height: "16px",
    direction: "horizontal",
    pointer: l.default
},
t.default = (0, i.ColorWrap)(c)
}
