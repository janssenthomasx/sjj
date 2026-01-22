/**
 * Module: Slider
 * Original ID: 531971
 * Exports: Slider
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Slider = void 0;
var r = s(n(304883)),
a = s(n(526209)),
o = s(n(338082)),
i = s(n(308579)),
l = n(581680),
u = s(n(402003)),
c = s(n(147086));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.Slider = function(e) {

    var t = e.hsl,
    n = e.onChange,
    a = e.pointer,
    c = e.styles,
    s = void 0   == =  c ? {
    } : c,
f = e.className,
d = void 0   == =  f ? "" : f,
p = (0, o.default)((0, i.default)({

    default: {

        hue: {

            height: "12px",
            position: "relative"
        },
    Hue: {

        radius: "2px"
    }
}
}, s));
return r.default.createElement("div", {

    style: p.wrap  ||  {
    },
className: "slider-picker " + d
}, r.default.createElement("div", {

style: p.hue
}, r.default.createElement(l.Hue, {

style: p.Hue,
hsl: t,
pointer: a,
onChange: n
})), r.default.createElement("div", {

style: p.swatches
}, r.default.createElement(u.default, {

hsl: t,
onClick: n
})))
};
f.propTypes = {

    styles: a.default.object
},
f.defaultProps = {

    pointer: c.default,
    styles: {
    }
},
t.default = (0, l.ColorWrap)(f)
}
