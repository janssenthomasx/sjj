/**
 * Module: module_9380
 * Original ID: 9380
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.ParticleRenderer = r.ParticleContainer = void 0;
var n = e(2581),
i = e(4777),
o = e(1921),
a = e(2549),
s = e(2645),
u = function(t) {

    function r(r, e, i, o) {

        void 0   == =  r  &&  (r = 1500),
        void 0   == =  i  &&  (i = 16384),
        void 0   == =  o  &&  (o = !1),
        t.call(this),
        i > 16384  &&  (i = 16384),
        this._properties = [!1,
            !0,
            !1,
            !1,
            !1],
        this._maxSize = r,
        this._batchSize = i,
        this._buffers = null,
        this._bufferUpdateIDs = [],
        this._updateID = 0,
        this.interactiveChildren = !1,
        this.blendMode = n.BLEND_MODES.NORMAL,
        this.autoResize = o,
        this.roundPixels = !0,
        this.baseTexture = null,
        this.setProperties(e),
        this._tint = 0,
        this.tintRgb = new Float32Array(4),
        this.tint = 16777215
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    tint: {

        configurable: !0
    }
};
return r.prototype.setProperties = function(t) {

    t  &&  (this._properties[0] = "vertices" in t  ||  "scale" in t ? !!t.vertices  ||  !!t.scale : this._properties[0], this._properties[1] = "position" in t ? !!t.position : this._properties[1], this._properties[2] = "rotation" in t ? !!t.rotation : this._properties[2], this._properties[3] = "uvs" in t ? !!t.uvs : this._properties[3], this._properties[4] = "tint" in t  ||  "alpha" in t ? !!t.tint  ||  !!t.alpha : this._properties[4])
},
r.prototype.updateTransform = function() {

    this.displayObjectUpdateTransform()
},
e.tint.get = function() {

    return this._tint
},
e.tint.set = function(t) {

    this._tint = t,
    (0, i.hex2rgb)(t, this.tintRgb)
},
r.prototype.render = function(t) {

    var r = this;
    this.visible  &&  !(this.worldAlpha  <=  0)  &&  this.children.length  &&  this.renderable  &&  (this.baseTexture  ||  (this.baseTexture = this.children[0]._texture.baseTexture, this.baseTexture.valid  ||  this.baseTexture.once("update", (function() {

        return r.onChildrenChange(0)
    }))), t.batch.setObjectRenderer(t.plugins.particle), t.plugins.particle.render(this))
},
r.prototype.onChildrenChange = function(t) {

    for (var r = Math.floor(t / this._batchSize); this._bufferUpdateIDs.length < r;) this._bufferUpdateIDs.push(0);
    this._bufferUpdateIDs[r] = ++this._updateID
},
r.prototype.dispose = function() {

    if (this._buffers) {

        for (var t = 0; t < this._buffers.length; ++t) this._buffers[t].destroy();
        this._buffers = null
    }
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this, r),
    this.dispose(),
    this._properties = null,
    this._buffers = null,
    this._bufferUpdateIDs = null
},
Object.defineProperties(r.prototype, e),
r
}(o.Container);
r.ParticleContainer = u;
// Class: l
var l = function(t, r, e) {

    this.geometry = new a.Geometry,
    this.indexBuffer = null,
    this.size = e,
    this.dynamicProperties = [],
    this.staticProperties = [];
    for (var i = 0; i < t.length; ++i) {

        var o = t[i];
        o = {

            attributeName: o.attributeName,
            size: o.size,
            uploadFunction: o.uploadFunction,
            type: o.type  ||  n.TYPES.FLOAT,
            offset: o.offset
        },
    r[i] ? this.dynamicProperties.push(o) : this.staticProperties.push(o)
}
this.staticStride = 0,
this.staticBuffer = null,
this.staticData = null,
this.staticDataUint32 = null,
this.dynamicStride = 0,
this.dynamicBuffer = null,
this.dynamicData = null,
this.dynamicDataUint32 = null,
this._updateID = 0,
this.initBuffers()
};
l.prototype.initBuffers = function() {

    var t = this.geometry,
    r = 0;
    this.indexBuffer = new a.Buffer((0, i.createIndicesForQuads)(this.size), !0, !0),
    t.addIndex(this.indexBuffer),
    this.dynamicStride = 0;
    for (var e = 0; e < this.dynamicProperties.length; ++e) {

        var o = this.dynamicProperties[e];
        o.offset = r,
        r  +=  o.size,
        this.dynamicStride  +=  o.size
    }
var s = new ArrayBuffer(this.size * this.dynamicStride * 4 * 4);
this.dynamicData = new Float32Array(s),
this.dynamicDataUint32 = new Uint32Array(s),
this.dynamicBuffer = new a.Buffer(this.dynamicData, !1, !1);
var u = 0;
this.staticStride = 0;
for (var l = 0; l < this.staticProperties.length; ++l) {

    var c = this.staticProperties[l];
    c.offset = u,
    u  +=  c.size,
    this.staticStride  +=  c.size
}
var h = new ArrayBuffer(this.size * this.staticStride * 4 * 4);
this.staticData = new Float32Array(h),
this.staticDataUint32 = new Uint32Array(h),
this.staticBuffer = new a.Buffer(this.staticData, !0, !1);
for (var d = 0; d < this.dynamicProperties.length; ++d) {

    var v = this.dynamicProperties[d];
    t.addAttribute(v.attributeName, this.dynamicBuffer, 0, v.type   == =  n.TYPES.UNSIGNED_BYTE, v.type, 4 * this.dynamicStride, 4 * v.offset)
}
for (var p = 0; p < this.staticProperties.length; ++p) {

    var f = this.staticProperties[p];
    t.addAttribute(f.attributeName, this.staticBuffer, 0, f.type   == =  n.TYPES.UNSIGNED_BYTE, f.type, 4 * this.staticStride, 4 * f.offset)
}
},
l.prototype.uploadDynamic = function(t, r, e) {

    for (var i = 0; i < this.dynamicProperties.length; i++) {

        var o = this.dynamicProperties[i];
        o.uploadFunction(t, r, e, o.type   == =  n.TYPES.UNSIGNED_BYTE ? this.dynamicDataUint32 : this.dynamicData, this.dynamicStride, o.offset)
    }
this.dynamicBuffer._updateID++
},
l.prototype.uploadStatic = function(t, r, e) {

    for (var i = 0; i < this.staticProperties.length; i++) {

        var o = this.staticProperties[i];
        o.uploadFunction(t, r, e, o.type   == =  n.TYPES.UNSIGNED_BYTE ? this.staticDataUint32 : this.staticData, this.staticStride, o.offset)
    }
this.staticBuffer._updateID++
},
l.prototype.destroy = function() {

    this.indexBuffer = null,
    this.dynamicProperties = null,
    this.dynamicBuffer = null,
    this.dynamicData = null,
    this.dynamicDataUint32 = null,
    this.staticProperties = null,
    this.staticBuffer = null,
    this.staticData = null,
    this.staticDataUint32 = null,
    this.geometry.destroy()
};
var c = function(t) {

    function r(r) {

        t.call(this, r),
        this.shader = null,
        this.properties = null,
        this.tempMatrix = new s.Matrix,
        this.properties = [{

                attributeName: "aVertexPosition",
                size: 2,
                uploadFunction: this.uploadVertices,
                offset: 0
            },
        {

            attributeName: "aPositionCoord",
            size: 2,
            uploadFunction: this.uploadPosition,
            offset: 0
        },
    {

        attributeName: "aRotation",
        size: 1,
        uploadFunction: this.uploadRotation,
        offset: 0
    },
{

    attributeName: "aTextureCoord",
    size: 2,
    uploadFunction: this.uploadUvs,
    offset: 0
},
{

    attributeName: "aColor",
    size: 1,
    type: n.TYPES.UNSIGNED_BYTE,
    uploadFunction: this.uploadTint,
    offset: 0
}],
this.shader = a.Shader.from("attribute vec2 aVertexPosition;
\nattribute vec2 aTextureCoord;
\nattribute vec4 aColor;
\n\nattribute vec2 aPositionCoord;
\nattribute float aRotation;
\n\nuniform mat3 translationMatrix;\nuniform vec4 uColor;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nvoid main(void){
    \n float x = (aVertexPosition.x) * cos(aRotation) - (aVertexPosition.y) * sin(aRotation);
    \n float y = (aVertexPosition.x) * sin(aRotation) + (aVertexPosition.y) * cos(aRotation);
    \n\n vec2 v = vec2(x, y);
    \n v = v + aPositionCoord;
    \n\n gl_Position = vec4((translationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);
    \n\n vTextureCoord = aTextureCoord;
    \n vColor = aColor * uColor;
    \n
}\n", "varying vec2 vTextureCoord;
\nvarying vec4 vColor;
\n\nuniform sampler2D uSampler;\n\nvoid main(void){
    \n vec4 color = texture2D(uSampler, vTextureCoord) * vColor;
    \n gl_FragColor = color;
    \n
}", {
}),
this.state = a.State.for2d()
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.render = function(t) {

    var r = t.children,
    e = t._maxSize,
    n = t._batchSize,
    o = this.renderer,
    a = r.length;
    if (0  ! ==   a) {

        a > e  &&  !t.autoResize  &&  (a = e);
        var s = t._buffers;
        s  ||  (s = t._buffers = this.generateBuffers(t));
        var u = r[0]._texture.baseTexture;
        this.state.blendMode = (0, i.correctBlendMode)(t.blendMode, u.alphaMode),
        o.state.set(this.state);
        var l = o.gl,
        c = t.worldTransform.copyTo(this.tempMatrix);
        c.prepend(o.globalUniforms.uniforms.projectionMatrix),
        this.shader.uniforms.translationMatrix = c.toArray(!0),
        this.shader.uniforms.uColor = (0, i.premultiplyRgba)(t.tintRgb, t.worldAlpha, this.shader.uniforms.uColor, u.alphaMode),
        this.shader.uniforms.uSampler = u,
        this.renderer.shader.bind(this.shader);
        for (var h = !1, d = 0, v = 0; d < a; d  +=  n, v  +=  1) {

            var p = a - d;
            p > n  &&  (p = n),
            v  >=  s.length  &&  s.push(this._generateOneMoreBuffer(t));
            var f = s[v];
            f.uploadDynamic(r, d, p);
            var m = t._bufferUpdateIDs[v]  ||  0;
            (h = h  ||  f._updateID < m)  &&  (f._updateID = t._updateID, f.uploadStatic(r, d, p)),
            o.geometry.bind(f.geometry),
            l.drawElements(l.TRIANGLES, 6 * p, l.UNSIGNED_SHORT, 0)
        }
}
},
r.prototype.generateBuffers = function(t) {

    for (var r = [], e = t._maxSize, n = t._batchSize, i = t._properties, o = 0; o < e; o  +=  n) r.push(new l(this.properties, i, n));
    return r
},
r.prototype._generateOneMoreBuffer = function(t) {

    var r = t._batchSize,
    e = t._properties;
    return new l(this.properties, e, r)
},
r.prototype.uploadVertices = function(t, r, e, n, i, o) {

    for (var a = 0, s = 0, u = 0, l = 0, c = 0; c < e; ++c) {

        var h = t[r + c],
        d = h._texture,
        v = h.scale.x,
        p = h.scale.y,
        f = d.trim,
        m = d.orig;
        f ? (a = (s = f.x - h.anchor.x * m.width) + f.width, u = (l = f.y - h.anchor.y * m.height) + f.height) : (a = m.width * (1 - h.anchor.x), s = m.width * -h.anchor.x, u = m.height * (1 - h.anchor.y), l = m.height * -h.anchor.y),
        n[o] = s * v,
        n[o + 1] = l * p,
        n[o + i] = a * v,
        n[o + i + 1] = l * p,
        n[o + 2 * i] = a * v,
        n[o + 2 * i + 1] = u * p,
        n[o + 3 * i] = s * v,
        n[o + 3 * i + 1] = u * p,
        o  +=  4 * i
    }
},
r.prototype.uploadPosition = function(t, r, e, n, i, o) {

    for (var a = 0; a < e; a++) {

        var s = t[r + a].position;
        n[o] = s.x,
        n[o + 1] = s.y,
        n[o + i] = s.x,
        n[o + i + 1] = s.y,
        n[o + 2 * i] = s.x,
        n[o + 2 * i + 1] = s.y,
        n[o + 3 * i] = s.x,
        n[o + 3 * i + 1] = s.y,
        o  +=  4 * i
    }
},
r.prototype.uploadRotation = function(t, r, e, n, i, o) {

    for (var a = 0; a < e; a++) {

        var s = t[r + a].rotation;
        n[o] = s,
        n[o + i] = s,
        n[o + 2 * i] = s,
        n[o + 3 * i] = s,
        o  +=  4 * i
    }
},
r.prototype.uploadUvs = function(t, r, e, n, i, o) {

    for (var a = 0; a < e; ++a) {

        var s = t[r + a]._texture._uvs;
        s ? (n[o] = s.x0, n[o + 1] = s.y0, n[o + i] = s.x1, n[o + i + 1] = s.y1, n[o + 2 * i] = s.x2, n[o + 2 * i + 1] = s.y2, n[o + 3 * i] = s.x3, n[o + 3 * i + 1] = s.y3, o  +=  4 * i) : (n[o] = 0, n[o + 1] = 0, n[o + i] = 0, n[o + i + 1] = 0, n[o + 2 * i] = 0, n[o + 2 * i + 1] = 0, n[o + 3 * i] = 0, n[o + 3 * i + 1] = 0, o  +=  4 * i)
    }
},
r.prototype.uploadTint = function(t, r, e, n, o, a) {

    for (var s = 0; s < e; ++s) {

        var u = t[r + s],
        l = u._texture.baseTexture.alphaMode > 0,
        c = u.alpha,
        h = c < 1  &&  l ? (0, i.premultiplyTint)(u._tintRGB, c) : u._tintRGB + (255 * c << 24);
        n[a] = h,
        n[a + o] = h,
        n[a + 2 * o] = h,
        n[a + 3 * o] = h,
        a  +=  4 * o
    }
},
r.prototype.destroy = function() {

    t.prototype.destroy.call(this),
    this.shader  &&  (this.shader.destroy(), this.shader = null),
    this.tempMatrix = null
},
r
}(a.ObjectRenderer);
r.ParticleRenderer = c
}
