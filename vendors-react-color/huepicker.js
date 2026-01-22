/**
 * Module: HuePicker
 * Original ID: 907519
 * Exports: HuePicker
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HuePicker = void 0;
var r = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
a = s(n(304883)),
o = s(n(526209)),
i = s(n(338082)),
l = s(n(308579)),
u = n(581680),
c = s(n(661538));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.HuePicker = function(e) {

    var t = e.width,
    n = e.height,
    o = e.onChange,
    c = e.hsl,
    s = e.direction,
    f = e.pointer,
    d = e.styles,
    p = void 0   == =  d ? {
    } : d,
v = e.className,
h = void 0   == =  v ? "" : v,
y = (0, i.default)((0, l.default)({

    default: {

        picker: {

            position: "relative",
            width: t,
            height: n
        },
    hue: {

        radius: "2px"
    }
}
}, p));
return a.default.createElement("div", {

    style: y.picker,
    className: "hue-picker " + h
}, a.default.createElement(u.Hue, r({
}, y.hue, {

hsl: c,
pointer: f,
onChange: function(e) {

    return o({

        a: 1,
        h: e.h,
        l: .5,
        s: 1
    })
},
direction: s
})))
};
f.propTypes = {

    styles: o.default.object
},
f.defaultProps = {

    width: "316px",
    height: "16px",
    direction: "horizontal",
    pointer: c.default,
    styles: {
    }
},
t.default = (0, u.ColorWrap)(f)
}
