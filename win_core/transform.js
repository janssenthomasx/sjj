/**
 * Module: Transform
 * Original ID: 4
 * Exports: Transform, Util
 */

function(e, t, n) {

    "use strict";
    n.r(t),
    n.d(t, "Transform", (function() {

        return transform
    }
)),
n.d(t, "Util", (function() {

    return util
}
));
var r = n(14);
class transform {

    constructor(e=[1, 0, 0, 1, 0, 0]) {

        this.dirty = !1,
        this.m = e  &&  e.slice()  ||  [1,
            0,
            0,
            1,
            0,
            0]
    }
reset() {

    this.m[0] = 1,
    this.m[1] = 0,
    this.m[2] = 0,
    this.m[3] = 1,
    this.m[4] = 0,
    this.m[5] = 0
}
copy() {

    return new transform(this.m)
}
copyInto(e) {

    e.m[0] = this.m[0],
    e.m[1] = this.m[1],
    e.m[2] = this.m[2],
    e.m[3] = this.m[3],
    e.m[4] = this.m[4],
    e.m[5] = this.m[5]
}
point(e) {

    var t = this.m;
    return {

        x: t[0] * e.x + t[2] * e.y + t[4],
        y: t[1] * e.x + t[3] * e.y + t[5]
    }
}
translate(e, t) {

    return this.m[4]  +=  this.m[0] * e + this.m[2] * t,
    this.m[5]  +=  this.m[1] * e + this.m[3] * t,
    this
}
scale(e, t) {

    return this.m[0]  *=  e,
    this.m[1]  *=  e,
    this.m[2]  *=  t,
    this.m[3]  *=  t,
    this
}
rotate(e) {

    var t = Math.cos(e)
    ,
    n = Math.sin(e)
    ,
    r = this.m[0] * t + this.m[2] * n
    ,
    transform = this.m[1] * t + this.m[3] * n;
    e = this.m[0] * -n + this.m[2] * t,
    t = this.m[1] * -n + this.m[3] * t;
    return this.m[0] = r,
    this.m[1] = transform,
    this.m[2] = e,
    this.m[3] = t,
    this
}
getTranslation() {

    return {

        x: this.m[4],
        y: this.m[5]
    }
}
skew(e, t) {

    var n = this.m[0] + this.m[2] * t
    ,
    r = this.m[1] + this.m[3] * t;
    t = this.m[2] + this.m[0] * e,
    e = this.m[3] + this.m[1] * e;
    return this.m[0] = n,
    this.m[1] = r,
    this.m[2] = t,
    this.m[3] = e,
    this
}
multiply(e) {

    var t = this.m[0] * e.m[0] + this.m[2] * e.m[1]
    ,
    n = this.m[1] * e.m[0] + this.m[3] * e.m[1]
    ,
    r = this.m[0] * e.m[2] + this.m[2] * e.m[3]
    ,
    transform = this.m[1] * e.m[2] + this.m[3] * e.m[3]
    ,
    o = this.m[0] * e.m[4] + this.m[2] * e.m[5] + this.m[4];
    e = this.m[1] * e.m[4] + this.m[3] * e.m[5] + this.m[5];
    return this.m[0] = t,
    this.m[1] = n,
    this.m[2] = r,
    this.m[3] = transform,
    this.m[4] = o,
    this.m[5] = e,
    this
}
invert() {

    var e = 1 / (this.m[0] * this.m[3] - this.m[1] * this.m[2])
    ,
    t = this.m[3] * e
    ,
    n = -this.m[1] * e
    ,
    r = -this.m[2] * e
    ,
    transform = this.m[0] * e
    ,
    o = e * (this.m[2] * this.m[5] - this.m[3] * this.m[4]);
    e  *=  this.m[1] * this.m[4] - this.m[0] * this.m[5];
    return this.m[0] = t,
    this.m[1] = n,
    this.m[2] = r,
    this.m[3] = transform,
    this.m[4] = o,
    this.m[5] = e,
    this
}
getMatrix() {

    return this.m
}
setAbsolutePosition(e, t) {

    var n = this.m[0]
    ,
    r = this.m[1]
    ,
    transform = this.m[2]
    ,
    o = this.m[3]
    ,
    a = this.m[4];
    r = (n * (t - this.m[5]) - r * (e - a)) / (n * o - r * transform);
    return this.translate((e - a - transform * r) / n, r)
}
decompose() {

    var e,
    t = this.m[0],
    n = this.m[1],
    r = this.m[2],
    transform = this.m[3],
    o = t * transform - n * r;
    let a = {

        x: this.m[4],
        y: this.m[5],
        rotation: 0,
        scaleX: 0,
        scaleY: 0,
        skewX: 0,
        skewY: 0
    };
return 0  !=  t  ||  0  !=  n ? (e = Math.sqrt(t * t + n * n),
a.rotation = 0 < n ? Math.acos(t / e) : -Math.acos(t / e),
a.scaleX = e,
a.scaleY = o / e,
a.skewX = (t * r + n * transform) / o,
a.skewY = 0) : 0  ==  r  &&  0  ==  transform  ||  (e = Math.sqrt(r * r + transform * transform),
a.rotation = Math.PI / 2 - (0 < transform ? Math.acos(-r / e) : -Math.acos(r / e)),
a.scaleX = o / e,
a.scaleY = e,
a.skewX = 0,
a.skewY = (t * r + n * transform) / o),
a.rotation = util._getRotation(a.rotation),
a
}
}
var o = Math.PI / 180
,
a = 180 / Math.PI
,
s = {

    aliceblue: [240,
        248,
        255],
    antiquewhite: [250,
        235,
        215],
    aqua: [0,
        255,
        255],
    aquamarine: [127,
        255,
        212],
    azure: [240,
        255,
        255],
    beige: [245,
        245,
        220],
    bisque: [255,
        228,
        196],
    black: [0,
        0,
        0],
    blanchedalmond: [255,
        235,
        205],
    blue: [0,
        0,
        255],
    blueviolet: [138,
        43,
        226],
    brown: [165,
        42,
        42],
    burlywood: [222,
        184,
        135],
    cadetblue: [95,
        158,
        160],
    chartreuse: [127,
        255,
        0],
    chocolate: [210,
        105,
        30],
    coral: [255,
        127,
        80],
    cornflowerblue: [100,
        149,
        237],
    cornsilk: [255,
        248,
        220],
    crimson: [220,
        20,
        60],
    cyan: [0,
        255,
        255],
    darkblue: [0,
        0,
        139],
    darkcyan: [0,
        139,
        139],
    darkgoldenrod: [184,
        132,
        11],
    darkgray: [169,
        169,
        169],
    darkgreen: [0,
        100,
        0],
    darkgrey: [169,
        169,
        169],
    darkkhaki: [189,
        183,
        107],
    darkmagenta: [139,
        0,
        139],
    darkolivegreen: [85,
        107,
        47],
    darkorange: [255,
        140,
        0],
    darkorchid: [153,
        50,
        204],
    darkred: [139,
        0,
        0],
    darksalmon: [233,
        150,
        122],
    darkseagreen: [143,
        188,
        143],
    darkslateblue: [72,
        61,
        139],
    darkslategray: [47,
        79,
        79],
    darkslategrey: [47,
        79,
        79],
    darkturquoise: [0,
        206,
        209],
    darkviolet: [148,
        0,
        211],
    deeppink: [255,
        20,
        147],
    deepskyblue: [0,
        191,
        255],
    dimgray: [105,
        105,
        105],
    dimgrey: [105,
        105,
        105],
    dodgerblue: [30,
        144,
        255],
    firebrick: [178,
        34,
        34],
    floralwhite: [255,
        255,
        240],
    forestgreen: [34,
        139,
        34],
    fuchsia: [255,
        0,
        255],
    gainsboro: [220,
        220,
        220],
    ghostwhite: [248,
        248,
        255],
    gold: [255,
        215,
        0],
    goldenrod: [218,
        165,
        32],
    gray: [128,
        128,
        128],
    green: [0,
        128,
        0],
    greenyellow: [173,
        255,
        47],
    grey: [128,
        128,
        128],
    honeydew: [240,
        255,
        240],
    hotpink: [255,
        105,
        180],
    indianred: [205,
        92,
        92],
    indigo: [75,
        0,
        130],
    ivory: [255,
        255,
        240],
    khaki: [240,
        230,
        140],
    lavender: [230,
        230,
        250],
    lavenderblush: [255,
        240,
        245],
    lawngreen: [124,
        252,
        0],
    lemonchiffon: [255,
        250,
        205],
    lightblue: [173,
        216,
        230],
    lightcoral: [240,
        128,
        128],
    lightcyan: [224,
        255,
        255],
    lightgoldenrodyellow: [250,
        250,
        210],
    lightgray: [211,
        211,
        211],
    lightgreen: [144,
        238,
        144],
    lightgrey: [211,
        211,
        211],
    lightpink: [255,
        182,
        193],
    lightsalmon: [255,
        160,
        122],
    lightseagreen: [32,
        178,
        170],
    lightskyblue: [135,
        206,
        250],
    lightslategray: [119,
        136,
        153],
    lightslategrey: [119,
        136,
        153],
    lightsteelblue: [176,
        196,
        222],
    lightyellow: [255,
        255,
        224],
    lime: [0,
        255,
        0],
    limegreen: [50,
        205,
        50],
    linen: [250,
        240,
        230],
    magenta: [255,
        0,
        255],
    maroon: [128,
        0,
        0],
    mediumaquamarine: [102,
        205,
        170],
    mediumblue: [0,
        0,
        205],
    mediumorchid: [186,
        85,
        211],
    mediumpurple: [147,
        112,
        219],
    mediumseagreen: [60,
        179,
        113],
    mediumslateblue: [123,
        104,
        238],
    mediumspringgreen: [0,
        250,
        154],
    mediumturquoise: [72,
        209,
        204],
    mediumvioletred: [199,
        21,
        133],
    midnightblue: [25,
        25,
        112],
    mintcream: [245,
        255,
        250],
    mistyrose: [255,
        228,
        225],
    moccasin: [255,
        228,
        181],
    navajowhite: [255,
        222,
        173],
    navy: [0,
        0,
        128],
    oldlace: [253,
        245,
        230],
    olive: [128,
        128,
        0],
    olivedrab: [107,
        142,
        35],
    orange: [255,
        165,
        0],
    orangered: [255,
        69,
        0],
    orchid: [218,
        112,
        214],
    palegoldenrod: [238,
        232,
        170],
    palegreen: [152,
        251,
        152],
    paleturquoise: [175,
        238,
        238],
    palevioletred: [219,
        112,
        147],
    papayawhip: [255,
        239,
        213],
    peachpuff: [255,
        218,
        185],
    peru: [205,
        133,
        63],
    pink: [255,
        192,
        203],
    plum: [221,
        160,
        203],
    powderblue: [176,
        224,
        230],
    purple: [128,
        0,
        128],
    rebeccapurple: [102,
        51,
        153],
    red: [255,
        0,
        0],
    rosybrown: [188,
        143,
        143],
    royalblue: [65,
        105,
        225],
    saddlebrown: [139,
        69,
        19],
    salmon: [250,
        128,
        114],
    sandybrown: [244,
        164,
        96],
    seagreen: [46,
        139,
        87],
    seashell: [255,
        245,
        238],
    sienna: [160,
        82,
        45],
    silver: [192,
        192,
        192],
    skyblue: [135,
        206,
        235],
    slateblue: [106,
        90,
        205],
    slategray: [119,
        128,
        144],
    slategrey: [119,
        128,
        144],
    snow: [255,
        255,
        250],
    springgreen: [0,
        255,
        127],
    steelblue: [70,
        130,
        180],
    tan: [210,
        180,
        140],
    teal: [0,
        128,
        128],
    thistle: [216,
        191,
        216],
    transparent: [255,
        255,
        255,
        0],
    tomato: [255,
        99,
        71],
    turquoise: [64,
        224,
        208],
    violet: [238,
        130,
        238],
    wheat: [245,
        222,
        179],
    white: [255,
        255,
        255],
    whitesmoke: [245,
        245,
        245],
    yellow: [255,
        255,
        0],
    yellowgreen: [154,
        205,
        5]
}
,
l = /rgb\((\d{
    1, 3
}), (\d{
1, 3
}), (\d{
1, 3
})\)/
,
h = [];
const c = "undefined"  !=  typeof requestAnimationFrame  &&  requestAnimationFrame  ||  function(e) {

    setTimeout(e, 60)
}
,
util = {

    _isElement: e=>!(!e  ||  1  !=  e.nodeType),
    _isFunction: e=>!!(e  &&  e.constructor  &&  e.call  &&  e.apply),
    _isPlainObject: e=>!!e  &&  e.constructor   == =  Object,
    _isArray: e=>"[object Array]"   == =  Object.prototype.toString.call(e),
    _isNumber: e=>"[object Number]"   == =  Object.prototype.toString.call(e)  &&  !isNaN(e)  &&  isFinite(e),
    _isString: e=>"[object String]"   == =  Object.prototype.toString.call(e),
    _isBoolean: e=>"[object Boolean]"   == =  Object.prototype.toString.call(e),
    isObject: e=>e instanceof Object,
    isValidSelector(e) {

        return "string"  ==  typeof e  &&  (e = e[0],
        "#"   == =  e  ||  "."   == =  e  ||  e   == =  e.toUpperCase())
    },
_sign: e=>0   == =  e  ||  0 < e ? 1 : -1,
requestAnimFrame(e) {

    h.push(e),
    1   == =  h.length  &&  c((function() {

        const e = h;
        h = [],
        e.forEach((function(e) {

            e()
        }
))
}
))
},
createCanvasElement() {

    var e = document.createElement("canvas");
    try {

        e.style = e.style  ||  {
        }
} catch (e) {
}
return e
},
createImageElement: ()=>document.createElement("img"),
_isInDocument(e) {

    for (; e = e.parentNode; )
    if (e  ==  document)
    return !0;
    return !1
},
_urlToImage(e, t) {

    var n = util.createImageElement();
    n.onload = function() {

        t(n)
    }
,
n.src = e
},
_rgbToHex: (e, t, n)=>((1 << 24) + (e << 16) + (t << 8) + n).toString(16).slice(1),
_hexToRgb(e) {

    return e = e.replace("#", ""),
    e = parseInt(e, 16),
    {

        r: e >> 16 & 255,
        g: e >> 8 & 255,
        b: 255 & e
    }
},
getRandomColor() {

    for (var e = (16777215 * Math.random() << 0).toString(16); e.length < 6; )
    e = "0" + e;
    return "#" + e
},
getRGB(e) {

    var t;
    return e in s ? {

        r: (t = s[e])[0],
        g: t[1],
        b: t[2]
    } : "#"   == =  e[0] ? this._hexToRgb(e.substring(1)) : "rgb("   == =  e.substr(0, 4) ? (t = l.exec(e.replace(/ /g, "")),
{

    r: parseInt(t[1], 10),
    g: parseInt(t[2], 10),
    b: parseInt(t[3], 10)
}) : {

r: 0,
g: 0,
b: 0
}
},
colorToRGBA: e=>(e = e  ||  "black",
util._namedColorToRBA(e)  ||  util._hex3ColorToRGBA(e)  ||  util._hex6ColorToRGBA(e)  ||  util._rgbColorToRGBA(e)  ||  util._rgbaColorToRGBA(e)  ||  util._hslColorToRGBA(e)),
_namedColorToRBA(e) {

    return e = s[e.toLowerCase()],
    e ? {

        r: e[0],
        g: e[1],
        b: e[2],
        a: 1
    } : null
},
_rgbColorToRGBA(e) {

    if (0   == =  e.indexOf("rgb("))
    return e = (e = e.match(/rgb\(([^)]+)\)/)[1]).split(/ *,
    */).map(Number),
    {

        r: e[0],
        g: e[1],
        b: e[2],
        a: 1
    }
},
_rgbaColorToRGBA(e) {

    if (0   == =  e.indexOf("rgba("))
    return e = (e = e.match(/rgba\(([^)]+)\)/)[1]).split(/ *, */).map((e,
    t)=>"%"   == =  e.slice(-1) ? 3   == =  t ? parseInt(e) / 100 : parseInt(e) / 100 * 255 : Number(e)),
    {

        r: e[0],
        g: e[1],
        b: e[2],
        a: e[3]
    }
},
_hex6ColorToRGBA(e) {

    if ("#"   == =  e[0]  &&  7   == =  e.length)
    return {

        r: parseInt(e.slice(1,
        3), 16),
        g: parseInt(e.slice(3,
        5), 16),
        b: parseInt(e.slice(5,
        7), 16),
        a: 1
    }
},
_hex3ColorToRGBA(e) {

    if ("#"   == =  e[0]  &&  4   == =  e.length)
    return {

        r: parseInt(e[1] + e[1], 16),
        g: parseInt(e[2] + e[2], 16),
        b: parseInt(e[3] + e[3], 16),
        a: 1
    }
},
_hslColorToRGBA(e) {

    if (/hsl\((\d+),
    \s*([\d.]+)%,
    \s*([\d.]+)%\)/g.test(e)) {

        var [, ...t] = /hsl\((\d+), \s*([\d.]+)%, \s*([\d.]+)%\)/g.exec(e)
        , n = Number(t[0]) / 360
        , t = (e = Number(t[1]) / 100,
        Number(t[2]) / 100);
        let r, transform, o;
        if (0  ==  e)
        return o = 255 * t,
        {

            r: Math.round(o),
            g: Math.round(o),
            b: Math.round(o),
            a: 1
        };
    const a = 2 * t - (r = t < .5 ? t * (1 + e) : t + e - t * e)
    , s = [0, 0, 0];
    for (let e = 0; e < 3; e++)
    transform = n + 1 / 3 * -(e - 1),
    transform < 0  &&  transform++,
    1 < transform  &&  transform--,
    o = 6 * transform < 1 ? a + 6 * (r - a) * transform : 2 * transform < 1 ? r : 3 * transform < 2 ? a + (r - a) * (2 / 3 - transform) * 6 : a,
    s[e] = 255 * o;
    return {

        r: Math.round(s[0]),
        g: Math.round(s[1]),
        b: Math.round(s[2]),
        a: 1
    }
}
},
haveIntersection: (e, t)=>!(t.x > e.x + e.width  ||  t.x + t.width < e.x  ||  t.y > e.y + e.height  ||  t.y + t.height < e.y),
cloneObject(e) {

    var t, n = {
    };
for (t in e)
this._isPlainObject(e[t]) ? n[t] = this.cloneObject(e[t]) : this._isArray(e[t]) ? n[t] = this.cloneArray(e[t]) : n[t] = e[t];
return n
},
cloneArray: e=>e.slice(0),
degToRad: e=>e * o,
radToDeg: e=>e * a,
_degToRad: e=>(util.warn("Util._degToRad is removed. Please use public Util.degToRad instead."),
util.degToRad(e)),
_radToDeg: e=>(util.warn("Util._radToDeg is removed. Please use public Util.radToDeg instead."),
util.radToDeg(e)),
_getRotation: e=>r.a.angleDeg ? util.radToDeg(e) : e,
_capitalize: e=>e.charAt(0).toUpperCase() + e.slice(1),
throw(e) {

    throw new Error("Konva error: " + e)
},
error(e) {

    console.error("Konva error: " + e)
},
warn(e) {

    r.a.showWarnings  &&  console.warn("Konva warning: " + e)
},
each(e, t) {

    for (var n in e)
    t(n, e[n])
},
_inRange: (e, t, n)=>t  <=  e  &&  e < n,
_getProjectionToSegment(e, t, n, r, transform, o) {

    var a, s, l = (e - n) * (e - n) + (t - r) * (t - r);
    return o = 0  ==  l ? (a = e,
    s = t,
    (transform - n) * (transform - n) + (o - r) * (o - r)) : (l = ((transform - e) * (n - e) + (o - t) * (r - t)) / l) < 0 ? ((a = e) - transform) * (e - transform) + ((s = t) - o) * (t - o) : 1 < l ? ((a = n) - transform) * (n - transform) + ((s = r) - o) * (r - o) : ((a = e + l * (n - e)) - transform) * (a - transform) + ((s = t + l * (r - t)) - o) * (s - o),
    [a, s, o]
},
_getProjectionToLine(e, t, n) {

    var r = util.cloneObject(e)
    , transform = Number.MAX_VALUE;
    return t.forEach((function(o, a) {

        var s;
        !n  &&  a   == =  t.length - 1  ||  (s = t[(a + 1) % t.length],
        o = (a = util._getProjectionToSegment(o.x, o.y, s.x, s.y, e.x, e.y))[0],
        s = a[1],
        (a = a[2]) < transform  &&  (r.x = o,
        r.y = s,
        transform = a))
    }
)),
r
},
_prepareArrayForTween(e, t, n) {

    var r, transform, o = [], a = [];
    for (e.length > t.length  &&  (transform = t,
    t = e,
    e = transform),
    r = 0; r < e.length; r  +=  2)
    o.push({

        x: e[r],
        y: e[r + 1]
    });
for (r = 0; r < t.length; r  +=  2)
a.push({

    x: t[r],
    y: t[r + 1]
});
var s = [];
return a.forEach((function(e) {

    e = util._getProjectionToLine(e, o, n),
    s.push(e.x),
    s.push(e.y)
}
)),
s
},
_prepareToStringify(e) {

    var t, n;
    for (n in e.visitedByCircularReferenceRemoval = !0,
    e)
    if (e.hasOwnProperty(n)  &&  e[n]  &&  "object"  ==  typeof e[n])
    if (t = Object.getOwnPropertyDescriptor(e,
    n),
    e[n].visitedByCircularReferenceRemoval  ||  util._isElement(e[n])) {

        if (!t.configurable)
        return null;
        delete e[n]
    } else if (null   == =  util._prepareToStringify(e[n])) {

    if (!t.configurable)
    return null;
    delete e[n]
}
return delete e.visitedByCircularReferenceRemoval,
e
},
_assign(e, t) {

    for (var n in t)
    e[n] = t[n];
    return e
},
_getFirstPointerId: e=>e.touches ? e.changedTouches[0].identifier : e.pointerId  ||  999
}
}
