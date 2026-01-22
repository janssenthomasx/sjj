/**
 * Module: module_16
 * Original ID: 16
 */

(t, r, e) => {

    "use strict";
    var n = e(2549),
    i = e(2699),
    o = e(1921),
    a = e(2645),
    s = e(4777),
    u = e(3722),
    l = new a.Matrix;
    o.DisplayObject.prototype._cacheAsBitmap = !1,
    o.DisplayObject.prototype._cacheData = !1;
    var c = function() {

        this.textureCacheId = null,
        this.originalRender = null,
        this.originalRenderCanvas = null,
        this.originalCalculateBounds = null,
        this.originalGetLocalBounds = null,
        this.originalUpdateTransform = null,
        this.originalHitTest = null,
        this.originalDestroy = null,
        this.originalMask = null,
        this.originalFilterArea = null,
        this.sprite = null
    };
Object.defineProperties(o.DisplayObject.prototype, {

    cacheAsBitmap: {

        get: function() {

            return this._cacheAsBitmap
        },
    set: function(t) {

        var r;
        this._cacheAsBitmap  ! ==   t  &&  (this._cacheAsBitmap = t, t ? (this._cacheData  ||  (this._cacheData = new c), (r = this._cacheData).originalRender = this.render, r.originalRenderCanvas = this.renderCanvas, r.originalUpdateTransform = this.updateTransform, r.originalCalculateBounds = this.calculateBounds, r.originalGetLocalBounds = this.getLocalBounds, r.originalDestroy = this.destroy, r.originalContainsPoint = this.containsPoint, r.originalMask = this._mask, r.originalFilterArea = this.filterArea, this.render = this._renderCached, this.renderCanvas = this._renderCachedCanvas, this.destroy = this._cacheAsBitmapDestroy) : ((r = this._cacheData).sprite  &&  this._destroyCachedDisplayObject(), this.render = r.originalRender, this.renderCanvas = r.originalRenderCanvas, this.calculateBounds = r.originalCalculateBounds, this.getLocalBounds = r.originalGetLocalBounds, this.destroy = r.originalDestroy, this.updateTransform = r.originalUpdateTransform, this.containsPoint = r.originalContainsPoint, this._mask = r.originalMask, this.filterArea = r.originalFilterArea))
    }
}
}),
o.DisplayObject.prototype._renderCached = function(t) {

    !this.visible  ||  this.worldAlpha  <=  0  ||  !this.renderable  ||  (this._initCachedDisplayObject(t), this._cacheData.sprite.transform._worldID = this.transform._worldID, this._cacheData.sprite.worldAlpha = this.worldAlpha, this._cacheData.sprite._render(t))
},
o.DisplayObject.prototype._initCachedDisplayObject = function(t) {

    if (!this._cacheData  ||  !this._cacheData.sprite) {

        var r = this.alpha;
        this.alpha = 1,
        t.batch.flush();
        var e = this.getLocalBounds().clone();
        if (this.filters) {

            var o = this.filters[0].padding;
            e.pad(o)
        }
    e.ceil(u.settings.RESOLUTION);
    var a = t.renderTexture.current,
    c = t.renderTexture.sourceFrame.clone(),
    h = t.projection.transform,
    d = n.RenderTexture.create(e.width, e.height),
    v = "cacheAsBitmap_" + (0, s.uid)();
    this._cacheData.textureCacheId = v,
    n.BaseTexture.addToCache(d.baseTexture, v),
    n.Texture.addToCache(d, v);
    var p = l;
    p.tx = -e.x,
    p.ty = -e.y,
    this.transform.worldTransform.identity(),
    this.render = this._cacheData.originalRender,
    t.render(this, d, !0, p, !0),
    t.projection.transform = h,
    t.renderTexture.bind(a, c),
    this.render = this._renderCached,
    this.updateTransform = this.displayObjectUpdateTransform,
    this.calculateBounds = this._calculateCachedBounds,
    this.getLocalBounds = this._getCachedLocalBounds,
    this._mask = null,
    this.filterArea = null;
    var f = new i.Sprite(d);
    f.transform.worldTransform = this.transform.worldTransform,
    f.anchor.x = -e.x / e.width,
    f.anchor.y = -e.y / e.height,
    f.alpha = r,
    f._bounds = this._bounds,
    this._cacheData.sprite = f,
    this.transform._parentID = -1,
    this.parent ? this.updateTransform() : (this.parent = t._tempDisplayObjectParent, this.updateTransform(), this.parent = null),
    this.containsPoint = f.containsPoint.bind(f)
}
},
o.DisplayObject.prototype._renderCachedCanvas = function(t) {

    !this.visible  ||  this.worldAlpha  <=  0  ||  !this.renderable  ||  (this._initCachedDisplayObjectCanvas(t), this._cacheData.sprite.worldAlpha = this.worldAlpha, this._cacheData.sprite._renderCanvas(t))
},
o.DisplayObject.prototype._initCachedDisplayObjectCanvas = function(t) {

    if (!this._cacheData  ||  !this._cacheData.sprite) {

        var r = this.getLocalBounds(),
        e = this.alpha;
        this.alpha = 1;
        var o = t.context,
        a = t._projTransform;
        r.ceil(u.settings.RESOLUTION);
        var c = n.RenderTexture.create(r.width, r.height),
        h = "cacheAsBitmap_" + (0, s.uid)();
        this._cacheData.textureCacheId = h,
        n.BaseTexture.addToCache(c.baseTexture, h),
        n.Texture.addToCache(c, h);
        var d = l;
        this.transform.localTransform.copyTo(d),
        d.invert(),
        d.tx  -=  r.x,
        d.ty  -=  r.y,
        this.renderCanvas = this._cacheData.originalRenderCanvas,
        t.render(this, c, !0, d, !1),
        t.context = o,
        t._projTransform = a,
        this.renderCanvas = this._renderCachedCanvas,
        this.updateTransform = this.displayObjectUpdateTransform,
        this.calculateBounds = this._calculateCachedBounds,
        this.getLocalBounds = this._getCachedLocalBounds,
        this._mask = null,
        this.filterArea = null;
        var v = new i.Sprite(c);
        v.transform.worldTransform = this.transform.worldTransform,
        v.anchor.x = -r.x / r.width,
        v.anchor.y = -r.y / r.height,
        v.alpha = e,
        v._bounds = this._bounds,
        this._cacheData.sprite = v,
        this.transform._parentID = -1,
        this.parent ? this.updateTransform() : (this.parent = t._tempDisplayObjectParent, this.updateTransform(), this.parent = null),
        this.containsPoint = v.containsPoint.bind(v)
    }
},
o.DisplayObject.prototype._calculateCachedBounds = function() {

    this._bounds.clear(),
    this._cacheData.sprite.transform._worldID = this.transform._worldID,
    this._cacheData.sprite._calculateBounds(),
    this._lastBoundsID = this._boundsID
},
o.DisplayObject.prototype._getCachedLocalBounds = function() {

    return this._cacheData.sprite.getLocalBounds()
},
o.DisplayObject.prototype._destroyCachedDisplayObject = function() {

    this._cacheData.sprite._texture.destroy(!0),
    this._cacheData.sprite = null,
    n.BaseTexture.removeFromCache(this._cacheData.textureCacheId),
    n.Texture.removeFromCache(this._cacheData.textureCacheId),
    this._cacheData.textureCacheId = null
},
o.DisplayObject.prototype._cacheAsBitmapDestroy = function(t) {

    this.cacheAsBitmap = !1,
    this.destroy(t)
}
}
