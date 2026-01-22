/**
 * Module: module_6870
 * Original ID: 6870
 */

(t, r, e) => {

    "use strict";
    var n = e(8983);
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.TilingSpriteRenderer = r.TilingSprite = void 0;
var i = n(e(426)),
o = e(2549),
a = e(2645),
s = e(4777),
u = e(2699),
l = e(2581),
c = new a.Point,
h = function(t) {

    function r(r, e, n) {

        void 0   == =  e  &&  (e = 100),
        void 0   == =  n  &&  (n = 100),
        t.call(this, r),
        this.tileTransform = new a.Transform,
        this._width = e,
        this._height = n,
        this._canvasPattern = null,
        this.uvMatrix = r.uvMatrix  ||  new o.TextureMatrix(r),
        this.pluginName = "tilingSprite",
        this.uvRespectAnchor = !1
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    clampMargin: {

        configurable: !0
    },
tileScale: {

    configurable: !0
},
tilePosition: {

    configurable: !0
},
width: {

    configurable: !0
},
height: {

    configurable: !0
}
};
return e.clampMargin.get = function() {

    return this.uvMatrix.clampMargin
},
e.clampMargin.set = function(t) {

    this.uvMatrix.clampMargin = t,
    this.uvMatrix.update(!0)
},
e.tileScale.get = function() {

    return this.tileTransform.scale
},
e.tileScale.set = function(t) {

    this.tileTransform.scale.copyFrom(t)
},
e.tilePosition.get = function() {

    return this.tileTransform.position
},
e.tilePosition.set = function(t) {

    this.tileTransform.position.copyFrom(t)
},
r.prototype._onTextureUpdate = function() {

    this.uvMatrix  &&  (this.uvMatrix.texture = this._texture),
    this._cachedTint = 16777215
},
r.prototype._render = function(t) {

    var r = this._texture;
    r  &&  r.valid  &&  (this.tileTransform.updateLocalTransform(), this.uvMatrix.update(), t.batch.setObjectRenderer(t.plugins[this.pluginName]), t.plugins[this.pluginName].render(this))
},
r.prototype._calculateBounds = function() {

    var t = this._width * -this._anchor._x,
    r = this._height * -this._anchor._y,
    e = this._width * (1 - this._anchor._x),
    n = this._height * (1 - this._anchor._y);
    this._bounds.addFrame(this.transform, t, r, e, n)
},
r.prototype.getLocalBounds = function(r) {

    return 0   == =  this.children.length ? (this._bounds.minX = this._width * -this._anchor._x, this._bounds.minY = this._height * -this._anchor._y, this._bounds.maxX = this._width * (1 - this._anchor._x), this._bounds.maxY = this._height * (1 - this._anchor._y), r  ||  (this._localBoundsRect  ||  (this._localBoundsRect = new a.Rectangle), r = this._localBoundsRect), this._bounds.getRectangle(r)) : t.prototype.getLocalBounds.call(this, r)
},
r.prototype.containsPoint = function(t) {

    this.worldTransform.applyInverse(t, c);
    var r = this._width,
    e = this._height,
    n = -r * this.anchor._x;
    if (c.x  >=  n  &&  c.x < n + r) {

        var i = -e * this.anchor._y;
        if (c.y  >=  i  &&  c.y < i + e) return !0
    }
return !1
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this, r),
    this.tileTransform = null,
    this.uvMatrix = null
},
r.from = function(t, e, n) {

    return new r(o.Texture.from(t), e, n)
},
r.fromFrame = function(t, e, n) {

    var i = s.TextureCache[t];
    if (!i) throw new Error('The frameId "' + t + '" does not exist in the texture cache ' + this);
    return new r(i, e, n)
},
r.fromImage = function(t, e, n, a) {

    return a  &&  "object"  ! ==   (0, i.default)(a)  &&  (a = {

        scaleMode: arguments[4],
        resourceOptions: {

            crossorigin: arguments[3]
        }
}),
new r(o.Texture.from(t, a), e, n)
},
e.width.get = function() {

    return this._width
},
e.width.set = function(t) {

    this._width = t
},
e.height.get = function() {

    return this._height
},
e.height.set = function(t) {

    this._height = t
},
Object.defineProperties(r.prototype, e),
r
}(u.Sprite);
r.TilingSprite = h;
var d = "attribute vec2 aVertexPosition;
\nattribute vec2 aTextureCoord;
\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform mat3 uTransform;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{
    \n gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
    \n\n vTextureCoord = (uTransform * vec3(aTextureCoord, 1.0)).xy;
    \n
}\n",
v = new a.Matrix,
p = function(t) {

    function r(r) {

        t.call(this, r);
        var e = {

            globals: this.renderer.globalUniforms
        };
    this.shader = o.Shader.from(d, "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform vec4 uColor;\nuniform mat3 uMapCoord;\nuniform vec4 uClampFrame;\nuniform vec2 uClampOffset;\n\nvoid main(void)\n{
        \n vec2 coord = vTextureCoord - floor(vTextureCoord - uClampOffset);\n coord = (uMapCoord * vec3(coord, 1.0)).xy;\n coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);\n\n vec4 texSample = texture2D(uSampler, coord);\n gl_FragColor = texSample * uColor;\n
    }\n", e),
this.simpleShader = o.Shader.from(d, "varying vec2 vTextureCoord;
\n\nuniform sampler2D uSampler;\nuniform vec4 uColor;\n\nvoid main(void)\n{
    \n vec4 sample = texture2D(uSampler, vTextureCoord);
    \n gl_FragColor = sample * uColor;
    \n
}\n", e),
this.quad = new o.QuadUv,
this.state = o.State.for2d()
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.render = function(t) {

    var r = this.renderer,
    e = this.quad,
    n = e.vertices;
    n[0] = n[6] = t._width * -t.anchor.x,
    n[1] = n[3] = t._height * -t.anchor.y,
    n[2] = n[4] = t._width * (1 - t.anchor.x),
    n[5] = n[7] = t._height * (1 - t.anchor.y),
    t.uvRespectAnchor  &&  ((n = e.uvs)[0] = n[6] = -t.anchor.x, n[1] = n[3] = -t.anchor.y, n[2] = n[4] = 1 - t.anchor.x, n[5] = n[7] = 1 - t.anchor.y),
    e.invalidate();
    var i = t._texture,
    o = i.baseTexture,
    a = t.tileTransform.localTransform,
    u = t.uvMatrix,
    c = o.isPowerOfTwo  &&  i.frame.width   == =  o.width  &&  i.frame.height   == =  o.height;
    c  &&  (o._glTextures[r.CONTEXT_UID] ? c = o.wrapMode  ! ==   l.WRAP_MODES.CLAMP : o.wrapMode   == =  l.WRAP_MODES.CLAMP  &&  (o.wrapMode = l.WRAP_MODES.REPEAT));
    var h = c ? this.simpleShader : this.shader,
    d = i.width,
    p = i.height,
    f = t._width,
    m = t._height;
    v.set(a.a * d / f, a.b * d / m, a.c * p / f, a.d * p / m, a.tx / f, a.ty / m),
    v.invert(),
    c ? v.prepend(u.mapCoord) : (h.uniforms.uMapCoord = u.mapCoord.toArray(!0), h.uniforms.uClampFrame = u.uClampFrame, h.uniforms.uClampOffset = u.uClampOffset),
    h.uniforms.uTransform = v.toArray(!0),
    h.uniforms.uColor = (0, s.premultiplyTintToRgba)(t.tint, t.worldAlpha, h.uniforms.uColor, o.alphaMode),
    h.uniforms.translationMatrix = t.transform.worldTransform.toArray(!0),
    h.uniforms.uSampler = i,
    r.shader.bind(h),
    r.geometry.bind(e),
    this.state.blendMode = (0, s.correctBlendMode)(t.blendMode, o.alphaMode),
    r.state.set(this.state),
    r.geometry.draw(this.renderer.gl.TRIANGLES, 6, 0)
},
r
}(o.ObjectRenderer);
r.TilingSpriteRenderer = p
}
