/**
 * Module: b
 * Original ID: 37
 * Exports: b, a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "b", (function() {

        return b
    }
)),
n.d(t, "a", (function() {

    return a
}
));
var r = n(4)
,
i = n(14)
,
o = ["arc",
    "arcTo",
    "beginPath",
    "bezierCurveTo",
    "clearRect",
    "clip",
    "closePath",
    "createLinearGradient",
    "createPattern",
    "createRadialGradient",
    "drawImage",
    "ellipse",
    "fill",
    "fillText",
    "getImageData",
    "createImageData",
    "lineTo",
    "moveTo",
    "putImageData",
    "quadraticCurveTo",
    "rect",
    "restore",
    "rotate",
    "save",
    "scale",
    "setLineDash",
    "setTransform",
    "stroke",
    "strokeText",
    "transform",
    "translate"];
class a {

    constructor(e) {

        this.canvas = e,
        this._context = e._canvas.getContext("2d"),
        i.a.enableTrace  &&  (this.traceArr = [],
        this._enableTrace())
    }
fillShape(e) {

    e.fillEnabled()  &&  this._fill(e)
}
_fill(e) {
}
strokeShape(e) {

    e.hasStroke()  &&  this._stroke(e)
}
_stroke(e) {
}
fillStrokeShape(e) {

    e.attrs.fillAfterStrokeEnabled ? (this.strokeShape(e),
    this.fillShape(e)) : (this.fillShape(e),
    this.strokeShape(e))
}
getTrace(e, t) {

    for (var n, i, o, a = this.traceArr, s = a.length, l = "", h = 0; h < s; h++)
    (i = (n = a[h]).method) ? (o = n.args,
    l  +=  i,
    e ? l  +=  "()" : r.Util._isArray(o[0]) ? l  +=  "([" + o.join(", ") + "])" : l  +=  "(" + (o = t ? o.map(e=>"number"  ==  typeof e ? Math.floor(e) : e) : o).join(", ") + ")") : (l  +=  n.property,
    e  ||  (l  +=  "=" + n.val)),
    l  +=  ";
    ";
    return l
}
clearTrace() {

    this.traceArr = []
}
_trace(e) {

    var t = this.traceArr;
    t.push(e),
    100  <=  t.length  &&  t.shift()
}
reset() {

    var e = this.getCanvas().getPixelRatio();
    this.setTransform(+e, 0, 0, +e, 0, 0)
}
getCanvas() {

    return this.canvas
}
clear(e) {

    var t = this.getCanvas();
    e ? this.clearRect(e.x  ||  0, e.y  ||  0, e.width  ||  0, e.height  ||  0) : this.clearRect(0, 0, t.getWidth() / t.pixelRatio, t.getHeight() / t.pixelRatio)
}
_applyLineCap(e) {

    e = e.getLineCap(),
    e  &&  this.setAttr("lineCap", e)
}
_applyOpacity(e) {

    e = e.getAbsoluteOpacity(),
    1  ! ==   e  &&  this.setAttr("globalAlpha", e)
}
_applyLineJoin(e) {

    e = e.attrs.lineJoin,
    e  &&  this.setAttr("lineJoin", e)
}
setAttr(e, t) {

    this._context[e] = t
}
arc(e, t, n, r, i, o) {

    this._context.arc(e, t, n, r, i, o)
}
arcTo(e, t, n, r, i) {

    this._context.arcTo(e, t, n, r, i)
}
beginPath() {

    this._context.beginPath()
}
bezierCurveTo(e, t, n, r, i, o) {

    this._context.bezierCurveTo(e, t, n, r, i, o)
}
clearRect(e, t, n, r) {

    this._context.clearRect(e, t, n, r)
}
clip() {

    this._context.clip()
}
closePath() {

    this._context.closePath()
}
createImageData(e, t) {

    var n = arguments;
    return 2   == =  n.length ? this._context.createImageData(e, t) : 1   == =  n.length ? this._context.createImageData(e) : void 0
}
createLinearGradient(e, t, n, r) {

    return this._context.createLinearGradient(e, t, n, r)
}
createPattern(e, t) {

    return this._context.createPattern(e, t)
}
createRadialGradient(e, t, n, r, i, o) {

    return this._context.createRadialGradient(e, t, n, r, i, o)
}
drawImage(e, t, n, r, i, o, a, s, l) {

    var h = arguments
    ,
    c = this._context;
    3   == =  h.length ? c.drawImage(e, t, n) : 5   == =  h.length ? c.drawImage(e, t, n, r, i) : 9   == =  h.length  &&  c.drawImage(e, t, n, r, i, o, a, s, l)
}
ellipse(e, t, n, r, i, o, a, s) {

    this._context.ellipse(e, t, n, r, i, o, a, s)
}
isPointInPath(e, t) {

    return this._context.isPointInPath(e, t)
}
fill(e) {

    e ? this._context.fill(e) : this._context.fill()
}
fillRect(e, t, n, r) {

    this._context.fillRect(e, t, n, r)
}
strokeRect(e, t, n, r) {

    this._context.strokeRect(e, t, n, r)
}
fillText(e, t, n, r) {

    r ? this._context.fillText(e, t, n, r) : this._context.fillText(e, t, n)
}
measureText(e) {

    return this._context.measureText(e)
}
getImageData(e, t, n, r) {

    return this._context.getImageData(e, t, n, r)
}
lineTo(e, t) {

    this._context.lineTo(e, t)
}
moveTo(e, t) {

    this._context.moveTo(e, t)
}
rect(e, t, n, r) {

    this._context.rect(e, t, n, r)
}
putImageData(e, t, n) {

    this._context.putImageData(e, t, n)
}
quadraticCurveTo(e, t, n, r) {

    this._context.quadraticCurveTo(e, t, n, r)
}
restore() {

    this._context.restore()
}
rotate(e) {

    this._context.rotate(e)
}
save() {

    this._context.save()
}
scale(e, t) {

    this._context.scale(e, t)
}
setLineDash(e) {

    this._context.setLineDash ? this._context.setLineDash(e) : "mozDash"in this._context ? this._context.mozDash = e : "webkitLineDash"in this._context  &&  (this._context.webkitLineDash = e)
}
getLineDash() {

    return this._context.getLineDash()
}
setTransform(e, t, n, r, i, o) {

    this._context.setTransform(e, t, n, r, i, o)
}
stroke(e) {

    e ? this._context.stroke(e) : this._context.stroke()
}
strokeText(e, t, n, r) {

    this._context.strokeText(e, t, n, r)
}
transform(e, t, n, r, i, o) {

    this._context.transform(e, t, n, r, i, o)
}
translate(e, t) {

    this._context.translate(e, t)
}
_enableTrace() {

    for (var e, t = this, n = o.length, i = this.setAttr, a = function(n) {

        var i, o = t[n];
        t[n] = function() {

            return e = function(e) {

                for (var t, n = [], i = e.length, o = r.Util, a = 0; a < i; a++)
                t = e[a],
                o._isNumber(t) ? t = Math.round(1e3 * t) / 1e3 : o._isString(t)  ||  (t  +=  ""),
                n.push(t);
                return n
            }(Array.prototype.slice.call(arguments, 0)),
        i = o.apply(t, arguments),
        t._trace({

            method: n,
            args: e
        }),
    i
}
}, s = 0; s < n; s++)
a(o[s]);
t.setAttr = function() {

    i.apply(t, arguments);
    var e = arguments[0]
    ,
    n = arguments[1];
    "shadowOffsetX"  ! ==   e  &&  "shadowOffsetY"  ! ==   e  &&  "shadowBlur"  ! ==   e  ||  (n  /=  this.canvas.getPixelRatio()),
    t._trace({

        property: e,
        val: n
    })
}
}
_applyGlobalCompositeOperation(e) {

    e = e.attrs.globalCompositeOperation,
    e  &&  "source-over"  ! ==   e  &&  this.setAttr("globalCompositeOperation", e)
}
}
["fillStyle",
    "strokeStyle",
    "shadowColor",
    "shadowBlur",
    "shadowOffsetX",
    "shadowOffsetY",
    "lineCap",
    "lineDashOffset",
    "lineJoin",
    "lineWidth",
    "miterLimit",
    "font",
    "textAlign",
    "textBaseline",
    "globalAlpha",
    "globalCompositeOperation",
    "imageSmoothingEnabled"].forEach((function(e) {

    Object.defineProperty(a.prototype, e, {

        get() {

            return this._context[e]
        },
    set(t) {

        this._context[e] = t
    }
})
}
));
class s extends a {

    _fillColor(e) {

        var t = e.fill();
        this.setAttr("fillStyle", t),
        e._fillFunc(this)
    }
_fillPattern(e) {

    this.setAttr("fillStyle", e._getFillPattern()),
    e._fillFunc(this)
}
_fillLinearGradient(e) {

    var t = e._getLinearGradient();
    t  &&  (this.setAttr("fillStyle", t),
    e._fillFunc(this))
}
_fillRadialGradient(e) {

    var t = e._getRadialGradient();
    t  &&  (this.setAttr("fillStyle", t),
    e._fillFunc(this))
}
_fill(e) {

    var t,
    n,
    r,
    i = e.fill(),
    o = e.getFillPriority();
    i  &&  "color"   == =  o ? this._fillColor(e) : (t = e.getFillPatternImage())  &&  "pattern"   == =  o ? this._fillPattern(e) : (n = e.getFillLinearGradientColorStops())  &&  "linear-gradient"   == =  o ? this._fillLinearGradient(e) : (r = e.getFillRadialGradientColorStops())  &&  "radial-gradient"   == =  o ? this._fillRadialGradient(e) : i ? this._fillColor(e) : t ? this._fillPattern(e) : n ? this._fillLinearGradient(e) : r  &&  this._fillRadialGradient(e)
}
_strokeLinearGradient(e) {

    var t = e.getStrokeLinearGradientStartPoint()
    ,
    n = e.getStrokeLinearGradientEndPoint()
    ,
    r = e.getStrokeLinearGradientColorStops()
    ,
    i = this.createLinearGradient(t.x, t.y, n.x, n.y);
    if (r) {

        for (var o = 0; o < r.length; o  +=  2)
        i.addColorStop(r[o], r[o + 1]);
        this.setAttr("strokeStyle", i)
    }
}
_stroke(e) {

    var t,
    n = e.dash(),
    r = e.getStrokeScaleEnabled();
    e.hasStroke()  &&  (r  ||  (this.save(),
    t = this.getCanvas().getPixelRatio(),
    this.setTransform(t, 0, 0, t, 0, 0)),
    this._applyLineCap(e),
    n  &&  e.dashEnabled()  &&  (this.setLineDash(n),
    this.setAttr("lineDashOffset", e.dashOffset())),
    this.setAttr("lineWidth", e.strokeWidth()),
    e.getShadowForStrokeEnabled()  ||  this.setAttr("shadowColor", "rgba(0, 0, 0, 0)"),
    e.getStrokeLinearGradientColorStops() ? this._strokeLinearGradient(e) : this.setAttr("strokeStyle", e.stroke()),
    e._strokeFunc(this),
    r  ||  this.restore())
}
_applyShadow(e) {

    var t = null  ! ==   (r = e.getShadowRGBA())  &&  void 0  ! ==   r ? r : "black"
    ,
    n = null  ! ==   (i = e.getShadowBlur())  &&  void 0  ! ==   i ? i : 5
    ,
    r = null  ! ==   (o = e.getShadowOffset())  &&  void 0  ! ==   o ? o : {

        x: 0,
        y: 0
    }
,
i = e.getAbsoluteScale()
,
o = this.canvas.getPixelRatio();
e = i.x * o,
o = i.y * o;
this.setAttr("shadowColor", t),
this.setAttr("shadowBlur", n * Math.min(Math.abs(e), Math.abs(o))),
this.setAttr("shadowOffsetX", r.x * e),
this.setAttr("shadowOffsetY", r.y * o)
}
}
class l extends a {

    _fill(e) {

        this.save(),
        this.setAttr("fillStyle", e.colorKey),
        e._fillFuncHit(this),
        this.restore()
    }
strokeShape(e) {

    e.hasHitStroke()  &&  this._stroke(e)
}
_stroke(e) {

    var t,
    n;
    e.hasHitStroke()  &&  ((t = e.getStrokeScaleEnabled())  ||  (this.save(),
    n = this.getCanvas().getPixelRatio(),
    this.setTransform(n, 0, 0, n, 0, 0)),
    this._applyLineCap(e),
    n = "auto"   == =  (n = e.hitStrokeWidth()) ? e.strokeWidth() : n,
    this.setAttr("lineWidth", n),
    this.setAttr("strokeStyle", e.colorKey),
    e._strokeFuncHit(this),
    t  ||  this.restore())
}
}
var h;
t = n(9),
n = n(18);
class c {

    constructor(e) {

        this.pixelRatio = 1,
        this.width = 0,
        this.height = 0,
        this.isCache = !1,
        e = (e  ||  {
        }).pixelRatio  ||  i.a.pixelRatio  ||  function() {

        if (h)
        return h;
        var e = r.Util.createCanvasElement().getContext("2d");
        return h = (i.a._global.devicePixelRatio  ||  1) / (e.webkitBackingStorePixelRatio  ||  e.mozBackingStorePixelRatio  ||  e.msBackingStorePixelRatio  ||  e.oBackingStorePixelRatio  ||  e.backingStorePixelRatio  ||  1)
    }(),
this.pixelRatio = e,
this._canvas = r.Util.createCanvasElement(),
this._canvas.style.padding = "0",
this._canvas.style.margin = "0",
this._canvas.style.border = "0",
this._canvas.style.background = "transparent",
this._canvas.style.position = "absolute",
this._canvas.style.top = "0",
this._canvas.style.left = "0"
}
getContext() {

    return this.context
}
getPixelRatio() {

    return this.pixelRatio
}
setPixelRatio(e) {

    var t = this.pixelRatio;
    this.pixelRatio = e,
    this.setSize(this.getWidth() / t, this.getHeight() / t)
}
setWidth(e) {

    this.width = this._canvas.width = e * this.pixelRatio,
    this._canvas.style.width = e + "px",
    e = this.pixelRatio,
    this.getContext()._context.scale(e, e)
}
setHeight(e) {

    this.height = this._canvas.height = e * this.pixelRatio,
    this._canvas.style.height = e + "px",
    e = this.pixelRatio,
    this.getContext()._context.scale(e, e)
}
getWidth() {

    return this.width
}
getHeight() {

    return this.height
}
setSize(e, t) {

    this.setWidth(e  ||  0),
    this.setHeight(t  ||  0)
}
toDataURL(e, t) {

    try {

        return this._canvas.toDataURL(e, t)
    } catch (e) {

    try {

        return this._canvas.toDataURL()
    } catch (e) {

    return r.Util.error("Unable to get data URL. " + e.message + " For more info read https://konvajs.org/docs/posts/Tainted_Canvas.html."),
    ""
}
}
}
}
t.a.addGetterSetter(c, "pixelRatio", void 0, Object(n.d)());
class b extends c {

    constructor(e={

        width: 0,
        height: 0
    }) {

    super(e),
    this.context = new s(this),
    this.setSize(e.width, e.height)
}
}
class a extends c {

    constructor(e={

        width: 0,
        height: 0
    }) {

    super(e),
    this.hitCanvas = !0,
    this.context = new l(this),
    this.setSize(e.width, e.height)
}
}
}
