/**
 * Module: Layer
 * Original ID: 62
 * Exports: Layer
 */

function(e, t, n) {

    "use strict";
    n.r(t),
    n.d(t, "Layer", (function() {

        return layer
    }
));
var r = n(4)
,
i = n(49)
,
o = n(35)
,
a = n(9)
,
s = n(37)
,
l = (t = n(18),
n(77))
,
h = (n = n(14),
[{

        x: 0,
        y: 0
    }, {

    x: -1,
    y: -1
}, {

x: 1,
y: -1
}, {

x: 1,
y: 1
}, {

x: -1,
y: 1
}])
,
c = h.length;
class layer extends i.a {

    constructor(e) {

        super(e),
        this.canvas = new s.b,
        this.hitCanvas = new s.a({

            pixelRatio: 1
        }),
    this._waitingForDraw = !1,
    this.on("visibleChange.konva", this._checkVisibility),
    this._checkVisibility(),
    this.on("imageSmoothingEnabledChange.konva", this._setSmoothEnabled),
    this._setSmoothEnabled()
}
createPNGStream() {

    return this.canvas._canvas.createPNGStream()
}
getCanvas() {

    return this.canvas
}
getNativeCanvasElement() {

    return this.canvas._canvas
}
getHitCanvas() {

    return this.hitCanvas
}
getContext() {

    return this.getCanvas().getContext()
}
clear(e) {

    return this.getContext().clear(e),
    this.getHitCanvas().getContext().clear(e),
    this
}
setZIndex(e) {

    super.setZIndex(e);
    var t = this.getStage();
    return t  &&  t.content  &&  (t.content.removeChild(this.getNativeCanvasElement()),
    e < t.children.length - 1 ? t.content.insertBefore(this.getNativeCanvasElement(), t.children[e + 1].getCanvas()._canvas) : t.content.appendChild(this.getNativeCanvasElement())),
    this
}
moveToTop() {

    o.a.prototype.moveToTop.call(this);
    var e = this.getStage();
    return e  &&  e.content  &&  (e.content.removeChild(this.getNativeCanvasElement()),
    e.content.appendChild(this.getNativeCanvasElement())),
    !0
}
moveUp() {

    if (!o.a.prototype.moveUp.call(this))
    return !1;
    var e = this.getStage();
    return !(!e  ||  !e.content  ||  (e.content.removeChild(this.getNativeCanvasElement()),
    this.index < e.children.length - 1 ? e.content.insertBefore(this.getNativeCanvasElement(), e.children[this.index + 1].getCanvas()._canvas) : e.content.appendChild(this.getNativeCanvasElement()),
    0))
}
moveDown() {

    if (o.a.prototype.moveDown.call(this)) {

        var e,
        t = this.getStage();
        return t  &&  (e = t.children,
        t.content  &&  (t.content.removeChild(this.getNativeCanvasElement()),
        t.content.insertBefore(this.getNativeCanvasElement(), e[this.index + 1].getCanvas()._canvas))),
        !0
    }
return !1
}
moveToBottom() {

    if (o.a.prototype.moveToBottom.call(this)) {

        var e,
        t = this.getStage();
        return t  &&  (e = t.children,
        t.content  &&  (t.content.removeChild(this.getNativeCanvasElement()),
        t.content.insertBefore(this.getNativeCanvasElement(), e[1].getCanvas()._canvas))),
        !0
    }
return !1
}
getLayer() {

    return this
}
remove() {

    var e = this.getNativeCanvasElement();
    return o.a.prototype.remove.call(this),
    e  &&  e.parentNode  &&  r.Util._isInDocument(e)  &&  e.parentNode.removeChild(e),
    this
}
getStage() {

    return this.parent
}
setSize({
    width: e, height: t
}) {

return this.canvas.setSize(e, t),
this.hitCanvas.setSize(e, t),
this._setSmoothEnabled(),
this
}
_validateAdd(e) {

    e = e.getType(),
    "Group"  ! ==   e  &&  "Shape"  ! ==   e  &&  r.Util.throw("You may only add groups and shapes to a layer.")
}
_toKonvaCanvas(e) {

    return (e = e  ||  {
    }).width = e.width  ||  this.getWidth(),
e.height = e.height  ||  this.getHeight(),
e.x = void 0  ! ==   e.x ? e.x : this.x(),
e.y = void 0  ! ==   e.y ? e.y : this.y(),
o.a.prototype._toKonvaCanvas.call(this, e)
}
_checkVisibility() {

    var e = this.visible();
    this.canvas._canvas.style.display = e ? "block" : "none"
}
_setSmoothEnabled() {

    this.getContext()._context.imageSmoothingEnabled = this.imageSmoothingEnabled()
}
getWidth() {

    if (this.parent)
    return this.parent.width()
}
setWidth() {

    r.Util.warn('Can not change width of layer. Use "stage.width(value)" function instead.')
}
getHeight() {

    if (this.parent)
    return this.parent.height()
}
setHeight() {

    r.Util.warn('Can not change height of layer. Use "stage.height(value)" function instead.')
}
batchDraw() {

    return this._waitingForDraw  ||  (this._waitingForDraw = !0,
    r.Util.requestAnimFrame(()=>{

        this.draw(),
        this._waitingForDraw = !1
    }
)),
this
}
getIntersection(e) {

    if (!this.isListening()  ||  !this.isVisible())
    return null;
    for (var t = 1, n = !1; ; ) {

        for (let o = 0; o < c; o++) {

            var r = h[o]
            ,
            i = this._getIntersection({

                x: e.x + r.x * t,
                y: e.y + r.y * t
            });
        r = i.shape;
        if (r)
        return r;
        if (n = !!i.antialiased,
        !i.antialiased)
        break
    }
if (!n)
return null;
t  +=  1
}
}
_getIntersection(e) {

    const t = this.hitCanvas.pixelRatio
    ,
    n = this.hitCanvas.context.getImageData(Math.round(e.x * t), Math.round(e.y * t), 1, 1).data
    ,
    i = n[3];
    if (255  ! ==   i)
    return 0 < i ? {

        antialiased: !0
    } : {
};
{

    const e = r.Util._rgbToHex(n[0], n[1], n[2])
    ,
    t = l.shapes["#" + e];
    return t ? {

        shape: t
    } : {

    antialiased: !0
}
}
}
drawScene(e, t) {

    var n = this.getLayer();
    n = e  ||  n  &&  n.getCanvas();
    return this._fire("beforeDraw", {

        node: this
    }),
this.clearBeforeDraw()  &&  n.getContext().clear(),
i.a.prototype.drawScene.call(this, n, t),
this._fire("draw", {

    node: this
}),
this
}
drawHit(e, t) {

    var n = this.getLayer();
    e = e  ||  n  &&  n.hitCanvas;
    return n  &&  n.clearBeforeDraw()  &&  n.getHitCanvas().getContext().clear(),
    i.a.prototype.drawHit.call(this, e, t),
    this
}
enableHitGraph() {

    return this.hitGraphEnabled(!0),
    this
}
disableHitGraph() {

    return this.hitGraphEnabled(!1),
    this
}
setHitGraphEnabled(e) {

    r.Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead."),
    this.listening(e)
}
getHitGraphEnabled(e) {

    return r.Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead."),
    this.listening()
}
toggleHitCanvas() {

    var e;
    this.parent  &&  this.parent.content  &&  (e = this.parent,
    this.hitCanvas._canvas.parentNode ? e.content.removeChild(this.hitCanvas._canvas) : e.content.appendChild(this.hitCanvas._canvas))
}
}
layer.prototype.nodeType = "Layer",
Object(n.b)(layer),
a.a.addGetterSetter(layer, "imageSmoothingEnabled", !0),
a.a.addGetterSetter(layer, "clearBeforeDraw", !0),
a.a.addGetterSetter(layer, "hitGraphEnabled", !0, Object(t.a)())
}
