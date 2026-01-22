/**
 * Module: module_55
 * Original ID: 55
 */

function(e, t, n) {

    "use strict";
    n.r(t);
    var r = n(14)
    ,
    i = n(4)
    ,
    o = n(35)
    ,
    a = n(49)
    ,
    s = n(9)
    ,
    l = n(37)
    ,
    h = n(28)
    ,
    c = n(38)
    ,
    u = [["mouseenter",
            "_pointerenter"],
        ["mousedown",
            "_pointerdown"],
        ["mousemove",
            "_pointermove"],
        ["mouseup",
            "_pointerup"],
        ["mouseleave",
            "_pointerleave"],
        ["touchstart",
            "_pointerdown"],
        ["touchmove",
            "_pointermove"],
        ["touchend",
            "_pointerup"],
        ["touchcancel",
            "_pointercancel"],
        ["mouseover",
            "_pointerover"],
        ["wheel",
            "_wheel"],
        ["contextmenu",
            "_contextmenu"],
        ["pointerdown",
            "_pointerdown"],
        ["pointermove",
            "_pointermove"],
        ["pointerup",
            "_pointerup"],
        ["pointercancel",
            "_pointercancel"],
        ["lostpointercapture",
            "_lostpointercapture"]];
    const p = {

        mouse: {

            pointerout: "mouseout",
            pointerleave: "mouseleave",
            pointerover: "mouseover",
            pointerenter: "mouseenter",
            pointermove: "mousemove",
            pointerdown: "mousedown",
            pointerup: "mouseup",
            pointercancel: "mousecancel",
            pointerclick: "click",
            pointerdblclick: "dblclick"
        },
    touch: {

        pointerout: "touchout",
        pointerleave: "touchleave",
        pointerover: "touchover",
        pointerenter: "touchenter",
        pointermove: "touchmove",
        pointerdown: "touchstart",
        pointerup: "touchend",
        pointercancel: "touchcancel",
        pointerclick: "tap",
        pointerdblclick: "dbltap"
    },
pointer: {

    pointerout: "pointerout",
    pointerleave: "pointerleave",
    pointerover: "pointerover",
    pointerenter: "pointerenter",
    pointermove: "pointermove",
    pointerdown: "pointerdown",
    pointerup: "pointerup",
    pointercancel: "pointercancel",
    pointerclick: "pointerclick",
    pointerdblclick: "pointerdblclick"
}
}
,
d = e=>0  <=  e.indexOf("pointer") ? "pointer" : 0  <=  e.indexOf("touch") ? "touch" : "mouse"
,
f = e=>(e = d(e),
"pointer"   == =  e ? r.a.pointerEventsEnabled  &&  p.pointer : "touch"   == =  e ? p.touch : "mouse"   == =  e ? p.mouse : void 0);
function g(e={
}) {

return (e.clipFunc  ||  e.clipWidth  ||  e.clipHeight)  &&  i.Util.warn("Stage does not support clipping. Please use clip for Layers or Groups."),
e
}
const y = [];
class m extends a.a {

    constructor(e) {

        super(g(e)),
        this._pointerPositions = [],
        this._changedPointerPositions = [],
        this._buildDOM(),
        this._bindContentEvents(),
        y.push(this),
        this.on("widthChange.konva heightChange.konva", this._resizeDOM),
        this.on("visibleChange.konva", this._checkVisibility),
        this.on("clipWidthChange.konva clipHeightChange.konva clipFuncChange.konva", ()=>{

            g(this.attrs)
        }
),
this._checkVisibility()
}
_validateAdd(e) {

    var t = "Layer"   == =  e.getType();
    e = "FastLayer"   == =  e.getType();
    t  ||  e  ||  i.Util.throw("You may only add layers to the stage.")
}
_checkVisibility() {

    var e;
    this.content  &&  (e = this.visible() ? "" : "none",
    this.content.style.display = e)
}
setContainer(e) {

    var t,
    n;
    if ("string"  ==  typeof e  &&  !(e = "."   == =  e.charAt(0) ? (t = e.slice(1),
    document.getElementsByClassName(t)[0]) : (n = "#"  ! ==   e.charAt(0) ? e : e.slice(1),
    document.getElementById(n))))
    throw "Can not find container in document with id " + n;
    return this._setAttr("container", e),
    this.content  &&  (this.content.parentElement  &&  this.content.parentElement.removeChild(this.content),
    e.appendChild(this.content)),
    this
}
shouldDrawHit() {

    return !0
}
clear() {

    for (var e = this.children, t = e.length, n = 0; n < t; n++)
    e[n].clear();
    return this
}
clone(e) {

    return (e = e  ||  {
    }).container = "undefined"  !=  typeof document  &&  document.createElement("div"),
a.a.prototype.clone.call(this, e)
}
destroy() {

    super.destroy();
    var e = this.content;
    return e  &&  i.Util._isInDocument(e)  &&  this.container().removeChild(e),
    e = y.indexOf(this),
    -1 < e  &&  y.splice(e, 1),
    this
}
getPointerPosition() {

    var e = this._pointerPositions[0]  ||  this._changedPointerPositions[0];
    return e ? {

        x: e.x,
        y: e.y
    } : (i.Util.warn("Pointer position is missing and not registered by the stage. Looks like it is outside of the stage container. You can set it manually from event: stage.setPointersPositions(event);
"),
null)
}
_getPointerById(e) {

    return this._pointerPositions.find(t=>t.id   == =  e)
}
getPointersPositions() {

    return this._pointerPositions
}
getStage() {

    return this
}
getContent() {

    return this.content
}
_toKonvaCanvas(e) {

    (e = e  ||  {
    }).x = e.x  ||  0,
e.y = e.y  ||  0,
e.width = e.width  ||  this.width(),
e.height = e.height  ||  this.height();
var t = new l.b({

    width: e.width,
    height: e.height,
    pixelRatio: e.pixelRatio  ||  1
})
,
n = t.getContext()._context
,
r = this.children;
return (e.x  ||  e.y)  &&  n.translate(-1 * e.x, -1 * e.y),
r.forEach((function(t) {

    t.isVisible()  &&  (t = t._toKonvaCanvas(e),
    n.drawImage(t._canvas, e.x, e.y, t.getWidth() / t.getPixelRatio(), t.getHeight() / t.getPixelRatio()))
}
)),
t
}
getIntersection(e) {

    if (!e)
    return null;
    for (var t = this.children, n = t.length - 1; 0  <=  n; n--) {

        var r = t[n].getIntersection(e);
        if (r)
        return r
    }
return null
}
_resizeDOM() {

    var e = this.width()
    ,
    t = this.height();
    this.content  &&  (this.content.style.width = e + "px",
    this.content.style.height = t + "px"),
    this.bufferCanvas.setSize(e, t),
    this.bufferHitCanvas.setSize(e, t),
    this.children.forEach(n=>{

        n.setSize({

            width: e,
            height: t
        }),
    n.draw()
}
)
}
add(e) {

    if (1 < arguments.length) {

        for (var t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
        return this
    }
super.add(e);
var n = this.children.length;
return 5 < n  &&  i.Util.warn("The stage has " + n + " layers. Recommended maximum number of layers is 3-5. Adding more layers into the stage may drop the performance. Rethink your tree structure, you can use Konva.Group."),
e.setSize({

    width: this.width(),
    height: this.height()
}),
e.draw(),
r.a.isBrowser  &&  this.content.appendChild(e.canvas._canvas),
this
}
getParent() {

    return null
}
getLayer() {

    return null
}
hasPointerCapture(e) {

    return c.c(e, this)
}
setPointerCapture(e) {

    c.e(e, this)
}
releaseCapture(e) {

    c.d(e, this)
}
getLayers() {

    return this.children
}
_bindContentEvents() {

    r.a.isBrowser  &&  u.forEach(([e, t])=>{

        this.content.addEventListener(e, e=>{

            this[t](e)
        }
)
}
)
}
_pointerenter(e) {

    this.setPointersPositions(e);
    var t = f(e.type);
    this._fire(t.pointerenter, {

        evt: e,
        target: this,
        currentTarget: this
    })
}
_pointerover(e) {

    this.setPointersPositions(e);
    var t = f(e.type);
    this._fire(t.pointerover, {

        evt: e,
        target: this,
        currentTarget: this
    })
}
_getTargetShape(e) {

    let t = this[e + "targetShape"];
    return t  &&  !t.getStage()  &&  (t = null),
    t
}
_pointerleave(e) {

    var t,
    n,
    i = f(e.type),
    o = d(e.type);
    i  &&  (this.setPointersPositions(e),
    t = this._getTargetShape(o),
    n = !h.a.isDragging  ||  r.a.hitOnDragEnabled,
    t  &&  n ? (t._fireAndBubble(i.pointerout, {

        evt: e
    }),
t._fireAndBubble(i.pointerleave, {

    evt: e
}),
this._fire(i.pointerleave, {

    evt: e,
    target: this,
    currentTarget: this
}),
this[o + "targetShape"] = null) : n  &&  (this._fire(i.pointerleave, {

    evt: e,
    target: this,
    currentTarget: this
}),
this._fire(i.pointerout, {

    evt: e,
    target: this,
    currentTarget: this
})),
this.pointerPos = void 0,
this._pointerPositions = [])
}
_pointerdown(e) {

    const t = f(e.type)
    ,
    n = d(e.type);
    var i;
    t  &&  (this.setPointersPositions(e),
    i = !1,
    this._changedPointerPositions.forEach(o=>{

        var a = this.getIntersection(o);
        h.a.justDragged = !1,
        r.a["_" + n + "ListenClick"] = !0,
        a  &&  a.isListening()  &&  (r.a.capturePointerEventsEnabled  &&  a.setPointerCapture(o.id),
        (this[n + "ClickStartShape"] = a)._fireAndBubble(t.pointerdown, {

            evt: e,
            pointerId: o.id
        }),
    i = !0,
    o = 0  <=  e.type.indexOf("touch"),
    a.preventDefault()  &&  e.cancelable  &&  o  &&  e.preventDefault())
}
),
i  ||  this._fire(t.pointerdown, {

    evt: e,
    target: this,
    currentTarget: this,
    pointerId: this._pointerPositions[0].id
}))
}
_pointermove(e) {

    const t = f(e.type)
    ,
    n = d(e.type);
    if (t  &&  (h.a.isDragging  &&  h.a.node.preventDefault()  &&  e.cancelable  &&  e.preventDefault(),
    this.setPointersPositions(e),
    !h.a.isDragging  ||  r.a.hitOnDragEnabled)) {

        var i = {
        };
    let r = !1;
    var o = this._getTargetShape(n);
    this._changedPointerPositions.forEach(a=>{

        const s = c.b(a.id)  ||  this.getIntersection(a)
        , l = a.id
        , h = {

            evt: e,
            pointerId: l
        };
    if (a = o  ! ==   s,
    a  &&  o  &&  (o._fireAndBubble(t.pointerout, Object.assign({
    }, h), s),
o._fireAndBubble(t.pointerleave, Object.assign({
}, h), s)),
s) {

    if (i[s._id])
    return;
    i[s._id] = !0
}
s  &&  s.isListening() ? (r = !0,
a  &&  (s._fireAndBubble(t.pointerover, Object.assign({
}, h), o),
s._fireAndBubble(t.pointerenter, Object.assign({
}, h), o),
this[n + "targetShape"] = s),
s._fireAndBubble(t.pointermove, Object.assign({
}, h))) : o  &&  (this._fire(t.pointerover, {

evt: e,
target: this,
currentTarget: this,
pointerId: l
}),
this[n + "targetShape"] = null)
}
),
r  ||  this._fire(t.pointermove, {

    evt: e,
    target: this,
    currentTarget: this,
    pointerId: this._changedPointerPositions[0].id
})
}
}
_pointerup(e) {

    const t = f(e.type)
    ,
    n = d(e.type);
    if (t) {

        this.setPointersPositions(e);
        const o = this[n + "ClickStartShape"]
        ,
        a = this[n + "ClickEndShape"];
        var i = {
        };
    let s = !1;
    this._changedPointerPositions.forEach(l=>{

        const u = c.b(l.id)  ||  this.getIntersection(l);
        if (u) {

            if (u.releaseCapture(l.id),
            i[u._id])
            return;
            i[u._id] = !0
        }
    var p = l.id;
    l = {

        evt: e,
        pointerId: p
    };
let d = !1;
r.a["_" + n + "InDblClickWindow"] ? (d = !0,
clearTimeout(this[n + "DblTimeout"])) : h.a.justDragged  ||  (r.a["_" + n + "InDblClickWindow"] = !0,
clearTimeout(this[n + "DblTimeout"])),
this[n + "DblTimeout"] = setTimeout((function() {

    r.a["_" + n + "InDblClickWindow"] = !1
}
), r.a.dblClickWindow),
u  &&  u.isListening() ? (s = !0,
this[n + "ClickEndShape"] = u,
u._fireAndBubble(t.pointerup, Object.assign({
}, l)),
r.a["_" + n + "ListenClick"]  &&  o  &&  o   == =  u  &&  (u._fireAndBubble(t.pointerclick, Object.assign({
}, l)),
d  &&  a  &&  a   == =  u  &&  u._fireAndBubble(t.pointerdblclick, Object.assign({
}, l)))) : (this[n + "ClickEndShape"] = null,
r.a["_" + n + "ListenClick"]  &&  this._fire(t.pointerclick, {

    evt: e,
    target: this,
    currentTarget: this,
    pointerId: p
}),
d  &&  this._fire(t.pointerdblclick, {

    evt: e,
    target: this,
    currentTarget: this,
    pointerId: p
}))
}
),
s  ||  this._fire(t.pointerup, {

    evt: e,
    target: this,
    currentTarget: this,
    pointerId: this._changedPointerPositions[0].id
}),
r.a["_" + n + "ListenClick"] = !1,
e.cancelable  &&  e.preventDefault()
}
}
_contextmenu(e) {

    this.setPointersPositions(e);
    var t = this.getIntersection(this.getPointerPosition());
    t  &&  t.isListening() ? t._fireAndBubble("contextmenu", {

        evt: e
    }) : this._fire("contextmenu", {

    evt: e,
    target: this,
    currentTarget: this
})
}
_wheel(e) {

    this.setPointersPositions(e);
    var t = this.getIntersection(this.getPointerPosition());
    t  &&  t.isListening() ? t._fireAndBubble("wheel", {

        evt: e
    }) : this._fire("wheel", {

    evt: e,
    target: this,
    currentTarget: this
})
}
_pointercancel(e) {

    this.setPointersPositions(e);
    const t = c.b(e.pointerId)  ||  this.getIntersection(this.getPointerPosition());
    t  &&  t._fireAndBubble("pointerup", c.a(e)),
    c.d(e.pointerId)
}
_lostpointercapture(e) {

    c.d(e.pointerId)
}
setPointersPositions(e) {

    var t,
    n,
    r = this._getContentPosition();
    void 0  ! ==   (e = e  ||  window.event).touches ? (this._pointerPositions = [],
    this._changedPointerPositions = [],
    Array.prototype.forEach.call(e.touches, e=>{

        this._pointerPositions.push({

            id: e.identifier,
            x: (e.clientX - r.left) / r.scaleX,
            y: (e.clientY - r.top) / r.scaleY
        })
}
),
Array.prototype.forEach.call(e.changedTouches  ||  e.touches, e=>{

    this._changedPointerPositions.push({

        id: e.identifier,
        x: (e.clientX - r.left) / r.scaleX,
        y: (e.clientY - r.top) / r.scaleY
    })
}
)) : (t = (e.clientX - r.left) / r.scaleX,
n = (e.clientY - r.top) / r.scaleY,
this.pointerPos = {

    x: t,
    y: n
},
this._pointerPositions = [{

        x: t,
        y: n,
        id: i.Util._getFirstPointerId(e)
    }],
this._changedPointerPositions = [{

        x: t,
        y: n,
        id: i.Util._getFirstPointerId(e)
    }])
}
_setPointerPosition(e) {

    i.Util.warn('Method _setPointerPosition is deprecated. Use "stage.setPointersPositions(event)" instead.'),
    this.setPointersPositions(e)
}
_getContentPosition() {

    if (!this.content  ||  !this.content.getBoundingClientRect)
    return {

        top: 0,
        left: 0,
        scaleX: 1,
        scaleY: 1
    };
var e = this.content.getBoundingClientRect();
return {

    top: e.top,
    left: e.left,
    scaleX: e.width / this.content.clientWidth  ||  1,
    scaleY: e.height / this.content.clientHeight  ||  1
}
}
_buildDOM() {

    if (this.bufferCanvas = new l.b({

        width: this.width(),
        height: this.height()
    }),
this.bufferHitCanvas = new l.a({

    pixelRatio: 1,
    width: this.width(),
    height: this.height()
}),
r.a.isBrowser) {

    var e = this.container();
    if (!e)
    throw "Stage has no container. A container is required.";
    e.innerHTML = "",
    this.content = document.createElement("div"),
    this.content.style.position = "relative",
    this.content.style.userSelect = "none",
    this.content.className = "konvajs-content",
    this.content.setAttribute("role", "presentation"),
    e.appendChild(this.content),
    this._resizeDOM()
}
}
cache() {

    return i.Util.warn("Cache function is not allowed for stage. You may use cache only for layers, groups and shapes."),
    this
}
clearCache() {

    return this
}
batchDraw() {

    return this.getChildren().forEach((function(e) {

        e.batchDraw()
    }
)),
this
}
}
m.prototype.nodeType = "Stage",
Object(r.b)(m),
s.a.addGetterSetter(m, "container"),
s = n(62);
class v extends s.Layer {

    constructor(e) {

        super(e)
    }
drawHit(e, t) {

    var n = super.drawHit(e, t);
    return this._fire("drawhit_webcc", {

        node: this,
        can: e,
        top: t
    }),
n
}
drawScene(e, t) {

    return this.on("draw", n=>{

        this._fire("drawscene_webcc", {

            node: this,
            can: e,
            top: t
        }),
    this.off("draw")
}
),
super.drawScene(e, t)
}
}
class w extends s.Layer {

    constructor(e) {

        super(e),
        this.listening(!1),
        i.Util.warn('Konva.Fast layer is deprecated. Please use "new Konva.Layer({

            listening: false
        })" instead.')
}
}
w.prototype.nodeType = "FastLayer",
Object(r.b)(w);
class b extends a.a {

    _validateAdd(e) {

        e = e.getType(),
        "Group"  ! ==   e  &&  "Shape"  ! ==   e  &&  i.Util.throw("You may only add groups and shapes to groups.")
    }
}
b.prototype.nodeType = "Group",
Object(r.b)(b),
n = n(77),
n = i.Util._assign(r.a, {

    Util: i.Util,
    Transform: i.Transform,
    Node: o.a,
    Container: a.a,
    Stage: m,
    stages: y,
    Layer: s.Layer,
    CustomLayer: v,
    HitCanvas: l.a,
    FastLayer: w,
    Group: b,
    DD: h.a,
    Shape: n.Shape,
    shapes: n.shapes
}),
t.default = n
}
