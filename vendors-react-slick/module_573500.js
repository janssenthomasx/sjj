/**
 * Module: module_573500
 * Original ID: 573500
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.inputToRGB = function(e) {

    var t = {

        r: 0,
        g: 0,
        b: 0
    },
r = 1,
a = null,
u = null,
l = null,
c = !1,
f = !1;
"string"  ==  typeof e  &&  (e = s(e));
"object"   == =  (0, n.default)(e)  &&  (p(e.r)  &&  p(e.g)  &&  p(e.b) ? (t = (0, o.rgbToRgb)(e.r, e.g, e.b), c = !0, f = "%"   == =  String(e.r).substr(-1) ? "prgb" : "rgb") : p(e.h)  &&  p(e.s)  &&  p(e.v) ? (a = (0, i.convertToPercentage)(e.s), u = (0, i.convertToPercentage)(e.v), t = (0, o.hsvToRgb)(e.h, a, u), c = !0, f = "hsv") : p(e.h)  &&  p(e.s)  &&  p(e.l)  &&  (a = (0, i.convertToPercentage)(e.s), l = (0, i.convertToPercentage)(e.l), t = (0, o.hslToRgb)(e.h, a, l), c = !0, f = "hsl"), Object.prototype.hasOwnProperty.call(e, "a")  &&  (r = e.a));
return r = (0, i.boundAlpha)(r),
{

    ok: c,
    format: e.format  ||  f,
    r: Math.min(255, Math.max(t.r, 0)),
    g: Math.min(255, Math.max(t.g, 0)),
    b: Math.min(255, Math.max(t.b, 0)),
    a: r
}
},
t.isValidCSSUnit = p,
t.stringInputToObject = s;
var n = a(r(194243)),
o = r(266874),
u = r(506356),
i = r(488294);
var l = "(?:".concat("[-\\+]?\\d*\\.\\d+%?", ")|(?:").concat("[-\\+]?\\d+%?", ")"),
c = "[\\s|\\(]+(".concat(l, ")[, |\\s]+(").concat(l, ")[, |\\s]+(").concat(l, ")\\s*\\)?"),
f = "[\\s|\\(]+(".concat(l, ")[, |\\s]+(").concat(l, ")[, |\\s]+(").concat(l, ")[, |\\s]+(").concat(l, ")\\s*\\)?"),
d = {

    CSS_UNIT: new RegExp(l),
    rgb: new RegExp("rgb" + c),
    rgba: new RegExp("rgba" + f),
    hsl: new RegExp("hsl" + c),
    hsla: new RegExp("hsla" + f),
    hsv: new RegExp("hsv" + c),
    hsva: new RegExp("hsva" + f),
    hex3: /^#?([0-9a-fA-F]{
        1
    })([0-9a-fA-F]{
    1
})([0-9a-fA-F]{
1
})$/,
hex6: /^#?([0-9a-fA-F]{
    2
})([0-9a-fA-F]{
2
})([0-9a-fA-F]{
2
})$/,
hex4: /^#?([0-9a-fA-F]{
    1
})([0-9a-fA-F]{
1
})([0-9a-fA-F]{
1
})([0-9a-fA-F]{
1
})$/,
hex8: /^#?([0-9a-fA-F]{
    2
})([0-9a-fA-F]{
2
})([0-9a-fA-F]{
2
})([0-9a-fA-F]{
2
})$/
};

function s(e) {

    if (0   == =  (e = e.trim().toLowerCase()).length) return !1;
    var t = !1;
    if (u.names[e]) e = u.names[e],
    t = !0;
    else if ("transparent"   == =  e) return {

        r: 0,
        g: 0,
        b: 0,
        a: 0,
        format: "name"
    };
var r = d.rgb.exec(e);
return r ? {

    r: r[1],
    g: r[2],
    b: r[3]
} : (r = d.rgba.exec(e)) ? {

r: r[1],
g: r[2],
b: r[3],
a: r[4]
} : (r = d.hsl.exec(e)) ? {

h: r[1],
s: r[2],
l: r[3]
} : (r = d.hsla.exec(e)) ? {

h: r[1],
s: r[2],
l: r[3],
a: r[4]
} : (r = d.hsv.exec(e)) ? {

h: r[1],
s: r[2],
v: r[3]
} : (r = d.hsva.exec(e)) ? {

h: r[1],
s: r[2],
v: r[3],
a: r[4]
} : (r = d.hex8.exec(e)) ? {

r: (0, o.parseIntFromHex)(r[1]),
g: (0, o.parseIntFromHex)(r[2]),
b: (0, o.parseIntFromHex)(r[3]),
a: (0, o.convertHexToDecimal)(r[4]),
format: t ? "name" : "hex8"
} : (r = d.hex6.exec(e)) ? {

r: (0, o.parseIntFromHex)(r[1]),
g: (0, o.parseIntFromHex)(r[2]),
b: (0, o.parseIntFromHex)(r[3]),
format: t ? "name" : "hex"
} : (r = d.hex4.exec(e)) ? {

r: (0, o.parseIntFromHex)(r[1] + r[1]),
g: (0, o.parseIntFromHex)(r[2] + r[2]),
b: (0, o.parseIntFromHex)(r[3] + r[3]),
a: (0, o.convertHexToDecimal)(r[4] + r[4]),
format: t ? "name" : "hex8"
} : !!(r = d.hex3.exec(e))  &&  {

r: (0, o.parseIntFromHex)(r[1] + r[1]),
g: (0, o.parseIntFromHex)(r[2] + r[2]),
b: (0, o.parseIntFromHex)(r[3] + r[3]),
format: t ? "name" : "hex"
}
}

function p(e) {

    return Boolean(d.CSS_UNIT.exec(String(e)))
}
}
