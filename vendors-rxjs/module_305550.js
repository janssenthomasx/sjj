/**
 * Module: module_305550
 * Original ID: 305550
 */

function(e, t, n) {

    var r,
    i,
    o,
    a = n(194243);
    o = function() {

        "use strict";

        function e(t) {

            return e = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(e) {

                return typeof e
            } : function(e) {

            return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : typeof e
        },
    e(t)
}
var t = /^\s+/,
n = /\s+$/;

function r(i, o) {

    if (o = o  ||  {
    }, (i = i  ||  "") instanceof r) return i;
if (!(this instanceof r)) return new r(i, o);
var a = function(r) {

    var i,
    o,
    a,
    u = {

        r: 0,
        g: 0,
        b: 0
    },
s = 1,
l = null,
c = null,
f = null,
d = !1,
p = !1;
return "string"  ==  typeof r  &&  (r = function(e) {

    e = e.replace(t, "").replace(n, "").toLowerCase();
    var r, i = !1;
    if (A[e]) e = A[e], i = !0;
    else if ("transparent"  ==  e) return {

        r: 0,
        g: 0,
        b: 0,
        a: 0,
        format: "name"
    };
return (r = N.rgb.exec(e)) ? {

    r: r[1],
    g: r[2],
    b: r[3]
} : (r = N.rgba.exec(e)) ? {

r: r[1],
g: r[2],
b: r[3],
a: r[4]
} : (r = N.hsl.exec(e)) ? {

h: r[1],
s: r[2],
l: r[3]
} : (r = N.hsla.exec(e)) ? {

h: r[1],
s: r[2],
l: r[3],
a: r[4]
} : (r = N.hsv.exec(e)) ? {

h: r[1],
s: r[2],
v: r[3]
} : (r = N.hsva.exec(e)) ? {

h: r[1],
s: r[2],
v: r[3],
a: r[4]
} : (r = N.hex8.exec(e)) ? {

r: S(r[1]),
g: S(r[2]),
b: S(r[3]),
a: T(r[4]),
format: i ? "name" : "hex8"
} : (r = N.hex6.exec(e)) ? {

r: S(r[1]),
g: S(r[2]),
b: S(r[3]),
format: i ? "name" : "hex"
} : (r = N.hex4.exec(e)) ? {

r: S(r[1] + "" + r[1]),
g: S(r[2] + "" + r[2]),
b: S(r[3] + "" + r[3]),
a: T(r[4] + "" + r[4]),
format: i ? "name" : "hex8"
} : !!(r = N.hex3.exec(e))  &&  {

r: S(r[1] + "" + r[1]),
g: S(r[2] + "" + r[2]),
b: S(r[3] + "" + r[3]),
format: i ? "name" : "hex"
}
}(r)),
"object"  ==  e(r)  &&  (R(r.r)  &&  R(r.g)  &&  R(r.b) ? (i = r.r, o = r.g, a = r.b, u = {

    r: 255 * x(i, 255),
    g: 255 * x(o, 255),
    b: 255 * x(a, 255)
}, d = !0, p = "%"   == =  String(r.r).substr(-1) ? "prgb" : "rgb") : R(r.h)  &&  R(r.s)  &&  R(r.v) ? (l = M(r.s), c = M(r.v), u = function(e, t, n) {

e = 6 * x(e, 360), t = x(t, 100), n = x(n, 100);
var r = Math.floor(e),
i = e - r,
o = n * (1 - t),
a = n * (1 - i * t),
u = n * (1 - (1 - i) * t),
s = r % 6,
l = [n, a, o, o, u, n][s],
c = [u, n, n, a, o, o][s],
f = [o, o, u, n, n, a][s];
return {

    r: 255 * l,
    g: 255 * c,
    b: 255 * f
}
}(r.h, l, c), d = !0, p = "hsv") : R(r.h)  &&  R(r.s)  &&  R(r.l)  &&  (l = M(r.s), f = M(r.l), u = function(e, t, n) {

var r, i, o;

function a(e, t, n) {

    return n < 0  &&  (n  +=  1), n > 1  &&  (n  -=  1), n < 1 / 6 ? e + 6 * (t - e) * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
if (e = x(e, 360), t = x(t, 100), n = x(n, 100), 0   == =  t) r = i = o = n;
else {

    var u = n < .5 ? n * (1 + t) : n + t - n * t,
    s = 2 * n - u;
    r = a(s, u, e + 1 / 3), i = a(s, u, e), o = a(s, u, e - 1 / 3)
}
return {

    r: 255 * r,
    g: 255 * i,
    b: 255 * o
}
}(r.h, l, f), d = !0, p = "hsl"), r.hasOwnProperty("a")  &&  (s = r.a)),
s = w(s),
{

    ok: d,
    format: r.format  ||  p,
    r: Math.min(255, Math.max(u.r, 0)),
    g: Math.min(255, Math.max(u.g, 0)),
    b: Math.min(255, Math.max(u.b, 0)),
    a: s
}
}(i);
this._originalInput = i,
this._r = a.r,
this._g = a.g,
this._b = a.b,
this._a = a.a,
this._roundA = Math.round(100 * this._a) / 100,
this._format = o.format  ||  a.format,
this._gradientType = o.gradientType,
this._r < 1  &&  (this._r = Math.round(this._r)),
this._g < 1  &&  (this._g = Math.round(this._g)),
this._b < 1  &&  (this._b = Math.round(this._b)),
this._ok = a.ok
}

function i(e, t, n) {

    e = x(e, 255),
    t = x(t, 255),
    n = x(n, 255);
    var r,
    i,
    o = Math.max(e, t, n),
    a = Math.min(e, t, n),
    u = (o + a) / 2;
    if (o  ==  a) r = i = 0;
    else {

        var s = o - a;
        switch (i = u > .5 ? s / (2 - o - a) : s / (o + a), o) {

            case e:
            r = (t - n) / s + (t < n ? 6 : 0);
            break;
            case t:
            r = (n - e) / s + 2;
            break;
            case n:
            r = (e - t) / s + 4
        }
    r  /=  6
}
return {

    h: r,
    s: i,
    l: u
}
}

function o(e, t, n) {

    e = x(e, 255),
    t = x(t, 255),
    n = x(n, 255);
    var r,
    i,
    o = Math.max(e, t, n),
    a = Math.min(e, t, n),
    u = o,
    s = o - a;
    if (i = 0   == =  o ? 0 : s / o, o  ==  a) r = 0;
    else {

        switch (o) {

            case e:
            r = (t - n) / s + (t < n ? 6 : 0);
            break;
            case t:
            r = (n - e) / s + 2;
            break;
            case n:
            r = (e - t) / s + 4
        }
    r  /=  6
}
return {

    h: r,
    s: i,
    v: u
}
}

function a(e, t, n, r) {

    var i = [O(Math.round(e).toString(16)),
        O(Math.round(t).toString(16)),
        O(Math.round(n).toString(16))];
    return r  &&  i[0].charAt(0)  ==  i[0].charAt(1)  &&  i[1].charAt(0)  ==  i[1].charAt(1)  &&  i[2].charAt(0)  ==  i[2].charAt(1) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("")
}

function u(e, t, n, r) {

    return [O(P(r)),
        O(Math.round(e).toString(16)),
        O(Math.round(t).toString(16)),
        O(Math.round(n).toString(16))].join("")
}

function s(e, t) {

    t = 0   == =  t ? 0 : t  ||  10;
    var n = r(e).toHsl();
    return n.s  -=  t / 100,
    n.s = E(n.s),
    r(n)
}

function l(e, t) {

    t = 0   == =  t ? 0 : t  ||  10;
    var n = r(e).toHsl();
    return n.s  +=  t / 100,
    n.s = E(n.s),
    r(n)
}

function c(e) {

    return r(e).desaturate(100)
}

function f(e, t) {

    t = 0   == =  t ? 0 : t  ||  10;
    var n = r(e).toHsl();
    return n.l  +=  t / 100,
    n.l = E(n.l),
    r(n)
}

function d(e, t) {

    t = 0   == =  t ? 0 : t  ||  10;
    var n = r(e).toRgb();
    return n.r = Math.max(0, Math.min(255, n.r - Math.round(-t / 100 * 255))),
    n.g = Math.max(0, Math.min(255, n.g - Math.round(-t / 100 * 255))),
    n.b = Math.max(0, Math.min(255, n.b - Math.round(-t / 100 * 255))),
    r(n)
}

function p(e, t) {

    t = 0   == =  t ? 0 : t  ||  10;
    var n = r(e).toHsl();
    return n.l  -=  t / 100,
    n.l = E(n.l),
    r(n)
}

function h(e, t) {

    var n = r(e).toHsl(),
    i = (n.h + t) % 360;
    return n.h = i < 0 ? 360 + i : i,
    r(n)
}

function v(e) {

    var t = r(e).toHsl();
    return t.h = (t.h + 180) % 360,
    r(t)
}

function m(e, t) {

    if (isNaN(t)  ||  t  <=  0) throw new Error("Argument to polyad must be a positive number");
    for (var n = r(e).toHsl(), i = [r(e)], o = 360 / t, a = 1; a < t; a++) i.push(r({

        h: (n.h + a * o) % 360,
        s: n.s,
        l: n.l
    }));
return i
}

function g(e) {

    var t = r(e).toHsl(),
    n = t.h;
    return [r(e),
        r({

            h: (n + 72) % 360,
            s: t.s,
            l: t.l
        }),
    r({

        h: (n + 216) % 360,
        s: t.s,
        l: t.l
    })]
}

function b(e, t, n) {

    t = t  ||  6,
    n = n  ||  30;
    var i = r(e).toHsl(),
    o = 360 / n,
    a = [r(e)];
    for (i.h = (i.h - (o * t >> 1) + 720) % 360; --t;) i.h = (i.h + o) % 360,
    a.push(r(i));
    return a
}

function y(e, t) {

    t = t  ||  6;
    for (var n = r(e).toHsv(), i = n.h, o = n.s, a = n.v, u = [], s = 1 / t; t--;) u.push(r({

        h: i,
        s: o,
        v: a
    })),
a = (a + s) % 1;
return u
}
r.prototype = {

    isDark: function() {

        return this.getBrightness() < 128
    },
isLight: function() {

    return !this.isDark()
},
isValid: function() {

    return this._ok
},
getOriginalInput: function() {

    return this._originalInput
},
getFormat: function() {

    return this._format
},
getAlpha: function() {

    return this._a
},
getBrightness: function() {

    var e = this.toRgb();
    return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3
},
getLuminance: function() {

    var e,
    t,
    n,
    r = this.toRgb();
    return e = r.r / 255,
    t = r.g / 255,
    n = r.b / 255,
    .2126 * (e  <=  .03928 ? e / 12.92 : Math.pow((e + .055) / 1.055, 2.4)) + .7152 * (t  <=  .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4)) + .0722 * (n  <=  .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4))
},
setAlpha: function(e) {

    return this._a = w(e),
    this._roundA = Math.round(100 * this._a) / 100,
    this
},
toHsv: function() {

    var e = o(this._r, this._g, this._b);
    return {

        h: 360 * e.h,
        s: e.s,
        v: e.v,
        a: this._a
    }
},
toHsvString: function() {

    var e = o(this._r, this._g, this._b),
    t = Math.round(360 * e.h),
    n = Math.round(100 * e.s),
    r = Math.round(100 * e.v);
    return 1  ==  this._a ? "hsv(" + t + ", " + n + "%, " + r + "%)" : "hsva(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")"
},
toHsl: function() {

    var e = i(this._r, this._g, this._b);
    return {

        h: 360 * e.h,
        s: e.s,
        l: e.l,
        a: this._a
    }
},
toHslString: function() {

    var e = i(this._r, this._g, this._b),
    t = Math.round(360 * e.h),
    n = Math.round(100 * e.s),
    r = Math.round(100 * e.l);
    return 1  ==  this._a ? "hsl(" + t + ", " + n + "%, " + r + "%)" : "hsla(" + t + ", " + n + "%, " + r + "%, " + this._roundA + ")"
},
toHex: function(e) {

    return a(this._r, this._g, this._b, e)
},
toHexString: function(e) {

    return "#" + this.toHex(e)
},
toHex8: function(e) {

    return function(e, t, n, r, i) {

        var o = [O(Math.round(e).toString(16)),
            O(Math.round(t).toString(16)),
            O(Math.round(n).toString(16)),
            O(P(r))];
        return i  &&  o[0].charAt(0)  ==  o[0].charAt(1)  &&  o[1].charAt(0)  ==  o[1].charAt(1)  &&  o[2].charAt(0)  ==  o[2].charAt(1)  &&  o[3].charAt(0)  ==  o[3].charAt(1) ? o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0) + o[3].charAt(0) : o.join("")
    }(this._r, this._g, this._b, this._a, e)
},
toHex8String: function(e) {

    return "#" + this.toHex8(e)
},
toRgb: function() {

    return {

        r: Math.round(this._r),
        g: Math.round(this._g),
        b: Math.round(this._b),
        a: this._a
    }
},
toRgbString: function() {

    return 1  ==  this._a ? "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")" : "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")"
},
toPercentageRgb: function() {

    return {

        r: Math.round(100 * x(this._r, 255)) + "%",
        g: Math.round(100 * x(this._g, 255)) + "%",
        b: Math.round(100 * x(this._b, 255)) + "%",
        a: this._a
    }
},
toPercentageRgbString: function() {

    return 1  ==  this._a ? "rgb(" + Math.round(100 * x(this._r, 255)) + "%, " + Math.round(100 * x(this._g, 255)) + "%, " + Math.round(100 * x(this._b, 255)) + "%)" : "rgba(" + Math.round(100 * x(this._r, 255)) + "%, " + Math.round(100 * x(this._g, 255)) + "%, " + Math.round(100 * x(this._b, 255)) + "%, " + this._roundA + ")"
},
toName: function() {

    return 0   == =  this._a ? "transparent" : !(this._a < 1)  &&  (_[a(this._r, this._g, this._b, !0)]  ||  !1)
},
toFilter: function(e) {

    var t = "#" + u(this._r, this._g, this._b, this._a),
    n = t,
    i = this._gradientType ? "GradientType = 1, " : "";
    if (e) {

        var o = r(e);
        n = "#" + u(o._r, o._g, o._b, o._a)
    }
return "progid:DXImageTransform.Microsoft.gradient(" + i + "startColorstr=" + t + ", endColorstr=" + n + ")"
},
toString: function(e) {

    var t = !!e;
    e = e  ||  this._format;
    var n = !1,
    r = this._a < 1  &&  this._a  >=  0;
    return t  ||  !r  ||  "hex"  ! ==   e  &&  "hex6"  ! ==   e  &&  "hex3"  ! ==   e  &&  "hex4"  ! ==   e  &&  "hex8"  ! ==   e  &&  "name"  ! ==   e ? ("rgb"   == =  e  &&  (n = this.toRgbString()), "prgb"   == =  e  &&  (n = this.toPercentageRgbString()), "hex"  ! ==   e  &&  "hex6"  ! ==   e  ||  (n = this.toHexString()), "hex3"   == =  e  &&  (n = this.toHexString(!0)), "hex4"   == =  e  &&  (n = this.toHex8String(!0)), "hex8"   == =  e  &&  (n = this.toHex8String()), "name"   == =  e  &&  (n = this.toName()), "hsl"   == =  e  &&  (n = this.toHslString()), "hsv"   == =  e  &&  (n = this.toHsvString()), n  ||  this.toHexString()) : "name"   == =  e  &&  0   == =  this._a ? this.toName() : this.toRgbString()
},
clone: function() {

    return r(this.toString())
},
_applyModification: function(e, t) {

    var n = e.apply(null, [this].concat([].slice.call(t)));
    return this._r = n._r,
    this._g = n._g,
    this._b = n._b,
    this.setAlpha(n._a),
    this
},
lighten: function() {

    return this._applyModification(f, arguments)
},
brighten: function() {

    return this._applyModification(d, arguments)
},
darken: function() {

    return this._applyModification(p, arguments)
},
desaturate: function() {

    return this._applyModification(s, arguments)
},
saturate: function() {

    return this._applyModification(l, arguments)
},
greyscale: function() {

    return this._applyModification(c, arguments)
},
spin: function() {

    return this._applyModification(h, arguments)
},
_applyCombination: function(e, t) {

    return e.apply(null, [this].concat([].slice.call(t)))
},
analogous: function() {

    return this._applyCombination(b, arguments)
},
complement: function() {

    return this._applyCombination(v, arguments)
},
monochromatic: function() {

    return this._applyCombination(y, arguments)
},
splitcomplement: function() {

    return this._applyCombination(g, arguments)
},
triad: function() {

    return this._applyCombination(m, [3])
},
tetrad: function() {

    return this._applyCombination(m, [4])
}
},
r.fromRatio = function(t, n) {

    if ("object"  ==  e(t)) {

        var i = {
        };
    for (var o in t) t.hasOwnProperty(o)  &&  (i[o] = "a"   == =  o ? t[o] : M(t[o]));
    t = i
}
return r(t, n)
},
r.equals = function(e, t) {

    return !(!e  ||  !t)  &&  r(e).toRgbString()  ==  r(t).toRgbString()
},
r.random = function() {

    return r.fromRatio({

        r: Math.random(),
        g: Math.random(),
        b: Math.random()
    })
},
r.mix = function(e, t, n) {

    n = 0   == =  n ? 0 : n  ||  50;
    var i = r(e).toRgb(),
    o = r(t).toRgb(),
    a = n / 100;
    return r({

        r: (o.r - i.r) * a + i.r,
        g: (o.g - i.g) * a + i.g,
        b: (o.b - i.b) * a + i.b,
        a: (o.a - i.a) * a + i.a
    })
},
r.readability = function(e, t) {

    var n = r(e),
    i = r(t);
    return (Math.max(n.getLuminance(), i.getLuminance()) + .05) / (Math.min(n.getLuminance(), i.getLuminance()) + .05)
},
r.isReadable = function(e, t, n) {

    var i,
    o,
    a,
    u,
    s,
    l = r.readability(e, t);
    switch (o = !1, (a = n, u = ((a = a  ||  {

        level: "AA",
        size: "small"
    }).level  ||  "AA").toUpperCase(), s = (a.size  ||  "small").toLowerCase(), "AA"  ! ==   u  &&  "AAA"  ! ==   u  &&  (u = "AA"), "small"  ! ==   s  &&  "large"  ! ==   s  &&  (s = "small"), i = {

    level: u,
    size: s
}).level + i.size) {

case "AAsmall":
case "AAAlarge":
o = l  >=  4.5;
break;
case "AAlarge":
o = l  >=  3;
break;
case "AAAsmall":
o = l  >=  7
}
return o
},
r.mostReadable = function(e, t, n) {

    var i,
    o,
    a,
    u,
    s = null,
    l = 0;
    o = (n = n  ||  {
    }).includeFallbackColors,
a = n.level,
u = n.size;
for (var c = 0; c < t.length; c++)(i = r.readability(e, t[c])) > l  &&  (l = i, s = r(t[c]));
return r.isReadable(e, s, {

    level: a,
    size: u
})  ||  !o ? s : (n.includeFallbackColors = !1, r.mostReadable(e, ["#fff", "#000"], n))
};
var A = r.names = {

    aliceblue: "f0f8ff",
    antiquewhite: "faebd7",
    aqua: "0ff",
    aquamarine: "7fffd4",
    azure: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "000",
    blanchedalmond: "ffebcd",
    blue: "00f",
    blueviolet: "8a2be2",
    brown: "a52a2a",
    burlywood: "deb887",
    burntsienna: "ea7e5d",
    cadetblue: "5f9ea0",
    chartreuse: "7fff00",
    chocolate: "d2691e",
    coral: "ff7f50",
    cornflowerblue: "6495ed",
    cornsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "0ff",
    darkblue: "00008b",
    darkcyan: "008b8b",
    darkgoldenrod: "b8860b",
    darkgray: "a9a9a9",
    darkgreen: "006400",
    darkgrey: "a9a9a9",
    darkkhaki: "bdb76b",
    darkmagenta: "8b008b",
    darkolivegreen: "556b2f",
    darkorange: "ff8c00",
    darkorchid: "9932cc",
    darkred: "8b0000",
    darksalmon: "e9967a",
    darkseagreen: "8fbc8f",
    darkslateblue: "483d8b",
    darkslategray: "2f4f4f",
    darkslategrey: "2f4f4f",
    darkturquoise: "00ced1",
    darkviolet: "9400d3",
    deeppink: "ff1493",
    deepskyblue: "00bfff",
    dimgray: "696969",
    dimgrey: "696969",
    dodgerblue: "1e90ff",
    firebrick: "b22222",
    floralwhite: "fffaf0",
    forestgreen: "228b22",
    fuchsia: "f0f",
    gainsboro: "dcdcdc",
    ghostwhite: "f8f8ff",
    gold: "ffd700",
    goldenrod: "daa520",
    gray: "808080",
    green: "008000",
    greenyellow: "adff2f",
    grey: "808080",
    honeydew: "f0fff0",
    hotpink: "ff69b4",
    indianred: "cd5c5c",
    indigo: "4b0082",
    ivory: "fffff0",
    khaki: "f0e68c",
    lavender: "e6e6fa",
    lavenderblush: "fff0f5",
    lawngreen: "7cfc00",
    lemonchiffon: "fffacd",
    lightblue: "add8e6",
    lightcoral: "f08080",
    lightcyan: "e0ffff",
    lightgoldenrodyellow: "fafad2",
    lightgray: "d3d3d3",
    lightgreen: "90ee90",
    lightgrey: "d3d3d3",
    lightpink: "ffb6c1",
    lightsalmon: "ffa07a",
    lightseagreen: "20b2aa",
    lightskyblue: "87cefa",
    lightslategray: "789",
    lightslategrey: "789",
    lightsteelblue: "b0c4de",
    lightyellow: "ffffe0",
    lime: "0f0",
    limegreen: "32cd32",
    linen: "faf0e6",
    magenta: "f0f",
    maroon: "800000",
    mediumaquamarine: "66cdaa",
    mediumblue: "0000cd",
    mediumorchid: "ba55d3",
    mediumpurple: "9370db",
    mediumseagreen: "3cb371",
    mediumslateblue: "7b68ee",
    mediumspringgreen: "00fa9a",
    mediumturquoise: "48d1cc",
    mediumvioletred: "c71585",
    midnightblue: "191970",
    mintcream: "f5fffa",
    mistyrose: "ffe4e1",
    moccasin: "ffe4b5",
    navajowhite: "ffdead",
    navy: "000080",
    oldlace: "fdf5e6",
    olive: "808000",
    olivedrab: "6b8e23",
    orange: "ffa500",
    orangered: "ff4500",
    orchid: "da70d6",
    palegoldenrod: "eee8aa",
    palegreen: "98fb98",
    paleturquoise: "afeeee",
    palevioletred: "db7093",
    papayawhip: "ffefd5",
    peachpuff: "ffdab9",
    peru: "cd853f",
    pink: "ffc0cb",
    plum: "dda0dd",
    powderblue: "b0e0e6",
    purple: "800080",
    rebeccapurple: "663399",
    red: "f00",
    rosybrown: "bc8f8f",
    royalblue: "4169e1",
    saddlebrown: "8b4513",
    salmon: "fa8072",
    sandybrown: "f4a460",
    seagreen: "2e8b57",
    seashell: "fff5ee",
    sienna: "a0522d",
    silver: "c0c0c0",
    skyblue: "87ceeb",
    slateblue: "6a5acd",
    slategray: "708090",
    slategrey: "708090",
    snow: "fffafa",
    springgreen: "00ff7f",
    steelblue: "4682b4",
    tan: "d2b48c",
    teal: "008080",
    thistle: "d8bfd8",
    tomato: "ff6347",
    turquoise: "40e0d0",
    violet: "ee82ee",
    wheat: "f5deb3",
    white: "fff",
    whitesmoke: "f5f5f5",
    yellow: "ff0",
    yellowgreen: "9acd32"
},
_ = r.hexNames = function(e) {

    var t = {
    };
for (var n in e) e.hasOwnProperty(n)  &&  (t[e[n]] = n);
return t
}(A);

function w(e) {

    return e = parseFloat(e),
    (isNaN(e)  ||  e < 0  ||  e > 1)  &&  (e = 1),
    e
}

function x(e, t) {

    (function(e) {

        return "string"  ==  typeof e  &&  -1  !=  e.indexOf(".")  &&  1   == =  parseFloat(e)
    })(e)  &&  (e = "100%");
var n = function(e) {

    return "string"  ==  typeof e  &&  -1  !=  e.indexOf("%")
}(e);
return e = Math.min(t, Math.max(0, parseFloat(e))),
n  &&  (e = parseInt(e * t, 10) / 100),
Math.abs(e - t) < 1e-6 ? 1 : e % t / parseFloat(t)
}

function E(e) {

    return Math.min(1, Math.max(0, e))
}

function S(e) {

    return parseInt(e, 16)
}

function O(e) {

    return 1  ==  e.length ? "0" + e : "" + e
}

function M(e) {

    return e  <=  1  &&  (e = 100 * e + "%"),
    e
}

function P(e) {

    return Math.round(255 * parseFloat(e)).toString(16)
}

function T(e) {

    return S(e) / 255
}
var C,
j,
k,
N = (j = "[\\s|\\(]+(" + (C = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") + ")[, |\\s]+(" + C + ")[, |\\s]+(" + C + ")\\s*\\)?", k = "[\\s|\\(]+(" + C + ")[, |\\s]+(" + C + ")[, |\\s]+(" + C + ")[, |\\s]+(" + C + ")\\s*\\)?", {

    CSS_UNIT: new RegExp(C),
    rgb: new RegExp("rgb" + j),
    rgba: new RegExp("rgba" + k),
    hsl: new RegExp("hsl" + j),
    hsla: new RegExp("hsla" + k),
    hsv: new RegExp("hsv" + j),
    hsva: new RegExp("hsva" + k),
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
});

function R(e) {

    return !!N.CSS_UNIT.exec(e)
}
return r
},
"object"   == =  a(t) ? e.exports = o() : void 0   == =  (i = "function"  ==  typeof(r = o) ? r.call(t, n, t, e) : r)  ||  (e.exports = i)
}
