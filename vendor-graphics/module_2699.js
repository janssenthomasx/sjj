/**
 * Module: module_2699
 * Original ID: 2699
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.Sprite = void 0;
var n = e(2645),
i = e(4777),
o = e(2549),
a = e(2581),
s = e(1921),
u = e(3722),
l = new n.Point,
c = new Uint16Array([0, 1, 2, 0, 2, 3]),
h = function(t) {

    function r(r) {

        t.call(this),
        this._anchor = new n.ObservablePoint(this._onAnchorUpdate, this, r ? r.defaultAnchor.x : 0, r ? r.defaultAnchor.y : 0),
        this._texture = null,
        this._width = 0,
        this._height = 0,
        this._tint = null,
        this._tintRGB = null,
        this.tint = 16777215,
        this.blendMode = a.BLEND_MODES.NORMAL,
        this.shader = null,
        this._cachedTint = 16777215,
        this.uvs = null,
        this.texture = r  ||  o.Texture.EMPTY,
        this.vertexData = new Float32Array(8),
        this.vertexTrimmedData = null,
        this._transformID = -1,
        this._textureID = -1,
        this._transformTrimmedID = -1,
        this._textureTrimmedID = -1,
        this.indices = c,
        this.pluginName = "batch",
        this.isSprite = !0,
        this._roundPixels = u.settings.ROUND_PIXELS
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    roundPixels: {

        configurable: !0
    },
width: {

    configurable: !0
},
height: {

    configurable: !0
},
anchor: {

    configurable: !0
},
tint: {

    configurable: !0
},
texture: {

    configurable: !0
}
};
return r.prototype._onTextureUpdate = function() {

    this._textureID = -1,
    this._textureTrimmedID = -1,
    this._cachedTint = 16777215,
    this._width  &&  (this.scale.x = (0, i.sign)(this.scale.x) * this._width / this._texture.orig.width),
    this._height  &&  (this.scale.y = (0, i.sign)(this.scale.y) * this._height / this._texture.orig.height)
},
r.prototype._onAnchorUpdate = function() {

    this._transformID = -1,
    this._transformTrimmedID = -1
},
r.prototype.calculateVertices = function() {

    var t = this._texture;
    if (this._transformID  ! ==   this.transform._worldID  ||  this._textureID  ! ==   t._updateID) {

        this._textureID  ! ==   t._updateID  &&  (this.uvs = this._texture._uvs.uvsFloat32),
        this._transformID = this.transform._worldID,
        this._textureID = t._updateID;
        var r = this.transform.worldTransform,
        e = r.a,
        n = r.b,
        i = r.c,
        o = r.d,
        a = r.tx,
        s = r.ty,
        l = this.vertexData,
        c = t.trim,
        h = t.orig,
        d = this._anchor,
        v = 0,
        p = 0,
        f = 0,
        m = 0;
        if (c ? (v = (p = c.x - d._x * h.width) + c.width, f = (m = c.y - d._y * h.height) + c.height) : (v = (p = -d._x * h.width) + h.width, f = (m = -d._y * h.height) + h.height), l[0] = e * p + i * m + a, l[1] = o * m + n * p + s, l[2] = e * v + i * m + a, l[3] = o * m + n * v + s, l[4] = e * v + i * f + a, l[5] = o * f + n * v + s, l[6] = e * p + i * f + a, l[7] = o * f + n * p + s, this._roundPixels)
        for (var g = u.settings.RESOLUTION, x = 0; x < l.length; ++x) l[x] = Math.round((l[x] * g | 0) / g)
    }
},
r.prototype.calculateTrimmedVertices = function() {

    if (this.vertexTrimmedData) {

        if (this._transformTrimmedID   == =  this.transform._worldID  &&  this._textureTrimmedID   == =  this._texture._updateID) return
    } else this.vertexTrimmedData = new Float32Array(8);
this._transformTrimmedID = this.transform._worldID,
this._textureTrimmedID = this._texture._updateID;
var t = this._texture,
r = this.vertexTrimmedData,
e = t.orig,
n = this._anchor,
i = this.transform.worldTransform,
o = i.a,
a = i.b,
s = i.c,
u = i.d,
l = i.tx,
c = i.ty,
h = -n._x * e.width,
d = h + e.width,
v = -n._y * e.height,
p = v + e.height;
r[0] = o * h + s * v + l,
r[1] = u * v + a * h + c,
r[2] = o * d + s * v + l,
r[3] = u * v + a * d + c,
r[4] = o * d + s * p + l,
r[5] = u * p + a * d + c,
r[6] = o * h + s * p + l,
r[7] = u * p + a * h + c
},
r.prototype._render = function(t) {

    this.calculateVertices(),
    t.batch.setObjectRenderer(t.plugins[this.pluginName]),
    t.plugins[this.pluginName].render(this)
},
r.prototype._calculateBounds = function() {

    var t = this._texture.trim,
    r = this._texture.orig;
    !t  ||  t.width   == =  r.width  &&  t.height   == =  r.height ? (this.calculateVertices(), this._bounds.addQuad(this.vertexData)) : (this.calculateTrimmedVertices(), this._bounds.addQuad(this.vertexTrimmedData))
},
r.prototype.getLocalBounds = function(r) {

    return 0   == =  this.children.length ? (this._bounds.minX = this._texture.orig.width * -this._anchor._x, this._bounds.minY = this._texture.orig.height * -this._anchor._y, this._bounds.maxX = this._texture.orig.width * (1 - this._anchor._x), this._bounds.maxY = this._texture.orig.height * (1 - this._anchor._y), r  ||  (this._localBoundsRect  ||  (this._localBoundsRect = new n.Rectangle), r = this._localBoundsRect), this._bounds.getRectangle(r)) : t.prototype.getLocalBounds.call(this, r)
},
r.prototype.containsPoint = function(t) {

    this.worldTransform.applyInverse(t, l);
    var r = this._texture.orig.width,
    e = this._texture.orig.height,
    n = -r * this.anchor.x,
    i = 0;
    return l.x  >=  n  &&  l.x < n + r  &&  (i = -e * this.anchor.y, l.y  >=  i  &&  l.y < i + e)
},
r.prototype.destroy = function(r) {

    if (t.prototype.destroy.call(this, r), this._texture.off("update", this._onTextureUpdate, this), this._anchor = null, "boolean"  ==  typeof r ? r : r  &&  r.texture) {

        var e = "boolean"  ==  typeof r ? r : r  &&  r.baseTexture;
        this._texture.destroy(!!e)
    }
this._texture = null,
this.shader = null
},
r.from = function(t, e) {

    return new r(t instanceof o.Texture ? t : o.Texture.from(t, e))
},
e.roundPixels.set = function(t) {

    this._roundPixels  ! ==   t  &&  (this._transformID = -1),
    this._roundPixels = t
},
e.roundPixels.get = function() {

    return this._roundPixels
},
e.width.get = function() {

    return Math.abs(this.scale.x) * this._texture.orig.width
},
e.width.set = function(t) {

    var r = (0, i.sign)(this.scale.x)  ||  1;
    this.scale.x = r * t / this._texture.orig.width,
    this._width = t
},
e.height.get = function() {

    return Math.abs(this.scale.y) * this._texture.orig.height
},
e.height.set = function(t) {

    var r = (0, i.sign)(this.scale.y)  ||  1;
    this.scale.y = r * t / this._texture.orig.height,
    this._height = t
},
e.anchor.get = function() {

    return this._anchor
},
e.anchor.set = function(t) {

    this._anchor.copyFrom(t)
},
e.tint.get = function() {

    return this._tint
},
e.tint.set = function(t) {

    this._tint = t,
    this._tintRGB = (t >> 16) + (65280 & t) + ((255 & t) << 16)
},
e.texture.get = function() {

    return this._texture
},
e.texture.set = function(t) {

    this._texture  ! ==   t  &&  (this._texture  &&  this._texture.off("update", this._onTextureUpdate, this), this._texture = t  ||  o.Texture.EMPTY, this._cachedTint = 16777215, this._textureID = -1, this._textureTrimmedID = -1, t  &&  (t.baseTexture.valid ? this._onTextureUpdate() : t.once("update", this._onTextureUpdate, this)))
},
Object.defineProperties(r.prototype, e),
r
}(s.Container);
r.Sprite = h
}
