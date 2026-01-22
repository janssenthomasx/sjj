/**
 * Module: module_602
 * Original ID: 602
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.SpritesheetLoader = r.Spritesheet = void 0;
var n = e(2645),
i = e(2549),
o = e(4777),
a = e(9511),
s = function(t, r, e) {

    void 0   == =  e  &&  (e = null),
    this._texture = t instanceof i.Texture ? t : null,
    this.baseTexture = t instanceof i.BaseTexture ? t : this._texture.baseTexture,
    this.textures = {
    },
this.animations = {
},
this.data = r,
this.resolution = this._updateResolution(e  ||  (this.baseTexture.resource ? this.baseTexture.resource.url : null)),
this._frames = this.data.frames,
this._frameKeys = Object.keys(this._frames),
this._batchIndex = 0,
this._callback = null
};
r.Spritesheet = s;
var u = {

    BATCH_SIZE: {

        configurable: !0
    }
};
u.BATCH_SIZE.get = function() {

    return 1e3
},
s.prototype._updateResolution = function(t) {

    var r = this.data.meta.scale,
    e = (0, o.getResolutionOfUrl)(t, null);
    return null   == =  e  &&  (e = void 0  ! ==   r ? parseFloat(r) : 1),
    1  ! ==   e  &&  this.baseTexture.setResolution(e),
    e
},
s.prototype.parse = function(t) {

    this._batchIndex = 0,
    this._callback = t,
    this._frameKeys.length  <=  s.BATCH_SIZE ? (this._processFrames(0), this._processAnimations(), this._parseComplete()) : this._nextBatch()
},
s.prototype._processFrames = function(t) {

    for (var r = t, e = s.BATCH_SIZE; r - t < e  &&  r < this._frameKeys.length;) {

        var o = this._frameKeys[r],
        a = this._frames[o],
        u = a.frame;
        if (u) {

            var l,
            c = null,
            h = !1  ! ==   a.trimmed  &&  a.sourceSize ? a.sourceSize : a.frame,
            d = new n.Rectangle(0, 0, Math.floor(h.w) / this.resolution, Math.floor(h.h) / this.resolution);
            l = a.rotated ? new n.Rectangle(Math.floor(u.x) / this.resolution, Math.floor(u.y) / this.resolution, Math.floor(u.h) / this.resolution, Math.floor(u.w) / this.resolution) : new n.Rectangle(Math.floor(u.x) / this.resolution, Math.floor(u.y) / this.resolution, Math.floor(u.w) / this.resolution, Math.floor(u.h) / this.resolution),
            !1  ! ==   a.trimmed  &&  a.spriteSourceSize  &&  (c = new n.Rectangle(Math.floor(a.spriteSourceSize.x) / this.resolution, Math.floor(a.spriteSourceSize.y) / this.resolution, Math.floor(u.w) / this.resolution, Math.floor(u.h) / this.resolution)),
            this.textures[o] = new i.Texture(this.baseTexture, l, d, c, a.rotated ? 2 : 0, a.anchor),
            i.Texture.addToCache(this.textures[o], o)
        }
    r++
}
},
s.prototype._processAnimations = function() {

    var t = this.data.animations  ||  {
    };
for (var r in t) {

    this.animations[r] = [];
    for (var e = 0; e < t[r].length; e++) {

        var n = t[r][e];
        this.animations[r].push(this.textures[n])
    }
}
},
s.prototype._parseComplete = function() {

    var t = this._callback;
    this._callback = null,
    this._batchIndex = 0,
    t.call(this, this.textures)
},
s.prototype._nextBatch = function() {

    var t = this;
    this._processFrames(this._batchIndex * s.BATCH_SIZE),
    this._batchIndex++,
    setTimeout((function() {

        t._batchIndex * s.BATCH_SIZE < t._frameKeys.length ? t._nextBatch() : (t._processAnimations(), t._parseComplete())
    }), 0)
},
s.prototype.destroy = function(t) {

    for (var r in void 0   == =  t  &&  (t = !1), this.textures) this.textures[r].destroy();
    this._frames = null,
    this._frameKeys = null,
    this.data = null,
    this.textures = null,
    t  &&  (this._texture  &&  this._texture.destroy(), this.baseTexture.destroy()),
    this._texture = null,
    this.baseTexture = null
},
Object.defineProperties(s, u);
var l = function() {
};
r.SpritesheetLoader = l,
l.use = function(t, r) {

    var e = t.name + "_image";
    if (t.data  &&  t.type   == =  a.LoaderResource.TYPE.JSON  &&  t.data.frames  &&  !this.resources[e]) {

        var n = {

            crossOrigin: t.crossOrigin,
            metadata: t.metadata.imageMetadata,
            parentResource: t
        },
    i = l.getResourcePath(t, this.baseUrl);
    this.add(e, i, n, (function(e) {

        if (e.error) r(e.error);
        else {

            var n = new s(e.texture, t.data, t.url);
            n.parse((function() {

                t.spritesheet = n, t.textures = n.textures, r()
            }))
    }
}))
} else r()
},
l.getResourcePath = function(t, r) {

    return t.isDataUrl ? t.data.meta.image : o.url.resolve(t.url.replace(r, ""), t.data.meta.image)
}
}
