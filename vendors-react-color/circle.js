/**
 * Module: Circle
 * Original ID: 744265
 * Exports: Circle
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Circle = void 0;
var r = f(n(304883)),
a = f(n(526209)),
o = f(n(338082)),
i = f(n(845049)),
l = f(n(308579)),
u = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}(n(534524)),
c = n(581680),
s = f(n(788377));

function f(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var d = t.Circle = function(e) {

    var t = e.width,
    n = e.onChange,
    a = e.onSwatchHover,
    u = e.colors,
    c = e.hex,
    f = e.circleSize,
    d = e.styles,
    p = void 0   == =  d ? {
    } : d,
v = e.circleSpacing,
h = e.className,
y = void 0   == =  h ? "" : h,
m = (0, o.default)((0, l.default)({

    default: {

        card: {

            width: t,
            display: "flex",
            flexWrap: "wrap",
            marginRight: -v,
            marginBottom: -v
        }
}
}, p)),
g = function(e, t) {

    return n({

        hex: e,
        source: "hex"
    }, t)
};
return r.default.createElement("div", {

    style: m.card,
    className: "circle-picker " + y
}, (0, i.default)(u, (function(e) {

return r.default.createElement(s.default, {

    key: e,
    color: e,
    onClick: g,
    onSwatchHover: a,
    active: c   == =  e.toLowerCase(),
    circleSize: f,
    circleSpacing: v
})
})))
};
d.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    circleSize: a.default.number,
    circleSpacing: a.default.number,
    styles: a.default.object
},
d.defaultProps = {

    width: 252,
    circleSize: 28,
    circleSpacing: 14,
    colors: [u.red[500],
        u.pink[500],
        u.purple[500],
        u.deepPurple[500],
        u.indigo[500],
        u.blue[500],
        u.lightBlue[500],
        u.cyan[500],
        u.teal[500],
        u.green[500],
        u.lightGreen[500],
        u.lime[500],
        u.yellow[500],
        u.amber[500],
        u.orange[500],
        u.deepOrange[500],
        u.brown[500],
        u.blueGrey[500]],
    styles: {
    }
},
t.default = (0, c.ColorWrap)(d)
}
