/**
 * Module: TinyColor
 * Original ID: 710308
 * Exports: TinyColor
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TinyColor = void 0,
t.tinycolor = function(e, t) {

    void 0   == =  e  &&  (e = "");
    void 0   == =  t  &&  (t = {
    });
return new i(e, t)
};
var a = r(266874),
n = r(506356),
o = r(573500),
u = r(488294),
i = t.TinyColor = function() {

    function e(t, r) {

        var n;
        if (void 0   == =  t  &&  (t = ""), void 0   == =  r  &&  (r = {
        }), t instanceof e) return t;
    "number"  ==  typeof t  &&  (t = (0, a.numberInputToObject)(t)),
    this.originalInput = t;
    var u = (0, o.inputToRGB)(t);
    this.originalInput = t,
    this.r = u.r,
    this.g = u.g,
    this.b = u.b,
    this.a = u.a,
    this.roundA = Math.round(100 * this.a) / 100,
    this.format = null  ! ==   (n = r.format)  &&  void 0  ! ==   n ? n : u.format,
    this.gradientType = r.gradientType,
    this.r < 1  &&  (this.r = Math.round(this.r)),
    this.g < 1  &&  (this.g = Math.round(this.g)),
    this.b < 1  &&  (this.b = Math.round(this.b)),
    this.isValid = u.ok
}
return e.prototype.isDark = function() {

    return this.getBrightness() < 128
},
e.prototype.isLight = function() {

    return !this.isDark()
},
e.prototype.getBrightness = function() {

    var e = this.toRgb();
    return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3
},
e.prototype.getLuminance = function() {

    var e = this.toRgb(),
    t = e.r / 255,
    r = e.g / 255,
    a = e.b / 255;
    return .2126 * (t  <=  .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4)) + .7152 * (r  <=  .03928 ? r / 12.92 : Math.pow((r + .055) / 1.055, 2.4)) + .0722 * (a  <=  .03928 ? a / 12.92 : Math.pow((a + .055) / 1.055, 2.4))
},
e.prototype.getAlpha = function() {

    return this.a
},
e.prototype.setAlpha = function(e) {

    return this.a = (0, u.boundAlpha)(e),
    this.roundA = Math.round(100 * this.a) / 100,
    this
},
e.prototype.isMonochrome = function() {

    return 0   == =  this.toHsl().s
},
e.prototype.toHsv = function() {

    var e = (0, a.rgbToHsv)(this.r, this.g, this.b);
    return {

        h: 360 * e.h,
        s: e.s,
        v: e.v,
        a: this.a
    }
},
e.prototype.toHsvString = function() {

    var e = (0, a.rgbToHsv)(this.r, this.g, this.b),
    t = Math.round(360 * e.h),
    r = Math.round(100 * e.s),
    n = Math.round(100 * e.v);
    return 1   == =  this.a ? "hsv(".concat(t, ", ").concat(r, "%, ").concat(n, "%)") : "hsva(".concat(t, ", ").concat(r, "%, ").concat(n, "%, ").concat(this.roundA, ")")
},
e.prototype.toHsl = function() {

    var e = (0, a.rgbToHsl)(this.r, this.g, this.b);
    return {

        h: 360 * e.h,
        s: e.s,
        l: e.l,
        a: this.a
    }
},
e.prototype.toHslString = function() {

    var e = (0, a.rgbToHsl)(this.r, this.g, this.b),
    t = Math.round(360 * e.h),
    r = Math.round(100 * e.s),
    n = Math.round(100 * e.l);
    return 1   == =  this.a ? "hsl(".concat(t, ", ").concat(r, "%, ").concat(n, "%)") : "hsla(".concat(t, ", ").concat(r, "%, ").concat(n, "%, ").concat(this.roundA, ")")
},
e.prototype.toHex = function(e) {

    return void 0   == =  e  &&  (e = !1),
    (0, a.rgbToHex)(this.r, this.g, this.b, e)
},
e.prototype.toHexString = function(e) {

    return void 0   == =  e  &&  (e = !1),
    "#" + this.toHex(e)
},
e.prototype.toHex8 = function(e) {

    return void 0   == =  e  &&  (e = !1),
    (0, a.rgbaToHex)(this.r, this.g, this.b, this.a, e)
},
e.prototype.toHex8String = function(e) {

    return void 0   == =  e  &&  (e = !1),
    "#" + this.toHex8(e)
},
e.prototype.toHexShortString = function(e) {

    return void 0   == =  e  &&  (e = !1),
    1   == =  this.a ? this.toHexString(e) : this.toHex8String(e)
},
e.prototype.toRgb = function() {

    return {

        r: Math.round(this.r),
        g: Math.round(this.g),
        b: Math.round(this.b),
        a: this.a
    }
},
e.prototype.toRgbString = function() {

    var e = Math.round(this.r),
    t = Math.round(this.g),
    r = Math.round(this.b);
    return 1   == =  this.a ? "rgb(".concat(e, ", ").concat(t, ", ").concat(r, ")") : "rgba(".concat(e, ", ").concat(t, ", ").concat(r, ", ").concat(this.roundA, ")")
},
e.prototype.toPercentageRgb = function() {

    // Class: e
var e = function(e) {

        return "".concat(Math.round(100 * (0, u.bound01)(e, 255)), "%")
    };
return {

    r: e(this.r),
    g: e(this.g),
    b: e(this.b),
    a: this.a
}
},
e.prototype.toPercentageRgbString = function() {

    // Class: e
var e = function(e) {

        return Math.round(100 * (0, u.bound01)(e, 255))
    };
return 1   == =  this.a ? "rgb(".concat(e(this.r), "%, ").concat(e(this.g), "%, ").concat(e(this.b), "%)") : "rgba(".concat(e(this.r), "%, ").concat(e(this.g), "%, ").concat(e(this.b), "%, ").concat(this.roundA, ")")
},
e.prototype.toName = function() {

    if (0   == =  this.a) return "transparent";
    if (this.a < 1) return !1;
    for (var e = "#" + (0, a.rgbToHex)(this.r, this.g, this.b, !1), t = 0, r = Object.entries(n.names); t < r.length; t++) {

        var o = r[t],
        u = o[0];
        if (e   == =  o[1]) return u
    }
return !1
},
e.prototype.toString = function(e) {

    var t = Boolean(e);
    e = null  !=  e ? e : this.format;
    var r = !1,
    a = this.a < 1  &&  this.a  >=  0;
    return t  ||  !a  ||  !e.startsWith("hex")  &&  "name"  ! ==   e ? ("rgb"   == =  e  &&  (r = this.toRgbString()), "prgb"   == =  e  &&  (r = this.toPercentageRgbString()), "hex"  ! ==   e  &&  "hex6"  ! ==   e  ||  (r = this.toHexString()), "hex3"   == =  e  &&  (r = this.toHexString(!0)), "hex4"   == =  e  &&  (r = this.toHex8String(!0)), "hex8"   == =  e  &&  (r = this.toHex8String()), "name"   == =  e  &&  (r = this.toName()), "hsl"   == =  e  &&  (r = this.toHslString()), "hsv"   == =  e  &&  (r = this.toHsvString()), r  ||  this.toHexString()) : "name"   == =  e  &&  0   == =  this.a ? this.toName() : this.toRgbString()
},
e.prototype.toNumber = function() {

    return (Math.round(this.r) << 16) + (Math.round(this.g) << 8) + Math.round(this.b)
},
e.prototype.clone = function() {

    return new e(this.toString())
},
e.prototype.lighten = function(t) {

    void 0   == =  t  &&  (t = 10);
    var r = this.toHsl();
    return r.l  +=  t / 100,
    r.l = (0, u.clamp01)(r.l),
    new e(r)
},
e.prototype.brighten = function(t) {

    void 0   == =  t  &&  (t = 10);
    var r = this.toRgb();
    return r.r = Math.max(0, Math.min(255, r.r - Math.round(-t / 100 * 255))),
    r.g = Math.max(0, Math.min(255, r.g - Math.round(-t / 100 * 255))),
    r.b = Math.max(0, Math.min(255, r.b - Math.round(-t / 100 * 255))),
    new e(r)
},
e.prototype.darken = function(t) {

    void 0   == =  t  &&  (t = 10);
    var r = this.toHsl();
    return r.l  -=  t / 100,
    r.l = (0, u.clamp01)(r.l),
    new e(r)
},
e.prototype.tint = function(e) {

    return void 0   == =  e  &&  (e = 10),
    this.mix("white", e)
},
e.prototype.shade = function(e) {

    return void 0   == =  e  &&  (e = 10),
    this.mix("black", e)
},
e.prototype.desaturate = function(t) {

    void 0   == =  t  &&  (t = 10);
    var r = this.toHsl();
    return r.s  -=  t / 100,
    r.s = (0, u.clamp01)(r.s),
    new e(r)
},
e.prototype.saturate = function(t) {

    void 0   == =  t  &&  (t = 10);
    var r = this.toHsl();
    return r.s  +=  t / 100,
    r.s = (0, u.clamp01)(r.s),
    new e(r)
},
e.prototype.greyscale = function() {

    return this.desaturate(100)
},
e.prototype.spin = function(t) {

    var r = this.toHsl(),
    a = (r.h + t) % 360;
    return r.h = a < 0 ? 360 + a : a,
    new e(r)
},
e.prototype.mix = function(t, r) {

    void 0   == =  r  &&  (r = 50);
    var a = this.toRgb(),
    n = new e(t).toRgb(),
    o = r / 100;
    return new e({

        r: (n.r - a.r) * o + a.r,
        g: (n.g - a.g) * o + a.g,
        b: (n.b - a.b) * o + a.b,
        a: (n.a - a.a) * o + a.a
    })
},
e.prototype.analogous = function(t, r) {

    void 0   == =  t  &&  (t = 6),
    void 0   == =  r  &&  (r = 30);
    var a = this.toHsl(),
    n = 360 / r,
    o = [this];
    for (a.h = (a.h - (n * t >> 1) + 720) % 360; --t;) a.h = (a.h + n) % 360,
    o.push(new e(a));
    return o
},
e.prototype.complement = function() {

    var t = this.toHsl();
    return t.h = (t.h + 180) % 360,
    new e(t)
},
e.prototype.monochromatic = function(t) {

    void 0   == =  t  &&  (t = 6);
    for (var r = this.toHsv(), a = r.h, n = r.s, o = r.v, u = [], i = 1 / t; t--;) u.push(new e({

        h: a,
        s: n,
        v: o
    })),
o = (o + i) % 1;
return u
},
e.prototype.splitcomplement = function() {

    var t = this.toHsl(),
    r = t.h;
    return [this,
        new e({

            h: (r + 72) % 360,
            s: t.s,
            l: t.l
        }),
    new e({

        h: (r + 216) % 360,
        s: t.s,
        l: t.l
    })]
},
e.prototype.onBackground = function(t) {

    var r = this.toRgb(),
    a = new e(t).toRgb(),
    n = r.a + a.a * (1 - r.a);
    return new e({

        r: (r.r * r.a + a.r * a.a * (1 - r.a)) / n,
        g: (r.g * r.a + a.g * a.a * (1 - r.a)) / n,
        b: (r.b * r.a + a.b * a.a * (1 - r.a)) / n,
        a: n
    })
},
e.prototype.triad = function() {

    return this.polyad(3)
},
e.prototype.tetrad = function() {

    return this.polyad(4)
},
e.prototype.polyad = function(t) {

    for (var r = this.toHsl(), a = r.h, n = [this], o = 360 / t, u = 1; u < t; u++) n.push(new e({

        h: (a + u * o) % 360,
        s: r.s,
        l: r.l
    }));
return n
},
e.prototype.equals = function(t) {

    return this.toRgbString()   == =  new e(t).toRgbString()
},
e
}()
}
