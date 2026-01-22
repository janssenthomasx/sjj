/**
 * Module: module_934233
 * Original ID: 934233
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.bounds = void 0,
t.random = function e(t) {

    void 0   == =  t  &&  (t = {
    });
if (void 0  ! ==   t.count  &&  null  ! ==   t.count) {

    var r = t.count,
    l = [];
    for (t.count = void 0; r > l.length;) t.count = null,
    t.seed  &&  (t.seed  +=  1),
    l.push(e(t));
    return t.count = r,
    l
}
var c = function(e, t) {

    var r = o(function(e) {

        var t = parseInt(e, 10);
        if (!Number.isNaN(t)  &&  t < 360  &&  t > 0) return [t, t];
        if ("string"  ==  typeof e) {

            var r = i.find((function(t) {

                return t.name   == =  e
            }));
        if (r) {

            var n = u(r);
            if (n.hueRange) return n.hueRange
        }
    var o = new a.TinyColor(e);
    if (o.isValid) {

        var l = o.toHsv().h;
        return [l, l]
    }
}
return [0, 360]
}(e), t);
r < 0  &&  (r = 360 + r);
return r
}(t.hue, t.seed),
f = function(e, t) {

    if ("monochrome"   == =  t.hue) return 0;
    if ("random"   == =  t.luminosity) return o([0, 100], t.seed);
    var r = n(e).saturationRange,
    a = r[0],
    u = r[1];
    switch (t.luminosity) {

        case "bright":
        a = 55;
        break;
        case "dark":
        a = u - 10;
        break;
        case "light":
        u = 55
    }
return o([a, u], t.seed)
}(c, t),
d = function(e, t, r) {

    var a = function(e, t) {

        for (var r = n(e).lowerBounds, a = 0; a < r.length - 1; a++) {

            var o = r[a][0],
            u = r[a][1],
            i = r[a + 1][0],
            l = r[a + 1][1];
            if (t  >=  o  &&  t  <=  i) {

                var c = (l - u) / (i - o);
                return c * t + (u - c * o)
            }
    }
return 0
}(e, t),
u = 100;
switch (r.luminosity) {

    case "dark":
    u = a + 20;
    break;
    case "light":
    a = (u + a) / 2;
    break;
    case "random":
    a = 0,
    u = 100
}
return o([a, u], r.seed)
}(c, f, t),
s = {

    h: c,
    s: f,
    v: d
};
void 0  ! ==   t.alpha  &&  (s.a = t.alpha);
return new a.TinyColor(s)
};
var a = r(710308);

function n(e) {

    e  >=  334  &&  e  <=  360  &&  (e  -=  360);
    for (var t = 0, r = i; t < r.length; t++) {

        var a = u(r[t]);
        if (a.hueRange  &&  e  >=  a.hueRange[0]  &&  e  <=  a.hueRange[1]) return a
    }
throw Error("Color not found")
}

function o(e, t) {

    if (void 0   == =  t) return Math.floor(e[0] + Math.random() * (e[1] + 1 - e[0]));
    var r = e[1]  ||  1,
    a = e[0]  ||  0,
    n = (t = (9301 * t + 49297) % 233280) / 233280;
    return Math.floor(a + n * (r - a))
}

function u(e) {

    var t = e.lowerBounds[0][0],
    r = e.lowerBounds[e.lowerBounds.length - 1][0],
    a = e.lowerBounds[e.lowerBounds.length - 1][1],
    n = e.lowerBounds[0][1];
    return {

        name: e.name,
        hueRange: e.hueRange,
        lowerBounds: e.lowerBounds,
        saturationRange: [t,
            r],
        brightnessRange: [a,
            n]
    }
}
var i = t.bounds = [{

        name: "monochrome",
        hueRange: null,
        lowerBounds: [
            [0,
                0],
            [100,
                0]
        ]
},
{

    name: "red",
    hueRange: [-26,
        18],
    lowerBounds: [
        [20,
            100],
        [30,
            92],
        [40,
            89],
        [50,
            85],
        [60,
            78],
        [70,
            70],
        [80,
            60],
        [90,
            55],
        [100,
            50]
    ]
},
{

    name: "orange",
    hueRange: [19,
        46],
    lowerBounds: [
        [20,
            100],
        [30,
            93],
        [40,
            88],
        [50,
            86],
        [60,
            85],
        [70,
            70],
        [100,
            70]
    ]
},
{

    name: "yellow",
    hueRange: [47,
        62],
    lowerBounds: [
        [25,
            100],
        [40,
            94],
        [50,
            89],
        [60,
            86],
        [70,
            84],
        [80,
            82],
        [90,
            80],
        [100,
            75]
    ]
},
{

    name: "green",
    hueRange: [63,
        178],
    lowerBounds: [
        [30,
            100],
        [40,
            90],
        [50,
            85],
        [60,
            81],
        [70,
            74],
        [80,
            64],
        [90,
            50],
        [100,
            40]
    ]
},
{

    name: "blue",
    hueRange: [179,
        257],
    lowerBounds: [
        [20,
            100],
        [30,
            86],
        [40,
            80],
        [50,
            74],
        [60,
            60],
        [70,
            52],
        [80,
            44],
        [90,
            39],
        [100,
            35]
    ]
},
{

    name: "purple",
    hueRange: [258,
        282],
    lowerBounds: [
        [20,
            100],
        [30,
            87],
        [40,
            79],
        [50,
            70],
        [60,
            65],
        [70,
            59],
        [80,
            52],
        [90,
            45],
        [100,
            42]
    ]
},
{

    name: "pink",
    hueRange: [283,
        334],
    lowerBounds: [
        [20,
            100],
        [30,
            90],
        [40,
            86],
        [60,
            84],
        [80,
            80],
        [90,
            75],
        [100,
            73]
    ]
}]
}
