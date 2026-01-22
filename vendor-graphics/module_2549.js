/**
 * Module: module_2549
 * Original ID: 2549
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.ViewableBuffer = r.UniformGroup = r.TextureUvs = r.TextureMatrix = r.Texture = r.System = r.State = r.SpriteMaskFilter = r.Shader = r.Renderer = r.RenderTexturePool = r.RenderTexture = r.QuadUv = r.Quad = r.Program = r.ObjectRenderer = r.MaskData = r.Geometry = r.GLTexture = r.GLProgram = r.Framebuffer = r.Filter = r.CubeTexture = r.Buffer = r.BatchTextureArray = r.BatchShaderGenerator = r.BatchRenderer = r.BatchPluginFactory = r.BatchGeometry = r.BatchDrawCall = r.BaseTexture = r.BaseRenderTexture = r.Attribute = r.AbstractRenderer = r.AbstractBatchRenderer = void 0,
r.autoDetectRenderer = function(t) {

    return ir.create(t)
},
r.checkMaxIfStatementsInShader = St,
r.systems = r.resources = r.defaultVertex = r.defaultFilterVertex = void 0;
var n = e(673),
i = e(4777),
o = e(2581),
a = e(3722),
s = e(4791),
u = e(2645),
l = e(1921),
c = function(t, r) {

    void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = 0),
    this._width = t,
    this._height = r,
    this.destroyed = !1,
    this.internal = !1,
    this.onResize = new n.Runner("setRealSize", 2),
    this.onUpdate = new n.Runner("update"),
    this.onError = new n.Runner("onError", 1)
},
h = {

    valid: {

        configurable: !0
    },
width: {

    configurable: !0
},
height: {

    configurable: !0
}
};
c.prototype.bind = function(t) {

    this.onResize.add(t),
    this.onUpdate.add(t),
    this.onError.add(t),
    (this._width  ||  this._height)  &&  this.onResize.run(this._width, this._height)
},
c.prototype.unbind = function(t) {

    this.onResize.remove(t),
    this.onUpdate.remove(t),
    this.onError.remove(t)
},
c.prototype.resize = function(t, r) {

    t   == =  this._width  &&  r   == =  this._height  ||  (this._width = t, this._height = r, this.onResize.run(t, r))
},
h.valid.get = function() {

    return !!this._width  &&  !!this._height
},
c.prototype.update = function() {

    this.destroyed  ||  this.onUpdate.run()
},
c.prototype.load = function() {

    return Promise.resolve()
},
h.width.get = function() {

    return this._width
},
h.height.get = function() {

    return this._height
},
c.prototype.upload = function(t, r, e) {

    return !1
},
c.prototype.style = function(t, r, e) {

    return !1
},
c.prototype.dispose = function() {
},
c.prototype.destroy = function() {

    this.destroyed  ||  (this.destroyed = !0, this.dispose(), this.onError.removeAll(), this.onError = null, this.onResize.removeAll(), this.onResize = null, this.onUpdate.removeAll(), this.onUpdate = null)
},
Object.defineProperties(c.prototype, h);
var d = function(t) {

    function r(r) {

        var e = r.naturalWidth  ||  r.videoWidth  ||  r.width,
        n = r.naturalHeight  ||  r.videoHeight  ||  r.height;
        t.call(this, e, n),
        this.source = r,
        this.noSubImage = !1
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.crossOrigin = function(t, r, e) {

    void 0   == =  e  &&  0  ! ==   r.indexOf("data:") ? t.crossOrigin = (0, i.determineCrossOrigin)(r) : !1  ! ==   e  &&  (t.crossOrigin = "string"  ==  typeof e ? e : "anonymous")
},
r.prototype.upload = function(t, r, e, n) {

    var i = t.gl,
    a = r.realWidth,
    s = r.realHeight;
    return n = n  ||  this.source,
    i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, r.alphaMode   == =  o.ALPHA_MODES.UNPACK),
    this.noSubImage  ||  r.target  ! ==   i.TEXTURE_2D  ||  e.width  ! ==   a  ||  e.height  ! ==   s ? (e.width = a, e.height = s, i.texImage2D(r.target, 0, r.format, r.format, r.type, n)) : i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, r.format, r.type, n),
    !0
},
r.prototype.update = function() {

    if (!this.destroyed) {

        var r = this.source.naturalWidth  ||  this.source.videoWidth  ||  this.source.width,
        e = this.source.naturalHeight  ||  this.source.videoHeight  ||  this.source.height;
        this.resize(r, e),
        t.prototype.update.call(this)
    }
},
r.prototype.dispose = function() {

    this.source = null
},
r
}(c),
v = function(t) {

    function r(r, e) {

        if (e = e  ||  {
        }, !(r instanceof HTMLImageElement)) {

        var n = new Image;
        t.crossOrigin(n, r, e.crossorigin),
        n.src = r,
        r = n
    }
t.call(this, r),
!r.complete  &&  this._width  &&  this._height  &&  (this._width = 0, this._height = 0),
this.url = r.src,
this._process = null,
this.preserveBitmap = !1,
this.createBitmap = (void 0  ! ==   e.createBitmap ? e.createBitmap : a.settings.CREATE_IMAGE_BITMAP)  &&  !!window.createImageBitmap,
this.alphaMode = "number"  ==  typeof e.alphaMode ? e.alphaMode : null,
void 0  ! ==   e.premultiplyAlpha  &&  (this.premultiplyAlpha = e.premultiplyAlpha),
this.bitmap = null,
this._load = null,
!1  ! ==   e.autoLoad  &&  this.load()
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.load = function(t) {

    var r = this;
    return this._load  ||  (void 0  ! ==   t  &&  (this.createBitmap = t), this._load = new Promise((function(t, e) {

        r.url = r.source.src;
        var n = r.source,
        i = function() {

            r.destroyed  ||  (n.onload = null, n.onerror = null, r.resize(n.width, n.height), r._load = null, r.createBitmap ? t(r.process()) : t(r))
        };
    n.complete  &&  n.src ? i() : (n.onload = i, n.onerror = function(t) {

        e(t), r.onError.emit(t)
    })
}))),
this._load
},
r.prototype.process = function() {

    var t = this;
    return null  ! ==   this._process ? this._process : null   == =  this.bitmap  &&  window.createImageBitmap ? (this._process = window.createImageBitmap(this.source, 0, 0, this.source.width, this.source.height, {

        premultiplyAlpha: this.premultiplyAlpha   == =  o.ALPHA_MODES.UNPACK ? "premultiply" : "none"
    }).then((function(r) {

    return t.destroyed ? Promise.reject() : (t.bitmap = r, t.update(), t._process = null, Promise.resolve(t))
})), this._process) : Promise.resolve(this)
},
r.prototype.upload = function(r, e, n) {

    if ("number"  ==  typeof this.alphaMode  &&  (e.alphaMode = this.alphaMode), !this.createBitmap) return t.prototype.upload.call(this, r, e, n);
    if (!this.bitmap  &&  (this.process(), !this.bitmap)) return !1;
    if (t.prototype.upload.call(this, r, e, n, this.bitmap), !this.preserveBitmap) {

        var i = !0;
        for (var o in e._glTextures) {

            var a = e._glTextures[o];
            if (a  ! ==   n  &&  a.dirtyId  ! ==   e.dirtyId) {

                i = !1;
                break
            }
    }
i  &&  (this.bitmap.close  &&  this.bitmap.close(), this.bitmap = null)
}
return !0
},
r.prototype.dispose = function() {

    this.source.onload = null,
    this.source.onerror = null,
    t.prototype.dispose.call(this),
    this.bitmap  &&  (this.bitmap.close(), this.bitmap = null),
    this._process = null,
    this._load = null
},
r
}(d),
p = [];

function f(t, r) {

    if (!t) return null;
    var e = "";
    if ("string"  ==  typeof t) {

        var n = /\.(\w{
            3, 4
        })(?:$|\?|#)/i.exec(t);
    n  &&  (e = n[1].toLowerCase())
}
for (var i = p.length - 1; i  >=  0; --i) {

    var o = p[i];
    if (o.test  &&  o.test(t, e)) return new o(t, r)
}
return new v(t, r)
}
var m = function(t) {

    function r(r, e) {

        var n = e  ||  {
        },
    i = n.width,
    o = n.height;
    if (!i  ||  !o) throw new Error("BufferResource width or height invalid");
    t.call(this, i, o),
    this.data = r
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.upload = function(t, r, e) {

    var n = t.gl;
    return n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, r.alphaMode   == =  o.ALPHA_MODES.UNPACK),
    e.width   == =  r.width  &&  e.height   == =  r.height ? n.texSubImage2D(r.target, 0, 0, 0, r.width, r.height, r.format, r.type, this.data) : (e.width = r.width, e.height = r.height, n.texImage2D(r.target, 0, e.internalFormat, r.width, r.height, 0, r.format, e.type, this.data)),
    !0
},
r.prototype.dispose = function() {

    this.data = null
},
r.test = function(t) {

    return t instanceof Float32Array  ||  t instanceof Uint8Array  ||  t instanceof Uint32Array
},
r
}(c),
g = {

    scaleMode: o.SCALE_MODES.NEAREST,
    format: o.FORMATS.RGBA,
    alphaMode: o.ALPHA_MODES.NPM
},
x = function(t) {

    function r(r, e) {

        void 0   == =  r  &&  (r = null),
        void 0   == =  e  &&  (e = null),
        t.call(this);
        var n = (e = e  ||  {
        }).alphaMode,
    s = e.mipmap,
    u = e.anisotropicLevel,
    l = e.scaleMode,
    h = e.width,
    d = e.height,
    v = e.wrapMode,
    p = e.format,
    m = e.type,
    g = e.target,
    x = e.resolution,
    y = e.resourceOptions;
    !r  ||  r instanceof c  ||  ((r = f(r, y)).internal = !0),
    this.width = h  ||  0,
    this.height = d  ||  0,
    this.resolution = x  ||  a.settings.RESOLUTION,
    this.mipmap = void 0  ! ==   s ? s : a.settings.MIPMAP_TEXTURES,
    this.anisotropicLevel = void 0  ! ==   u ? u : a.settings.ANISOTROPIC_LEVEL,
    this.wrapMode = v  ||  a.settings.WRAP_MODE,
    this.scaleMode = void 0  ! ==   l ? l : a.settings.SCALE_MODE,
    this.format = p  ||  o.FORMATS.RGBA,
    this.type = m  ||  o.TYPES.UNSIGNED_BYTE,
    this.target = g  ||  o.TARGETS.TEXTURE_2D,
    this.alphaMode = void 0  ! ==   n ? n : o.ALPHA_MODES.UNPACK,
    void 0  ! ==   e.premultiplyAlpha  &&  (this.premultiplyAlpha = e.premultiplyAlpha),
    this.uid = (0, i.uid)(),
    this.touched = 0,
    this.isPowerOfTwo = !1,
    this._refreshPOT(),
    this._glTextures = {
    },
this.dirtyId = 0,
this.dirtyStyleId = 0,
this.cacheId = null,
this.valid = h > 0  &&  d > 0,
this.textureCacheIds = [],
this.destroyed = !1,
this.resource = null,
this._batchEnabled = 0,
this._batchLocation = 0,
this.setResource(r)
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    realWidth: {

        configurable: !0
    },
realHeight: {

    configurable: !0
}
};
return e.realWidth.get = function() {

    return Math.ceil(this.width * this.resolution - 1e-4)
},
e.realHeight.get = function() {

    return Math.ceil(this.height * this.resolution - 1e-4)
},
r.prototype.setStyle = function(t, r) {

    var e;
    return void 0  ! ==   t  &&  t  ! ==   this.scaleMode  &&  (this.scaleMode = t, e = !0),
    void 0  ! ==   r  &&  r  ! ==   this.mipmap  &&  (this.mipmap = r, e = !0),
    e  &&  this.dirtyStyleId++,
    this
},
r.prototype.setSize = function(t, r, e) {

    return this.resolution = e  ||  this.resolution,
    this.width = t,
    this.height = r,
    this._refreshPOT(),
    this.update(),
    this
},
r.prototype.setRealSize = function(t, r, e) {

    return this.resolution = e  ||  this.resolution,
    this.width = t / this.resolution,
    this.height = r / this.resolution,
    this._refreshPOT(),
    this.update(),
    this
},
r.prototype._refreshPOT = function() {

    this.isPowerOfTwo = (0, i.isPow2)(this.realWidth)  &&  (0, i.isPow2)(this.realHeight)
},
r.prototype.setResolution = function(t) {

    var r = this.resolution;
    return r   == =  t  ||  (this.resolution = t, this.valid  &&  (this.width = this.width * r / t, this.height = this.height * r / t, this.emit("update", this)), this._refreshPOT()),
    this
},
r.prototype.setResource = function(t) {

    if (this.resource   == =  t) return this;
    if (this.resource) throw new Error("Resource can be set only once");
    return t.bind(this),
    this.resource = t,
    this
},
r.prototype.update = function() {

    this.valid ? (this.dirtyId++, this.dirtyStyleId++, this.emit("update", this)) : this.width > 0  &&  this.height > 0  &&  (this.valid = !0, this.emit("loaded", this), this.emit("update", this))
},
r.prototype.onError = function(t) {

    this.emit("error", this, t)
},
r.prototype.destroy = function() {

    this.resource  &&  (this.resource.unbind(this), this.resource.internal  &&  this.resource.destroy(), this.resource = null),
    this.cacheId  &&  (delete i.BaseTextureCache[this.cacheId], delete i.TextureCache[this.cacheId], this.cacheId = null),
    this.dispose(),
    r.removeFromCache(this),
    this.textureCacheIds = null,
    this.destroyed = !0
},
r.prototype.dispose = function() {

    this.emit("dispose", this)
},
r.from = function(t, e, n) {

    void 0   == =  n  &&  (n = a.settings.STRICT_TEXTURE_CACHE);
    var o = "string"  ==  typeof t,
    s = null;
    o ? s = t : (t._pixiId  ||  (t._pixiId = "pixiid_" + (0, i.uid)()), s = t._pixiId);
    var u = i.BaseTextureCache[s];
    if (o  &&  n  &&  !u) throw new Error('The cacheId "' + s + '" does not exist in BaseTextureCache.');
    return u  ||  ((u = new r(t, e)).cacheId = s, r.addToCache(u, s)),
    u
},
r.fromBuffer = function(t, e, n, i) {

    t = t  ||  new Float32Array(e * n * 4);
    var a = new m(t, {

        width: e,
        height: n
    }),
s = t instanceof Float32Array ? o.TYPES.FLOAT : o.TYPES.UNSIGNED_BYTE;
return new r(a, Object.assign(g, i  ||  {

    width: e,
    height: n,
    type: s
}))
},
r.addToCache = function(t, r) {

    r  &&  (-1   == =  t.textureCacheIds.indexOf(r)  &&  t.textureCacheIds.push(r), i.BaseTextureCache[r]  &&  console.warn("BaseTexture added to the cache with an id [" + r + "] that already had an entry"), i.BaseTextureCache[r] = t)
},
r.removeFromCache = function(t) {

    if ("string"  ==  typeof t) {

        var r = i.BaseTextureCache[t];
        if (r) {

            var e = r.textureCacheIds.indexOf(t);
            return e > -1  &&  r.textureCacheIds.splice(e, 1),
            delete i.BaseTextureCache[t],
            r
        }
} else if (t  &&  t.textureCacheIds) {

for (var n = 0; n < t.textureCacheIds.length; ++n) delete i.BaseTextureCache[t.textureCacheIds[n]];
return t.textureCacheIds.length = 0,
t
}
return null
},
Object.defineProperties(r.prototype, e),
r
}(i.EventEmitter);
r.BaseTexture = x,
x._globalBatch = 0;
var y = function(t) {

    function r(r, e) {

        var n;
        e = e  ||  {
        };
    var i = r;
    Array.isArray(r)  &&  (n = r, i = r.length),
    t.call(this, e.width, e.height),
    this.items = [],
    this.itemDirtyIds = [];
    for (var o = 0; o < i; o++) {

        var a = new x;
        this.items.push(a),
        this.itemDirtyIds.push(-1)
    }
if (this.length = i, this._load = null, n)
for (var s = 0; s < i; s++) this.addResourceAt(f(n[s], e), s)
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.dispose = function() {

    for (var t = 0, r = this.length; t < r; t++) this.items[t].destroy();
    this.items = null,
    this.itemDirtyIds = null,
    this._load = null
},
r.prototype.addResourceAt = function(t, r) {

    if (!this.items[r]) throw new Error("Index " + r + " is out of bounds");
    return t.valid  &&  !this.valid  &&  this.resize(t.width, t.height),
    this.items[r].setResource(t),
    this
},
r.prototype.bind = function(r) {

    t.prototype.bind.call(this, r),
    r.target = o.TARGETS.TEXTURE_2D_ARRAY;
    for (var e = 0; e < this.length; e++) this.items[e].on("update", r.update, r)
},
r.prototype.unbind = function(r) {

    t.prototype.unbind.call(this, r);
    for (var e = 0; e < this.length; e++) this.items[e].off("update", r.update, r)
},
r.prototype.load = function() {

    var t = this;
    if (this._load) return this._load;
    var r = this.items.map((function(t) {

        return t.resource
    })),
e = r.map((function(t) {

    return t.load()
}));
return this._load = Promise.all(e).then((function() {

    var e = r[0],
    n = e.width,
    i = e.height;
    return t.resize(n, i), Promise.resolve(t)
})),
this._load
},
r.prototype.upload = function(t, r, e) {

    var n = this,
    i = n.length,
    o = n.itemDirtyIds,
    a = n.items,
    s = t.gl;
    e.dirtyId < 0  &&  s.texImage3D(s.TEXTURE_2D_ARRAY, 0, r.format, this._width, this._height, i, 0, r.format, r.type, null);
    for (var u = 0; u < i; u++) {

        var l = a[u];
        o[u] < l.dirtyId  &&  (o[u] = l.dirtyId, l.valid  &&  s.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, u, l.resource.width, l.resource.height, 1, r.format, r.type, l.resource.source))
    }
return !0
},
r
}(c),
w = function(t) {

    function r() {

        t.apply(this, arguments)
    }
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.test = function(t) {

    var r = window.OffscreenCanvas;
    return !!(r  &&  t instanceof r)  ||  t instanceof HTMLCanvasElement
},
r
}(d),
b = function(t) {

    function r(e, n) {

        if (n = n  ||  {
        }, t.call(this, e, n), this.length  ! ==   r.SIDES) throw new Error("Invalid length. Got " + this.length + ", expected 6");
    for (var i = 0; i < r.SIDES; i++) this.items[i].target = o.TARGETS.TEXTURE_CUBE_MAP_POSITIVE_X + i;
    !1  ! ==   n.autoLoad  &&  this.load()
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.bind = function(r) {

    t.prototype.bind.call(this, r),
    r.target = o.TARGETS.TEXTURE_CUBE_MAP
},
r.prototype.upload = function(t, e, n) {

    for (var i = this.itemDirtyIds, o = 0; o < r.SIDES; o++) {

        var a = this.items[o];
        i[o] < a.dirtyId  &&  (i[o] = a.dirtyId, a.valid  &&  a.resource.upload(t, a, n))
    }
return !0
},
r
}(y);
b.SIDES = 6;
var _ = function(t) {

    function r(r, e) {

        e = e  ||  {
        },
    t.call(this, document.createElement("canvas")),
    this._width = 0,
    this._height = 0,
    this.svg = r,
    this.scale = e.scale  ||  1,
    this._overrideWidth = e.width,
    this._overrideHeight = e.height,
    this._resolve = null,
    this._crossorigin = e.crossorigin,
    this._load = null,
    !1  ! ==   e.autoLoad  &&  this.load()
}
return t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r,
r.prototype.load = function() {

    var t = this;
    return this._load  ||  (this._load = new Promise((function(r) {

        if (t._resolve = function() {

            t.resize(t.source.width, t.source.height), r(t)
        }, /^\<svg/.test(t.svg.trim())) {

        if (!btoa) throw new Error("Your browser doesn't support base64 conversions.");
        t.svg = "data:image/svg+xml;
        base64, " + btoa(unescape(encodeURIComponent(t.svg)))
    }
t._loadSvg()
}))),
this._load
},
r.prototype._loadSvg = function() {

    var r = this,
    e = new Image;
    t.crossOrigin(e, this.svg, this._crossorigin),
    e.src = this.svg,
    e.onerror = function(t) {

        r._resolve  &&  (e.onerror = null, r.onError.run(t))
    },
e.onload = function() {

    if (r._resolve) {

        var t = e.width,
        n = e.height;
        if (!t  ||  !n) throw new Error("The SVG image must have width and height defined (in pixels), canvas API needs them.");
        var o = t * r.scale,
        a = n * r.scale;
        (r._overrideWidth  ||  r._overrideHeight)  &&  (o = r._overrideWidth  ||  r._overrideHeight / n * t, a = r._overrideHeight  ||  r._overrideWidth / t * n),
        o = Math.round(o),
        a = Math.round(a);
        var s = r.source;
        s.width = o,
        s.height = a,
        s._pixiId = "canvas_" + (0, i.uid)(),
        s.getContext("2d").drawImage(e, 0, 0, t, n, 0, 0, o, a),
        r._resolve(),
        r._resolve = null
    }
}
},
r.getSize = function(t) {

    var e = r.SVG_SIZE.exec(t),
    n = {
    };
return e  &&  (n[e[1]] = Math.round(parseFloat(e[3])), n[e[5]] = Math.round(parseFloat(e[7]))),
n
},
r.prototype.dispose = function() {

    t.prototype.dispose.call(this),
    this._resolve = null,
    this._crossorigin = null
},
r.test = function(t, r) {

    return "svg"   == =  r  ||  "string"  ==  typeof t  &&  0   == =  t.indexOf("data:image/svg+xml;
    base64")  ||  "string"  ==  typeof t  &&  0   == =  t.indexOf("<svg")
},
r
}(d);
_.SVG_SIZE = /<svg[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*>/i;
var E = function(t) {

    function r(r, e) {

        if (e = e  ||  {
        }, !(r instanceof HTMLVideoElement)) {

        var n = document.createElement("video");
        n.setAttribute("preload", "auto"), n.setAttribute("webkit-playsinline", ""), n.setAttribute("playsinline", ""), "string"  ==  typeof r  &&  (r = [r]), t.crossOrigin(n, r[0].src  ||  r[0], e.crossorigin);
        for (var i = 0; i < r.length; ++i) {

            var o = document.createElement("source"),
            a = r[i],
            s = a.src,
            u = a.mime,
            l = (s = s  ||  r[i]).split("?").shift().toLowerCase(),
            c = l.substr(l.lastIndexOf(".") + 1);
            u = u  ||  "video/" + c, o.src = s, o.type = u, n.appendChild(o)
        }
    r = n
}
t.call(this, r), this.noSubImage = !0, this._autoUpdate = !0, this._isConnectedToTicker = !1, this._updateFPS = e.updateFPS  ||  0, this._msToNextUpdate = 0, this.autoPlay = !1  ! ==   e.autoPlay, this._load = null, this._resolve = null, this._onCanPlay = this._onCanPlay.bind(this), this._onError = this._onError.bind(this), !1  ! ==   e.autoLoad  &&  this.load()
}
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    autoUpdate: {

        configurable: !0
    },
updateFPS: {

    configurable: !0
}
};
return r.prototype.update = function(r) {

    if (void 0   == =  r  &&  (r = 0), !this.destroyed) {

        var e = s.Ticker.shared.elapsedMS * this.source.playbackRate;
        this._msToNextUpdate = Math.floor(this._msToNextUpdate - e), (!this._updateFPS  ||  this._msToNextUpdate  <=  0)  &&  (t.prototype.update.call(this, r), this._msToNextUpdate = this._updateFPS ? Math.floor(1e3 / this._updateFPS) : 0)
    }
}, r.prototype.load = function() {

var t = this;
if (this._load) return this._load;
var r = this.source;
return (r.readyState   == =  r.HAVE_ENOUGH_DATA  ||  r.readyState   == =  r.HAVE_FUTURE_DATA)  &&  r.width  &&  r.height  &&  (r.complete = !0), r.addEventListener("play", this._onPlayStart.bind(this)), r.addEventListener("pause", this._onPlayStop.bind(this)), this._isSourceReady() ? this._onCanPlay() : (r.addEventListener("canplay", this._onCanPlay), r.addEventListener("canplaythrough", this._onCanPlay), r.addEventListener("error", this._onError, !0)), this._load = new Promise((function(e) {

    t.valid ? e(t) : (t._resolve = e, r.load())
})), this._load
}, r.prototype._onError = function() {

this.source.removeEventListener("error", this._onError, !0), this.onError.run(event)
}, r.prototype._isSourcePlaying = function() {

var t = this.source;
return t.currentTime > 0  &&  !1   == =  t.paused  &&  !1   == =  t.ended  &&  t.readyState > 2
}, r.prototype._isSourceReady = function() {

return 3   == =  this.source.readyState  ||  4   == =  this.source.readyState
}, r.prototype._onPlayStart = function() {

this.valid  ||  this._onCanPlay(), this.autoUpdate  &&  !this._isConnectedToTicker  &&  (s.Ticker.shared.add(this.update, this), this._isConnectedToTicker = !0)
}, r.prototype._onPlayStop = function() {

this._isConnectedToTicker  &&  (s.Ticker.shared.remove(this.update, this), this._isConnectedToTicker = !1)
}, r.prototype._onCanPlay = function() {

var t = this.source;
t.removeEventListener("canplay", this._onCanPlay), t.removeEventListener("canplaythrough", this._onCanPlay);
var r = this.valid;
this.resize(t.videoWidth, t.videoHeight), !r  &&  this._resolve  &&  (this._resolve(this), this._resolve = null), this._isSourcePlaying() ? this._onPlayStart() : this.autoPlay  &&  t.play()
}, r.prototype.dispose = function() {

this._isConnectedToTicker  &&  s.Ticker.shared.remove(this.update, this), this.source  &&  (this.source.removeEventListener("error", this._onError, !0), this.source.pause(), this.source.src = "", this.source.load()), t.prototype.dispose.call(this)
}, e.autoUpdate.get = function() {

return this._autoUpdate
}, e.autoUpdate.set = function(t) {

t  ! ==   this._autoUpdate  &&  (this._autoUpdate = t, !this._autoUpdate  &&  this._isConnectedToTicker ? (s.Ticker.shared.remove(this.update, this), this._isConnectedToTicker = !1) : this._autoUpdate  &&  !this._isConnectedToTicker  &&  this._isSourcePlaying()  &&  (s.Ticker.shared.add(this.update, this), this._isConnectedToTicker = !0))
}, e.updateFPS.get = function() {

return this._updateFPS
}, e.updateFPS.set = function(t) {

t  ! ==   this._updateFPS  &&  (this._updateFPS = t)
}, r.test = function(t, e) {

return t instanceof HTMLVideoElement  ||  r.TYPES.indexOf(e) > -1
}, Object.defineProperties(r.prototype, e), r
}(d);
E.TYPES = ["mp4", "m4v", "webm", "ogg", "ogv", "h264", "avi", "mov"];
var T = function(t) {

    function r() {

        t.apply(this, arguments)
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.test = function(t) {

    return !!window.createImageBitmap  &&  t instanceof ImageBitmap
}, r
}(d);
p.push(v, T, w, E, _, m, b, y);
var S = {

    INSTALLED: p,
    autoDetectResource: f,
    ArrayResource: y,
    BufferResource: m,
    CanvasResource: w,
    CubeResource: b,
    ImageResource: v,
    ImageBitmapResource: T,
    SVGResource: _,
    VideoResource: E,
    Resource: c,
    BaseImageResource: d
};
r.resources = S;
// Class: A
var A = function(t) {

    this.renderer = t
};
r.System = A, A.prototype.destroy = function() {

    this.renderer = null
};
var C = function(t) {

    function r() {

        t.apply(this, arguments)
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.upload = function(t, r, e) {

    var n = t.gl;
    return n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, r.alphaMode   == =  o.ALPHA_MODES.UNPACK), e.width   == =  r.width  &&  e.height   == =  r.height ? n.texSubImage2D(r.target, 0, 0, 0, r.width, r.height, r.format, r.type, this.data) : (e.width = r.width, e.height = r.height, n.texImage2D(r.target, 0, 1   == =  t.context.webGLVersion ? n.DEPTH_COMPONENT : n.DEPTH_COMPONENT16, r.width, r.height, 0, r.format, r.type, this.data)), !0
}, r
}(m),
M = function(t, r) {

    this.width = Math.ceil(t  ||  100), this.height = Math.ceil(r  ||  100), this.stencil = !1, this.depth = !1, this.dirtyId = 0, this.dirtyFormat = 0, this.dirtySize = 0, this.depthTexture = null, this.colorTextures = [], this.glFramebuffers = {
    }, this.disposeRunner = new n.Runner("disposeFramebuffer", 2)
};
r.Framebuffer = M;
var D = {

    colorTexture: {

        configurable: !0
    }
};
D.colorTexture.get = function() {

    return this.colorTextures[0]
}, M.prototype.addColorTexture = function(t, r) {

return void 0   == =  t  &&  (t = 0), this.colorTextures[t] = r  ||  new x(null, {

    scaleMode: o.SCALE_MODES.NEAREST,
    resolution: 1,
    mipmap: !1,
    width: this.width,
    height: this.height
}), this.dirtyId++, this.dirtyFormat++, this
}, M.prototype.addDepthTexture = function(t) {

return this.depthTexture = t  ||  new x(new C(null, {

    width: this.width,
    height: this.height
}), {

scaleMode: o.SCALE_MODES.NEAREST,
resolution: 1,
width: this.width,
height: this.height,
mipmap: !1,
format: o.FORMATS.DEPTH_COMPONENT,
type: o.TYPES.UNSIGNED_SHORT
}), this.dirtyId++, this.dirtyFormat++, this
}, M.prototype.enableDepth = function() {

return this.depth = !0, this.dirtyId++, this.dirtyFormat++, this
}, M.prototype.enableStencil = function() {

return this.stencil = !0, this.dirtyId++, this.dirtyFormat++, this
}, M.prototype.resize = function(t, r) {

if (t = Math.ceil(t), r = Math.ceil(r), t  ! ==   this.width  ||  r  ! ==   this.height) {

    this.width = t, this.height = r, this.dirtyId++, this.dirtySize++;
    for (var e = 0; e < this.colorTextures.length; e++) {

        var n = this.colorTextures[e],
        i = n.resolution;
        n.setSize(t / i, r / i)
    }
if (this.depthTexture) {

    var o = this.depthTexture.resolution;
    this.depthTexture.setSize(t / o, r / o)
}
}
}, M.prototype.dispose = function() {

this.disposeRunner.run(this, !1)
}, Object.defineProperties(M.prototype, D);
var k = function(t) {

    function r(r) {

        "number"  ==  typeof r  &&  (r = {

            width: arguments[0],
            height: arguments[1],
            scaleMode: arguments[2],
            resolution: arguments[3]
        });
    t.call(this, null, r);
    var e = r  ||  {
    },
n = e.width,
i = e.height;
this.mipmap = !1, this.width = Math.ceil(n)  ||  100, this.height = Math.ceil(i)  ||  100, this.valid = !0, this._canvasRenderTarget = null, this.clearColor = [0, 0, 0, 0], this.framebuffer = new M(this.width * this.resolution, this.height * this.resolution).addColorTexture(0, this), this.maskStack = [], this.filterStack = [{
    }]
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.resize = function(t, r) {

    t = Math.ceil(t), r = Math.ceil(r), this.framebuffer.resize(t * this.resolution, r * this.resolution)
}, r.prototype.dispose = function() {

this.framebuffer.dispose(), t.prototype.dispose.call(this)
}, r.prototype.destroy = function() {

t.prototype.destroy.call(this, !0), this.framebuffer = null
}, r
}(x);
r.BaseRenderTexture = k;
// Class: P
var P = function() {

    this.x0 = 0, this.y0 = 0, this.x1 = 1, this.y1 = 0, this.x2 = 1, this.y2 = 1, this.x3 = 0, this.y3 = 1, this.uvsFloat32 = new Float32Array(8)
};
r.TextureUvs = P, P.prototype.set = function(t, r, e) {

    var n = r.width,
    i = r.height;
    if (e) {

        var o = t.width / 2 / n,
        a = t.height / 2 / i,
        s = t.x / n + o,
        l = t.y / i + a;
        e = u.groupD8.add(e, u.groupD8.NW), this.x0 = s + o * u.groupD8.uX(e), this.y0 = l + a * u.groupD8.uY(e), e = u.groupD8.add(e, 2), this.x1 = s + o * u.groupD8.uX(e), this.y1 = l + a * u.groupD8.uY(e), e = u.groupD8.add(e, 2), this.x2 = s + o * u.groupD8.uX(e), this.y2 = l + a * u.groupD8.uY(e), e = u.groupD8.add(e, 2), this.x3 = s + o * u.groupD8.uX(e), this.y3 = l + a * u.groupD8.uY(e)
    } else this.x0 = t.x / n, this.y0 = t.y / i, this.x1 = (t.x + t.width) / n, this.y1 = t.y / i, this.x2 = (t.x + t.width) / n, this.y2 = (t.y + t.height) / i, this.x3 = t.x / n, this.y3 = (t.y + t.height) / i;
this.uvsFloat32[0] = this.x0, this.uvsFloat32[1] = this.y0, this.uvsFloat32[2] = this.x1, this.uvsFloat32[3] = this.y1, this.uvsFloat32[4] = this.x2, this.uvsFloat32[5] = this.y2, this.uvsFloat32[6] = this.x3, this.uvsFloat32[7] = this.y3
};
var I = new P,
R = function(t) {

    function r(e, n, i, o, a, s) {

        if (t.call(this), this.noFrame = !1, n  ||  (this.noFrame = !0, n = new u.Rectangle(0, 0, 1, 1)), e instanceof r  &&  (e = e.baseTexture), this.baseTexture = e, this._frame = n, this.trim = o, this.valid = !1, this.requiresUpdate = !1, this._uvs = I, this.uvMatrix = null, this.orig = i  ||  n, this._rotate = Number(a  ||  0), !0   == =  a) this._rotate = 2;
        else if (this._rotate % 2  !=  0) throw new Error("attempt to use diamond-shaped UVs. If you are sure, set rotation manually");
        this.defaultAnchor = s ? new u.Point(s.x, s.y) : new u.Point(0, 0), this._updateID = 0, this.textureCacheIds = [], e.valid ? this.noFrame ? e.valid  &&  this.onBaseTextureUpdated(e) : this.frame = n : e.once("loaded", this.onBaseTextureUpdated, this), this.noFrame  &&  e.on("update", this.onBaseTextureUpdated, this)
    }
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    resolution: {

        configurable: !0
    },
frame: {

    configurable: !0
},
rotate: {

    configurable: !0
},
width: {

    configurable: !0
},
height: {

    configurable: !0
}
};
return r.prototype.update = function() {

    this.baseTexture.resource  &&  this.baseTexture.resource.update()
}, r.prototype.onBaseTextureUpdated = function(t) {

if (this.noFrame) {

    if (!this.baseTexture.valid) return;
    this._frame.width = t.width, this._frame.height = t.height, this.valid = !0, this.updateUvs()
} else this.frame = this._frame;
this.emit("update", this)
}, r.prototype.destroy = function(t) {

if (this.baseTexture) {

    if (t) {

        var e = this.baseTexture.resource;
        e  &&  i.TextureCache[e.url]  &&  r.removeFromCache(e.url), this.baseTexture.destroy()
    }
this.baseTexture.off("loaded", this.onBaseTextureUpdated, this), this.baseTexture.off("update", this.onBaseTextureUpdated, this), this.baseTexture = null
}
this._frame = null, this._uvs = null, this.trim = null, this.orig = null, this.valid = !1, r.removeFromCache(this), this.textureCacheIds = null
}, r.prototype.clone = function() {

return new r(this.baseTexture, this.frame.clone(), this.orig.clone(), this.trim  &&  this.trim.clone(), this.rotate, this.defaultAnchor)
}, r.prototype.updateUvs = function() {

this._uvs   == =  I  &&  (this._uvs = new P), this._uvs.set(this._frame, this.baseTexture, this.rotate), this._updateID++
}, r.from = function(t, e, n) {

void 0   == =  e  &&  (e = {
}), void 0   == =  n  &&  (n = a.settings.STRICT_TEXTURE_CACHE);
var o = "string"  ==  typeof t,
s = null;
o ? s = t : (t._pixiId  ||  (t._pixiId = "pixiid_" + (0, i.uid)()), s = t._pixiId);
var u = i.TextureCache[s];
if (o  &&  n  &&  !u) throw new Error('The cacheId "' + s + '" does not exist in TextureCache.');
return u  ||  (e.resolution  ||  (e.resolution = (0, i.getResolutionOfUrl)(t)), (u = new r(new x(t, e))).baseTexture.cacheId = s, x.addToCache(u.baseTexture, s), r.addToCache(u, s)), u
}, r.fromBuffer = function(t, e, n, i) {

return new r(x.fromBuffer(t, e, n, i))
}, r.fromLoader = function(t, e, n) {

var o = new v(t);
o.url = e;
var s = new r(new x(o, {

    scaleMode: a.settings.SCALE_MODE,
    resolution: (0, i.getResolutionOfUrl)(e)
}));
return n  ||  (n = e), x.addToCache(s.baseTexture, n), r.addToCache(s, n), n  ! ==   e  &&  (x.addToCache(s.baseTexture, e), r.addToCache(s, e)), s
}, r.addToCache = function(t, r) {

r  &&  (-1   == =  t.textureCacheIds.indexOf(r)  &&  t.textureCacheIds.push(r), i.TextureCache[r]  &&  console.warn("Texture added to the cache with an id [" + r + "] that already had an entry"), i.TextureCache[r] = t)
}, r.removeFromCache = function(t) {

if ("string"  ==  typeof t) {

    var r = i.TextureCache[t];
    if (r) {

        var e = r.textureCacheIds.indexOf(t);
        return e > -1  &&  r.textureCacheIds.splice(e, 1), delete i.TextureCache[t], r
    }
} else if (t  &&  t.textureCacheIds) {

for (var n = 0; n < t.textureCacheIds.length; ++n) i.TextureCache[t.textureCacheIds[n]]   == =  t  &&  delete i.TextureCache[t.textureCacheIds[n]];
return t.textureCacheIds.length = 0, t
}
return null
}, e.resolution.get = function() {

return this.baseTexture.resolution
}, e.frame.get = function() {

return this._frame
}, e.frame.set = function(t) {

this._frame = t, this.noFrame = !1;
var r = t.x,
e = t.y,
n = t.width,
i = t.height,
o = r + n > this.baseTexture.width,
a = e + i > this.baseTexture.height;
if (o  ||  a) {

    var s = o  &&  a ? "and" : "or",
    u = "X: " + r + " + " + n + " = " + (r + n) + " > " + this.baseTexture.width,
    l = "Y: " + e + " + " + i + " = " + (e + i) + " > " + this.baseTexture.height;
    throw new Error("Texture Error: frame does not fit inside the base Texture dimensions: " + u + " " + s + " " + l)
}
this.valid = n  &&  i  &&  this.baseTexture.valid, this.trim  ||  this.rotate  ||  (this.orig = t), this.valid  &&  this.updateUvs()
}, e.rotate.get = function() {

return this._rotate
}, e.rotate.set = function(t) {

this._rotate = t, this.valid  &&  this.updateUvs()
}, e.width.get = function() {

return this.orig.width
}, e.height.get = function() {

return this.orig.height
}, Object.defineProperties(r.prototype, e), r
}(i.EventEmitter);

function O(t) {

    t.destroy = function() {
    }, t.on = function() {
}, t.once = function() {
}, t.emit = function() {
}
}
r.Texture = R, R.EMPTY = new R(new x), O(R.EMPTY), O(R.EMPTY.baseTexture), R.WHITE = function() {

    var t = document.createElement("canvas");
    t.width = 16, t.height = 16;
    var r = t.getContext("2d");
    return r.fillStyle = "white", r.fillRect(0, 0, 16, 16), new R(new x(new w(t)))
}(), O(R.WHITE), O(R.WHITE.baseTexture);
var L = function(t) {

    function r(r, e) {

        var n = null;
        if (!(r instanceof k)) {

            var i = arguments[1],
            o = arguments[2],
            a = arguments[3],
            s = arguments[4];
            console.warn("Please use RenderTexture.create(" + i + ", " + o + ") instead of the ctor directly."), n = arguments[0], e = null, r = new k({

                width: i,
                height: o,
                scaleMode: a,
                resolution: s
            })
    }
t.call(this, r, e), this.legacyRenderer = n, this.valid = !0, this.filterFrame = null, this.filterPoolKey = null, this.updateUvs()
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.resize = function(t, r, e) {

    void 0   == =  e  &&  (e = !0), t = Math.ceil(t), r = Math.ceil(r), this.valid = t > 0  &&  r > 0, this._frame.width = this.orig.width = t, this._frame.height = this.orig.height = r, e  &&  this.baseTexture.resize(t, r), this.updateUvs()
}, r.prototype.setResolution = function(t) {

var r = this.baseTexture;
r.resolution  ! ==   t  &&  (r.setResolution(t), this.resize(r.width, r.height, !1))
}, r.create = function(t) {

return "number"  ==  typeof t  &&  (t = {

    width: t,
    height: arguments[1],
    scaleMode: arguments[2],
    resolution: arguments[3]
}), new r(new k(t))
}, r
}(R);
r.RenderTexture = L;
// Class: F
var F = function(t) {

    this.texturePool = {
    }, this.textureOptions = t  ||  {
}, this.enableFullScreen = !1, this._pixelsWidth = 0, this._pixelsHeight = 0
};
r.RenderTexturePool = F, F.prototype.createTexture = function(t, r) {

    var e = new k(Object.assign({

        width: t,
        height: r,
        resolution: 1
    }, this.textureOptions));
return new L(e)
}, F.prototype.getOptimalTexture = function(t, r, e) {

void 0   == =  e  &&  (e = 1);
var n = F.SCREEN_KEY;
t  *=  e, r  *=  e, this.enableFullScreen  &&  t   == =  this._pixelsWidth  &&  r   == =  this._pixelsHeight  ||  (n = (65535 & (t = (0, i.nextPow2)(t))) << 16 | 65535 & (r = (0, i.nextPow2)(r))), this.texturePool[n]  ||  (this.texturePool[n] = []);
var o = this.texturePool[n].pop();
return o  ||  (o = this.createTexture(t, r)), o.filterPoolKey = n, o.setResolution(e), o
}, F.prototype.getFilterTexture = function(t, r) {

var e = this.getOptimalTexture(t.width, t.height, r  ||  t.resolution);
return e.filterFrame = t.filterFrame, e
}, F.prototype.returnTexture = function(t) {

var r = t.filterPoolKey;
t.filterFrame = null, this.texturePool[r].push(t)
}, F.prototype.returnFilterTexture = function(t) {

this.returnTexture(t)
}, F.prototype.clear = function(t) {

if (t = !1  ! ==   t)
for (var r in this.texturePool) {

    var e = this.texturePool[r];
    if (e)
    for (var n = 0; n < e.length; n++) e[n].destroy(!0)
}
this.texturePool = {
}
}, F.prototype.setScreenSize = function(t) {

if (t.width  ! ==   this._pixelsWidth  ||  t.height  ! ==   this._pixelsHeight) {

    var r = F.SCREEN_KEY,
    e = this.texturePool[r];
    if (this.enableFullScreen = t.width > 0  &&  t.height > 0, e)
    for (var n = 0; n < e.length; n++) e[n].destroy(!0);
    this.texturePool[r] = [], this._pixelsWidth = t.width, this._pixelsHeight = t.height
}
}, F.SCREEN_KEY = "screen";
// Class: N
var N = function(t, r, e, n, i, o, a) {

    void 0   == =  e  &&  (e = !1), void 0   == =  n  &&  (n = 5126), this.buffer = t, this.size = r, this.normalized = e, this.type = n, this.stride = i, this.start = o, this.instance = a
};
r.Attribute = N, N.prototype.destroy = function() {

    this.buffer = null
}, N.from = function(t, r, e, n, i) {

return new N(t, r, e, n, i)
};
var B = 0,
U = function(t, r, e) {

    void 0   == =  r  &&  (r = !0), void 0   == =  e  &&  (e = !1), this.data = t  ||  new Float32Array(1), this._glBuffers = {
    }, this._updateID = 0, this.index = e, this.static = r, this.id = B++, this.disposeRunner = new n.Runner("disposeBuffer", 2)
};

function z(t) {

    if (4   == =  t.BYTES_PER_ELEMENT) return t instanceof Float32Array ? "Float32Array" : t instanceof Uint32Array ? "Uint32Array" : "Int32Array";
    if (2   == =  t.BYTES_PER_ELEMENT) {

        if (t instanceof Uint16Array) return "Uint16Array"
    } else if (1   == =  t.BYTES_PER_ELEMENT  &&  t instanceof Uint8Array) return "Uint8Array";
return null
}
r.Buffer = U, U.prototype.update = function(t) {

    this.data = t  ||  this.data, this._updateID++
}, U.prototype.dispose = function() {

this.disposeRunner.run(this, !1)
}, U.prototype.destroy = function() {

this.dispose(), this.data = null
}, U.from = function(t) {

return t instanceof Array  &&  (t = new Float32Array(t)), new U(t)
};
var j = {

    Float32Array,
    Uint32Array,
    Int32Array,
    Uint8Array
},
H = {

    5126: 4,
    5123: 2,
    5121: 1
},
G = 0,
V = {

    Float32Array,
    Uint32Array,
    Int32Array,
    Uint8Array,
    Uint16Array
},
W = function(t, r) {

    void 0   == =  t  &&  (t = []), void 0   == =  r  &&  (r = {
    }), this.buffers = t, this.indexBuffer = null, this.attributes = r, this.glVertexArrayObjects = {
}, this.id = G++, this.instanced = !1, this.instanceCount = 1, this.disposeRunner = new n.Runner("disposeGeometry", 2), this.refCount = 0
};
r.Geometry = W, W.prototype.addAttribute = function(t, r, e, n, i, o, a, s) {

    if (void 0   == =  n  &&  (n = !1), void 0   == =  s  &&  (s = !1), !r) throw new Error("You must pass a buffer when creating an attribute");
    r.data  ||  (r instanceof Array  &&  (r = new Float32Array(r)), r = new U(r));
    var u = t.split("|");
    if (u.length > 1) {

        for (var l = 0; l < u.length; l++) this.addAttribute(u[l], r, e, n, i);
        return this
    }
var c = this.buffers.indexOf(r);
return -1   == =  c  &&  (this.buffers.push(r), c = this.buffers.length - 1), this.attributes[t] = new N(c, e, n, i, o, a, s), this.instanced = this.instanced  ||  s, this
}, W.prototype.getAttribute = function(t) {

return this.attributes[t]
}, W.prototype.getBuffer = function(t) {

return this.buffers[this.getAttribute(t).buffer]
}, W.prototype.addIndex = function(t) {

return t.data  ||  (t instanceof Array  &&  (t = new Uint16Array(t)), t = new U(t)), t.index = !0, this.indexBuffer = t, -1   == =  this.buffers.indexOf(t)  &&  this.buffers.push(t), this
}, W.prototype.getIndex = function() {

return this.indexBuffer
}, W.prototype.interleave = function() {

if (1   == =  this.buffers.length  ||  2   == =  this.buffers.length  &&  this.indexBuffer) return this;
var t, r = [],
e = [],
n = new U;
for (t in this.attributes) {

    var i = this.attributes[t],
    o = this.buffers[i.buffer];
    r.push(o.data), e.push(i.size * H[i.type] / 4), i.buffer = 0
}
for (n.data = function(t, r) {

    for (var e = 0, n = 0, i = {
    }, o = 0; o < t.length; o++) n  +=  r[o], e  +=  t[o].length;
for (var a = new ArrayBuffer(4 * e), s = null, u = 0, l = 0; l < t.length; l++) {

    var c = r[l],
    h = t[l],
    d = z(h);
    i[d]  ||  (i[d] = new j[d](a)), s = i[d];
    for (var v = 0; v < h.length; v++) s[(v / c | 0) * n + u + v % c] = h[v];
    u  +=  c
}
return new Float32Array(a)
}(r, e), t = 0; t < this.buffers.length; t++) this.buffers[t]  ! ==   this.indexBuffer  &&  this.buffers[t].destroy();
return this.buffers = [n], this.indexBuffer  &&  this.buffers.push(this.indexBuffer), this
}, W.prototype.getSize = function() {

for (var t in this.attributes) {

    var r = this.attributes[t];
    return this.buffers[r.buffer].data.length / (r.stride / 4  ||  r.size)
}
return 0
}, W.prototype.dispose = function() {

this.disposeRunner.run(this, !1)
}, W.prototype.destroy = function() {

this.dispose(), this.buffers = null, this.indexBuffer = null, this.attributes = null
}, W.prototype.clone = function() {

for (var t = new W, r = 0; r < this.buffers.length; r++) t.buffers[r] = new U(this.buffers[r].data.slice());
for (var e in this.attributes) {

    var n = this.attributes[e];
    t.attributes[e] = new N(n.buffer, n.size, n.normalized, n.type, n.stride, n.start, n.instance)
}
return this.indexBuffer  &&  (t.indexBuffer = t.buffers[this.buffers.indexOf(this.indexBuffer)], t.indexBuffer.index = !0), t
}, W.merge = function(t) {

for (var r, e = new W, n = [], i = [], o = [], a = 0; a < t.length; a++) {

    r = t[a];
    for (var s = 0; s < r.buffers.length; s++) i[s] = i[s]  ||  0, i[s]  +=  r.buffers[s].data.length, o[s] = 0
}
for (var u = 0; u < r.buffers.length; u++) n[u] = new(V[z(r.buffers[u].data)])(i[u]), e.buffers[u] = new U(n[u]);
for (var l = 0; l < t.length; l++) {

    r = t[l];
    for (var c = 0; c < r.buffers.length; c++) n[c].set(r.buffers[c].data, o[c]), o[c]  +=  r.buffers[c].data.length
}
if (e.attributes = r.attributes, r.indexBuffer) {

    e.indexBuffer = e.buffers[r.buffers.indexOf(r.indexBuffer)], e.indexBuffer.index = !0;
    for (var h = 0, d = 0, v = 0, p = 0, f = 0; f < r.buffers.length; f++)
    if (r.buffers[f]  ! ==   r.indexBuffer) {

        p = f;
        break
    }
for (var m in r.attributes) {

    var g = r.attributes[m];
    (0 | g.buffer)   == =  p  &&  (d  +=  g.size * H[g.type] / 4)
}
for (var x = 0; x < t.length; x++) {

    for (var y = t[x].indexBuffer.data, w = 0; w < y.length; w++) e.indexBuffer.data[w + v]  +=  h;
    h  +=  r.buffers[p].data.length / d, v  +=  y.length
}
}
return e
};
var X = function(t) {

    function r() {

        t.call(this), this.addAttribute("aVertexPosition", [0, 0, 1, 0, 1, 1, 0, 1]).addIndex([0, 1, 3, 2])
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r
}(W);
r.Quad = X;
var Y = function(t) {

    function r() {

        t.call(this), this.vertices = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), this.uvs = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), this.vertexBuffer = new U(this.vertices), this.uvBuffer = new U(this.uvs), this.addAttribute("aVertexPosition", this.vertexBuffer).addAttribute("aTextureCoord", this.uvBuffer).addIndex([0, 1, 2, 0, 2, 3])
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.map = function(t, r) {

    var e = 0,
    n = 0;
    return this.uvs[0] = e, this.uvs[1] = n, this.uvs[2] = e + r.width / t.width, this.uvs[3] = n, this.uvs[4] = e + r.width / t.width, this.uvs[5] = n + r.height / t.height, this.uvs[6] = e, this.uvs[7] = n + r.height / t.height, e = r.x, n = r.y, this.vertices[0] = e, this.vertices[1] = n, this.vertices[2] = e + r.width, this.vertices[3] = n, this.vertices[4] = e + r.width, this.vertices[5] = n + r.height, this.vertices[6] = e, this.vertices[7] = n + r.height, this.invalidate(), this
}, r.prototype.invalidate = function() {

return this.vertexBuffer._updateID++, this.uvBuffer._updateID++, this
}, r
}(W);
r.QuadUv = Y;
var q = 0,
J = function(t, r) {

    this.uniforms = t, this.group = !0, this.syncUniforms = {
    }, this.dirtyId = 0, this.id = q++, this.static = !!r
};
r.UniformGroup = J, J.prototype.update = function() {

    this.dirtyId++
}, J.prototype.add = function(t, r, e) {

this.uniforms[t] = new J(r, e)
}, J.from = function(t, r) {

return new J(t, r)
};
var $ = function() {

    this.renderTexture = null, this.target = null, this.legacy = !1, this.resolution = 1, this.sourceFrame = new u.Rectangle, this.destinationFrame = new u.Rectangle, this.filters = []
};
$.prototype.clear = function() {

    this.target = null, this.filters = null, this.renderTexture = null
};
var K = function(t) {

    function r(r) {

        t.call(this, r), this.defaultFilterStack = [{
            }], this.texturePool = new F, this.texturePool.setScreenSize(r.view), this.statePool = [], this.quad = new X, this.quadUv = new Y, this.tempRect = new u.Rectangle, this.activeState = {
    }, this.globalUniforms = new J({

    outputFrame: this.tempRect,
    inputSize: new Float32Array(4),
    inputPixel: new Float32Array(4),
    inputClamp: new Float32Array(4),
    resolution: 1,
    filterArea: new Float32Array(4),
    filterClamp: new Float32Array(4)
}, !0), this.forceClear = !1, this.useMaxPadding = !1
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.push = function(t, r) {

    for (var e = this.renderer, n = this.defaultFilterStack, i = this.statePool.pop()  ||  new $, o = r[0].resolution, a = r[0].padding, s = r[0].autoFit, u = r[0].legacy, l = 1; l < r.length; l++) {

        var c = r[l];
        o = Math.min(o, c.resolution), a = this.useMaxPadding ? Math.max(a, c.padding) : a + c.padding, s = s  ||  c.autoFit, u = u  ||  c.legacy
    }
1   == =  n.length  &&  (this.defaultFilterStack[0].renderTexture = e.renderTexture.current), n.push(i), i.resolution = o, i.legacy = u, i.target = t, i.sourceFrame.copyFrom(t.filterArea  ||  t.getBounds(!0)), i.sourceFrame.pad(a), s  &&  i.sourceFrame.fit(this.renderer.renderTexture.sourceFrame), i.sourceFrame.ceil(o), i.renderTexture = this.getOptimalFilterTexture(i.sourceFrame.width, i.sourceFrame.height, o), i.filters = r, i.destinationFrame.width = i.renderTexture.width, i.destinationFrame.height = i.renderTexture.height, i.renderTexture.filterFrame = i.sourceFrame, e.renderTexture.bind(i.renderTexture, i.sourceFrame), e.renderTexture.clear()
}, r.prototype.pop = function() {

var t = this.defaultFilterStack,
r = t.pop(),
e = r.filters;
this.activeState = r;
var n = this.globalUniforms.uniforms;
n.outputFrame = r.sourceFrame, n.resolution = r.resolution;
var i = n.inputSize,
o = n.inputPixel,
a = n.inputClamp;
if (i[0] = r.destinationFrame.width, i[1] = r.destinationFrame.height, i[2] = 1 / i[0], i[3] = 1 / i[1], o[0] = i[0] * r.resolution, o[1] = i[1] * r.resolution, o[2] = 1 / o[0], o[3] = 1 / o[1], a[0] = .5 * o[2], a[1] = .5 * o[3], a[2] = r.sourceFrame.width * i[2] - .5 * o[2], a[3] = r.sourceFrame.height * i[3] - .5 * o[3], r.legacy) {

    var s = n.filterArea;
    s[0] = r.destinationFrame.width, s[1] = r.destinationFrame.height, s[2] = r.sourceFrame.x, s[3] = r.sourceFrame.y, n.filterClamp = n.inputClamp
}
this.globalUniforms.update();
var u = t[t.length - 1];
if (1   == =  e.length) e[0].apply(this, r.renderTexture, u.renderTexture, !1, r), this.returnFilterTexture(r.renderTexture);
else {

    var l = r.renderTexture,
    c = this.getOptimalFilterTexture(l.width, l.height, r.resolution);
    c.filterFrame = l.filterFrame;
    var h = 0;
    for (h = 0; h < e.length - 1; ++h) {

        e[h].apply(this, l, c, !0, r);
        var d = l;
        l = c, c = d
    }
e[h].apply(this, l, u.renderTexture, !1, r), this.returnFilterTexture(l), this.returnFilterTexture(c)
}
r.clear(), this.statePool.push(r)
}, r.prototype.applyFilter = function(t, r, e, n) {

var i = this.renderer;
i.renderTexture.bind(e, e ? e.filterFrame : null), n  &&  i.renderTexture.clear(), t.uniforms.uSampler = r, t.uniforms.filterGlobals = this.globalUniforms, i.state.set(t.state), i.shader.bind(t), t.legacy ? (this.quadUv.map(r._frame, r.filterFrame), i.geometry.bind(this.quadUv), i.geometry.draw(o.DRAW_MODES.TRIANGLES)) : (i.geometry.bind(this.quad), i.geometry.draw(o.DRAW_MODES.TRIANGLE_STRIP))
}, r.prototype.calculateSpriteMatrix = function(t, r) {

var e = this.activeState,
n = e.sourceFrame,
i = e.destinationFrame,
o = r._texture.orig,
a = t.set(i.width, 0, 0, i.height, n.x, n.y),
s = r.worldTransform.copyTo(u.Matrix.TEMP_MATRIX);
return s.invert(), a.prepend(s), a.scale(1 / o.width, 1 / o.height), a.translate(r.anchor.x, r.anchor.y), a
}, r.prototype.destroy = function() {

this.texturePool.clear(!1)
}, r.prototype.getOptimalFilterTexture = function(t, r, e) {

return void 0   == =  e  &&  (e = 1), this.texturePool.getOptimalTexture(t, r, e)
}, r.prototype.getFilterTexture = function(t, r) {

if ("number"  ==  typeof t) {

    var e = t;
    t = r, r = e
}
t = t  ||  this.activeState.renderTexture;
var n = this.texturePool.getOptimalTexture(t.width, t.height, r  ||  t.resolution);
return n.filterFrame = t.filterFrame, n
}, r.prototype.returnFilterTexture = function(t) {

this.texturePool.returnTexture(t)
}, r.prototype.emptyPool = function() {

this.texturePool.clear(!0)
}, r.prototype.resize = function() {

this.texturePool.setScreenSize(this.renderer.view)
}, r
}(A),
Z = function(t) {

    this.renderer = t
};
r.ObjectRenderer = Z, Z.prototype.flush = function() {
}, Z.prototype.destroy = function() {

this.renderer = null
}, Z.prototype.start = function() {
}, Z.prototype.stop = function() {

this.flush()
}, Z.prototype.render = function(t) {
};
var Q = function(t) {

    function r(r) {

        t.call(this, r), this.emptyRenderer = new Z(r), this.currentRenderer = this.emptyRenderer
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.setObjectRenderer = function(t) {

    this.currentRenderer  ! ==   t  &&  (this.currentRenderer.stop(), this.currentRenderer = t, this.currentRenderer.start())
}, r.prototype.flush = function() {

this.setObjectRenderer(this.emptyRenderer)
}, r.prototype.reset = function() {

this.setObjectRenderer(this.emptyRenderer)
}, r.prototype.copyBoundTextures = function(t, r) {

for (var e = this.renderer.texture.boundTextures, n = r - 1; n  >=  0; --n) t[n] = e[n]  ||  null, t[n]  &&  (t[n]._batchLocation = n)
}, r.prototype.boundArray = function(t, r, e, n) {

for (var i = t.elements, o = t.ids, a = t.count, s = 0, u = 0; u < a; u++) {

    var l = i[u],
    c = l._batchLocation;
    if (c  >=  0  &&  c < n  &&  r[c]   == =  l) o[u] = c;
    else
    for (; s < n;) {

        var h = r[s];
        if (!h  ||  h._batchEnabled  ! ==   e  ||  h._batchLocation  ! ==   s) {

            o[u] = s, l._batchLocation = s, r[s] = l;
            break
        }
    s++
}
}
}, r
}(A);
a.settings.PREFER_ENV = i.isMobile.any ? o.ENV.WEBGL : o.ENV.WEBGL2, a.settings.STRICT_TEXTURE_CACHE = !1;
var tt = 0,
rt = function(t) {

    function r(r) {

        t.call(this, r), this.webGLVersion = 1, this.extensions = {
        }, this.handleContextLost = this.handleContextLost.bind(this), this.handleContextRestored = this.handleContextRestored.bind(this), r.view.addEventListener("webglcontextlost", this.handleContextLost, !1), r.view.addEventListener("webglcontextrestored", this.handleContextRestored, !1)
}
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    isLost: {

        configurable: !0
    }
};
return e.isLost.get = function() {

    return !this.gl  ||  this.gl.isContextLost()
}, r.prototype.contextChange = function(t) {

this.gl = t, this.renderer.gl = t, this.renderer.CONTEXT_UID = tt++, t.isContextLost()  &&  t.getExtension("WEBGL_lose_context")  &&  t.getExtension("WEBGL_lose_context").restoreContext()
}, r.prototype.initFromContext = function(t) {

this.gl = t, this.validateContext(t), this.renderer.gl = t, this.renderer.CONTEXT_UID = tt++, this.renderer.runners.contextChange.run(t)
}, r.prototype.initFromOptions = function(t) {

var r = this.createContext(this.renderer.view, t);
this.initFromContext(r)
}, r.prototype.createContext = function(t, r) {

var e;
if (a.settings.PREFER_ENV  >=  o.ENV.WEBGL2  &&  (e = t.getContext("webgl2", r)), e) this.webGLVersion = 2;
else if (this.webGLVersion = 1, !(e = t.getContext("webgl", r)  ||  t.getContext("experimental-webgl", r))) throw new Error("This browser does not support WebGL. Try using the canvas renderer");
return this.gl = e, this.getExtensions(), e
}, r.prototype.getExtensions = function() {

var t = this.gl;
1   == =  this.webGLVersion ? Object.assign(this.extensions, {

    drawBuffers: t.getExtension("WEBGL_draw_buffers"),
    depthTexture: t.getExtension("WEBGL_depth_texture"),
    loseContext: t.getExtension("WEBGL_lose_context"),
    vertexArrayObject: t.getExtension("OES_vertex_array_object")  ||  t.getExtension("MOZ_OES_vertex_array_object")  ||  t.getExtension("WEBKIT_OES_vertex_array_object"),
    anisotropicFiltering: t.getExtension("EXT_texture_filter_anisotropic"),
    uint32ElementIndex: t.getExtension("OES_element_index_uint"),
    floatTexture: t.getExtension("OES_texture_float"),
    floatTextureLinear: t.getExtension("OES_texture_float_linear"),
    textureHalfFloat: t.getExtension("OES_texture_half_float"),
    textureHalfFloatLinear: t.getExtension("OES_texture_half_float_linear")
}) : 2   == =  this.webGLVersion  &&  Object.assign(this.extensions, {

anisotropicFiltering: t.getExtension("EXT_texture_filter_anisotropic"),
colorBufferFloat: t.getExtension("EXT_color_buffer_float"),
floatTextureLinear: t.getExtension("OES_texture_float_linear")
})
}, r.prototype.handleContextLost = function(t) {

t.preventDefault()
}, r.prototype.handleContextRestored = function() {

this.renderer.runners.contextChange.run(this.gl)
}, r.prototype.destroy = function() {

var t = this.renderer.view;
t.removeEventListener("webglcontextlost", this.handleContextLost), t.removeEventListener("webglcontextrestored", this.handleContextRestored), this.gl.useProgram(null), this.extensions.loseContext  &&  this.extensions.loseContext.loseContext()
}, r.prototype.postrender = function() {

this.renderer.renderingToScreen  &&  this.gl.flush()
}, r.prototype.validateContext = function(t) {

t.getContextAttributes().stencil  ||  console.warn("Provided WebGL context does not have a stencil buffer, masks may not render correctly")
}, Object.defineProperties(r.prototype, e), r
}(A),
et = function(t) {

    function r(r) {

        t.call(this, r), this.managedFramebuffers = [], this.unknownFramebuffer = new M(10, 10)
    }
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    size: {

        configurable: !0
    }
};
return r.prototype.contextChange = function() {

    var t = this.gl = this.renderer.gl;
    if (this.CONTEXT_UID = this.renderer.CONTEXT_UID, this.current = this.unknownFramebuffer, this.viewport = new u.Rectangle, this.hasMRT = !0, this.writeDepthTexture = !0, this.disposeAll(!0), 1   == =  this.renderer.context.webGLVersion) {

        var r = this.renderer.context.extensions.drawBuffers,
        e = this.renderer.context.extensions.depthTexture;
        a.settings.PREFER_ENV   == =  o.ENV.WEBGL_LEGACY  &&  (r = null, e = null), r ? t.drawBuffers = function(t) {

            return r.drawBuffersWEBGL(t)
        } : (this.hasMRT = !1, t.drawBuffers = function() {
    }), e  ||  (this.writeDepthTexture = !1)
}
}, r.prototype.bind = function(t, r) {

var e = this.gl;
if (t) {

    var n = t.glFramebuffers[this.CONTEXT_UID]  ||  this.initFramebuffer(t);
    this.current  ! ==   t  &&  (this.current = t, e.bindFramebuffer(e.FRAMEBUFFER, n.framebuffer)), n.dirtyId  ! ==   t.dirtyId  &&  (n.dirtyId = t.dirtyId, n.dirtyFormat  ! ==   t.dirtyFormat ? (n.dirtyFormat = t.dirtyFormat, this.updateFramebuffer(t)) : n.dirtySize  ! ==   t.dirtySize  &&  (n.dirtySize = t.dirtySize, this.resizeFramebuffer(t)));
    for (var i = 0; i < t.colorTextures.length; i++) t.colorTextures[i].texturePart ? this.renderer.texture.unbind(t.colorTextures[i].texture) : this.renderer.texture.unbind(t.colorTextures[i]);
    t.depthTexture  &&  this.renderer.texture.unbind(t.depthTexture), r ? this.setViewport(r.x, r.y, r.width, r.height) : this.setViewport(0, 0, t.width, t.height)
} else this.current  &&  (this.current = null, e.bindFramebuffer(e.FRAMEBUFFER, null)), r ? this.setViewport(r.x, r.y, r.width, r.height) : this.setViewport(0, 0, this.renderer.width, this.renderer.height)
}, r.prototype.setViewport = function(t, r, e, n) {

var i = this.viewport;
i.width   == =  e  &&  i.height   == =  n  &&  i.x   == =  t  &&  i.y   == =  r  ||  (i.x = t, i.y = r, i.width = e, i.height = n, this.gl.viewport(t, r, e, n))
}, e.size.get = function() {

return this.current ? {

    x: 0,
    y: 0,
    width: this.current.width,
    height: this.current.height
} : {

x: 0,
y: 0,
width: this.renderer.width,
height: this.renderer.height
}
}, r.prototype.clear = function(t, r, e, n) {

var i = this.gl;
i.clearColor(t, r, e, n), i.clear(i.COLOR_BUFFER_BIT | i.DEPTH_BUFFER_BIT)
}, r.prototype.initFramebuffer = function(t) {

var r = {

    framebuffer: this.gl.createFramebuffer(),
    stencil: null,
    dirtyId: 0,
    dirtyFormat: 0,
    dirtySize: 0
};
return t.glFramebuffers[this.CONTEXT_UID] = r, this.managedFramebuffers.push(t), t.disposeRunner.add(this), r
}, r.prototype.resizeFramebuffer = function(t) {

var r = this.gl,
e = t.glFramebuffers[this.CONTEXT_UID];
e.stencil  &&  (r.bindRenderbuffer(r.RENDERBUFFER, e.stencil), r.renderbufferStorage(r.RENDERBUFFER, r.DEPTH_STENCIL, t.width, t.height));
for (var n = t.colorTextures, i = 0; i < n.length; i++) this.renderer.texture.bind(n[i], 0);
t.depthTexture  &&  this.renderer.texture.bind(t.depthTexture, 0)
}, r.prototype.updateFramebuffer = function(t) {

var r = this.gl,
e = t.glFramebuffers[this.CONTEXT_UID],
n = t.colorTextures.length;
r.drawBuffers  ||  (n = Math.min(n, 1));
for (var i = [], o = 0; o < n; o++) {

    var a = t.colorTextures[o];
    a.texturePart ? (this.renderer.texture.bind(a.texture, 0), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + o, r.TEXTURE_CUBE_MAP_NEGATIVE_X + a.side, a.texture._glTextures[this.CONTEXT_UID].texture, 0)) : (this.renderer.texture.bind(a, 0), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0 + o, r.TEXTURE_2D, a._glTextures[this.CONTEXT_UID].texture, 0)), i.push(r.COLOR_ATTACHMENT0 + o)
}
if (i.length > 1  &&  r.drawBuffers(i), t.depthTexture  &&  this.writeDepthTexture) {

    var s = t.depthTexture;
    this.renderer.texture.bind(s, 0), r.framebufferTexture2D(r.FRAMEBUFFER, r.DEPTH_ATTACHMENT, r.TEXTURE_2D, s._glTextures[this.CONTEXT_UID].texture, 0)
}
e.stencil  ||  !t.stencil  &&  !t.depth  ||  (e.stencil = r.createRenderbuffer(), r.bindRenderbuffer(r.RENDERBUFFER, e.stencil), r.renderbufferStorage(r.RENDERBUFFER, r.DEPTH_STENCIL, t.width, t.height), t.depthTexture  ||  r.framebufferRenderbuffer(r.FRAMEBUFFER, r.DEPTH_STENCIL_ATTACHMENT, r.RENDERBUFFER, e.stencil))
}, r.prototype.disposeFramebuffer = function(t, r) {

var e = t.glFramebuffers[this.CONTEXT_UID],
n = this.gl;
if (e) {

    delete t.glFramebuffers[this.CONTEXT_UID];
    var i = this.managedFramebuffers.indexOf(t);
    i  >=  0  &&  this.managedFramebuffers.splice(i, 1), t.disposeRunner.remove(this), r  ||  (n.deleteFramebuffer(e.framebuffer), e.stencil  &&  n.deleteRenderbuffer(e.stencil))
}
}, r.prototype.disposeAll = function(t) {

var r = this.managedFramebuffers;
this.managedFramebuffers = [];
for (var e = 0; e < r.length; e++) this.disposeFramebuffer(r[e], t)
}, r.prototype.forceStencil = function() {

var t = this.current;
if (t) {

    var r = t.glFramebuffers[this.CONTEXT_UID];
    if (r  &&  !r.stencil) {

        t.enableStencil();
        var e = t.width,
        n = t.height,
        i = this.gl,
        o = i.createRenderbuffer();
        i.bindRenderbuffer(i.RENDERBUFFER, o), i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_STENCIL, e, n), r.stencil = o, i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.RENDERBUFFER, o)
    }
}
}, r.prototype.reset = function() {

this.current = this.unknownFramebuffer, this.viewport = new u.Rectangle
}, Object.defineProperties(r.prototype, e), r
}(A),
nt = function(t) {

    this.buffer = t, this.updateID = -1, this.byteLength = -1, this.refCount = 0
},
it = {

    5126: 4,
    5123: 2,
    5121: 1
},
ot = function(t) {

    function r(r) {

        t.call(this, r), this._activeGeometry = null, this._activeVao = null, this.hasVao = !0, this.hasInstance = !0, this.canUseUInt32ElementIndex = !1, this.boundBuffers = {
        }, this.managedGeometries = {
    }, this.managedBuffers = {
}
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.contextChange = function() {

    this.disposeAll(!0);
    var t = this.gl = this.renderer.gl,
    r = this.renderer.context;
    if (this.CONTEXT_UID = this.renderer.CONTEXT_UID, !t.createVertexArray) {

        var e = this.renderer.context.extensions.vertexArrayObject;
        a.settings.PREFER_ENV   == =  o.ENV.WEBGL_LEGACY  &&  (e = null), e ? (t.createVertexArray = function() {

            return e.createVertexArrayOES()
        }, t.bindVertexArray = function(t) {

        return e.bindVertexArrayOES(t)
    }, t.deleteVertexArray = function(t) {

    return e.deleteVertexArrayOES(t)
}) : (this.hasVao = !1, t.createVertexArray = function() {
}, t.bindVertexArray = function() {
}, t.deleteVertexArray = function() {
})
}
if (!t.vertexAttribDivisor) {

    var n = t.getExtension("ANGLE_instanced_arrays");
    n ? (t.vertexAttribDivisor = function(t, r) {

        return n.vertexAttribDivisorANGLE(t, r)
    }, t.drawElementsInstanced = function(t, r, e, i, o) {

    return n.drawElementsInstancedANGLE(t, r, e, i, o)
}, t.drawArraysInstanced = function(t, r, e, i) {

return n.drawArraysInstancedANGLE(t, r, e, i)
}) : this.hasInstance = !1
}
this.canUseUInt32ElementIndex = 2   == =  r.webGLVersion  ||  !!r.extensions.uint32ElementIndex
}, r.prototype.bind = function(t, r) {

r = r  ||  this.renderer.shader.shader;
var e = this.gl,
n = t.glVertexArrayObjects[this.CONTEXT_UID];
n  ||  (this.managedGeometries[t.id] = t, t.disposeRunner.add(this), t.glVertexArrayObjects[this.CONTEXT_UID] = n = {
});
var i = n[r.program.id]  ||  this.initGeometryVao(t, r.program);
this._activeGeometry = t, this._activeVao  ! ==   i  &&  (this._activeVao = i, this.hasVao ? e.bindVertexArray(i) : this.activateVao(t, r.program)), this.updateBuffers()
}, r.prototype.reset = function() {

this.unbind()
}, r.prototype.updateBuffers = function() {

for (var t = this._activeGeometry, r = this.gl, e = 0; e < t.buffers.length; e++) {

    var n = t.buffers[e],
    i = n._glBuffers[this.CONTEXT_UID];
    if (n._updateID  ! ==   i.updateID) {

        i.updateID = n._updateID;
        var o = n.index ? r.ELEMENT_ARRAY_BUFFER : r.ARRAY_BUFFER;
        if (r.bindBuffer(o, i.buffer), this._boundBuffer = i, i.byteLength  >=  n.data.byteLength) r.bufferSubData(o, 0, n.data);
        else {

            var a = n.static ? r.STATIC_DRAW : r.DYNAMIC_DRAW;
            i.byteLength = n.data.byteLength, r.bufferData(o, n.data, a)
        }
}
}
}, r.prototype.checkCompatibility = function(t, r) {

var e = t.attributes,
n = r.attributeData;
for (var i in n)
if (!e[i]) throw new Error('shader and geometry incompatible, geometry missing the "' + i + '" attribute')
}, r.prototype.getSignature = function(t, r) {

var e = t.attributes,
n = r.attributeData,
i = ["g", t.id];
for (var o in e) n[o]  &&  i.push(o);
return i.join("-")
}, r.prototype.initGeometryVao = function(t, r) {

this.checkCompatibility(t, r);
var e = this.gl,
n = this.CONTEXT_UID,
i = this.getSignature(t, r),
o = t.glVertexArrayObjects[this.CONTEXT_UID],
a = o[i];
if (a) return o[r.id] = a, a;
var s = t.buffers,
u = t.attributes,
l = {
},
c = {
};
for (var h in s) l[h] = 0, c[h] = 0;
for (var d in u) !u[d].size  &&  r.attributeData[d] ? u[d].size = r.attributeData[d].size : u[d].size  ||  console.warn("PIXI Geometry attribute '" + d + "' size cannot be determined (likely the bound shader does not have the attribute)"), l[u[d].buffer]  +=  u[d].size * it[u[d].type];
for (var v in u) {

    var p = u[v],
    f = p.size;
    void 0   == =  p.stride  &&  (l[p.buffer]   == =  f * it[p.type] ? p.stride = 0 : p.stride = l[p.buffer]), void 0   == =  p.start  &&  (p.start = c[p.buffer], c[p.buffer]  +=  f * it[p.type])
}
a = e.createVertexArray(), e.bindVertexArray(a);
for (var m = 0; m < s.length; m++) {

    var g = s[m];
    g._glBuffers[n]  ||  (g._glBuffers[n] = new nt(e.createBuffer()), this.managedBuffers[g.id] = g, g.disposeRunner.add(this)), g._glBuffers[n].refCount++
}
return this.activateVao(t, r), this._activeVao = a, o[r.id] = a, o[i] = a, a
}, r.prototype.disposeBuffer = function(t, r) {

if (this.managedBuffers[t.id]) {

    delete this.managedBuffers[t.id];
    var e = t._glBuffers[this.CONTEXT_UID],
    n = this.gl;
    t.disposeRunner.remove(this), e  &&  (r  ||  n.deleteBuffer(e.buffer), delete t._glBuffers[this.CONTEXT_UID])
}
}, r.prototype.disposeGeometry = function(t, r) {

if (this.managedGeometries[t.id]) {

    delete this.managedGeometries[t.id];
    var e = t.glVertexArrayObjects[this.CONTEXT_UID],
    n = this.gl,
    i = t.buffers;
    if (t.disposeRunner.remove(this), e) {

        for (var o = 0; o < i.length; o++) {

            var a = i[o]._glBuffers[this.CONTEXT_UID];
            a.refCount--, 0  ! ==   a.refCount  ||  r  ||  this.disposeBuffer(i[o], r)
        }
    if (!r)
    for (var s in e)
    if ("g"   == =  s[0]) {

        var u = e[s];
        this._activeVao   == =  u  &&  this.unbind(), n.deleteVertexArray(u)
    }
delete t.glVertexArrayObjects[this.CONTEXT_UID]
}
}
}, r.prototype.disposeAll = function(t) {

for (var r = Object.keys(this.managedGeometries), e = 0; e < r.length; e++) this.disposeGeometry(this.managedGeometries[r[e]], t);
r = Object.keys(this.managedBuffers);
for (var n = 0; n < r.length; n++) this.disposeBuffer(this.managedBuffers[r[n]], t)
}, r.prototype.activateVao = function(t, r) {

var e = this.gl,
n = this.CONTEXT_UID,
i = t.buffers,
o = t.attributes;
t.indexBuffer  &&  e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.indexBuffer._glBuffers[n].buffer);
var a = null;
for (var s in o) {

    var u = o[s],
    l = i[u.buffer]._glBuffers[n];
    if (r.attributeData[s]) {

        a  ! ==   l  &&  (e.bindBuffer(e.ARRAY_BUFFER, l.buffer), a = l);
        var c = r.attributeData[s].location;
        if (e.enableVertexAttribArray(c), e.vertexAttribPointer(c, u.size, u.type  ||  e.FLOAT, u.normalized, u.stride, u.start), u.instance) {

            if (!this.hasInstance) throw new Error("geometry error, GPU Instancing is not supported on this device");
            e.vertexAttribDivisor(c, 1)
        }
}
}
}, r.prototype.draw = function(t, r, e, n) {

var i = this.gl,
o = this._activeGeometry;
if (o.indexBuffer) {

    var a = o.indexBuffer.data.BYTES_PER_ELEMENT,
    s = 2   == =  a ? i.UNSIGNED_SHORT : i.UNSIGNED_INT;
    2   == =  a  ||  4   == =  a  &&  this.canUseUInt32ElementIndex ? o.instanced ? i.drawElementsInstanced(t, r  ||  o.indexBuffer.data.length, s, (e  ||  0) * a, n  ||  1) : i.drawElements(t, r  ||  o.indexBuffer.data.length, s, (e  ||  0) * a) : console.warn("unsupported index buffer type: uint32")
} else o.instanced ? i.drawArraysInstanced(t, e, r  ||  o.getSize(), n  ||  1) : i.drawArrays(t, e, r  ||  o.getSize());
return this
}, r.prototype.unbind = function() {

this.gl.bindVertexArray(null), this._activeVao = null, this._activeGeometry = null
}, r
}(A),
at = function(t) {

    this.type = o.MASK_TYPES.NONE, this.autoDetect = !0, this.maskObject = t  ||  null, this.pooled = !1, this.isMaskData = !0, this._stencilCounter = 0, this._scissorCounter = 0, this._scissorRect = null, this._target = null
};

function st(t, r, e, n) {

    var i = ut(t, t.VERTEX_SHADER, r),
    o = ut(t, t.FRAGMENT_SHADER, e),
    a = t.createProgram();
    if (t.attachShader(a, i), t.attachShader(a, o), n)
    for (var s in n) t.bindAttribLocation(a, n[s], s);
    return t.linkProgram(a), t.getProgramParameter(a, t.LINK_STATUS)  ||  (t.getShaderParameter(i, t.COMPILE_STATUS)  ||  (console.warn(r), console.error(t.getShaderInfoLog(i))), t.getShaderParameter(o, t.COMPILE_STATUS)  ||  (console.warn(e), console.error(t.getShaderInfoLog(o))), console.error("Pixi.js Error: Could not initialize shader."), console.error("gl.VALIDATE_STATUS", t.getProgramParameter(a, t.VALIDATE_STATUS)), console.error("gl.getError()", t.getError()), ""  ! ==   t.getProgramInfoLog(a)  &&  console.warn("Pixi.js Warning: gl.getProgramInfoLog()", t.getProgramInfoLog(a)), t.deleteProgram(a), a = null), t.deleteShader(i), t.deleteShader(o), a
}

function ut(t, r, e) {

    var n = t.createShader(r);
    return t.shaderSource(n, e), t.compileShader(n), n
}

function lt(t, r) {

    switch (t) {

        case "float":
        case "int":
        case "sampler2D":
        case "sampler2DArray":
        return 0;
        case "vec2":
        return new Float32Array(2 * r);
        case "vec3":
        return new Float32Array(3 * r);
        case "vec4":
        return new Float32Array(4 * r);
        case "ivec2":
        return new Int32Array(2 * r);
        case "ivec3":
        return new Int32Array(3 * r);
        case "ivec4":
        return new Int32Array(4 * r);
        case "bool":
        return !1;
        case "bvec2":
        return ct(2 * r);
        case "bvec3":
        return ct(3 * r);
        case "bvec4":
        return ct(4 * r);
        case "mat2":
        return new Float32Array([1, 0, 0, 1]);
        case "mat3":
        return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
        case "mat4":
        return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
    }
return null
}

function ct(t) {

    for (var r = new Array(t), e = 0; e < r.length; e++) r[e] = !1;
    return r
}
r.MaskData = at, at.prototype.reset = function() {

    this.pooled  &&  (this.maskObject = null, this.type = o.MASK_TYPES.NONE, this.autoDetect = !0), this._target = null
}, at.prototype.copyCountersOrReset = function(t) {

t ? (this._stencilCounter = t._stencilCounter, this._scissorCounter = t._scissorCounter, this._scissorRect = t._scissorRect) : (this._stencilCounter = 0, this._scissorCounter = 0, this._scissorRect = null)
};
var ht, dt = {
},
vt = dt;

function pt() {

    if (vt   == =  dt  ||  vt  &&  vt.isContextLost()) {

        var t, r = document.createElement("canvas");
        a.settings.PREFER_ENV  >=  o.ENV.WEBGL2  &&  (t = r.getContext("webgl2", {
        })), t  ||  ((t = r.getContext("webgl", {
    })  ||  r.getContext("experimental-webgl", {
})) ? t.getExtension("WEBGL_draw_buffers") : t = null), vt = t
}
return vt
}

function ft(t, r, e) {

    if ("precision"  ! ==   t.substring(0, 9)) {

        var n = r;
        return r   == =  o.PRECISION.HIGH  &&  e  ! ==   o.PRECISION.HIGH  &&  (n = o.PRECISION.MEDIUM), "precision " + n + " float;
        \n" + t
    }
return e  ! ==   o.PRECISION.HIGH  &&  "precision highp"   == =  t.substring(0, 15) ? t.replace("precision highp", "precision mediump") : t
}
var mt = {

    float: 1,
    vec2: 2,
    vec3: 3,
    vec4: 4,
    int: 1,
    ivec2: 2,
    ivec3: 3,
    ivec4: 4,
    bool: 1,
    bvec2: 2,
    bvec3: 3,
    bvec4: 4,
    mat2: 4,
    mat3: 9,
    mat4: 16,
    sampler2D: 1
};

function gt(t) {

    return mt[t]
}
var xt = null,
yt = {

    FLOAT: "float",
    FLOAT_VEC2: "vec2",
    FLOAT_VEC3: "vec3",
    FLOAT_VEC4: "vec4",
    INT: "int",
    INT_VEC2: "ivec2",
    INT_VEC3: "ivec3",
    INT_VEC4: "ivec4",
    BOOL: "bool",
    BOOL_VEC2: "bvec2",
    BOOL_VEC3: "bvec3",
    BOOL_VEC4: "bvec4",
    FLOAT_MAT2: "mat2",
    FLOAT_MAT3: "mat3",
    FLOAT_MAT4: "mat4",
    SAMPLER_2D: "sampler2D",
    SAMPLER_CUBE: "samplerCube",
    SAMPLER_2D_ARRAY: "sampler2DArray"
};

function wt(t, r) {

    if (!xt) {

        var e = Object.keys(yt);
        xt = {
        };
    for (var n = 0; n < e.length; ++n) {

        var i = e[n];
        xt[t[i]] = yt[i]
    }
}
return xt[r]
}
var bt, _t = {

    float: "\n if(cv  ! ==   v)\n {
        \n cv.v = v;
        \n gl.uniform1f(location, v)\n
    }",
vec2: "\n if(cv[0]  ! ==   v[0]  ||  cv[1]  ! ==   v[1])\n {
    \n cv[0] = v[0];
    \n cv[1] = v[1];
    \n gl.uniform2f(location, v[0], v[1])\n
}",
vec3: "\n if(cv[0]  ! ==   v[0]  ||  cv[1]  ! ==   v[1]  ||  cv[2]  ! ==   v[2])\n {
    \n cv[0] = v[0];
    \n cv[1] = v[1];
    \n cv[2] = v[2];
    \n\n gl.uniform3f(location, v[0], v[1], v[2])\n
}",
vec4: "gl.uniform4f(location, v[0], v[1], v[2], v[3])",
int: "gl.uniform1i(location, v)",
ivec2: "gl.uniform2i(location, v[0], v[1])",
ivec3: "gl.uniform3i(location, v[0], v[1], v[2])",
ivec4: "gl.uniform4i(location, v[0], v[1], v[2], v[3])",
bool: "gl.uniform1i(location, v)",
bvec2: "gl.uniform2i(location, v[0], v[1])",
bvec3: "gl.uniform3i(location, v[0], v[1], v[2])",
bvec4: "gl.uniform4i(location, v[0], v[1], v[2], v[3])",
mat2: "gl.uniformMatrix2fv(location, false, v)",
mat3: "gl.uniformMatrix3fv(location, false, v)",
mat4: "gl.uniformMatrix4fv(location, false, v)",
sampler2D: "gl.uniform1i(location, v)",
samplerCube: "gl.uniform1i(location, v)",
sampler2DArray: "gl.uniform1i(location, v)"
},
Et = {

    float: "gl.uniform1fv(location, v)",
    vec2: "gl.uniform2fv(location, v)",
    vec3: "gl.uniform3fv(location, v)",
    vec4: "gl.uniform4fv(location, v)",
    mat4: "gl.uniformMatrix4fv(location, false, v)",
    mat3: "gl.uniformMatrix3fv(location, false, v)",
    mat2: "gl.uniformMatrix2fv(location, false, v)",
    int: "gl.uniform1iv(location, v)",
    ivec2: "gl.uniform2iv(location, v)",
    ivec3: "gl.uniform3iv(location, v)",
    ivec4: "gl.uniform4iv(location, v)",
    bool: "gl.uniform1iv(location, v)",
    bvec2: "gl.uniform2iv(location, v)",
    bvec3: "gl.uniform3iv(location, v)",
    bvec4: "gl.uniform4iv(location, v)",
    sampler2D: "gl.uniform1iv(location, v)",
    samplerCube: "gl.uniform1iv(location, v)",
    sampler2DArray: "gl.uniform1iv(location, v)"
},
Tt = ["precision mediump float;
    ", "void main(void){
        ", "float test = 0.1;
        ", "%forloop%", "gl_FragColor = vec4(0.0);
        ", "
    }"].join("\n");

function St(t, r) {

    if (0   == =  t) throw new Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");
    for (var e = r.createShader(r.FRAGMENT_SHADER);;) {

        var n = Tt.replace(/%forloop%/gi, At(t));
        if (r.shaderSource(e, n), r.compileShader(e), r.getShaderParameter(e, r.COMPILE_STATUS)) break;
        t = t / 2 | 0
    }
return t
}

function At(t) {

    for (var r = "", e = 0; e < t; ++e) e > 0  &&  (r  +=  "\nelse "), e < t - 1  &&  (r  +=  "if(test  ==  " + e + ".0){
    }");
return r
}
var Ct = 0,
Mt = {
},
Dt = function t(r, e, n) {

    void 0   == =  n  &&  (n = "pixi-shader"), this.id = Ct++, this.vertexSrc = r  ||  t.defaultVertexSrc, this.fragmentSrc = e  ||  t.defaultFragmentSrc, this.vertexSrc = this.vertexSrc.trim(), this.fragmentSrc = this.fragmentSrc.trim(), "#version"  ! ==   this.vertexSrc.substring(0, 8)  &&  (n = n.replace(/\s+/g, "-"), Mt[n] ? (Mt[n]++, n  +=  "-" + Mt[n]) : Mt[n] = 1, this.vertexSrc = "#define SHADER_NAME " + n + "\n" + this.vertexSrc, this.fragmentSrc = "#define SHADER_NAME " + n + "\n" + this.fragmentSrc, this.vertexSrc = ft(this.vertexSrc, a.settings.PRECISION_VERTEX, o.PRECISION.HIGH), this.fragmentSrc = ft(this.fragmentSrc, a.settings.PRECISION_FRAGMENT, function() {

        if (!ht) {

            ht = o.PRECISION.MEDIUM;
            var t = pt();
            if (t  &&  t.getShaderPrecisionFormat) {

                var r = t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT);
                ht = r.precision ? o.PRECISION.HIGH : o.PRECISION.MEDIUM
            }
    }
return ht
}())), this.extractData(this.vertexSrc, this.fragmentSrc), this.glPrograms = {
}, this.syncUniforms = null
};
r.Program = Dt;
var kt = {

    defaultVertexSrc: {

        configurable: !0
    },
defaultFragmentSrc: {

    configurable: !0
}
};
Dt.prototype.extractData = function(t, r) {

    var e = pt();
    if (e) {

        var n = st(e, t, r);
        this.attributeData = this.getAttributeData(n, e), this.uniformData = this.getUniformData(n, e), e.deleteProgram(n)
    } else this.uniformData = {
}, this.attributeData = {
}
}, Dt.prototype.getAttributeData = function(t, r) {

for (var e = {
}, n = [], i = r.getProgramParameter(t, r.ACTIVE_ATTRIBUTES), o = 0; o < i; o++) {

var a = r.getActiveAttrib(t, o),
s = wt(r, a.type),
u = {

    type: s,
    name: a.name,
    size: gt(s),
    location: 0
};
e[a.name] = u, n.push(u)
}
n.sort((function(t, r) {

    return t.name > r.name ? 1 : -1
}));
for (var l = 0; l < n.length; l++) n[l].location = l;
return e
}, Dt.prototype.getUniformData = function(t, r) {

for (var e = {
}, n = r.getProgramParameter(t, r.ACTIVE_UNIFORMS), i = 0; i < n; i++) {

var o = r.getActiveUniform(t, i),
a = o.name.replace(/\[.*?\]/, ""),
s = o.name.match(/\[.*?\]/, ""),
u = wt(r, o.type);
e[a] = {

    type: u,
    size: o.size,
    isArray: s,
    value: lt(u, o.size)
}
}
return e
}, kt.defaultVertexSrc.get = function() {

return "attribute vec2 aVertexPosition;
\nattribute vec2 aTextureCoord;
\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void){
    \n gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
    \n vTextureCoord = aTextureCoord;
    \n
}\n"
}, kt.defaultFragmentSrc.get = function() {

return "varying vec2 vTextureCoord;
\n\nuniform sampler2D uSampler;\n\nvoid main(void){
    \n gl_FragColor  *=  texture2D(uSampler, vTextureCoord);
    \n
}"
}, Dt.from = function(t, r, e) {

var n = t + r,
o = i.ProgramCache[n];
return o  ||  (i.ProgramCache[n] = o = new Dt(t, r, e)), o
}, Object.defineProperties(Dt, kt);
// Class: Pt
var Pt = function(t, r) {

    for (var e in this.program = t, this.uniformGroup = r ? r instanceof J ? r : new J(r) : new J({
    }), t.uniformData) this.uniformGroup.uniforms[e] instanceof Array  &&  (this.uniformGroup.uniforms[e] = new Float32Array(this.uniformGroup.uniforms[e]))
};
r.Shader = Pt;
var It = {

    uniforms: {

        configurable: !0
    }
};
Pt.prototype.checkUniformExists = function(t, r) {

    if (r.uniforms[t]) return !0;
    for (var e in r.uniforms) {

        var n = r.uniforms[e];
        if (n.group  &&  this.checkUniformExists(t, n)) return !0
    }
return !1
}, Pt.prototype.destroy = function() {

this.uniformGroup = null
}, It.uniforms.get = function() {

return this.uniformGroup.uniforms
}, Pt.from = function(t, r, e) {

var n = Dt.from(t, r);
return new Pt(n, e)
}, Object.defineProperties(Pt.prototype, It);
var Rt = function() {

    this.data = 0, this.blendMode = o.BLEND_MODES.NORMAL, this.polygonOffset = 0, this.blend = !0
};
r.State = Rt;
var Ot = {

    blend: {

        configurable: !0
    },
offsets: {

    configurable: !0
},
culling: {

    configurable: !0
},
depthTest: {

    configurable: !0
},
clockwiseFrontFace: {

    configurable: !0
},
blendMode: {

    configurable: !0
},
polygonOffset: {

    configurable: !0
}
};
Ot.blend.get = function() {

    return !!(1 & this.data)
}, Ot.blend.set = function(t) {

!!(1 & this.data)  ! ==   t  &&  (this.data ^= 1)
}, Ot.offsets.get = function() {

return !!(2 & this.data)
}, Ot.offsets.set = function(t) {

!!(2 & this.data)  ! ==   t  &&  (this.data ^= 2)
}, Ot.culling.get = function() {

return !!(4 & this.data)
}, Ot.culling.set = function(t) {

!!(4 & this.data)  ! ==   t  &&  (this.data ^= 4)
}, Ot.depthTest.get = function() {

return !!(8 & this.data)
}, Ot.depthTest.set = function(t) {

!!(8 & this.data)  ! ==   t  &&  (this.data ^= 8)
}, Ot.clockwiseFrontFace.get = function() {

return !!(16 & this.data)
}, Ot.clockwiseFrontFace.set = function(t) {

!!(16 & this.data)  ! ==   t  &&  (this.data ^= 16)
}, Ot.blendMode.get = function() {

return this._blendMode
}, Ot.blendMode.set = function(t) {

this.blend = t  ! ==   o.BLEND_MODES.NONE, this._blendMode = t
}, Ot.polygonOffset.get = function() {

return this._polygonOffset
}, Ot.polygonOffset.set = function(t) {

this.offsets = !!t, this._polygonOffset = t
}, Rt.for2d = function() {

var t = new Rt;
return t.depthTest = !1, t.blend = !0, t
}, Object.defineProperties(Rt.prototype, Ot);
var Lt = function(t) {

    function r(e, n, i) {

        var o = Dt.from(e  ||  r.defaultVertexSrc, n  ||  r.defaultFragmentSrc);
        t.call(this, o, i), this.padding = 0, this.resolution = a.settings.FILTER_RESOLUTION, this.enabled = !0, this.autoFit = !0, this.legacy = !!this.program.attributeData.aTextureCoord, this.state = new Rt
    }
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    blendMode: {

        configurable: !0
    }
},
n = {

    defaultVertexSrc: {

        configurable: !0
    },
defaultFragmentSrc: {

    configurable: !0
}
};
return r.prototype.apply = function(t, r, e, n, i) {

    t.applyFilter(this, r, e, n, i)
}, e.blendMode.get = function() {

return this.state.blendMode
}, e.blendMode.set = function(t) {

this.state.blendMode = t
}, n.defaultVertexSrc.get = function() {

return "attribute vec2 aVertexPosition;
\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{
    \n vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;
    \n\n return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);
    \n
}\n\nvec2 filterTextureCoord( void )\n{
\n return aVertexPosition * (outputFrame.zw * inputSize.zw);
\n
}\n\nvoid main(void)\n{
\n gl_Position = filterVertexPosition();
\n vTextureCoord = filterTextureCoord();
\n
}\n"
}, n.defaultFragmentSrc.get = function() {

return "varying vec2 vTextureCoord;
\n\nuniform sampler2D uSampler;\n\nvoid main(void){
    \n gl_FragColor = texture2D(uSampler, vTextureCoord);
    \n
}\n"
}, Object.defineProperties(r.prototype, e), Object.defineProperties(r, n), r
}(Pt);
r.Filter = Lt, Lt.SOURCE_KEY_MAP = {
};
var Ft = new u.Matrix,
Nt = function(t, r) {

    this._texture = t, this.mapCoord = new u.Matrix, this.uClampFrame = new Float32Array(4), this.uClampOffset = new Float32Array(2), this._updateID = -1, this.clampOffset = 0, this.clampMargin = void 0   == =  r ? .5 : r, this.isSimple = !1
};
r.TextureMatrix = Nt;
var Bt = {

    texture: {

        configurable: !0
    }
};
Bt.texture.get = function() {

    return this._texture
}, Bt.texture.set = function(t) {

this._texture = t, this._updateID = -1
}, Nt.prototype.multiplyUvs = function(t, r) {

void 0   == =  r  &&  (r = t);
for (var e = this.mapCoord, n = 0; n < t.length; n  +=  2) {

    var i = t[n],
    o = t[n + 1];
    r[n] = i * e.a + o * e.c + e.tx, r[n + 1] = i * e.b + o * e.d + e.ty
}
return r
}, Nt.prototype.update = function(t) {

var r = this._texture;
if (!r  ||  !r.valid) return !1;
if (!t  &&  this._updateID   == =  r._updateID) return !1;
this._updateID = r._updateID;
var e = r._uvs;
this.mapCoord.set(e.x1 - e.x0, e.y1 - e.y0, e.x3 - e.x0, e.y3 - e.y0, e.x0, e.y0);
var n = r.orig,
i = r.trim;
i  &&  (Ft.set(n.width / i.width, 0, 0, n.height / i.height, -i.x / i.width, -i.y / i.height), this.mapCoord.append(Ft));
var o = r.baseTexture,
a = this.uClampFrame,
s = this.clampMargin / o.resolution,
u = this.clampOffset;
return a[0] = (r._frame.x + s + u) / o.width, a[1] = (r._frame.y + s + u) / o.height, a[2] = (r._frame.x + r._frame.width - s + u) / o.width, a[3] = (r._frame.y + r._frame.height - s + u) / o.height, this.uClampOffset[0] = u / o.realWidth, this.uClampOffset[1] = u / o.realHeight, this.isSimple = r._frame.width   == =  o.width  &&  r._frame.height   == =  o.height  &&  0   == =  r.rotate, !0
}, Object.defineProperties(Nt.prototype, Bt);
var Ut = function(t) {

    function r(r) {

        var e = new u.Matrix;
        t.call(this, "attribute vec2 aVertexPosition;
        \nattribute vec2 aTextureCoord;
        \n\nuniform mat3 projectionMatrix;\nuniform mat3 otherMatrix;\n\nvarying vec2 vMaskCoord;\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{
            \n gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
            \n\n vTextureCoord = aTextureCoord;
            \n vMaskCoord = ( otherMatrix * vec3( aTextureCoord, 1.0) ).xy;
            \n
        }\n", "varying vec2 vMaskCoord;
    \nvarying vec2 vTextureCoord;
    \n\nuniform sampler2D uSampler;\nuniform sampler2D mask;\nuniform float alpha;\nuniform float npmAlpha;\nuniform vec4 maskClamp;\n\nvoid main(void)\n{
        \n float clip = step(3.5, \n step(maskClamp.x, vMaskCoord.x) +\n step(maskClamp.y, vMaskCoord.y) +\n step(vMaskCoord.x, maskClamp.z) +\n step(vMaskCoord.y, maskClamp.w));
        \n\n vec4 original = texture2D(uSampler, vTextureCoord);
        \n vec4 masky = texture2D(mask, vMaskCoord);
        \n float alphaMul = 1.0 - npmAlpha * (1.0 - masky.a);
        \n\n original  *=  (alphaMul * masky.r * alpha * clip);
        \n\n gl_FragColor = original;
        \n
    }\n"), r.renderable = !1, this.maskSprite = r, this.maskMatrix = e
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.apply = function(t, r, e, n) {

    var i = this.maskSprite,
    o = this.maskSprite.texture;
    o.valid  &&  (o.transform  ||  (o.transform = new Nt(o, 0)), o.transform.update(), this.uniforms.npmAlpha = o.baseTexture.alphaMode ? 0 : 1, this.uniforms.mask = o, this.uniforms.otherMatrix = t.calculateSpriteMatrix(this.maskMatrix, i).prepend(o.transform.mapCoord), this.uniforms.alpha = i.worldAlpha, this.uniforms.maskClamp = o.transform.uClampFrame, t.applyFilter(this, r, e, n))
}, r
}(Lt);
r.SpriteMaskFilter = Ut;
var zt = function(t) {

    function r(r) {

        t.call(this, r), this.scissorRenderTarget = null, this.enableScissor = !1, this.alphaMaskPool = [], this.maskDataPool = [], this.maskStack = [], this.alphaMaskIndex = 0
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.setMaskStack = function(t) {

    this.maskStack = t, this.renderer.scissor.setMaskStack(t), this.renderer.stencil.setMaskStack(t)
}, r.prototype.push = function(t, r) {

if (!r.isMaskData) {

    var e = this.maskDataPool.pop()  ||  new at;
    e.pooled = !0, e.maskObject = r, r = e
}
switch (r.autoDetect  &&  this.detect(r), r.copyCountersOrReset(this.maskStack[this.maskStack.length - 1]), r._target = t, r.type) {

    case o.MASK_TYPES.SCISSOR:
    this.maskStack.push(r), this.renderer.scissor.push(r);
    break;
    case o.MASK_TYPES.STENCIL:
    this.maskStack.push(r), this.renderer.stencil.push(r);
    break;
    case o.MASK_TYPES.SPRITE:
    r.copyCountersOrReset(null), this.pushSpriteMask(r), this.maskStack.push(r)
}
}, r.prototype.pop = function(t) {

var r = this.maskStack.pop();
if (r  &&  r._target   == =  t) {

    switch (r.type) {

        case o.MASK_TYPES.SCISSOR:
        this.renderer.scissor.pop();
        break;
        case o.MASK_TYPES.STENCIL:
        this.renderer.stencil.pop(r.maskObject);
        break;
        case o.MASK_TYPES.SPRITE:
        this.popSpriteMask()
    }
r.reset(), r.pooled  &&  this.maskDataPool.push(r)
}
}, r.prototype.detect = function(t) {

var r = t.maskObject;
if (r.isSprite) t.type = o.MASK_TYPES.SPRITE;
else if (t.type = o.MASK_TYPES.STENCIL, this.enableScissor  &&  r.isFastRect  &&  r.isFastRect()) {

    var e = r.worldTransform,
    n = Math.atan2(e.b, e.a),
    i = Math.atan2(e.d, e.c);
    n = Math.round(n * (180 / Math.PI) * 100), i = ((i = Math.round(i * (180 / Math.PI) * 100) - n) % 18e3 + 18e3) % 18e3, 0  ==  (n = (n % 9e3 + 9e3) % 9e3)  &&  9e3   == =  i  &&  (t.type = o.MASK_TYPES.SCISSOR)
}
}, r.prototype.pushSpriteMask = function(t) {

var r = t.maskObject,
e = t._target,
n = this.alphaMaskPool[this.alphaMaskIndex];
n  ||  (n = this.alphaMaskPool[this.alphaMaskIndex] = [new Ut(r)]), n[0].resolution = this.renderer.resolution, n[0].maskSprite = r;
var i = e.filterArea;
e.filterArea = r.getBounds(!0), this.renderer.filter.push(e, n), e.filterArea = i, this.alphaMaskIndex++
}, r.prototype.popSpriteMask = function() {

this.renderer.filter.pop(), this.alphaMaskIndex--
}, r
}(A),
jt = function(t) {

    function r(r) {

        t.call(this, r), this.maskStack = [], this.glConst = 0
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.getStackLength = function() {

    return this.maskStack.length
}, r.prototype.setMaskStack = function(t) {

var r = this.renderer.gl,
e = this.getStackLength();
this.maskStack = t;
var n = this.getStackLength();
n  ! ==   e  &&  (0   == =  n ? r.disable(this.glConst) : (r.enable(this.glConst), this._useCurrent()))
}, r.prototype._useCurrent = function() {
}, r.prototype.destroy = function() {

t.prototype.destroy.call(this, this), this.maskStack = null
}, r
}(A),
Ht = function(t) {

    function r(r) {

        t.call(this, r), this.glConst = WebGLRenderingContext.SCISSOR_TEST
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.getStackLength = function() {

    var t = this.maskStack[this.maskStack.length - 1];
    return t ? t._scissorCounter : 0
}, r.prototype.push = function(t) {

var r = t.maskObject;
r.renderable = !0;
var e = t._scissorRect,
n = r.getBounds(!0),
i = this.renderer.gl;
r.renderable = !1, e ? n.fit(e) : i.enable(i.SCISSOR_TEST), t._scissorCounter++, t._scissorRect = n, this._useCurrent()
}, r.prototype.pop = function() {

var t = this.renderer.gl;
this.getStackLength() > 0 ? this._useCurrent() : t.disable(t.SCISSOR_TEST)
}, r.prototype._useCurrent = function() {

var t = this.maskStack[this.maskStack.length - 1]._scissorRect,
r = this.renderer.renderTexture.current,
e = this.renderer.projection,
n = e.transform,
i = e.sourceFrame,
o = e.destinationFrame,
a = r ? r.resolution : this.renderer.resolution,
s = (t.x - i.x) * a + o.x,
u = (t.y - i.y) * a + o.y,
l = t.width * a,
c = t.height * a;
n  &&  (s  +=  n.tx * a, u  +=  n.ty * a), r  ||  (u = this.renderer.height - c - u), this.renderer.gl.scissor(s, u, l, c)
}, r
}(jt),
Gt = function(t) {

    function r(r) {

        t.call(this, r), this.glConst = WebGLRenderingContext.STENCIL_TEST
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.getStackLength = function() {

    var t = this.maskStack[this.maskStack.length - 1];
    return t ? t._stencilCounter : 0
}, r.prototype.push = function(t) {

var r = t.maskObject,
e = this.renderer.gl,
n = t._stencilCounter;
0   == =  n  &&  (this.renderer.framebuffer.forceStencil(), e.enable(e.STENCIL_TEST)), t._stencilCounter++, e.colorMask(!1, !1, !1, !1), e.stencilFunc(e.EQUAL, n, this._getBitwiseMask()), e.stencilOp(e.KEEP, e.KEEP, e.INCR), r.renderable = !0, r.render(this.renderer), this.renderer.batch.flush(), r.renderable = !1, this._useCurrent()
}, r.prototype.pop = function(t) {

var r = this.renderer.gl;
0   == =  this.getStackLength() ? (r.disable(r.STENCIL_TEST), r.clear(r.STENCIL_BUFFER_BIT), r.clearStencil(0)) : (r.colorMask(!1, !1, !1, !1), r.stencilOp(r.KEEP, r.KEEP, r.DECR), t.renderable = !0, t.render(this.renderer), this.renderer.batch.flush(), t.renderable = !1, this._useCurrent())
}, r.prototype._useCurrent = function() {

var t = this.renderer.gl;
t.colorMask(!0, !0, !0, !0), t.stencilFunc(t.EQUAL, this.getStackLength(), this._getBitwiseMask()), t.stencilOp(t.KEEP, t.KEEP, t.KEEP)
}, r.prototype._getBitwiseMask = function() {

return (1 << this.getStackLength()) - 1
}, r
}(jt),
Vt = function(t) {

    function r(r) {

        t.call(this, r), this.destinationFrame = null, this.sourceFrame = null, this.defaultFrame = null, this.projectionMatrix = new u.Matrix, this.transform = null
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.update = function(t, r, e, n) {

    this.destinationFrame = t  ||  this.destinationFrame  ||  this.defaultFrame, this.sourceFrame = r  ||  this.sourceFrame  ||  t, this.calculateProjection(this.destinationFrame, this.sourceFrame, e, n), this.transform  &&  this.projectionMatrix.append(this.transform);
    var i = this.renderer;
    i.globalUniforms.uniforms.projectionMatrix = this.projectionMatrix, i.globalUniforms.update(), i.shader.shader  &&  i.shader.syncUniformGroup(i.shader.shader.uniforms.globals)
}, r.prototype.calculateProjection = function(t, r, e, n) {

var i = this.projectionMatrix;
n ? (i.a = 1 / t.width * 2 * e, i.d = -1 / t.height * 2 * e, i.tx = -1 - r.x * i.a, i.ty = 1 - r.y * i.d) : (i.a = 1 / t.width * 2 * e, i.d = 1 / t.height * 2 * e, i.tx = -1 - r.x * i.a, i.ty = -1 - r.y * i.d)
}, r.prototype.setTransform = function() {
}, r
}(A),
Wt = new u.Rectangle,
Xt = function(t) {

    function r(r) {

        t.call(this, r), this.clearColor = r._backgroundColorRgba, this.defaultMaskStack = [], this.current = null, this.sourceFrame = new u.Rectangle, this.destinationFrame = new u.Rectangle
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.bind = function(t, r, e) {

    void 0   == =  t  &&  (t = null), this.current = t;
    var n, i = this.renderer;
    if (t) {

        var o = t.baseTexture;
        n = o.resolution, e  ||  (Wt.width = o.realWidth, Wt.height = o.realHeight, e = Wt), r  ||  (r = e), this.renderer.framebuffer.bind(o.framebuffer, e), this.renderer.projection.update(e, r, n, !1), this.renderer.mask.setMaskStack(o.maskStack)
    } else n = this.renderer.resolution, e  ||  (Wt.width = i.width, Wt.height = i.height, e = Wt), r  ||  (r = e), i.framebuffer.bind(null, e), this.renderer.projection.update(e, r, n, !0), this.renderer.mask.setMaskStack(this.defaultMaskStack);
this.sourceFrame.copyFrom(r), this.destinationFrame.x = e.x / n, this.destinationFrame.y = e.y / n, this.destinationFrame.width = e.width / n, this.destinationFrame.height = e.height / n, r   == =  e  &&  this.sourceFrame.copyFrom(this.destinationFrame)
}, r.prototype.clear = function(t) {

t = this.current ? t  ||  this.current.baseTexture.clearColor : t  ||  this.clearColor, this.renderer.framebuffer.clear(t[0], t[1], t[2], t[3])
}, r.prototype.resize = function() {

this.bind(null)
}, r.prototype.reset = function() {

this.bind(null)
}, r
}(A),
Yt = function(t, r) {

    this.program = t, this.uniformData = r, this.uniformGroups = {
    }
};
r.GLProgram = Yt, Yt.prototype.destroy = function() {

    this.uniformData = null, this.uniformGroups = null, this.program = null
};
var qt = 0,
Jt = {

    textureCount: 0
},
$t = function(t) {

    function r(r) {

        t.call(this, r), this.systemCheck(), this.gl = null, this.shader = null, this.program = null, this.cache = {
        }, this.id = qt++
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.systemCheck = function() {

    if (! function() {

        if ("boolean"  ==  typeof bt) return bt;
        try {

            var t = new Function("param1", "param2", "param3", "return param1[param2]   == =  param3;
            ");
            bt = !0   == =  t({

                a: "b"
            }, "a", "b")
    } catch (t) {

    bt = !1
}
return bt
}()) throw new Error("Current environment does not allow unsafe-eval, please use @pixi/unsafe-eval module to enable support.")
}, r.prototype.contextChange = function(t) {

this.gl = t, this.reset()
}, r.prototype.bind = function(t, r) {

t.uniforms.globals = this.renderer.globalUniforms;
var e = t.program,
n = e.glPrograms[this.renderer.CONTEXT_UID]  ||  this.generateShader(t);
return this.shader = t, this.program  ! ==   e  &&  (this.program = e, this.gl.useProgram(n.program)), r  ||  (Jt.textureCount = 0, this.syncUniformGroup(t.uniformGroup, Jt)), n
}, r.prototype.setUniforms = function(t) {

var r = this.shader.program,
e = r.glPrograms[this.renderer.CONTEXT_UID];
r.syncUniforms(e.uniformData, t, this.renderer)
}, r.prototype.syncUniformGroup = function(t, r) {

var e = this.getglProgram();
t.static  &&  t.dirtyId   == =  e.uniformGroups[t.id]  ||  (e.uniformGroups[t.id] = t.dirtyId, this.syncUniforms(t, e, r))
}, r.prototype.syncUniforms = function(t, r, e) {

(t.syncUniforms[this.shader.program.id]  ||  this.createSyncGroups(t))(r.uniformData, t.uniforms, this.renderer, e)
}, r.prototype.createSyncGroups = function(t) {

var r = this.getSignature(t, this.shader.program.uniformData);
return this.cache[r]  ||  (this.cache[r] = function(t, r) {

    var e = "var v = null;
    \n var cv = null\n var t = 0;
    \n var gl = renderer.gl\n ";
    for (var n in t.uniforms) {

        var i = r[n];
        i ? "float"   == =  i.type  &&  1   == =  i.size ? e  +=  "\n if(uv." + n + "  ! ==   ud." + n + ".value)\n {
            \n ud." + n + ".value = uv." + n + "\n gl.uniform1f(ud." + n + ".location, uv." + n + ")\n
        }\n" : "sampler2D"  ! ==   i.type  &&  "samplerCube"  ! ==   i.type  &&  "sampler2DArray"  ! ==   i.type  ||  1  ! ==   i.size  ||  i.isArray ? "mat3"   == =  i.type  &&  1   == =  i.size ? void 0  ! ==   t.uniforms[n].a ? e  +=  "\n gl.uniformMatrix3fv(ud." + n + ".location, false, uv." + n + ".toArray(true));
    \n \n" : e  +=  "\n gl.uniformMatrix3fv(ud." + n + ".location, false, uv." + n + ");
    \n \n" : "vec2"   == =  i.type  &&  1   == =  i.size ? void 0  ! ==   t.uniforms[n].x ? e  +=  "\n cv = ud." + n + ".value;\n v = uv." + n + ";\n\n if(cv[0]  ! ==   v.x  ||  cv[1]  ! ==   v.y)\n {
        \n cv[0] = v.x;
        \n cv[1] = v.y;
        \n gl.uniform2f(ud." + n + ".location, v.x, v.y);
        \n
    }\n" : e  +=  "\n cv = ud." + n + ".value;
\n v = uv." + n + ";
\n\n if(cv[0]  ! ==   v[0]  ||  cv[1]  ! ==   v[1])\n {
    \n cv[0] = v[0];
    \n cv[1] = v[1];
    \n gl.uniform2f(ud." + n + ".location, v[0], v[1]);
    \n
}\n \n" : "vec4"   == =  i.type  &&  1   == =  i.size ? void 0  ! ==   t.uniforms[n].width ? e  +=  "\n cv = ud." + n + ".value;\n v = uv." + n + ";\n\n if(cv[0]  ! ==   v.x  ||  cv[1]  ! ==   v.y  ||  cv[2]  ! ==   v.width  ||  cv[3]  ! ==   v.height)\n {
\n cv[0] = v.x;
\n cv[1] = v.y;
\n cv[2] = v.width;
\n cv[3] = v.height;
\n gl.uniform4f(ud." + n + ".location, v.x, v.y, v.width, v.height)\n
}\n" : e  +=  "\n cv = ud." + n + ".value;
\n v = uv." + n + ";
\n\n if(cv[0]  ! ==   v[0]  ||  cv[1]  ! ==   v[1]  ||  cv[2]  ! ==   v[2]  ||  cv[3]  ! ==   v[3])\n {
    \n cv[0] = v[0];
    \n cv[1] = v[1];
    \n cv[2] = v[2];
    \n cv[3] = v[3];
    \n\n gl.uniform4f(ud." + n + ".location, v[0], v[1], v[2], v[3])\n
}\n \n" : e  +=  "\n cv = ud." + n + ".value;
\n v = uv." + n + ";
\n " + (1   == =  i.size ? _t : Et)[i.type].replace("location", "ud." + n + ".location") + ";
\n" : e  +=  "\n\n t = syncData.textureCount++;
\n\n renderer.texture.bind(uv." + n + ", t);
\n \n if(ud." + n + ".value  ! ==   t)\n {
    \n ud." + n + ".value = t;
    \n gl.uniform1i(ud." + n + ".location, t);
    \n;
    // eslint-disable-line max-len\n
}\n" : t.uniforms[n].group  &&  (e  +=  "\n renderer.shader.syncUniformGroup(uv." + n + ", syncData);\n ")
}
return new Function("ud", "uv", "renderer", "syncData", e)
}(t, this.shader.program.uniformData)), t.syncUniforms[this.shader.program.id] = this.cache[r], t.syncUniforms[this.shader.program.id]
}, r.prototype.getSignature = function(t, r) {

var e = t.uniforms,
n = [];
for (var i in e) n.push(i), r[i]  &&  n.push(r[i].type);
return n.join("-")
}, r.prototype.getglProgram = function() {

return this.shader ? this.shader.program.glPrograms[this.renderer.CONTEXT_UID] : null
}, r.prototype.generateShader = function(t) {

var r = this.gl,
e = t.program,
n = {
};
for (var i in e.attributeData) n[i] = e.attributeData[i].location;
var o = st(r, e.vertexSrc, e.fragmentSrc, n),
a = {
};
for (var s in e.uniformData) {

    var u = e.uniformData[s];
    a[s] = {

        location: r.getUniformLocation(o, s),
        value: lt(u.type, u.size)
    }
}
var l = new Yt(o, a);
return e.glPrograms[this.renderer.CONTEXT_UID] = l, l
}, r.prototype.reset = function() {

this.program = null, this.shader = null
}, r.prototype.destroy = function() {

this.destroyed = !0
}, r
}(A),
Kt = function(t) {

    function r(r) {

        t.call(this, r), this.gl = null, this.stateId = 0, this.polygonOffset = 0, this.blendMode = o.BLEND_MODES.NONE, this._blendEq = !1, this.map = [], this.map[0] = this.setBlend, this.map[1] = this.setOffset, this.map[2] = this.setCullFace, this.map[3] = this.setDepthTest, this.map[4] = this.setFrontFace, this.checks = [], this.defaultState = new Rt, this.defaultState.blend = !0, this.defaultState.depth = !0
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.contextChange = function(t) {

    this.gl = t, this.blendModes = function(t, r) {

        return void 0   == =  r  &&  (r = []), r[o.BLEND_MODES.NORMAL] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.ADD] = [t.ONE, t.ONE], r[o.BLEND_MODES.MULTIPLY] = [t.DST_COLOR, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.SCREEN] = [t.ONE, t.ONE_MINUS_SRC_COLOR, t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.OVERLAY] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.DARKEN] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.LIGHTEN] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.COLOR_DODGE] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.COLOR_BURN] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.HARD_LIGHT] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.SOFT_LIGHT] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.DIFFERENCE] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.EXCLUSION] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.HUE] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.SATURATION] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.COLOR] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.LUMINOSITY] = [t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.NONE] = [0, 0], r[o.BLEND_MODES.NORMAL_NPM] = [t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.ADD_NPM] = [t.SRC_ALPHA, t.ONE, t.ONE, t.ONE], r[o.BLEND_MODES.SCREEN_NPM] = [t.SRC_ALPHA, t.ONE_MINUS_SRC_COLOR, t.ONE, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.SRC_IN] = [t.DST_ALPHA, t.ZERO], r[o.BLEND_MODES.SRC_OUT] = [t.ONE_MINUS_DST_ALPHA, t.ZERO], r[o.BLEND_MODES.SRC_ATOP] = [t.DST_ALPHA, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.DST_OVER] = [t.ONE_MINUS_DST_ALPHA, t.ONE], r[o.BLEND_MODES.DST_IN] = [t.ZERO, t.SRC_ALPHA], r[o.BLEND_MODES.DST_OUT] = [t.ZERO, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.DST_ATOP] = [t.ONE_MINUS_DST_ALPHA, t.SRC_ALPHA], r[o.BLEND_MODES.XOR] = [t.ONE_MINUS_DST_ALPHA, t.ONE_MINUS_SRC_ALPHA], r[o.BLEND_MODES.SUBTRACT] = [t.ONE, t.ONE, t.ONE, t.ONE, t.FUNC_REVERSE_SUBTRACT, t.FUNC_ADD], r
    }(t), this.set(this.defaultState), this.reset()
}, r.prototype.set = function(t) {

if (t = t  ||  this.defaultState, this.stateId  ! ==   t.data) {

    for (var r = this.stateId ^ t.data, e = 0; r;) 1 & r  &&  this.map[e].call(this, !!(t.data & 1 << e)), r > >=  1, e++;
    this.stateId = t.data
}
for (var n = 0; n < this.checks.length; n++) this.checks[n](this, t)
}, r.prototype.forceState = function(t) {

t = t  ||  this.defaultState;
for (var r = 0; r < this.map.length; r++) this.map[r].call(this, !!(t.data & 1 << r));
for (var e = 0; e < this.checks.length; e++) this.checks[e](this, t);
this.stateId = t.data
}, r.prototype.setBlend = function(t) {

this.updateCheck(r.checkBlendMode, t), this.gl[t ? "enable" : "disable"](this.gl.BLEND)
}, r.prototype.setOffset = function(t) {

this.updateCheck(r.checkPolygonOffset, t), this.gl[t ? "enable" : "disable"](this.gl.POLYGON_OFFSET_FILL)
}, r.prototype.setDepthTest = function(t) {

this.gl[t ? "enable" : "disable"](this.gl.DEPTH_TEST)
}, r.prototype.setCullFace = function(t) {

this.gl[t ? "enable" : "disable"](this.gl.CULL_FACE)
}, r.prototype.setFrontFace = function(t) {

this.gl.frontFace(this.gl[t ? "CW" : "CCW"])
}, r.prototype.setBlendMode = function(t) {

if (t  ! ==   this.blendMode) {

    this.blendMode = t;
    var r = this.blendModes[t],
    e = this.gl;
    2   == =  r.length ? e.blendFunc(r[0], r[1]) : e.blendFuncSeparate(r[0], r[1], r[2], r[3]), 6   == =  r.length ? (this._blendEq = !0, e.blendEquationSeparate(r[4], r[5])) : this._blendEq  &&  (this._blendEq = !1, e.blendEquationSeparate(e.FUNC_ADD, e.FUNC_ADD))
}
}, r.prototype.setPolygonOffset = function(t, r) {

this.gl.polygonOffset(t, r)
}, r.prototype.reset = function() {

this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, !1), this.forceState(0), this._blendEq = !0, this.blendMode = -1, this.setBlendMode(0)
}, r.prototype.updateCheck = function(t, r) {

var e = this.checks.indexOf(t);
r  &&  -1   == =  e ? this.checks.push(t) : r  ||  -1   == =  e  ||  this.checks.splice(e, 1)
}, r.checkBlendMode = function(t, r) {

t.setBlendMode(r.blendMode)
}, r.checkPolygonOffset = function(t, r) {

t.setPolygonOffset(r.polygonOffset, 0)
}, r
}(A),
Zt = function(t) {

    function r(r) {

        t.call(this, r), this.count = 0, this.checkCount = 0, this.maxIdle = a.settings.GC_MAX_IDLE, this.checkCountMax = a.settings.GC_MAX_CHECK_COUNT, this.mode = a.settings.GC_MODE
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.postrender = function() {

    this.renderer.renderingToScreen  &&  (this.count++, this.mode  ! ==   o.GC_MODES.MANUAL  &&  (this.checkCount++, this.checkCount > this.checkCountMax  &&  (this.checkCount = 0, this.run())))
}, r.prototype.run = function() {

for (var t = this.renderer.texture, r = t.managedTextures, e = !1, n = 0; n < r.length; n++) {

    var i = r[n];
    !i.framebuffer  &&  this.count - i.touched > this.maxIdle  &&  (t.destroyTexture(i, !0), r[n] = null, e = !0)
}
if (e) {

    for (var o = 0, a = 0; a < r.length; a++) null  ! ==   r[a]  &&  (r[o++] = r[a]);
    r.length = o
}
}, r.prototype.unload = function(t) {

var r = this.renderer.textureSystem;
t._texture  &&  t._texture._glRenderTargets  &&  r.destroyTexture(t._texture);
for (var e = t.children.length - 1; e  >=  0; e--) this.unload(t.children[e])
}, r
}(A),
Qt = function(t) {

    this.texture = t, this.width = -1, this.height = -1, this.dirtyId = -1, this.dirtyStyleId = -1, this.mipmap = !1, this.wrapMode = 33071, this.type = 6408, this.internalFormat = 5121
};
r.GLTexture = Qt;
var tr = function(t) {

    function r(r) {

        t.call(this, r), this.boundTextures = [], this.currentLocation = -1, this.managedTextures = [], this._unknownBoundTextures = !1, this.unknownTexture = new x
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.contextChange = function() {

    var t = this.gl = this.renderer.gl;
    this.CONTEXT_UID = this.renderer.CONTEXT_UID, this.webGLVersion = this.renderer.context.webGLVersion;
    var r = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS);
    this.boundTextures.length = r;
    for (var e = 0; e < r; e++) this.boundTextures[e] = null;
    this.emptyTextures = {
    };
var n = new Qt(t.createTexture());
t.bindTexture(t.TEXTURE_2D, n.texture), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(4)), this.emptyTextures[t.TEXTURE_2D] = n, this.emptyTextures[t.TEXTURE_CUBE_MAP] = new Qt(t.createTexture()), t.bindTexture(t.TEXTURE_CUBE_MAP, this.emptyTextures[t.TEXTURE_CUBE_MAP].texture);
for (var i = 0; i < 6; i++) t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, null);
t.texParameteri(t.TEXTURE_CUBE_MAP, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_CUBE_MAP, t.TEXTURE_MIN_FILTER, t.LINEAR);
for (var o = 0; o < this.boundTextures.length; o++) this.bind(null, o)
}, r.prototype.bind = function(t, r) {

void 0   == =  r  &&  (r = 0);
var e = this.gl;
if (t) {

    if ((t = t.baseTexture  ||  t).valid) {

        t.touched = this.renderer.textureGC.count;
        var n = t._glTextures[this.CONTEXT_UID]  ||  this.initTexture(t);
        this.boundTextures[r]  ! ==   t  &&  (this.currentLocation  ! ==   r  &&  (this.currentLocation = r, e.activeTexture(e.TEXTURE0 + r)), e.bindTexture(t.target, n.texture)), n.dirtyId  ! ==   t.dirtyId  &&  (this.currentLocation  ! ==   r  &&  (this.currentLocation = r, e.activeTexture(e.TEXTURE0 + r)), this.updateTexture(t)), this.boundTextures[r] = t
    }
} else this.currentLocation  ! ==   r  &&  (this.currentLocation = r, e.activeTexture(e.TEXTURE0 + r)), e.bindTexture(e.TEXTURE_2D, this.emptyTextures[e.TEXTURE_2D].texture), this.boundTextures[r] = null
}, r.prototype.reset = function() {

this._unknownBoundTextures = !0, this.currentLocation = -1;
for (var t = 0; t < this.boundTextures.length; t++) this.boundTextures[t] = this.unknownTexture
}, r.prototype.unbind = function(t) {

var r = this.gl,
e = this.boundTextures;
if (this._unknownBoundTextures) {

    this._unknownBoundTextures = !1;
    for (var n = 0; n < e.length; n++) e[n]   == =  this.unknownTexture  &&  this.bind(null, n)
}
for (var i = 0; i < e.length; i++) e[i]   == =  t  &&  (this.currentLocation  ! ==   i  &&  (r.activeTexture(r.TEXTURE0 + i), this.currentLocation = i), r.bindTexture(r.TEXTURE_2D, this.emptyTextures[t.target].texture), e[i] = null)
}, r.prototype.initTexture = function(t) {

var r = new Qt(this.gl.createTexture());
return r.dirtyId = -1, t._glTextures[this.CONTEXT_UID] = r, this.managedTextures.push(t), t.on("dispose", this.destroyTexture, this), r
}, r.prototype.initTextureType = function(t, r) {

if (r.internalFormat = t.format, r.type = t.type, 2   == =  this.webGLVersion) {

    var e = this.renderer.gl;
    t.type   == =  e.FLOAT  &&  t.format   == =  e.RGBA  &&  (r.internalFormat = e.RGBA32F), t.type   == =  o.TYPES.HALF_FLOAT  &&  (r.type = e.HALF_FLOAT), r.type   == =  e.HALF_FLOAT  &&  t.format   == =  e.RGBA  &&  (r.internalFormat = e.RGBA16F)
}
}, r.prototype.updateTexture = function(t) {

var r = t._glTextures[this.CONTEXT_UID];
if (r) {

    var e = this.renderer;
    if (this.initTextureType(t, r), t.resource  &&  t.resource.upload(e, t, r));
    else {

        var n = t.realWidth,
        i = t.realHeight,
        o = e.gl;
        (r.width  ! ==   n  ||  r.height  ! ==   i  ||  r.dirtyId < 0)  &&  (r.width = n, r.height = i, o.texImage2D(t.target, 0, r.internalFormat, n, i, 0, t.format, r.type, null))
    }
t.dirtyStyleId  ! ==   r.dirtyStyleId  &&  this.updateTextureStyle(t), r.dirtyId = t.dirtyId
}
}, r.prototype.destroyTexture = function(t, r) {

var e = this.gl;
if ((t = t.baseTexture  ||  t)._glTextures[this.CONTEXT_UID]  &&  (this.unbind(t), e.deleteTexture(t._glTextures[this.CONTEXT_UID].texture), t.off("dispose", this.destroyTexture, this), delete t._glTextures[this.CONTEXT_UID], !r)) {

    var n = this.managedTextures.indexOf(t);
    - 1  ! ==   n  &&  (0, i.removeItems)(this.managedTextures, n, 1)
}
}, r.prototype.updateTextureStyle = function(t) {

var r = t._glTextures[this.CONTEXT_UID];
r  &&  (t.mipmap  ! ==   o.MIPMAP_MODES.POW2  &&  2   == =  this.webGLVersion  ||  t.isPowerOfTwo ? r.mipmap = t.mipmap  >=  1 : r.mipmap = 0, 2   == =  this.webGLVersion  ||  t.isPowerOfTwo ? r.wrapMode = t.wrapMode : r.wrapMode = o.WRAP_MODES.CLAMP, t.resource  &&  t.resource.style(this.renderer, t, r)  ||  this.setStyle(t, r), r.dirtyStyleId = t.dirtyStyleId)
}, r.prototype.setStyle = function(t, r) {

var e = this.gl;
if (r.mipmap  &&  e.generateMipmap(t.target), e.texParameteri(t.target, e.TEXTURE_WRAP_S, r.wrapMode), e.texParameteri(t.target, e.TEXTURE_WRAP_T, r.wrapMode), r.mipmap) {

    e.texParameteri(t.target, e.TEXTURE_MIN_FILTER, t.scaleMode   == =  o.SCALE_MODES.LINEAR ? e.LINEAR_MIPMAP_LINEAR : e.NEAREST_MIPMAP_NEAREST);
    var n = this.renderer.context.extensions.anisotropicFiltering;
    if (n  &&  t.anisotropicLevel > 0  &&  t.scaleMode   == =  o.SCALE_MODES.LINEAR) {

        var i = Math.min(t.anisotropicLevel, e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
        e.texParameterf(t.target, n.TEXTURE_MAX_ANISOTROPY_EXT, i)
    }
} else e.texParameteri(t.target, e.TEXTURE_MIN_FILTER, t.scaleMode   == =  o.SCALE_MODES.LINEAR ? e.LINEAR : e.NEAREST);
e.texParameteri(t.target, e.TEXTURE_MAG_FILTER, t.scaleMode   == =  o.SCALE_MODES.LINEAR ? e.LINEAR : e.NEAREST)
}, r
}(A),
rr = {

    FilterSystem: K,
    BatchSystem: Q,
    ContextSystem: rt,
    FramebufferSystem: et,
    GeometrySystem: ot,
    MaskSystem: zt,
    ScissorSystem: Ht,
    StencilSystem: Gt,
    ProjectionSystem: Vt,
    RenderTextureSystem: Xt,
    ShaderSystem: $t,
    StateSystem: Kt,
    TextureGCSystem: Zt,
    TextureSystem: tr
};
r.systems = rr;
var er = new u.Matrix,
nr = function(t) {

    function r(r, e) {

        t.call(this), (e = Object.assign({
        }, a.settings.RENDER_OPTIONS, e)).roundPixels  &&  (a.settings.ROUND_PIXELS = e.roundPixels, (0, i.deprecation)("5.0.0", "Renderer roundPixels option is deprecated, please use PIXI.settings.ROUND_PIXELS", 2)), this.options = e, this.type = o.RENDERER_TYPE.UNKNOWN, this.screen = new u.Rectangle(0, 0, e.width, e.height), this.view = e.view  ||  document.createElement("canvas"), this.resolution = e.resolution  ||  a.settings.RESOLUTION, this.transparent = e.transparent, this.autoDensity = e.autoDensity  ||  e.autoResize  ||  !1, this.preserveDrawingBuffer = e.preserveDrawingBuffer, this.clearBeforeRender = e.clearBeforeRender, this._backgroundColor = 0, this._backgroundColorRgba = [0, 0, 0, 0], this._backgroundColorString = "#000000", this.backgroundColor = e.backgroundColor  ||  this._backgroundColor, this._tempDisplayObjectParent = new l.Container, this._lastObjectRendered = this._tempDisplayObjectParent, this.plugins = {
    }
}
t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r;
var e = {

    width: {

        configurable: !0
    },
height: {

    configurable: !0
},
backgroundColor: {

    configurable: !0
}
};
return r.prototype.initPlugins = function(t) {

    for (var r in t) this.plugins[r] = new t[r](this)
}, e.width.get = function() {

return this.view.width
}, e.height.get = function() {

return this.view.height
}, r.prototype.resize = function(t, r) {

this.screen.width = t, this.screen.height = r, this.view.width = t * this.resolution, this.view.height = r * this.resolution, this.autoDensity  &&  (this.view.style.width = t + "px", this.view.style.height = r + "px")
}, r.prototype.generateTexture = function(t, r, e, n) {

0   == =  (n = n  ||  t.getLocalBounds()).width  &&  (n.width = 1), 0   == =  n.height  &&  (n.height = 1);
var i = L.create({

    width: 0 | n.width,
    height: 0 | n.height,
    scaleMode: r,
    resolution: e
});
return er.tx = -n.x, er.ty = -n.y, this.render(t, i, !1, er, !!t.parent), i
}, r.prototype.destroy = function(t) {

for (var r in this.plugins) this.plugins[r].destroy(), this.plugins[r] = null;
t  &&  this.view.parentNode  &&  this.view.parentNode.removeChild(this.view), this.plugins = null, this.type = o.RENDERER_TYPE.UNKNOWN, this.view = null, this.screen = null, this.resolution = 0, this.transparent = !1, this.autoDensity = !1, this.blendModes = null, this.options = null, this.preserveDrawingBuffer = !1, this.clearBeforeRender = !1, this._backgroundColor = 0, this._backgroundColorRgba = null, this._backgroundColorString = null, this._tempDisplayObjectParent = null, this._lastObjectRendered = null
}, e.backgroundColor.get = function() {

return this._backgroundColor
}, e.backgroundColor.set = function(t) {

this._backgroundColor = t, this._backgroundColorString = (0, i.hex2string)(t), (0, i.hex2rgb)(t, this._backgroundColorRgba)
}, Object.defineProperties(r.prototype, e), r
}(i.EventEmitter);
r.AbstractRenderer = nr;
var ir = function(t) {

    function r(e) {

        void 0   == =  e  &&  (e = {
        }), t.call(this, "WebGL", e), e = this.options, this.type = o.RENDERER_TYPE.WEBGL, this.gl = null, this.CONTEXT_UID = 0, this.runners = {

        destroy: new n.Runner("destroy"),
        contextChange: new n.Runner("contextChange", 1),
        reset: new n.Runner("reset"),
        update: new n.Runner("update"),
        postrender: new n.Runner("postrender"),
        prerender: new n.Runner("prerender"),
        resize: new n.Runner("resize", 2)
    }, this.globalUniforms = new J({

    projectionMatrix: new u.Matrix
}, !0), this.addSystem(zt, "mask").addSystem(rt, "context").addSystem(Kt, "state").addSystem($t, "shader").addSystem(tr, "texture").addSystem(ot, "geometry").addSystem(et, "framebuffer").addSystem(Ht, "scissor").addSystem(Gt, "stencil").addSystem(Vt, "projection").addSystem(Zt, "textureGC").addSystem(K, "filter").addSystem(Xt, "renderTexture").addSystem(Q, "batch"), this.initPlugins(r.__plugins), e.context ? this.context.initFromContext(e.context) : this.context.initFromOptions({

alpha: this.transparent,
antialias: e.antialias,
premultipliedAlpha: this.transparent  &&  "notMultiplied"  ! ==   this.transparent,
stencil: !0,
preserveDrawingBuffer: e.preserveDrawingBuffer,
powerPreference: this.options.powerPreference
}), this.renderingToScreen = !0, (0, i.sayHello)(2   == =  this.context.webGLVersion ? "WebGL 2" : "WebGL 1"), this.resize(this.options.width, this.options.height)
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.create = function(t) {

    if ((0, i.isWebGLSupported)()) return new r(t);
    throw new Error('WebGL unsupported in this browser, use "pixi.js-legacy" for fallback canvas2d support.')
}, r.prototype.addSystem = function(t, r) {

r  ||  (r = t.name);
var e = new t(this);
if (this[r]) throw new Error('Whoops! The name "' + r + '" is already in use');
for (var n in this[r] = e, this.runners) this.runners[n].add(e);
return this
}, r.prototype.render = function(t, r, e, n, i) {

if (this.renderingToScreen = !r, this.runners.prerender.run(), this.emit("prerender"), this.projection.transform = n, !this.context.isLost) {

    if (r  ||  (this._lastObjectRendered = t), !i) {

        var o = t.parent;
        t.parent = this._tempDisplayObjectParent, t.updateTransform(), t.parent = o
    }
this.renderTexture.bind(r), this.batch.currentRenderer.start(), (void 0  ! ==   e ? e : this.clearBeforeRender)  &&  this.renderTexture.clear(), t.render(this), this.batch.currentRenderer.flush(), r  &&  r.baseTexture.update(), this.runners.postrender.run(), this.projection.transform = null, this.emit("postrender")
}
}, r.prototype.resize = function(r, e) {

t.prototype.resize.call(this, r, e), this.runners.resize.run(r, e)
}, r.prototype.reset = function() {

return this.runners.reset.run(), this
}, r.prototype.clear = function() {

this.framebuffer.bind(), this.framebuffer.clear()
}, r.prototype.destroy = function(r) {

for (var e in this.runners.destroy.run(), this.runners) this.runners[e].destroy();
t.prototype.destroy.call(this, r), this.gl = null
}, r.registerPlugin = function(t, e) {

r.__plugins = r.__plugins  ||  {
}, r.__plugins[t] = e
}, r
}(nr);
r.Renderer = ir, r.defaultVertex = "attribute vec2 aVertexPosition;
\nattribute vec2 aTextureCoord;
\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{
    \n gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
    \n vTextureCoord = aTextureCoord;
    \n
}", r.defaultFilterVertex = "attribute vec2 aVertexPosition;
\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nuniform vec4 inputSize;\nuniform vec4 outputFrame;\n\nvec4 filterVertexPosition( void )\n{
    \n vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;
    \n\n return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);
    \n
}\n\nvec2 filterTextureCoord( void )\n{
\n return aVertexPosition * (outputFrame.zw * inputSize.zw);
\n
}\n\nvoid main(void)\n{
\n gl_Position = filterVertexPosition();
\n vTextureCoord = filterTextureCoord();
\n
}\n";
var or = function(t) {

    function r() {

        t.apply(this, arguments)
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.from = function(t, e) {

    return new r(new b(t, e))
}, r
}(x);
r.CubeTexture = or;
var ar = function() {

    this.texArray = null, this.blend = 0, this.type = o.DRAW_MODES.TRIANGLES, this.start = 0, this.size = 0, this.data = null
};
r.BatchDrawCall = ar;
// Class: sr
var sr = function() {

    this.elements = [], this.ids = [], this.count = 0
};
r.BatchTextureArray = sr, sr.prototype.clear = function() {

    for (var t = 0; t < this.count; t++) this.elements[t] = null;
    this.count = 0
};
// Class: ur
var ur = function(t) {

    this.rawBinaryData = new ArrayBuffer(t), this.uint32View = new Uint32Array(this.rawBinaryData), this.float32View = new Float32Array(this.rawBinaryData)
};
r.ViewableBuffer = ur;
var lr = {

    int8View: {

        configurable: !0
    },
uint8View: {

    configurable: !0
},
int16View: {

    configurable: !0
},
uint16View: {

    configurable: !0
},
int32View: {

    configurable: !0
}
};
lr.int8View.get = function() {

    return this._int8View  ||  (this._int8View = new Int8Array(this.rawBinaryData)), this._int8View
}, lr.uint8View.get = function() {

return this._uint8View  ||  (this._uint8View = new Uint8Array(this.rawBinaryData)), this._uint8View
}, lr.int16View.get = function() {

return this._int16View  ||  (this._int16View = new Int16Array(this.rawBinaryData)), this._int16View
}, lr.uint16View.get = function() {

return this._uint16View  ||  (this._uint16View = new Uint16Array(this.rawBinaryData)), this._uint16View
}, lr.int32View.get = function() {

return this._int32View  ||  (this._int32View = new Int32Array(this.rawBinaryData)), this._int32View
}, ur.prototype.view = function(t) {

return this[t + "View"]
}, ur.prototype.destroy = function() {

this.rawBinaryData = null, this._int8View = null, this._uint8View = null, this._int16View = null, this._uint16View = null, this._int32View = null, this.uint32View = null, this.float32View = null
}, ur.sizeOf = function(t) {

switch (t) {

    case "int8":
    case "uint8":
    return 1;
    case "int16":
    case "uint16":
    return 2;
    case "int32":
    case "uint32":
    case "float32":
    return 4;
    default:
    throw new Error(t + " isn't a valid view type")
}
}, Object.defineProperties(ur.prototype, lr);
var cr = function(t) {

    function r(r) {

        t.call(this, r), this.shaderGenerator = null, this.geometryClass = null, this.vertexSize = null, this.state = Rt.for2d(), this.size = 4 * a.settings.SPRITE_BATCH_SIZE, this._vertexCount = 0, this._indexCount = 0, this._bufferedElements = [], this._bufferedTextures = [], this._bufferSize = 0, this._shader = null, this._packedGeometries = [], this._packedGeometryPoolSize = 2, this._flushId = 0, this._aBuffers = {
        }, this._iBuffers = {
    }, this.MAX_TEXTURES = 1, this.renderer.on("prerender", this.onPrerender, this), r.runners.contextChange.add(this), this._dcIndex = 0, this._aIndex = 0, this._iIndex = 0, this._attributeBuffer = null, this._indexBuffer = null, this._tempBoundTextures = []
}
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r.prototype.contextChange = function() {

    var t = this.renderer.gl;
    a.settings.PREFER_ENV   == =  o.ENV.WEBGL_LEGACY ? this.MAX_TEXTURES = 1 : (this.MAX_TEXTURES = Math.min(t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS), a.settings.SPRITE_MAX_TEXTURES), this.MAX_TEXTURES = St(this.MAX_TEXTURES, t)), this._shader = this.shaderGenerator.generateShader(this.MAX_TEXTURES);
    for (var r = 0; r < this._packedGeometryPoolSize; r++) this._packedGeometries[r] = new this.geometryClass;
    this.initFlushBuffers()
}, r.prototype.initFlushBuffers = function() {

for (var t = r._drawCallPool, e = r._textureArrayPool, n = this.size / 4, i = Math.floor(n / this.MAX_TEXTURES) + 1; t.length < n;) t.push(new ar);
for (; e.length < i;) e.push(new sr);
for (var o = 0; o < this.MAX_TEXTURES; o++) this._tempBoundTextures[o] = null
}, r.prototype.onPrerender = function() {

this._flushId = 0
}, r.prototype.render = function(t) {

t._texture.valid  &&  (this._vertexCount + t.vertexData.length / 2 > this.size  &&  this.flush(), this._vertexCount  +=  t.vertexData.length / 2, this._indexCount  +=  t.indices.length, this._bufferedTextures[this._bufferSize] = t._texture.baseTexture, this._bufferedElements[this._bufferSize++] = t)
}, r.prototype.buildTexturesAndDrawCalls = function() {

var t = this._bufferedTextures,
e = this.MAX_TEXTURES,
n = r._textureArrayPool,
i = this.renderer.batch,
o = this._tempBoundTextures,
a = this.renderer.textureGC.count,
s = ++x._globalBatch,
u = 0,
l = n[0],
c = 0;
i.copyBoundTextures(o, e);
for (var h = 0; h < this._bufferSize; ++h) {

    var d = t[h];
    t[h] = null, d._batchEnabled  ! ==   s  &&  (l.count  >=  e  &&  (i.boundArray(l, o, s, e), this.buildDrawCalls(l, c, h), c = h, l = n[++u], ++s), d._batchEnabled = s, d.touched = a, l.elements[l.count++] = d)
}
l.count > 0  &&  (i.boundArray(l, o, s, e), this.buildDrawCalls(l, c, this._bufferSize), ++u, ++s);
for (var v = 0; v < o.length; v++) o[v] = null;
x._globalBatch = s
}, r.prototype.buildDrawCalls = function(t, e, n) {

var o = this,
a = o._bufferedElements,
s = o._attributeBuffer,
u = o._indexBuffer,
l = o.vertexSize,
c = r._drawCallPool,
h = this._dcIndex,
d = this._aIndex,
v = this._iIndex,
p = c[h];
p.start = this._iIndex, p.texArray = t;
for (var f = e; f < n; ++f) {

    var m = a[f],
    g = m._texture.baseTexture,
    x = i.premultiplyBlendMode[g.alphaMode ? 1 : 0][m.blendMode];
    a[f] = null, e < f  &&  p.blend  ! ==   x  &&  (p.size = v - p.start, e = f, (p = c[++h]).texArray = t, p.start = v), this.packInterleavedGeometry(m, s, u, d, v), d  +=  m.vertexData.length / 2 * l, v  +=  m.indices.length, p.blend = x
}
e < n  &&  (p.size = v - p.start, ++h), this._dcIndex = h, this._aIndex = d, this._iIndex = v
}, r.prototype.bindAndClearTexArray = function(t) {

for (var r = this.renderer.texture, e = 0; e < t.count; e++) r.bind(t.elements[e], t.ids[e]), t.elements[e] = null;
t.count = 0
}, r.prototype.updateGeometry = function() {

var t = this,
r = t._packedGeometries,
e = t._attributeBuffer,
n = t._indexBuffer;
a.settings.CAN_UPLOAD_SAME_BUFFER ? (r[this._flushId]._buffer.update(e.rawBinaryData), r[this._flushId]._indexBuffer.update(n), this.renderer.geometry.updateBuffers()) : (this._packedGeometryPoolSize  <=  this._flushId  &&  (this._packedGeometryPoolSize++, r[this._flushId] = new this.geometryClass), r[this._flushId]._buffer.update(e.rawBinaryData), r[this._flushId]._indexBuffer.update(n), this.renderer.geometry.bind(r[this._flushId]), this.renderer.geometry.updateBuffers(), this._flushId++)
}, r.prototype.drawBatches = function() {

for (var t = this._dcIndex, e = this.renderer, n = e.gl, i = e.state, o = r._drawCallPool, a = null, s = 0; s < t; s++) {

    var u = o[s],
    l = u.texArray,
    c = u.type,
    h = u.size,
    d = u.start,
    v = u.blend;
    a  ! ==   l  &&  (a = l, this.bindAndClearTexArray(l)), this.state.blendMode = v, i.set(this.state), n.drawElements(c, h, n.UNSIGNED_SHORT, 2 * d)
}
}, r.prototype.flush = function() {

0  ! ==   this._vertexCount  &&  (this._attributeBuffer = this.getAttributeBuffer(this._vertexCount), this._indexBuffer = this.getIndexBuffer(this._indexCount), this._aIndex = 0, this._iIndex = 0, this._dcIndex = 0, this.buildTexturesAndDrawCalls(), this.updateGeometry(), this.drawBatches(), this._bufferSize = 0, this._vertexCount = 0, this._indexCount = 0)
}, r.prototype.start = function() {

this.renderer.state.set(this.state), this.renderer.shader.bind(this._shader), a.settings.CAN_UPLOAD_SAME_BUFFER  &&  this.renderer.geometry.bind(this._packedGeometries[this._flushId])
}, r.prototype.stop = function() {

this.flush()
}, r.prototype.destroy = function() {

for (var r = 0; r < this._packedGeometryPoolSize; r++) this._packedGeometries[r]  &&  this._packedGeometries[r].destroy();
this.renderer.off("prerender", this.onPrerender, this), this._aBuffers = null, this._iBuffers = null, this._packedGeometries = null, this._attributeBuffer = null, this._indexBuffer = null, this._shader  &&  (this._shader.destroy(), this._shader = null), t.prototype.destroy.call(this)
}, r.prototype.getAttributeBuffer = function(t) {

var r = (0, i.nextPow2)(Math.ceil(t / 8)),
e = (0, i.log2)(r),
n = 8 * r;
this._aBuffers.length  <=  e  &&  (this._iBuffers.length = e + 1);
var o = this._aBuffers[n];
return o  ||  (this._aBuffers[n] = o = new ur(n * this.vertexSize * 4)), o
}, r.prototype.getIndexBuffer = function(t) {

var r = (0, i.nextPow2)(Math.ceil(t / 12)),
e = (0, i.log2)(r),
n = 12 * r;
this._iBuffers.length  <=  e  &&  (this._iBuffers.length = e + 1);
var o = this._iBuffers[e];
return o  ||  (this._iBuffers[e] = o = new Uint16Array(n)), o
}, r.prototype.packInterleavedGeometry = function(t, r, e, n, o) {

for (var a = r.uint32View, s = r.float32View, u = n / this.vertexSize, l = t.uvs, c = t.indices, h = t.vertexData, d = t._texture.baseTexture._batchLocation, v = Math.min(t.worldAlpha, 1), p = v < 1  &&  t._texture.baseTexture.alphaMode ? (0, i.premultiplyTint)(t._tintRGB, v) : t._tintRGB + (255 * v << 24), f = 0; f < h.length; f  +=  2) s[n++] = h[f], s[n++] = h[f + 1], s[n++] = l[f], s[n++] = l[f + 1], a[n++] = p, s[n++] = d;
for (var m = 0; m < c.length; m++) e[o++] = u + c[m]
}, r
}(Z);
r.AbstractBatchRenderer = cr, cr._drawCallPool = [], cr._textureArrayPool = [];
// Class: hr
var hr = function(t, r) {

    if (this.vertexSrc = t, this.fragTemplate = r, this.programCache = {
    }, this.defaultGroupCache = {
}, r.indexOf("%count%") < 0) throw new Error('Fragment template must contain "%count%".');
if (r.indexOf("%forloop%") < 0) throw new Error('Fragment template must contain "%forloop%".')
};
r.BatchShaderGenerator = hr, hr.prototype.generateShader = function(t) {

    if (!this.programCache[t]) {

        for (var r = new Int32Array(t), e = 0; e < t; e++) r[e] = e;
        this.defaultGroupCache[t] = J.from({

            uSamplers: r
        }, !0);
    var n = this.fragTemplate;
    n = (n = n.replace(/%count%/gi, "" + t)).replace(/%forloop%/gi, this.generateSampleSrc(t)), this.programCache[t] = new Dt(this.vertexSrc, n)
}
var i = {

    tint: new Float32Array([1, 1, 1, 1]),
    translationMatrix: new u.Matrix,
    default: this.defaultGroupCache[t]
};
return new Pt(this.programCache[t], i)
}, hr.prototype.generateSampleSrc = function(t) {

var r = "";
r  +=  "\n", r  +=  "\n";
for (var e = 0; e < t; e++) e > 0  &&  (r  +=  "\nelse "), e < t - 1  &&  (r  +=  "if(vTextureId < " + e + ".5)"), r  +=  "\n{
    ", r  +=  "\n\tcolor = texture2D(uSamplers[" + e + "], vTextureCoord);", r  +=  "\n
}";
return (r  +=  "\n") + "\n"
};
var dr = function(t) {

    function r(r) {

        void 0   == =  r  &&  (r = !1), t.call(this), this._buffer = new U(null, r, !1), this._indexBuffer = new U(null, r, !0), this.addAttribute("aVertexPosition", this._buffer, 2, !1, o.TYPES.FLOAT).addAttribute("aTextureCoord", this._buffer, 2, !1, o.TYPES.FLOAT).addAttribute("aColor", this._buffer, 4, !0, o.TYPES.UNSIGNED_BYTE).addAttribute("aTextureId", this._buffer, 1, !0, o.TYPES.FLOAT).addIndex(this._indexBuffer)
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r
}(W);
r.BatchGeometry = dr;
var vr = "precision highp float;\nattribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\nattribute vec4 aColor;\nattribute float aTextureId;\n\nuniform mat3 projectionMatrix;\nuniform mat3 translationMatrix;\nuniform vec4 tint;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\nvarying float vTextureId;\n\nvoid main(void){
    \n gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);
    \n\n vTextureCoord = aTextureCoord;
    \n vTextureId = aTextureId;
    \n vColor = aColor * tint;
    \n
}\n",
pr = "varying vec2 vTextureCoord;
\nvarying vec4 vColor;
\nvarying float vTextureId;
\nuniform sampler2D uSamplers[%count%];\n\nvoid main(void){
    \n vec4 color;
    \n %forloop%\n gl_FragColor = color * vColor;\n
}\n",
fr = function() {
};
r.BatchPluginFactory = fr;
var mr = {

    defaultVertexSrc: {

        configurable: !0
    },
defaultFragmentTemplate: {

    configurable: !0
}
};
fr.create = function(t) {

    var r = Object.assign({

        vertex: vr,
        fragment: pr,
        geometryClass: dr,
        vertexSize: 6
    }, t),
e = r.vertex,
n = r.fragment,
i = r.vertexSize,
o = r.geometryClass;
return function(t) {

    function r(r) {

        t.call(this, r), this.shaderGenerator = new hr(e, n), this.geometryClass = o, this.vertexSize = i
    }
return t  &&  (r.__proto__ = t), r.prototype = Object.create(t  &&  t.prototype), r.prototype.constructor = r, r
}(cr)
}, mr.defaultVertexSrc.get = function() {

return vr
}, mr.defaultFragmentTemplate.get = function() {

return pr
}, Object.defineProperties(fr, mr);
var gr = fr.create();
r.BatchRenderer = gr
}
