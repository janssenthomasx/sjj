/**
 * Module: GithubSwatch
 * Original ID: 314963
 * Exports: GithubSwatch
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GithubSwatch = void 0;
var r = l(n(304883)),
a = n(338082),
o = l(a),
i = n(581680);

function l(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var u = t.GithubSwatch = function(e) {

    var t = e.hover,
    n = e.color,
    a = e.onClick,
    l = e.onSwatchHover,
    u = {

        position: "relative",
        zIndex: "2",
        outline: "2px solid #fff",
        boxShadow: "0 0 5px 2px rgba(0, 0, 0, 0.25)"
    },
c = (0, o.default)({

    default: {

        swatch: {

            width: "25px",
            height: "25px",
            fontSize: "0"
        }
},
hover: {

    swatch: u
}
}, {

hover: t
});
return r.default.createElement("div", {

    style: c.swatch
}, r.default.createElement(i.Swatch, {

color: n,
onClick: a,
onHover: l,
focusStyle: u
}))
};
t.default = (0, a.handleHover)(u)
}
