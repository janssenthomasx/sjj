/**
 * Module: module_3891
 * Original ID: 3891
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.MeshMaterial = r.MeshGeometry = r.MeshBatchUvs = r.Mesh = void 0;
var n = e(2549),
i = e(2645),
o = e(2581),
a = e(1921),
s = e(3722),
u = e(4777),
l = function(t, r) {

    this.uvBuffer = t,
    this.uvMatrix = r,
    this.data = null,
    this._bufferUpdateId = -1,
    this._textureUpdateId = -1,
    this._updateID = 0
};
r.MeshBatchUvs = l,
l.prototype.update = function(t) {

    if (t  ||  this._bufferUpdateId  ! ==   this.uvBuffer._updateID  ||  this._textureUpdateId  ! ==   this.uvMatrix._updateID) {

        this._bufferUpdateId = this.uvBuffer._updateID,
        this._textureUpdateId = this.uvMatrix._updateID;
        var r = this.uvBuffer.data;
        this.data  &&  this.data.length   == =  r.length  ||  (this.data = new Float32Array(r.length)),
        this.uvMatrix.multiplyUvs(r, this.data),
        this._updateID++
    }
};
var c = new i.Point,
h = new i.Polygon,
d = function(t) {

    function r(r, e, i, a) {

        void 0   == =  a  &&  (a = o.DRAW_MODES.TRIANGLES),
        t.call(this),
        this.geometry = r,
        r.refCount++,
        this.shader = e,
        this.state = i  ||  n.State.for2d(),
        this.drawMode = a,
        this.start = 0,
        this.size = 0,
        this.uvs = null,
        this.indices = null,
        this.vertexData = new Float32Array(1),
        this.vertexDirty = 0,
        this._transformID = -1,
        this.tint = 16777215,
        this.blendMode = o.BLEND_MODES.NORMAL,
        this._roundPixels = s.settings.ROUND_PIXELS,
        this.batchUvs = null
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    uvBuffer: {

        configurable: !0
    },
verticesBuffer: {

    configurable: !0
},
material: {

    configurable: !0
},
blendMode: {

    configurable: !0
},
roundPixels: {

    configurable: !0
},
tint: {

    configurable: !0
},
texture: {

    configurable: !0
}
};
return e.uvBuffer.get = function() {

    return this.geometry.buffers[1]
},
e.verticesBuffer.get = function() {

    return this.geometry.buffers[0]
},
e.material.set = function(t) {

    this.shader = t
},
e.material.get = function() {

    return this.shader
},
e.blendMode.set = function(t) {

    this.state.blendMode = t
},
e.blendMode.get = function() {

    return this.state.blendMode
},
e.roundPixels.set = function(t) {

    this._roundPixels  ! ==   t  &&  (this._transformID = -1),
    this._roundPixels = t
},
e.roundPixels.get = function() {

    return this._roundPixels
},
e.tint.get = function() {

    return this.shader.tint
},
e.tint.set = function(t) {

    this.shader.tint = t
},
e.texture.get = function() {

    return this.shader.texture
},
e.texture.set = function(t) {

    this.shader.texture = t
},
r.prototype._render = function(t) {

    var e = this.geometry.buffers[0].data;
    this.shader.batchable  &&  this.drawMode   == =  o.DRAW_MODES.TRIANGLES  &&  e.length < 2 * r.BATCHABLE_SIZE ? this._renderToBatch(t) : this._renderDefault(t)
},
r.prototype._renderDefault = function(t) {

    var r = this.shader;
    r.alpha = this.worldAlpha,
    r.update  &&  r.update(),
    t.batch.flush(),
    r.program.uniformData.translationMatrix  &&  (r.uniforms.translationMatrix = this.transform.worldTransform.toArray(!0)),
    t.shader.bind(r),
    t.state.set(this.state),
    t.geometry.bind(this.geometry, r),
    t.geometry.draw(this.drawMode, this.size, this.start, this.geometry.instanceCount)
},
r.prototype._renderToBatch = function(t) {

    var r = this.geometry;
    this.shader.uvMatrix  &&  (this.shader.uvMatrix.update(), this.calculateUvs()),
    this.calculateVertices(),
    this.indices = r.indexBuffer.data,
    this._tintRGB = this.shader._tintRGB,
    this._texture = this.shader.texture;
    var e = this.material.pluginName;
    t.batch.setObjectRenderer(t.plugins[e]),
    t.plugins[e].render(this)
},
r.prototype.calculateVertices = function() {

    var t = this.geometry,
    r = t.buffers[0].data;
    if (t.vertexDirtyId  ! ==   this.vertexDirty  ||  this._transformID  ! ==   this.transform._worldID) {

        this._transformID = this.transform._worldID,
        this.vertexData.length  ! ==   r.length  &&  (this.vertexData = new Float32Array(r.length));
        for (var e = this.transform.worldTransform, n = e.a, i = e.b, o = e.c, a = e.d, u = e.tx, l = e.ty, c = this.vertexData, h = 0; h < c.length / 2; h++) {

            var d = r[2 * h],
            v = r[2 * h + 1];
            c[2 * h] = n * d + o * v + u,
            c[2 * h + 1] = i * d + a * v + l
        }
    if (this._roundPixels)
    for (var p = s.settings.RESOLUTION, f = 0; f < c.length; ++f) c[f] = Math.round((c[f] * p | 0) / p);
    this.vertexDirty = t.vertexDirtyId
}
},
r.prototype.calculateUvs = function() {

    var t = this.geometry.buffers[1];
    this.shader.uvMatrix.isSimple ? this.uvs = t.data : (this.batchUvs  ||  (this.batchUvs = new l(t, this.shader.uvMatrix)), this.batchUvs.update(), this.uvs = this.batchUvs.data)
},
r.prototype._calculateBounds = function() {

    this.calculateVertices(),
    this._bounds.addVertexData(this.vertexData, 0, this.vertexData.length)
},
r.prototype.containsPoint = function(t) {

    if (!this.getBounds().contains(t.x, t.y)) return !1;
    this.worldTransform.applyInverse(t, c);
    for (var r = this.geometry.getBuffer("aVertexPosition").data, e = h.points, n = this.geometry.getIndex().data, i = n.length, o = 4   == =  this.drawMode ? 3 : 1, a = 0; a + 2 < i; a  +=  o) {

        var s = 2 * n[a],
        u = 2 * n[a + 1],
        l = 2 * n[a + 2];
        if (e[0] = r[s], e[1] = r[s + 1], e[2] = r[u], e[3] = r[u + 1], e[4] = r[l], e[5] = r[l + 1], h.contains(c.x, c.y)) return !0
    }
return !1
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this, r),
    this.geometry.refCount--,
    0   == =  this.geometry.refCount  &&  this.geometry.dispose(),
    this.geometry = null,
    this.shader = null,
    this.state = null,
    this.uvs = null,
    this.indices = null,
    this.vertexData = null
},
Object.defineProperties(r.prototype, e),
r
}(a.Container);
r.Mesh = d,
d.BATCHABLE_SIZE = 100;
var v = function(t) {

    function r(r, e) {

        var o = {

            uSampler: r,
            alpha: 1,
            uTextureMatrix: i.Matrix.IDENTITY,
            uColor: new Float32Array([1, 1, 1, 1])
        };
    (e = Object.assign({

        tint: 16777215,
        alpha: 1,
        pluginName: "batch"
    }, e)).uniforms  &&  Object.assign(o, e.uniforms),
t.call(this, e.program  ||  n.Program.from("attribute vec2 aVertexPosition;
\nattribute vec2 aTextureCoord;
\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform mat3 uTextureMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{
    \n gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
    \n\n vTextureCoord = (uTextureMatrix * vec3(aTextureCoord, 1.0)).xy;
    \n
}\n", "varying vec2 vTextureCoord;
\nuniform vec4 uColor;\n\nuniform sampler2D uSampler;\n\nvoid main(void)\n{
    \n gl_FragColor = texture2D(uSampler, vTextureCoord) * uColor;
    \n
}\n"), o),
this._colorDirty = !1,
this.uvMatrix = new n.TextureMatrix(r),
this.batchable = void 0   == =  e.program,
this.pluginName = e.pluginName,
this.tint = e.tint,
this.alpha = e.alpha
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    texture: {

        configurable: !0
    },
alpha: {

    configurable: !0
},
tint: {

    configurable: !0
}
};
return e.texture.get = function() {

    return this.uniforms.uSampler
},
e.texture.set = function(t) {

    this.uniforms.uSampler  ! ==   t  &&  (this.uniforms.uSampler = t, this.uvMatrix.texture = t)
},
e.alpha.set = function(t) {

    t  ! ==   this._alpha  &&  (this._alpha = t, this._colorDirty = !0)
},
e.alpha.get = function() {

    return this._alpha
},
e.tint.set = function(t) {

    t  ! ==   this._tint  &&  (this._tint = t, this._tintRGB = (t >> 16) + (65280 & t) + ((255 & t) << 16), this._colorDirty = !0)
},
e.tint.get = function() {

    return this._tint
},
r.prototype.update = function() {

    if (this._colorDirty) {

        this._colorDirty = !1;
        var t = this.texture.baseTexture;
        (0, u.premultiplyTintToRgba)(this._tint, this._alpha, this.uniforms.uColor, t.alphaMode)
    }
this.uvMatrix.update()  &&  (this.uniforms.uTextureMatrix = this.uvMatrix.mapCoord)
},
Object.defineProperties(r.prototype, e),
r
}(n.Shader);
r.MeshMaterial = v;
var p = function(t) {

    function r(r, e, i) {

        t.call(this);
        var a = new n.Buffer(r),
        s = new n.Buffer(e, !0),
        u = new n.Buffer(i, !0, !0);
        this.addAttribute("aVertexPosition", a, 2, !1, o.TYPES.FLOAT).addAttribute("aTextureCoord", s, 2, !1, o.TYPES.FLOAT).addIndex(u),
        this._updateId = -1
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    vertexDirtyId: {

        configurable: !0
    }
};
return e.vertexDirtyId.get = function() {

    return this.buffers[0]._updateID
},
Object.defineProperties(r.prototype, e),
r
}(n.Geometry);
r.MeshGeometry = p
}
