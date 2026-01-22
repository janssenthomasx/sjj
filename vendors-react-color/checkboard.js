/**
 * Module: Checkboard
 * Original ID: 311982
 * Exports: Checkboard
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Checkboard = void 0;
var r = i(n(304883)),
a = i(n(338082)),
o = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}(n(2397));

function i(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var l = t.Checkboard = function(e) {

    var t = e.white,
    n = e.grey,
    i = e.size,
    l = e.renderers,
    u = e.borderRadius,
    c = e.boxShadow,
    s = (0, a.default)({

        default: {

            grid: {

                borderRadius: u,
                boxShadow: c,
                absolute: "0px 0px 0px 0px",
                background: "url(" + o.get(t, n, i, l.canvas) + ") center left"
            }
    }
});
return r.default.createElement("div", {

    style: s.grid
})
};
l.defaultProps = {

    size: 8,
    white: "transparent",
    grey: "rgba(0, 0, 0, .08)",
    renderers: {
    }
},
t.default = l
}
