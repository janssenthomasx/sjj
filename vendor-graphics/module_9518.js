/**
 * Module: module_9518
 * Original ID: 9518
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.TextStyle = r.TextMetrics = r.Text = r.TEXT_GRADIENT = void 0;
var n = e(2699),
i = e(2549),
o = e(3722),
a = e(2645),
s = e(4777),
u = {

    LINEAR_VERTICAL: 0,
    LINEAR_HORIZONTAL: 1
};
r.TEXT_GRADIENT = u;
var l = {

    align: "left",
    breakWords: !1,
    dropShadow: !1,
    dropShadowAlpha: 1,
    dropShadowAngle: Math.PI / 6,
    dropShadowBlur: 0,
    dropShadowColor: "black",
    dropShadowDistance: 5,
    fill: "black",
    fillGradientType: u.LINEAR_VERTICAL,
    fillGradientStops: [],
    fontFamily: "Arial",
    fontSize: 26,
    fontStyle: "normal",
    fontVariant: "normal",
    fontWeight: "normal",
    letterSpacing: 0,
    lineHeight: 0,
    lineJoin: "miter",
    miterLimit: 10,
    padding: 0,
    stroke: "black",
    strokeThickness: 0,
    textBaseline: "alphabetic",
    trim: !1,
    whiteSpace: "pre",
    wordWrap: !1,
    wordWrapWidth: 100,
    leading: 0
},
c = ["serif",
    "sans-serif",
    "monospace",
    "cursive",
    "fantasy",
    "system-ui"],
h = function(t) {

    this.styleID = 0,
    this.reset(),
    f(this, t, t)
};
r.TextStyle = h;
var d = {

    align: {

        configurable: !0
    },
breakWords: {

    configurable: !0
},
dropShadow: {

    configurable: !0
},
dropShadowAlpha: {

    configurable: !0
},
dropShadowAngle: {

    configurable: !0
},
dropShadowBlur: {

    configurable: !0
},
dropShadowColor: {

    configurable: !0
},
dropShadowDistance: {

    configurable: !0
},
fill: {

    configurable: !0
},
fillGradientType: {

    configurable: !0
},
fillGradientStops: {

    configurable: !0
},
fontFamily: {

    configurable: !0
},
fontSize: {

    configurable: !0
},
fontStyle: {

    configurable: !0
},
fontVariant: {

    configurable: !0
},
fontWeight: {

    configurable: !0
},
letterSpacing: {

    configurable: !0
},
lineHeight: {

    configurable: !0
},
leading: {

    configurable: !0
},
lineJoin: {

    configurable: !0
},
miterLimit: {

    configurable: !0
},
padding: {

    configurable: !0
},
stroke: {

    configurable: !0
},
strokeThickness: {

    configurable: !0
},
textBaseline: {

    configurable: !0
},
trim: {

    configurable: !0
},
whiteSpace: {

    configurable: !0
},
wordWrap: {

    configurable: !0
},
wordWrapWidth: {

    configurable: !0
}
};

function v(t) {

    return "number"  ==  typeof t ? (0, s.hex2string)(t) : ("string"  ==  typeof t  &&  0   == =  t.indexOf("0x")  &&  (t = t.replace("0x", "#")), t)
}

function p(t) {

    if (Array.isArray(t)) {

        for (var r = 0; r < t.length; ++r) t[r] = v(t[r]);
        return t
    }
return v(t)
}

function f(t, r, e) {

    for (var n in e) Array.isArray(r[n]) ? t[n] = r[n].slice() : t[n] = r[n]
}
h.prototype.clone = function() {

    var t = {
    };
return f(t, this, l),
new h(t)
},
h.prototype.reset = function() {

    f(this, l, l)
},
d.align.get = function() {

    return this._align
},
d.align.set = function(t) {

    this._align  ! ==   t  &&  (this._align = t, this.styleID++)
},
d.breakWords.get = function() {

    return this._breakWords
},
d.breakWords.set = function(t) {

    this._breakWords  ! ==   t  &&  (this._breakWords = t, this.styleID++)
},
d.dropShadow.get = function() {

    return this._dropShadow
},
d.dropShadow.set = function(t) {

    this._dropShadow  ! ==   t  &&  (this._dropShadow = t, this.styleID++)
},
d.dropShadowAlpha.get = function() {

    return this._dropShadowAlpha
},
d.dropShadowAlpha.set = function(t) {

    this._dropShadowAlpha  ! ==   t  &&  (this._dropShadowAlpha = t, this.styleID++)
},
d.dropShadowAngle.get = function() {

    return this._dropShadowAngle
},
d.dropShadowAngle.set = function(t) {

    this._dropShadowAngle  ! ==   t  &&  (this._dropShadowAngle = t, this.styleID++)
},
d.dropShadowBlur.get = function() {

    return this._dropShadowBlur
},
d.dropShadowBlur.set = function(t) {

    this._dropShadowBlur  ! ==   t  &&  (this._dropShadowBlur = t, this.styleID++)
},
d.dropShadowColor.get = function() {

    return this._dropShadowColor
},
d.dropShadowColor.set = function(t) {

    var r = p(t);
    this._dropShadowColor  ! ==   r  &&  (this._dropShadowColor = r, this.styleID++)
},
d.dropShadowDistance.get = function() {

    return this._dropShadowDistance
},
d.dropShadowDistance.set = function(t) {

    this._dropShadowDistance  ! ==   t  &&  (this._dropShadowDistance = t, this.styleID++)
},
d.fill.get = function() {

    return this._fill
},
d.fill.set = function(t) {

    var r = p(t);
    this._fill  ! ==   r  &&  (this._fill = r, this.styleID++)
},
d.fillGradientType.get = function() {

    return this._fillGradientType
},
d.fillGradientType.set = function(t) {

    this._fillGradientType  ! ==   t  &&  (this._fillGradientType = t, this.styleID++)
},
d.fillGradientStops.get = function() {

    return this._fillGradientStops
},
d.fillGradientStops.set = function(t) {

    (function(t, r) {

        if (!Array.isArray(t)  ||  !Array.isArray(r)) return !1;
        if (t.length  ! ==   r.length) return !1;
        for (var e = 0; e < t.length; ++e)
        if (t[e]  ! ==   r[e]) return !1;
        return !0
    })(this._fillGradientStops, t)  ||  (this._fillGradientStops = t, this.styleID++)
},
d.fontFamily.get = function() {

    return this._fontFamily
},
d.fontFamily.set = function(t) {

    this.fontFamily  ! ==   t  &&  (this._fontFamily = t, this.styleID++)
},
d.fontSize.get = function() {

    return this._fontSize
},
d.fontSize.set = function(t) {

    this._fontSize  ! ==   t  &&  (this._fontSize = t, this.styleID++)
},
d.fontStyle.get = function() {

    return this._fontStyle
},
d.fontStyle.set = function(t) {

    this._fontStyle  ! ==   t  &&  (this._fontStyle = t, this.styleID++)
},
d.fontVariant.get = function() {

    return this._fontVariant
},
d.fontVariant.set = function(t) {

    this._fontVariant  ! ==   t  &&  (this._fontVariant = t, this.styleID++)
},
d.fontWeight.get = function() {

    return this._fontWeight
},
d.fontWeight.set = function(t) {

    this._fontWeight  ! ==   t  &&  (this._fontWeight = t, this.styleID++)
},
d.letterSpacing.get = function() {

    return this._letterSpacing
},
d.letterSpacing.set = function(t) {

    this._letterSpacing  ! ==   t  &&  (this._letterSpacing = t, this.styleID++)
},
d.lineHeight.get = function() {

    return this._lineHeight
},
d.lineHeight.set = function(t) {

    this._lineHeight  ! ==   t  &&  (this._lineHeight = t, this.styleID++)
},
d.leading.get = function() {

    return this._leading
},
d.leading.set = function(t) {

    this._leading  ! ==   t  &&  (this._leading = t, this.styleID++)
},
d.lineJoin.get = function() {

    return this._lineJoin
},
d.lineJoin.set = function(t) {

    this._lineJoin  ! ==   t  &&  (this._lineJoin = t, this.styleID++)
},
d.miterLimit.get = function() {

    return this._miterLimit
},
d.miterLimit.set = function(t) {

    this._miterLimit  ! ==   t  &&  (this._miterLimit = t, this.styleID++)
},
d.padding.get = function() {

    return this._padding
},
d.padding.set = function(t) {

    this._padding  ! ==   t  &&  (this._padding = t, this.styleID++)
},
d.stroke.get = function() {

    return this._stroke
},
d.stroke.set = function(t) {

    var r = p(t);
    this._stroke  ! ==   r  &&  (this._stroke = r, this.styleID++)
},
d.strokeThickness.get = function() {

    return this._strokeThickness
},
d.strokeThickness.set = function(t) {

    this._strokeThickness  ! ==   t  &&  (this._strokeThickness = t, this.styleID++)
},
d.textBaseline.get = function() {

    return this._textBaseline
},
d.textBaseline.set = function(t) {

    this._textBaseline  ! ==   t  &&  (this._textBaseline = t, this.styleID++)
},
d.trim.get = function() {

    return this._trim
},
d.trim.set = function(t) {

    this._trim  ! ==   t  &&  (this._trim = t, this.styleID++)
},
d.whiteSpace.get = function() {

    return this._whiteSpace
},
d.whiteSpace.set = function(t) {

    this._whiteSpace  ! ==   t  &&  (this._whiteSpace = t, this.styleID++)
},
d.wordWrap.get = function() {

    return this._wordWrap
},
d.wordWrap.set = function(t) {

    this._wordWrap  ! ==   t  &&  (this._wordWrap = t, this.styleID++)
},
d.wordWrapWidth.get = function() {

    return this._wordWrapWidth
},
d.wordWrapWidth.set = function(t) {

    this._wordWrapWidth  ! ==   t  &&  (this._wordWrapWidth = t, this.styleID++)
},
h.prototype.toFontString = function() {

    var t = "number"  ==  typeof this.fontSize ? this.fontSize + "px" : this.fontSize,
    r = this.fontFamily;
    Array.isArray(this.fontFamily)  ||  (r = this.fontFamily.split(", "));
    for (var e = r.length - 1; e  >=  0; e--) {

        var n = r[e].trim();
        !/([\"\'])[^\'\"]+\1/.test(n)  &&  c.indexOf(n) < 0  &&  (n = '"' + n + '"'), r[e] = n
    }
return this.fontStyle + " " + this.fontVariant + " " + this.fontWeight + " " + t + " " + r.join(", ")
}, Object.defineProperties(h.prototype, d);
var m = function(t, r, e, n, i, o, a, s, u) {

    this.text = t, this.style = r, this.width = e, this.height = n, this.lines = i, this.lineWidths = o, this.lineHeight = a, this.maxLineWidth = s, this.fontProperties = u
};
r.TextMetrics = m, m.measureText = function(t, r, e, n) {

    void 0   == =  n  &&  (n = m._canvas), e = null  ==  e ? r.wordWrap : e;
    var i = r.toFontString(),
    o = m.measureFont(i);
    0   == =  o.fontSize  &&  (o.fontSize = r.fontSize, o.ascent = r.fontSize);
    var a = n.getContext("2d");
    a.font = i;
    for (var s = (e ? m.wordWrap(t, r, n) : t).split(/(?:\r\n|\r|\n)/), u = new Array(s.length), l = 0, c = 0; c < s.length; c++) {

        var h = a.measureText(s[c]).width + (s[c].length - 1) * r.letterSpacing;
        u[c] = h, l = Math.max(l, h)
    }
var d = l + r.strokeThickness;
r.dropShadow  &&  (d  +=  r.dropShadowDistance);
var v = r.lineHeight  ||  o.fontSize + r.strokeThickness,
p = Math.max(v, o.fontSize + r.strokeThickness) + (s.length - 1) * (v + r.leading);
return r.dropShadow  &&  (p  +=  r.dropShadowDistance), new m(t, r, d, p, s, u, v + r.leading, l, o)
}, m.wordWrap = function(t, r, e) {

void 0   == =  e  &&  (e = m._canvas);
for (var n = e.getContext("2d"), i = 0, o = "", a = "", s = {
}, u = r.letterSpacing, l = r.whiteSpace, c = m.collapseSpaces(l), h = m.collapseNewlines(l), d = !c, v = r.wordWrapWidth + u, p = m.tokenize(t), f = 0; f < p.length; f++) {

var g = p[f];
if (m.isNewline(g)) {

    if (!h) {

        a  +=  m.addLine(o), d = !c, o = "", i = 0;
        continue
    }
g = " "
}
if (c) {

    var x = m.isBreakingSpace(g),
    y = m.isBreakingSpace(o[o.length - 1]);
    if (x  &&  y) continue
}
var w = m.getFromCache(g, u, s, n);
if (w > v)
if (""  ! ==   o  &&  (a  +=  m.addLine(o), o = "", i = 0), m.canBreakWords(g, r.breakWords))
for (var b = m.wordWrapSplit(g), _ = 0; _ < b.length; _++) {

    for (var E = b[_], T = 1; b[_ + T];) {

        var S = b[_ + T],
        A = E[E.length - 1];
        if (m.canBreakChars(A, S, g, _, r.breakWords)) break;
        E  +=  S, T++
    }
_  +=  E.length - 1;
var C = m.getFromCache(E, u, s, n);
C + i > v  &&  (a  +=  m.addLine(o), d = !1, o = "", i = 0), o  +=  E, i  +=  C
} else {

o.length > 0  &&  (a  +=  m.addLine(o), o = "", i = 0);
var M = f   == =  p.length - 1;
a  +=  m.addLine(g, !M), d = !1, o = "", i = 0
} else w + i > v  &&  (d = !1, a  +=  m.addLine(o), o = "", i = 0), (o.length > 0  ||  !m.isBreakingSpace(g)  ||  d)  &&  (o  +=  g, i  +=  w)
}
return a + m.addLine(o, !1)
}, m.addLine = function(t, r) {

return void 0   == =  r  &&  (r = !0), t = m.trimRight(t), r ? t + "\n" : t
}, m.getFromCache = function(t, r, e, n) {

var i = e[t];
if (void 0   == =  i) {

    var o = t.length * r;
    i = n.measureText(t).width + o, e[t] = i
}
return i
}, m.collapseSpaces = function(t) {

return "normal"   == =  t  ||  "pre-line"   == =  t
}, m.collapseNewlines = function(t) {

return "normal"   == =  t
}, m.trimRight = function(t) {

if ("string"  !=  typeof t) return "";
for (var r = t.length - 1; r  >=  0; r--) {

    var e = t[r];
    if (!m.isBreakingSpace(e)) break;
    t = t.slice(0, -1)
}
return t
}, m.isNewline = function(t) {

return "string"  ==  typeof t  &&  m._newlines.indexOf(t.charCodeAt(0))  >=  0
}, m.isBreakingSpace = function(t) {

return "string"  ==  typeof t  &&  m._breakingSpaces.indexOf(t.charCodeAt(0))  >=  0
}, m.tokenize = function(t) {

var r = [],
e = "";
if ("string"  !=  typeof t) return r;
for (var n = 0; n < t.length; n++) {

    var i = t[n];
    m.isBreakingSpace(i)  ||  m.isNewline(i) ? (""  ! ==   e  &&  (r.push(e), e = ""), r.push(i)) : e  +=  i
}
return ""  ! ==   e  &&  r.push(e), r
}, m.canBreakWords = function(t, r) {

return r
}, m.canBreakChars = function(t, r, e, n, i) {

return !0
}, m.wordWrapSplit = function(t) {

return t.split("")
}, m.measureFont = function(t) {

if (m._fonts[t]) return m._fonts[t];
var r = {
},
e = m._canvas,
n = m._context;
n.font = t;
var i = m.METRICS_STRING + m.BASELINE_SYMBOL,
o = Math.ceil(n.measureText(i).width),
a = Math.ceil(n.measureText(m.BASELINE_SYMBOL).width),
s = 2 * a;
a = a * m.BASELINE_MULTIPLIER | 0, e.width = o, e.height = s, n.fillStyle = "#f00", n.fillRect(0, 0, o, s), n.font = t, n.textBaseline = "alphabetic", n.fillStyle = "#000", n.fillText(i, 0, a);
var u = n.getImageData(0, 0, o, s).data,
l = u.length,
c = 4 * o,
h = 0,
d = 0,
v = !1;
for (h = 0; h < a; ++h) {

    for (var p = 0; p < c; p  +=  4)
    if (255  ! ==   u[d + p]) {

        v = !0;
        break
    }
if (v) break;
d  +=  c
}
for (r.ascent = a - h, d = l - c, v = !1, h = s; h > a; --h) {

    for (var f = 0; f < c; f  +=  4)
    if (255  ! ==   u[d + f]) {

        v = !0;
        break
    }
if (v) break;
d  -=  c
}
return r.descent = h - a, r.fontSize = r.ascent + r.descent, m._fonts[t] = r, r
}, m.clearMetrics = function(t) {

void 0   == =  t  &&  (t = ""), t ? delete m._fonts[t] : m._fonts = {
}
};
var g = function() {

    try {

        var t = new OffscreenCanvas(0, 0),
        r = t.getContext("2d");
        return r  &&  r.measureText ? t : document.createElement("canvas")
    } catch (t) {

    return document.createElement("canvas")
}
}();
g.width = g.height = 10, m._canvas = g, m._context = g.getContext("2d"), m._fonts = {
}, m.METRICS_STRING = "|ÉqÅ", m.BASELINE_SYMBOL = "M", m.BASELINE_MULTIPLIER = 1.4, m._newlines = [10, 13], m._breakingSpaces = [9, 32, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8200, 8201, 8202, 8287, 12288];
var x = {

    texture: !0,
    children: !1,
    baseTexture: !0
},
y = function(t) {

    function r(r, e, n) {

        var s = !1;
        n  ||  (n = document.createElement("canvas"), s = !0), n.width = 3, n.height = 3;
        var u = i.Texture.from(n);
        u.orig = new a.Rectangle, u.trim = new a.Rectangle, t.call(this, u), this._ownCanvas = s, this.canvas = n, this.context = this.canvas.getContext("2d"), this._resolution = o.settings.RESOLUTION, this._autoResolution = !0, this._text = null, this._style = null, this._styleListener = null, this._font = "", this.text = r, this.style = e, this.localStyleID = -1
    }
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    width: {

        configurable: !0
    },
height: {

    configurable: !0
},
style: {

    configurable: !0
},
text: {

    configurable: !0
},
resolution: {

    configurable: !0
}
};
return r.prototype.updateText = function(t) {

    var r = this._style;
    if (this.localStyleID  ! ==   r.styleID  &&  (this.dirty = !0, this.localStyleID = r.styleID), this.dirty  ||  !t) {

        this._font = this._style.toFontString();
        var e, n, i = this.context,
        o = m.measureText(this._text  ||  " ", this._style, this._style.wordWrap, this.canvas),
        a = o.width,
        u = o.height,
        l = o.lines,
        c = o.lineHeight,
        h = o.lineWidths,
        d = o.maxLineWidth,
        v = o.fontProperties;
        this.canvas.width = Math.ceil((Math.max(1, a) + 2 * r.padding) * this._resolution), this.canvas.height = Math.ceil((Math.max(1, u) + 2 * r.padding) * this._resolution), i.scale(this._resolution, this._resolution), i.clearRect(0, 0, this.canvas.width, this.canvas.height), i.font = this._font, i.lineWidth = r.strokeThickness, i.textBaseline = r.textBaseline, i.lineJoin = r.lineJoin, i.miterLimit = r.miterLimit;
        for (var p = r.dropShadow ? 2 : 1, f = 0; f < p; ++f) {

            var g = r.dropShadow  &&  0   == =  f,
            x = g ? 2 * u : 0,
            y = x * this.resolution;
            if (g) {

                i.fillStyle = "black", i.strokeStyle = "black";
                var w = r.dropShadowColor,
                b = (0, s.hex2rgb)("number"  ==  typeof w ? w : (0, s.string2hex)(w));
                i.shadowColor = "rgba(" + 255 * b[0] + ", " + 255 * b[1] + ", " + 255 * b[2] + ", " + r.dropShadowAlpha + ")", i.shadowBlur = r.dropShadowBlur, i.shadowOffsetX = Math.cos(r.dropShadowAngle) * r.dropShadowDistance, i.shadowOffsetY = Math.sin(r.dropShadowAngle) * r.dropShadowDistance + y
            } else i.fillStyle = this._generateFillStyle(r, l, o), i.strokeStyle = r.stroke, i.shadowColor = 0, i.shadowBlur = 0, i.shadowOffsetX = 0, i.shadowOffsetY = 0;
        for (var _ = 0; _ < l.length; _++) e = r.strokeThickness / 2, n = r.strokeThickness / 2 + _ * c + v.ascent, "right"   == =  r.align ? e  +=  d - h[_] : "center"   == =  r.align  &&  (e  +=  (d - h[_]) / 2), r.stroke  &&  r.strokeThickness  &&  this.drawLetterSpacing(l[_], e + r.padding, n + r.padding - x, !0), r.fill  &&  this.drawLetterSpacing(l[_], e + r.padding, n + r.padding - x)
    }
this.updateTexture()
}
}, r.prototype.drawLetterSpacing = function(t, r, e, n) {

void 0   == =  n  &&  (n = !1);
var i = this._style.letterSpacing;
if (0  ! ==   i)
for (var o = r, a = Array.from ? Array.from(t) : t.split(""), s = this.context.measureText(t).width, u = 0, l = 0; l < a.length; ++l) {

    var c = a[l];
    n ? this.context.strokeText(c, o, e) : this.context.fillText(c, o, e), o  +=  s - (u = this.context.measureText(t.substring(l + 1)).width) + i, s = u
} else n ? this.context.strokeText(t, r, e) : this.context.fillText(t, r, e)
}, r.prototype.updateTexture = function() {

var t = this.canvas;
if (this._style.trim) {

    var r = (0, s.trimCanvas)(t);
    r.data  &&  (t.width = r.width, t.height = r.height, this.context.putImageData(r.data, 0, 0))
}
var e = this._texture,
n = this._style,
i = n.trim ? 0 : n.padding,
o = e.baseTexture;
e.trim.width = e._frame.width = Math.ceil(t.width / this._resolution), e.trim.height = e._frame.height = Math.ceil(t.height / this._resolution), e.trim.x = -i, e.trim.y = -i, e.orig.width = e._frame.width - 2 * i, e.orig.height = e._frame.height - 2 * i, this._onTextureUpdate(), o.setRealSize(t.width, t.height, this._resolution), this.dirty = !1
}, r.prototype._render = function(r) {

this._autoResolution  &&  this._resolution  ! ==   r.resolution  &&  (this._resolution = r.resolution, this.dirty = !0), this.updateText(!0), t.prototype._render.call(this, r)
}, r.prototype.getLocalBounds = function(r) {

return this.updateText(!0), t.prototype.getLocalBounds.call(this, r)
}, r.prototype._calculateBounds = function() {

this.updateText(!0), this.calculateVertices(), this._bounds.addQuad(this.vertexData)
}, r.prototype._onStyleChange = function() {

this.dirty = !0
}, r.prototype._generateFillStyle = function(t, r, e) {

if (!Array.isArray(t.fill)) return t.fill;
if (1   == =  t.fill.length) return t.fill[0];
var n, i = t.dropShadow ? t.dropShadowDistance : 0,
o = t.padding  ||  0,
a = Math.ceil(this.canvas.width / this._resolution) - i - 2 * o,
s = Math.ceil(this.canvas.height / this._resolution) - i - 2 * o,
l = t.fill.slice(),
c = t.fillGradientStops.slice();
if (!c.length)
for (var h = l.length + 1, d = 1; d < h; ++d) c.push(d / h);
if (l.unshift(t.fill[0]), c.unshift(0), l.push(t.fill[t.fill.length - 1]), c.push(1), t.fillGradientType   == =  u.LINEAR_VERTICAL) {

    n = this.context.createLinearGradient(a / 2, o, a / 2, s + o);
    for (var v = 0, p = (e.fontProperties.fontSize + t.strokeThickness) / s, f = 0; f < r.length; f++)
    for (var m = e.lineHeight * f, g = 0; g < l.length; g++) {

        var x = m / s + ("number"  ==  typeof c[g] ? c[g] : g / l.length) * p,
        y = Math.max(v, x);
        y = Math.min(y, 1), n.addColorStop(y, l[g]), v = y
    }
} else {

n = this.context.createLinearGradient(o, s / 2, a + o, s / 2);
for (var w = l.length + 1, b = 1, _ = 0; _ < l.length; _++) {

    var E;
    E = "number"  ==  typeof c[_] ? c[_] : b / w, n.addColorStop(E, l[_]), b++
}
}
return n
}, r.prototype.destroy = function(r) {

"boolean"  ==  typeof r  &&  (r = {

    children: r
}), r = Object.assign({
}, x, r), t.prototype.destroy.call(this, r), this._ownCanvas  &&  (this.canvas.height = this.canvas.width = 0), this.context = null, this.canvas = null, this._style = null
}, e.width.get = function() {

return this.updateText(!0), Math.abs(this.scale.x) * this._texture.orig.width
}, e.width.set = function(t) {

this.updateText(!0);
var r = (0, s.sign)(this.scale.x)  ||  1;
this.scale.x = r * t / this._texture.orig.width, this._width = t
}, e.height.get = function() {

return this.updateText(!0), Math.abs(this.scale.y) * this._texture.orig.height
}, e.height.set = function(t) {

this.updateText(!0);
var r = (0, s.sign)(this.scale.y)  ||  1;
this.scale.y = r * t / this._texture.orig.height, this._height = t
}, e.style.get = function() {

return this._style
}, e.style.set = function(t) {

t = t  ||  {
}, this._style = t instanceof h ? t : new h(t), this.localStyleID = -1, this.dirty = !0
}, e.text.get = function() {

return this._text
}, e.text.set = function(t) {

t = String(null  ==  t ? "" : t), this._text  ! ==   t  &&  (this._text = t, this.dirty = !0)
}, e.resolution.get = function() {

return this._resolution
}, e.resolution.set = function(t) {

this._autoResolution = !1, this._resolution  ! ==   t  &&  (this._resolution = t, this.dirty = !0)
}, Object.defineProperties(r.prototype, e), r
}(n.Sprite);
r.Text = y
}
