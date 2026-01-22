/**
 * Module: module_182454
 * Original ID: 182454
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.geekblue = t.cyan = t.blue = void 0,
t.generate = g,
t.yellow = t.volcano = t.red = t.purple = t.presetPrimaryColors = t.presetPalettes = t.presetDarkPalettes = t.orange = t.magenta = t.lime = t.grey = t.green = t.gold = void 0;
var a = r(372016),
n = 2,
o = .16,
u = .05,
i = .05,
l = .15,
c = 5,
f = 4,
d = [{

        index: 7,
        opacity: .15
    },
{

    index: 6,
    opacity: .25
},
{

    index: 5,
    opacity: .3
},
{

    index: 5,
    opacity: .45
},
{

    index: 5,
    opacity: .65
},
{

    index: 5,
    opacity: .85
},
{

    index: 4,
    opacity: .9
},
{

    index: 3,
    opacity: .95
},
{

    index: 2,
    opacity: .97
},
{

    index: 1,
    opacity: .98
}];

function s(e) {

    var t = e.r,
    r = e.g,
    n = e.b,
    o = (0, a.rgbToHsv)(t, r, n);
    return {

        h: 360 * o.h,
        s: o.s,
        v: o.v
    }
}

function p(e) {

    var t = e.r,
    r = e.g,
    n = e.b;
    return "#".concat((0, a.rgbToHex)(t, r, n, !1))
}

function v(e, t, r) {

    var a;
    return (a = Math.round(e.h)  >=  60  &&  Math.round(e.h)  <=  240 ? r ? Math.round(e.h) - n * t : Math.round(e.h) + n * t : r ? Math.round(e.h) + n * t : Math.round(e.h) - n * t) < 0 ? a  +=  360 : a  >=  360  &&  (a  -=  360),
    a
}

function h(e, t, r) {

    return 0   == =  e.h  &&  0   == =  e.s ? e.s : ((a = r ? e.s - o * t : t   == =  f ? e.s + o : e.s + u * t) > 1  &&  (a = 1), r  &&  t   == =  c  &&  a > .1  &&  (a = .1), a < .06  &&  (a = .06), Number(a.toFixed(2)));
    var a
}

function _(e, t, r) {

    var a;
    return (a = r ? e.v + i * t : e.v - l * t) > 1  &&  (a = 1),
    Number(a.toFixed(2))
}

function g(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    }, r = [], n = (0, a.inputToRGB)(e), o = c; o > 0; o  -=  1) {

    var u = s(n),
    i = p((0, a.inputToRGB)({

        h: v(u, o, !0),
        s: h(u, o, !0),
        v: _(u, o, !0)
    }));
r.push(i)
}
r.push(p(n));
for (var l = 1; l  <=  f; l  +=  1) {

    var g = s(n),
    m = p((0, a.inputToRGB)({

        h: v(g, l),
        s: h(g, l),
        v: _(g, l)
    }));
r.push(m)
}
return "dark"   == =  t.theme ? d.map((function(e) {

    var n, o, u, i = e.index,
    l = e.opacity;
    return p((n = (0, a.inputToRGB)(t.backgroundColor  ||  "#141414"), o = (0, a.inputToRGB)(r[i]), u = 100 * l / 100, {

        r: (o.r - n.r) * u + n.r,
        g: (o.g - n.g) * u + n.g,
        b: (o.b - n.b) * u + n.b
    }))
})) : r
}
var m = t.presetPrimaryColors = {

    red: "#F5222D",
    volcano: "#FA541C",
    orange: "#FA8C16",
    gold: "#FAAD14",
    yellow: "#FADB14",
    lime: "#A0D911",
    green: "#52C41A",
    cyan: "#13C2C2",
    blue: "#1890FF",
    geekblue: "#2F54EB",
    purple: "#722ED1",
    magenta: "#EB2F96",
    grey: "#666666"
},
y = t.presetPalettes = {
},
b = t.presetDarkPalettes = {
};
Object.keys(m).forEach((function(e) {

    y[e] = g(m[e]), y[e].primary = y[e][5], b[e] = g(m[e], {

        theme: "dark",
        backgroundColor: "#141414"
    }), b[e].primary = b[e][5]
}));
t.red = y.red,
t.volcano = y.volcano,
t.gold = y.gold,
t.orange = y.orange,
t.yellow = y.yellow,
t.lime = y.lime,
t.green = y.green,
t.cyan = y.cyan,
t.blue = y.blue,
t.geekblue = y.geekblue,
t.purple = y.purple,
t.magenta = y.magenta,
t.grey = y.grey
}
