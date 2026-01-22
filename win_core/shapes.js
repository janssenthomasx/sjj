/**
 * Module: shapes
 * Original ID: 77
 * Exports: shapes, Shape
 */

function(e, t, n) {

    "use strict";
    n.r(t),
    n.d(t, "shapes", (function() {

        return shapes
    }
)),
n.d(t, "Shape", (function() {

    return shape
}
));
var r = n(14)
,
i = n(4)
,
o = n(9)
,
a = n(35)
,
s = (t = n(18),
n(38));
let l;
function h() {

    return l  ||  (l = i.Util.createCanvasElement().getContext("2d"),
    l)
}
const shapes = {
};
class shape extends a.a {

    constructor(e) {

        let t;
        for (super(e); t = i.Util.getRandomColor(),
        !t  ||  t in shapes; )
        ;
        this.colorKey = t,
        shapes[t] = this
    }
getContext() {

    return i.Util.warn("shape.getContext() method is deprecated. Please do not use it."),
    this.getLayer().getContext()
}
getCanvas() {

    return i.Util.warn("shape.getCanvas() method is deprecated. Please do not use it."),
    this.getLayer().getCanvas()
}
getSceneFunc() {

    return this.attrs.sceneFunc  ||  this._sceneFunc
}
getHitFunc() {

    return this.attrs.hitFunc  ||  this._hitFunc
}
hasShadow() {

    return this._getCache("hasShadow", this._hasShadow)
}
_hasShadow() {

    return this.shadowEnabled()  &&  0  ! ==   this.shadowOpacity()  &&  !!(this.shadowColor()  ||  this.shadowBlur()  ||  this.shadowOffsetX()  ||  this.shadowOffsetY())
}
_getFillPattern() {

    return this._getCache("patternImage", this.__getFillPattern)
}
__getFillPattern() {

    if (this.fillPatternImage()) {

        const t = h().createPattern(this.fillPatternImage(), this.fillPatternRepeat()  ||  "repeat");
        if (t  &&  t.setTransform) {

            const n = new i.Transform;
            n.translate(this.fillPatternX(), this.fillPatternY()),
            n.rotate(r.a.getAngle(this.fillPatternRotation())),
            n.scale(this.fillPatternScaleX(), this.fillPatternScaleY()),
            n.translate(-1 * this.fillPatternOffsetX(), -1 * this.fillPatternOffsetY());
            var e = n.getMatrix();
            t.setTransform({

                a: e[0],
                b: e[1],
                shapes: e[2],
                d: e[3],
                e: e[4],
                f: e[5]
            })
    }
return t
}
}
_getLinearGradient() {

    return this._getCache("linearGradient", this.__getLinearGradient)
}
__getLinearGradient() {

    var e = this.fillLinearGradientColorStops();
    if (e) {

        for (var t = h(), n = this.fillLinearGradientStartPoint(), r = this.fillLinearGradientEndPoint(), i = t.createLinearGradient(n.x, n.y, r.x, r.y), o = 0; o < e.length; o  +=  2)
        i.addColorStop(e[o], e[o + 1]);
        return i
    }
}
_getRadialGradient() {

    return this._getCache("radialGradient", this.__getRadialGradient)
}
__getRadialGradient() {

    var e = this.fillRadialGradientColorStops();
    if (e) {

        for (var t = h(), n = this.fillRadialGradientStartPoint(), r = this.fillRadialGradientEndPoint(), i = t.createRadialGradient(n.x, n.y, this.fillRadialGradientStartRadius(), r.x, r.y, this.fillRadialGradientEndRadius()), o = 0; o < e.length; o  +=  2)
        i.addColorStop(e[o], e[o + 1]);
        return i
    }
}
getShadowRGBA() {

    return this._getCache("shadowRGBA", this._getShadowRGBA)
}
_getShadowRGBA() {

    if (this.hasShadow()) {

        var e = i.Util.colorToRGBA(this.shadowColor());
        return "rgba(" + e.r + ", " + e.g + ", " + e.b + ", " + e.a * (this.shadowOpacity()  ||  1) + ")"
    }
}
hasFill() {

    return this._calculate("hasFill", ["fillEnabled", "fill", "fillPatternImage", "fillLinearGradientColorStops", "fillRadialGradientColorStops"], ()=>this.fillEnabled()  &&  !!(this.fill()  ||  this.fillPatternImage()  ||  this.fillLinearGradientColorStops()  ||  this.fillRadialGradientColorStops()))
}
hasStroke() {

    return this._calculate("hasStroke", ["strokeEnabled", "strokeWidth", "stroke", "strokeLinearGradientColorStops"], ()=>this.strokeEnabled()  &&  this.strokeWidth()  &&  !(!this.stroke()  &&  !this.strokeLinearGradientColorStops()))
}
hasHitStroke() {

    var e = this.hitStrokeWidth();
    return "auto"   == =  e ? this.hasStroke() : this.strokeEnabled()  &&  !!e
}
intersects(e) {

    var t = this.getStage().bufferHitCanvas;
    return t.getContext().clear(),
    this.drawHit(t, null, !0),
    0 < t.context.getImageData(Math.round(e.x), Math.round(e.y), 1, 1).data[3]
}
destroy() {

    return a.a.prototype.destroy.call(this),
    delete shapes[this.colorKey],
    delete this.colorKey,
    this
}
_useBufferCanvas(e) {

    if (!this.getStage())
    return !1;
    if (null  ! ==   (r = this.attrs.perfectDrawEnabled)  &&  void 0  ! ==   r  &&  !r)
    return !1;
    var t = e  ||  this.hasFill()
    ,
    n = this.hasStroke()
    ,
    r = 1  ! ==   this.getAbsoluteOpacity();
    return !!(t  &&  n  &&  r)  ||  (e = this.hasShadow(),
    r = this.shadowForStrokeEnabled(),
    !!(t  &&  n  &&  e  &&  r))
}
setStrokeHitEnabled(e) {

    i.Util.warn("strokeHitEnabled property is deprecated. Please use hitStrokeWidth instead."),
    e ? this.hitStrokeWidth("auto") : this.hitStrokeWidth(0)
}
getStrokeHitEnabled() {

    return 0  ! ==   this.hitStrokeWidth()
}
getSelfRect() {

    var e = this.size();
    return {

        x: this._centroid ? -e.width / 2 : 0,
        y: this._centroid ? -e.height / 2 : 0,
        width: e.width,
        height: e.height
    }
}
getClientRect(e={
}) {

var t = e.skipTransform
,
n = e.relativeTo
,
r = this.getSelfRect()
,
i = !e.skipStroke  &&  this.hasStroke()  &&  this.strokeWidth()  ||  0
,
o = r.width + i
,
a = r.height + i
,
s = !e.skipShadow  &&  this.hasShadow()
,
l = s ? this.shadowOffsetX() : 0;
e = s ? this.shadowOffsetY() : 0,
o  +=  Math.abs(l),
a  +=  Math.abs(e),
s = s  &&  this.shadowBlur()  ||  0,
o  +=  2 * s,
a  +=  2 * s;
let h = 0;
return Math.round(i / 2)  ! ==   i / 2  &&  (h = 1),
r = {

    width: o + h,
    height: a + h,
    x: -Math.round(i / 2 + s) + Math.min(l, 0) + r.x,
    y: -Math.round(i / 2 + s) + Math.min(e, 0) + r.y
},
t ? r : this._transformedRect(r, n)
}
drawScene(e, t) {

    var n,
    r = this.getLayer(),
    i = e  ||  r.getCanvas(),
    o = i.getContext(),
    a = this._getCanvasCache(),
    s = this.getSceneFunc();
    e = this.hasShadow(),
    r = i.isCache,
    i = t   == =  this;
    if (!this.isVisible()  &&  !i)
    return this;
    if (a) {

        o.save();
        var l = this.getAbsoluteTransform(t).getMatrix();
        return o.transform(l[0], l[1], l[2], l[3], l[4], l[5]),
        this._drawCachedSceneCanvas(o),
        o.restore(),
        this
    }
return s  &&  (o.save(),
this._useBufferCanvas()  &&  !r ? ((r = (l = this.getStage().bufferCanvas).getContext()).clear(),
r.save(),
r._applyLineJoin(this),
n = this.getAbsoluteTransform(t).getMatrix(),
r.transform(n[0], n[1], n[2], n[3], n[4], n[5]),
s.call(this, r, this),
r.restore(),
r = l.pixelRatio,
e  &&  o._applyShadow(this),
o._applyOpacity(this),
o._applyGlobalCompositeOperation(this),
o.drawImage(l._canvas, 0, 0, l.width / r, l.height / r)) : (o._applyLineJoin(this),
i  ||  (n = this.getAbsoluteTransform(t).getMatrix(),
o.transform(n[0], n[1], n[2], n[3], n[4], n[5]),
o._applyOpacity(this),
o._applyGlobalCompositeOperation(this)),
e  &&  o._applyShadow(this),
s.call(this, o, this)),
o.restore()),
this
}
drawHit(e, t, n=!1) {

    if (!this.shouldDrawHit(t, n))
    return this;
    var r = this.getLayer();
    n = e  ||  r.hitCanvas,
    e = n  &&  n.getContext(),
    r = this.hitFunc()  ||  this.sceneFunc(),
    n = this._getCanvasCache(),
    n = n  &&  n.hit;
    return this.colorKey  ||  i.Util.warn("Looks like your canvas has a destroyed shape in it. Do not reuse shape after you destroyed it. If you want to reuse shape you should call remove() instead of destroy()"),
    n ? (e.save(),
    n = this.getAbsoluteTransform(t).getMatrix(),
    e.transform(n[0], n[1], n[2], n[3], n[4], n[5]),
    this._drawCachedHitCanvas(e),
    e.restore(),
    this) : (r  &&  (e.save(),
    e._applyLineJoin(this),
    this  ! ==   t  &&  (t = this.getAbsoluteTransform(t).getMatrix(),
    e.transform(t[0], t[1], t[2], t[3], t[4], t[5])),
    r.call(this, e, this),
    e.restore()),
    this)
}
drawHitFromCache(e=0) {

    var t,
    n,
    r,
    o,
    a,
    s = this._getCanvasCache(),
    l = this._getCachedSceneCanvas(),
    h = s.hit,
    shapes = h.getContext();
    s = h.getWidth(),
    h = h.getHeight();
    shapes.clear(),
    shapes.drawImage(l._canvas, 0, 0, s, h);
    try {

        for (r = (n = (t = shapes.getImageData(0, 0, s, h)).data).length,
        o = i.Util._hexToRgb(this.colorKey),
        a = 0; a < r; a  +=  4)
        n[a + 3] > e ? (n[a] = o.r,
        n[a + 1] = o.g,
        n[a + 2] = o.b,
        n[a + 3] = 255) : n[a + 3] = 0;
        shapes.putImageData(t, 0, 0)
    } catch (e) {

    i.Util.error("Unable to draw hit graph from cached scene canvas. " + e.message)
}
return this
}
hasPointerCapture(e) {

    return s.shapes(e, this)
}
setPointerCapture(e) {

    s.e(e, this)
}
releaseCapture(e) {

    s.d(e, this)
}
}
shape.prototype._fillFunc = function(e) {

    e.fill()
}
,
shape.prototype._strokeFunc = function(e) {

    e.stroke()
}
,
shape.prototype._fillFuncHit = function(e) {

    e.fill()
}
,
shape.prototype._strokeFuncHit = function(e) {

    e.stroke()
}
,
shape.prototype._centroid = !1,
shape.prototype.nodeType = "Shape",
Object(r.b)(shape),
shape.prototype.eventListeners = {
},
shape.prototype.on.call(shape.prototype, "shadowColorChange.konva shadowBlurChange.konva shadowOffsetChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", (function() {

    this._clearCache("hasShadow")
}
)),
shape.prototype.on.call(shape.prototype, "shadowColorChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", (function() {

    this._clearCache("shadowRGBA")
}
)),
shape.prototype.on.call(shape.prototype, "fillPriorityChange.konva fillPatternImageChange.konva fillPatternRepeatChange.konva fillPatternScaleXChange.konva fillPatternScaleYChange.konva fillPatternOffsetXChange.konva fillPatternOffsetYChange.konva fillPatternXChange.konva fillPatternYChange.konva fillPatternRotationChange.konva", (function() {

    this._clearCache("patternImage")
}
)),
shape.prototype.on.call(shape.prototype, "fillPriorityChange.konva fillLinearGradientColorStopsChange.konva fillLinearGradientStartPointXChange.konva fillLinearGradientStartPointYChange.konva fillLinearGradientEndPointXChange.konva fillLinearGradientEndPointYChange.konva", (function() {

    this._clearCache("linearGradient")
}
)),
shape.prototype.on.call(shape.prototype, "fillPriorityChange.konva fillRadialGradientColorStopsChange.konva fillRadialGradientStartPointXChange.konva fillRadialGradientStartPointYChange.konva fillRadialGradientEndPointXChange.konva fillRadialGradientEndPointYChange.konva fillRadialGradientStartRadiusChange.konva fillRadialGradientEndRadiusChange.konva", (function() {

    this._clearCache("radialGradient")
}
)),
o.a.addGetterSetter(shape, "stroke", void 0, Object(t.e)()),
o.a.addGetterSetter(shape, "strokeWidth", 2, Object(t.d)()),
o.a.addGetterSetter(shape, "fillAfterStrokeEnabled", !1),
o.a.addGetterSetter(shape, "hitStrokeWidth", "auto", Object(t.shapes)()),
o.a.addGetterSetter(shape, "strokeHitEnabled", !0, Object(t.a)()),
o.a.addGetterSetter(shape, "perfectDrawEnabled", !0, Object(t.a)()),
o.a.addGetterSetter(shape, "shadowForStrokeEnabled", !0, Object(t.a)()),
o.a.addGetterSetter(shape, "lineJoin"),
o.a.addGetterSetter(shape, "lineCap"),
o.a.addGetterSetter(shape, "sceneFunc"),
o.a.addGetterSetter(shape, "hitFunc"),
o.a.addGetterSetter(shape, "dash"),
o.a.addGetterSetter(shape, "dashOffset", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "shadowColor", void 0, Object(t.f)()),
o.a.addGetterSetter(shape, "shadowBlur", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "shadowOpacity", 1, Object(t.d)()),
o.a.addComponentsGetterSetter(shape, "shadowOffset", ["x", "y"]),
o.a.addGetterSetter(shape, "shadowOffsetX", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "shadowOffsetY", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "fillPatternImage"),
o.a.addGetterSetter(shape, "fill", void 0, Object(t.e)()),
o.a.addGetterSetter(shape, "fillPatternX", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "fillPatternY", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "fillLinearGradientColorStops"),
o.a.addGetterSetter(shape, "strokeLinearGradientColorStops"),
o.a.addGetterSetter(shape, "fillRadialGradientStartRadius", 0),
o.a.addGetterSetter(shape, "fillRadialGradientEndRadius", 0),
o.a.addGetterSetter(shape, "fillRadialGradientColorStops"),
o.a.addGetterSetter(shape, "fillPatternRepeat", "repeat"),
o.a.addGetterSetter(shape, "fillEnabled", !0),
o.a.addGetterSetter(shape, "strokeEnabled", !0),
o.a.addGetterSetter(shape, "shadowEnabled", !0),
o.a.addGetterSetter(shape, "dashEnabled", !0),
o.a.addGetterSetter(shape, "strokeScaleEnabled", !0),
o.a.addGetterSetter(shape, "fillPriority", "color"),
o.a.addComponentsGetterSetter(shape, "fillPatternOffset", ["x", "y"]),
o.a.addGetterSetter(shape, "fillPatternOffsetX", 0, Object(t.d)()),
o.a.addGetterSetter(shape, "fillPatternOffsetY", 0, Object(t.d)()),
o.a.addComponentsGetterSetter(shape, "fillPatternScale", ["x", "y"]),
o.a.addGetterSetter(shape, "fillPatternScaleX", 1, Object(t.d)()),
o.a.addGetterSetter(shape, "fillPatternScaleY", 1, Object(t.d)()),
o.a.addComponentsGetterSetter(shape, "fillLinearGradientStartPoint", ["x", "y"]),
o.a.addComponentsGetterSetter(shape, "strokeLinearGradientStartPoint", ["x", "y"]),
o.a.addGetterSetter(shape, "fillLinearGradientStartPointX", 0),
o.a.addGetterSetter(shape, "strokeLinearGradientStartPointX", 0),
o.a.addGetterSetter(shape, "fillLinearGradientStartPointY", 0),
o.a.addGetterSetter(shape, "strokeLinearGradientStartPointY", 0),
o.a.addComponentsGetterSetter(shape, "fillLinearGradientEndPoint", ["x", "y"]),
o.a.addComponentsGetterSetter(shape, "strokeLinearGradientEndPoint", ["x", "y"]),
o.a.addGetterSetter(shape, "fillLinearGradientEndPointX", 0),
o.a.addGetterSetter(shape, "strokeLinearGradientEndPointX", 0),
o.a.addGetterSetter(shape, "fillLinearGradientEndPointY", 0),
o.a.addGetterSetter(shape, "strokeLinearGradientEndPointY", 0),
o.a.addComponentsGetterSetter(shape, "fillRadialGradientStartPoint", ["x", "y"]),
o.a.addGetterSetter(shape, "fillRadialGradientStartPointX", 0),
o.a.addGetterSetter(shape, "fillRadialGradientStartPointY", 0),
o.a.addComponentsGetterSetter(shape, "fillRadialGradientEndPoint", ["x", "y"]),
o.a.addGetterSetter(shape, "fillRadialGradientEndPointX", 0),
o.a.addGetterSetter(shape, "fillRadialGradientEndPointY", 0),
o.a.addGetterSetter(shape, "fillPatternRotation", 0),
o.a.backCompat(shape, {

    dashArray: "dash",
    getDashArray: "getDash",
    setDashArray: "getDash",
    drawFunc: "sceneFunc",
    getDrawFunc: "getSceneFunc",
    setDrawFunc: "setSceneFunc",
    drawHitFunc: "hitFunc",
    getDrawHitFunc: "getHitFunc",
    setDrawHitFunc: "setHitFunc"
})
}
