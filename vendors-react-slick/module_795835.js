/**
 * Module: module_795835
 * Original ID: 795835
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.geekblue = t.cyan = t.blue = void 0,
t.generate = h,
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

function s(e, t, r) {

    var a;
    return (a = Math.round(e.h)  >=  60  &&  Math.round(e.h)  <=  240 ? r ? Math.round(e.h) - n * t : Math.round(e.h) + n * t : r ? Math.round(e.h) + n * t : Math.round(e.h) - n * t) < 0 ? a  +=  360 : a  >=  360  &&  (a  -=  360),
    a
}

function p(e, t, r) {

    return 0   == =  e.h  &&  0   == =  e.s ? e.s : ((a = r ? e.s - o * t : t   == =  f ? e.s + o : e.s + u * t) > 1  &&  (a = 1), r  &&  t   == =  c  &&  a > .1  &&  (a = .1), a < .06  &&  (a = .06), Number(a.toFixed(2)));
    var a
}

function v(e, t, r) {

    var a;
    return (a = r ? e.v + i * t : e.v - l * t) > 1  &&  (a = 1),
    Number(a.toFixed(2))
}

function h(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    }, r = [], n = new a.TinyColor(e), o = c; o > 0; o  -=  1) {

    var u = n.toHsv(),
    i = new a.TinyColor({

        h: s(u, o, !0),
        s: p(u, o, !0),
        v: v(u, o, !0)
    }).toHexString();
r.push(i)
}
r.push(n.toHexString());
for (var l = 1; l  <=  f; l  +=  1) {

    var h = n.toHsv(),
    _ = new a.TinyColor({

        h: s(h, l),
        s: p(h, l),
        v: v(h, l)
    }).toHexString();
r.push(_)
}
return "dark"   == =  t.theme ? d.map((function(e) {

    var n = e.index,
    o = e.opacity;
    return new a.TinyColor(t.backgroundColor  ||  "#141414").mix(r[n], 100 * o).toHexString()
})) : r
}
var _ = t.presetPrimaryColors = {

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
g = t.presetPalettes = {
},
m = t.presetDarkPalettes = {
};
Object.keys(_).forEach((function(e) {

    g[e] = h(_[e]), g[e].primary = g[e][5], m[e] = h(_[e], {

        theme: "dark",
        backgroundColor: "#141414"
    }), m[e].primary = m[e][5]
}));
t.red = g.red,
t.volcano = g.volcano,
t.gold = g.gold,
t.orange = g.orange,
t.yellow = g.yellow,
t.lime = g.lime,
t.green = g.green,
t.cyan = g.cyan,
t.blue = g.blue,
t.geekblue = g.geekblue,
t.purple = g.purple,
t.magenta = g.magenta,
t.grey = g.grey
}
