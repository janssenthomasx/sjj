/**
 * Module: module_2481
 * Original ID: 2481
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.BitmapText = r.BitmapFontLoader = void 0;
var n = e(2549),
i = e(1921),
o = e(2645),
a = e(3722),
s = e(2699),
u = e(4777),
l = e(9511),
c = function(t) {

    function r(r, e) {

        var n = this;
        void 0   == =  e  &&  (e = {
        }),
    t.call(this),
    this._textWidth = 0,
    this._textHeight = 0,
    this._glyphs = [],
    this._font = {

        tint: void 0  ! ==   e.tint ? e.tint : 16777215,
        align: e.align  ||  "left",
        name: null,
        size: 0
    },
this.font = e.font,
this._text = r,
this._maxWidth = 0,
this._maxLineHeight = 0,
this._letterSpacing = 0,
this._anchor = new o.ObservablePoint((function() {

    n.dirty = !0
}), this, 0, 0),
this.dirty = !1,
this.roundPixels = a.settings.ROUND_PIXELS,
this.updateText()
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    tint: {

        configurable: !0
    },
align: {

    configurable: !0
},
anchor: {

    configurable: !0
},
font: {

    configurable: !0
},
text: {

    configurable: !0
},
maxWidth: {

    configurable: !0
},
maxLineHeight: {

    configurable: !0
},
textWidth: {

    configurable: !0
},
letterSpacing: {

    configurable: !0
},
textHeight: {

    configurable: !0
}
};
return r.prototype.updateText = function() {

    for (var t = r.fonts[this._font.name], e = this._font.size / t.size, n = new o.Point, i = [], a = [], l = this._text.replace(/(?:\r\n|\r)/g, "\n")  ||  " ", c = l.length, h = this._maxWidth * t.size / this._font.size, d = null, v = 0, p = 0, f = 0, m = -1, g = 0, x = 0, y = 0, w = 0; w < c; w++) {

        var b = l.charCodeAt(w),
        _ = l.charAt(w);
        if (/(?:\s)/.test(_)  &&  (m = w, g = v), "\r"  ! ==   _  &&  "\n"  ! ==   _) {

            var E = t.chars[b];
            E  &&  (d  &&  E.kerning[d]  &&  (n.x  +=  E.kerning[d]), i.push({

                texture: E.texture,
                line: f,
                charCode: b,
                position: new o.Point(n.x + E.xOffset + this._letterSpacing / 2, n.y + E.yOffset)
            }), n.x  +=  E.xAdvance + this._letterSpacing, v = n.x, y = Math.max(y, E.yOffset + E.texture.height), d = b, -1  ! ==   m  &&  h > 0  &&  n.x > h  &&  (++x, (0, u.removeItems)(i, 1 + m - x, 1 + w - m), w = m, m = -1, a.push(g), p = Math.max(p, g), f++, n.x = 0, n.y  +=  t.lineHeight, d = null))
    } else a.push(v),
p = Math.max(p, v),
++f,
++x,
n.x = 0,
n.y  +=  t.lineHeight,
d = null
}
var T = l.charAt(l.length - 1);
"\r"  ! ==   T  &&  "\n"  ! ==   T  &&  (/(?:\s)/.test(T)  &&  (v = g), a.push(v), p = Math.max(p, v));
for (var S = [], A = 0; A  <=  f; A++) {

    var C = 0;
    "right"   == =  this._font.align ? C = p - a[A] : "center"   == =  this._font.align  &&  (C = (p - a[A]) / 2),
    S.push(C)
}
for (var M = i.length, D = this.tint, k = 0; k < M; k++) {

    var P = this._glyphs[k];
    P ? P.texture = i[k].texture : ((P = new s.Sprite(i[k].texture)).roundPixels = this.roundPixels, this._glyphs.push(P)),
    P.position.x = (i[k].position.x + S[i[k].line]) * e,
    P.position.y = i[k].position.y * e,
    P.scale.x = P.scale.y = e,
    P.tint = D,
    P.parent  ||  this.addChild(P)
}
for (var I = M; I < this._glyphs.length; ++I) this.removeChild(this._glyphs[I]);
if (this._textWidth = p * e, this._textHeight = (n.y + t.lineHeight) * e, 0  ! ==   this.anchor.x  ||  0  ! ==   this.anchor.y)
for (var R = 0; R < M; R++) this._glyphs[R].x  -=  this._textWidth * this.anchor.x,
this._glyphs[R].y  -=  this._textHeight * this.anchor.y;
this._maxLineHeight = y * e
},
r.prototype.updateTransform = function() {

    this.validate(),
    this.containerUpdateTransform()
},
r.prototype.getLocalBounds = function() {

    return this.validate(),
    t.prototype.getLocalBounds.call(this)
},
r.prototype.validate = function() {

    this.dirty  &&  (this.updateText(), this.dirty = !1)
},
e.tint.get = function() {

    return this._font.tint
},
e.tint.set = function(t) {

    this._font.tint = "number"  ==  typeof t  &&  t  >=  0 ? t : 16777215,
    this.dirty = !0
},
e.align.get = function() {

    return this._font.align
},
e.align.set = function(t) {

    this._font.align = t  ||  "left",
    this.dirty = !0
},
e.anchor.get = function() {

    return this._anchor
},
e.anchor.set = function(t) {

    "number"  ==  typeof t ? this._anchor.set(t) : this._anchor.copyFrom(t)
},
e.font.get = function() {

    return this._font
},
e.font.set = function(t) {

    t  &&  ("string"  ==  typeof t ? (t = t.split(" "), this._font.name = 1   == =  t.length ? t[0] : t.slice(1).join(" "), this._font.size = t.length  >=  2 ? parseInt(t[0], 10) : r.fonts[this._font.name].size) : (this._font.name = t.name, this._font.size = "number"  ==  typeof t.size ? t.size : parseInt(t.size, 10)), this.dirty = !0)
},
e.text.get = function() {

    return this._text
},
e.text.set = function(t) {

    t = String(null  ==  t ? "" : t),
    this._text  ! ==   t  &&  (this._text = t, this.dirty = !0)
},
e.maxWidth.get = function() {

    return this._maxWidth
},
e.maxWidth.set = function(t) {

    this._maxWidth  ! ==   t  &&  (this._maxWidth = t, this.dirty = !0)
},
e.maxLineHeight.get = function() {

    return this.validate(),
    this._maxLineHeight
},
e.textWidth.get = function() {

    return this.validate(),
    this._textWidth
},
e.letterSpacing.get = function() {

    return this._letterSpacing
},
e.letterSpacing.set = function(t) {

    this._letterSpacing  ! ==   t  &&  (this._letterSpacing = t, this.dirty = !0)
},
e.textHeight.get = function() {

    return this.validate(),
    this._textHeight
},
r.registerFont = function(t, e) {

    var i = {
    },
a = t.getElementsByTagName("info")[0],
s = t.getElementsByTagName("common")[0],
l = t.getElementsByTagName("page"),
c = (0, u.getResolutionOfUrl)(l[0].getAttribute("file")),
h = {
};
i.font = a.getAttribute("face"),
i.size = parseInt(a.getAttribute("size"), 10),
i.lineHeight = parseInt(s.getAttribute("lineHeight"), 10) / c,
i.chars = {
},
e instanceof n.Texture  &&  (e = [e]);
for (var d = 0; d < l.length; d++) {

    var v = l[d].getAttribute("id"),
    p = l[d].getAttribute("file");
    h[v] = e instanceof Array ? e[d] : e[p]
}
for (var f = t.getElementsByTagName("char"), m = 0; m < f.length; m++) {

    var g = f[m],
    x = parseInt(g.getAttribute("id"), 10),
    y = g.getAttribute("page")  ||  0,
    w = new o.Rectangle(parseInt(g.getAttribute("x"), 10) / c + h[y].frame.x / c, parseInt(g.getAttribute("y"), 10) / c + h[y].frame.y / c, parseInt(g.getAttribute("width"), 10) / c, parseInt(g.getAttribute("height"), 10) / c);
    i.chars[x] = {

        xOffset: parseInt(g.getAttribute("xoffset"), 10) / c,
        yOffset: parseInt(g.getAttribute("yoffset"), 10) / c,
        xAdvance: parseInt(g.getAttribute("xadvance"), 10) / c,
        kerning: {
        },
    texture: new n.Texture(h[y].baseTexture, w),
    page: y
}
}
for (var b = t.getElementsByTagName("kerning"), _ = 0; _ < b.length; _++) {

    var E = b[_],
    T = parseInt(E.getAttribute("first"), 10) / c,
    S = parseInt(E.getAttribute("second"), 10) / c,
    A = parseInt(E.getAttribute("amount"), 10) / c;
    i.chars[S]  &&  (i.chars[S].kerning[T] = A)
}
return r.fonts[i.font] = i,
i
},
Object.defineProperties(r.prototype, e),
r
}(i.Container);
r.BitmapText = c,
c.fonts = {
};
var h = function() {
};
r.BitmapFontLoader = h,
h.parse = function(t, r) {

    t.bitmapFont = c.registerFont(t.data, r)
},
h.add = function() {

    l.LoaderResource.setExtensionXhrType("fnt", l.LoaderResource.XHR_RESPONSE_TYPE.DOCUMENT)
},
h.dirname = function(t) {

    var r = t.replace(/\\/g, "/").replace(/\/$/, "").replace(/\/[^\/]*$/, "");
    return r   == =  t ? "." : ""   == =  r ? "/" : r
},
h.use = function(t, r) {

    if (t.data  &&  t.type   == =  l.LoaderResource.TYPE.XML)
    if (0  ! ==   t.data.getElementsByTagName("page").length  &&  0  ! ==   t.data.getElementsByTagName("info").length  &&  null  ! ==   t.data.getElementsByTagName("info")[0].getAttribute("face")) {

        var e = t.isDataUrl ? "" : h.dirname(t.url);
        t.isDataUrl  &&  ("."   == =  e  &&  (e = ""), this.baseUrl  &&  e  &&  "/"   == =  this.baseUrl.charAt(this.baseUrl.length - 1)  &&  (e  +=  "/")),
        (e = e.replace(this.baseUrl, ""))  &&  "/"  ! ==   e.charAt(e.length - 1)  &&  (e  +=  "/");
        for (var n = t.data.getElementsByTagName("page"), i = {
        }, o = function(e) {

        i[e.metadata.pageFile] = e.texture, Object.keys(i).length   == =  n.length  &&  (h.parse(t, i), r())
    }, a = 0; a < n.length; ++a) {

    var s = n[a].getAttribute("file"),
    u = e + s,
    c = !1;
    for (var d in this.resources) {

        var v = this.resources[d];
        if (v.url   == =  u) {

            v.metadata.pageFile = s,
            v.texture ? o(v) : v.onAfterMiddleware.add(o),
            c = !0;
            break
        }
}
if (!c) {

    var p = {

        crossOrigin: t.crossOrigin,
        loadType: l.LoaderResource.LOAD_TYPE.IMAGE,
        metadata: Object.assign({

            pageFile: s
        }, t.metadata.imageMetadata),
    parentResource: t
};
this.add(u, p, o)
}
}
} else r();
else r()
}
}
