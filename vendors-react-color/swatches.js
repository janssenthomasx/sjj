/**
 * Module: Swatches
 * Original ID: 945661
 * Exports: Swatches
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Swatches = void 0;
var r = d(n(304883)),
a = d(n(526209)),
o = d(n(338082)),
i = d(n(845049)),
l = d(n(308579)),
u = d(n(922918)),
c = function(e) {

    if (e  &&  e.__esModule) return e;
    var t = {
    };
if (null  !=  e)
for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n]);
return t.default = e,
t
}(n(534524)),
s = n(581680),
f = d(n(838654));

function d(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var p = t.Swatches = function(e) {

    var t = e.width,
    n = e.height,
    a = e.onChange,
    c = e.onSwatchHover,
    d = e.colors,
    p = e.hex,
    v = e.styles,
    h = void 0   == =  v ? {
    } : v,
y = e.className,
m = void 0   == =  y ? "" : y,
g = (0, o.default)((0, l.default)({

    default: {

        picker: {

            width: t,
            height: n
        },
    overflow: {

        height: n,
        overflowY: "scroll"
    },
body: {

    padding: "16px 0 6px 16px"
},
clear: {

    clear: "both"
}
}
}, h)),
b = function(e, t) {

    u.default.isValidHex(e)  &&  a({

        hex: e,
        source: "hex"
    }, t)
};
return r.default.createElement("div", {

    style: g.picker,
    className: "swatches-picker " + m
}, r.default.createElement(s.Raised, null, r.default.createElement("div", {

style: g.overflow
}, r.default.createElement("div", {

style: g.body
}, (0, i.default)(d, (function(e) {

return r.default.createElement(f.default, {

    key: e.toString(),
    group: e,
    active: p,
    onClick: b,
    onSwatchHover: c
})
})), r.default.createElement("div", {

style: g.clear
})))))
};
p.propTypes = {

    width: a.default.oneOfType([a.default.string, a.default.number]),
    height: a.default.oneOfType([a.default.string, a.default.number]),
    colors: a.default.arrayOf(a.default.arrayOf(a.default.string)),
    styles: a.default.object
},
p.defaultProps = {

    width: 320,
    height: 240,
    colors: [
        [c.red[900],
            c.red[700],
            c.red[500],
            c.red[300],
            c.red[100]],
        [c.pink[900],
            c.pink[700],
            c.pink[500],
            c.pink[300],
            c.pink[100]],
        [c.purple[900],
            c.purple[700],
            c.purple[500],
            c.purple[300],
            c.purple[100]],
        [c.deepPurple[900],
            c.deepPurple[700],
            c.deepPurple[500],
            c.deepPurple[300],
            c.deepPurple[100]],
        [c.indigo[900],
            c.indigo[700],
            c.indigo[500],
            c.indigo[300],
            c.indigo[100]],
        [c.blue[900],
            c.blue[700],
            c.blue[500],
            c.blue[300],
            c.blue[100]],
        [c.lightBlue[900],
            c.lightBlue[700],
            c.lightBlue[500],
            c.lightBlue[300],
            c.lightBlue[100]],
        [c.cyan[900],
            c.cyan[700],
            c.cyan[500],
            c.cyan[300],
            c.cyan[100]],
        [c.teal[900],
            c.teal[700],
            c.teal[500],
            c.teal[300],
            c.teal[100]],
        ["#194D33",
            c.green[700],
            c.green[500],
            c.green[300],
            c.green[100]],
        [c.lightGreen[900],
            c.lightGreen[700],
            c.lightGreen[500],
            c.lightGreen[300],
            c.lightGreen[100]],
        [c.lime[900],
            c.lime[700],
            c.lime[500],
            c.lime[300],
            c.lime[100]],
        [c.yellow[900],
            c.yellow[700],
            c.yellow[500],
            c.yellow[300],
            c.yellow[100]],
        [c.amber[900],
            c.amber[700],
            c.amber[500],
            c.amber[300],
            c.amber[100]],
        [c.orange[900],
            c.orange[700],
            c.orange[500],
            c.orange[300],
            c.orange[100]],
        [c.deepOrange[900],
            c.deepOrange[700],
            c.deepOrange[500],
            c.deepOrange[300],
            c.deepOrange[100]],
        [c.brown[900],
            c.brown[700],
            c.brown[500],
            c.brown[300],
            c.brown[100]],
        [c.blueGrey[900],
            c.blueGrey[700],
            c.blueGrey[500],
            c.blueGrey[300],
            c.blueGrey[100]],
        ["#000000",
            "#525252",
            "#969696",
            "#D9D9D9",
            "#FFFFFF"]
    ],
styles: {
}
},
t.default = (0, s.ColorWrap)(p)
}
