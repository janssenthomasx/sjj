/**
 * Module: a
 * Original ID: 35
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(4)
,
i = n(9)
,
o = n(37)
,
a = n(14)
,
s = n(28);
t = n(18),
n = ["xChange.konva",
    "yChange.konva",
    "scaleXChange.konva",
    "scaleYChange.konva",
    "skewXChange.konva",
    "skewYChange.konva",
    "rotationChange.konva",
    "offsetXChange.konva",
    "offsetYChange.konva",
    "transformsEnabledChange.konva"].join(" ");
let l = 1;
class a {

    constructor(e) {

        this._id = l++,
        this.eventListeners = {
        },
    this.attrs = {
    },
this.index = 0,
this._allEventListeners = null,
this.parent = null,
this._cache = new Map,
this._attachedDepsListeners = new Map,
this._lastPos = null,
this._batchingTransformChange = !1,
this._needClearTransformCache = !1,
this._filterUpToDate = !1,
this._isUnderCache = !1,
this._dragEventId = null,
this._shouldFireChangeEvents = !1,
this.setAttrs(e),
this._shouldFireChangeEvents = !0
}
hasChildren() {

    return !1
}
_clearCache(e) {

    "transform"  ! ==   e  &&  "absoluteTransform"  ! ==   e  ||  !this._cache.get(e) ? e ? this._cache.delete(e) : this._cache.clear() : this._cache.get(e).dirty = !0
}
_getCache(e, t) {

    var n = this._cache.get(e);
    return void 0  ! ==   n  &&  ("transform"  ! ==   e  &&  "absoluteTransform"  ! ==   e  ||  !0  ! ==   n.dirty)  ||  (n = t.call(this),
    this._cache.set(e, n)),
    n
}
_calculate(e, t, n) {

    if (!this._attachedDepsListeners.get(e)) {

        const n = t.map(e=>e + "Change.konva").join(" ");
        this.on(n, ()=>{

            this._clearCache(e)
        }
),
this._attachedDepsListeners.set(e, !0)
}
return this._getCache(e, n)
}
_getCanvasCache() {

    return this._cache.get("canvas")
}
_clearSelfAndDescendantCache(e) {

    this._clearCache(e),
    "absoluteTransform"   == =  e  &&  this.fire("absoluteTransformChange")
}
clearCache() {

    return this._cache.delete("canvas"),
    this._clearSelfAndDescendantCache(),
    this._requestDraw(),
    this
}
cache(e) {

    var t = e  ||  {
    }
,
n = {
};
void 0  ! ==   t.x  &&  void 0  ! ==   t.y  &&  void 0  ! ==   t.width  &&  void 0  ! ==   t.height  ||  (n = this.getClientRect({

    skipTransform: !0,
    relativeTo: this.getParent()
}));
var i = Math.ceil(t.width  ||  n.width)
,
a = Math.ceil(t.height  ||  n.height)
,
s = t.pixelRatio
,
l = (void 0   == =  t.x ? n : t).x
,
a = (void 0   == =  t.y ? n : t).y
,
c = t.offset  ||  0
,
u = t.drawBorder  ||  !1
,
p = t.hitCanvasPixelRatio  ||  1;
if (i  &&  a)
return l  -=  c,
a  -=  c,
e = new o.b({

    pixelRatio: s,
    width: i  +=  2 * c,
    height: a  +=  2 * c
}),
n = new o.b({

    pixelRatio: s,
    width: 0,
    height: 0
}),
c = new o.a({

    pixelRatio: p,
    width: i,
    height: a
}),
s = e.getContext(),
p = c.getContext(),
c.isCache = !0,
e.isCache = !0,
this._cache.delete("canvas"),
(this._filterUpToDate = !1)   == =  t.imageSmoothingEnabled  &&  (e.getContext()._context.imageSmoothingEnabled = !1,
n.getContext()._context.imageSmoothingEnabled = !1),
s.save(),
p.save(),
s.translate(-l, -a),
p.translate(-l, -a),
this._isUnderCache = !0,
this._clearSelfAndDescendantCache("absoluteOpacity"),
this._clearSelfAndDescendantCache("absoluteScale"),
this.drawScene(e, this),
this.drawHit(c, this),
this._isUnderCache = !1,
s.restore(),
p.restore(),
u  &&  (s.save(),
s.beginPath(),
s.rect(0, 0, i, a),
s.closePath(),
s.setAttr("strokeStyle", "red"),
s.setAttr("lineWidth", 5),
s.stroke(),
s.restore()),
this._cache.set("canvas", {

    scene: e,
    filter: n,
    hit: c,
    x: l,
    y: a
}),
this._requestDraw(),
this;
r.Util.error("Can not cache the node. Width or height of the node equals 0. Caching is skipped.")
}
isCached() {

    return this._cache.has("canvas")
}
getClientRect(e) {

    throw new Error('abstract "getClientRect" method call')
}
_transformedRect(e, t) {

    e = [{

            x: e.x,
            y: e.y
        },
    {

        x: e.x + e.width,
        y: e.y
    },
{

    x: e.x + e.width,
    y: e.y + e.height
},
{

    x: e.x,
    y: e.y + e.height
}];
var n,
r,
i,
o,
a = this.getAbsoluteTransform(t);
return e.forEach((function(e) {

    e = a.point(e),
    void 0   == =  n  &&  (n = i = e.x,
    r = o = e.y),
    n = Math.min(n, e.x),
    r = Math.min(r, e.y),
    i = Math.max(i, e.x),
    o = Math.max(o, e.y)
}
)),
{

    x: n,
    y: r,
    width: i - n,
    height: o - r
}
}
_drawCachedSceneCanvas(e) {

    e.save(),
    e._applyOpacity(this),
    e._applyGlobalCompositeOperation(this);
    var t = this._getCanvasCache();
    e.translate(t.x, t.y);
    var n = this._getCachedSceneCanvas();
    t = n.pixelRatio;
    e.drawImage(n._canvas, 0, 0, n.width / t, n.height / t),
    e.restore()
}
_drawCachedHitCanvas(e) {

    var t = this._getCanvasCache()
    ,
    n = t.hit;
    e.save(),
    e.translate(t.x, t.y),
    e.drawImage(n._canvas, 0, 0, n.width / n.pixelRatio, n.height / n.pixelRatio),
    e.restore()
}
_getCachedSceneCanvas() {

    var e,
    t,
    n,
    i,
    o = this.filters(),
    a = this._getCanvasCache(),
    s = a.scene,
    l = a.filter,
    a = l.getContext();
    if (o) {

        if (!this._filterUpToDate) {

            a = s.pixelRatio,
            l.setSize(s.width / s.pixelRatio, s.height / s.pixelRatio);
            try {

                for (e = o.length,
                a.clear(),
                a.drawImage(s._canvas, 0, 0, s.getWidth() / a, s.getHeight() / a),
                t = a.getImageData(0, 0, l.getWidth(), l.getHeight()),
                n = 0; n < e; n++)
                "function"  ==  typeof (i = o[n]) ? (i.call(this, t),
                a.putImageData(t, 0, 0)) : r.Util.error("Filter should be type of function, but got " + typeof i + " instead. Please check correct filters")
            } catch (e) {

            r.Util.error("Unable to apply filter. " + e.message + " This post my help you https://konvajs.org/docs/posts/Tainted_Canvas.html.")
        }
    this._filterUpToDate = !0
}
return l
}
return s
}
on(e, t) {

    if (this._cache  &&  this._cache.delete("allEventListeners"),
    3   == =  arguments.length)
    return this._delegate.apply(this, arguments);
    for (var n, r, i = e.split(" "), o = i.length, a = 0; a < o; a++)
    n = (r = i[a].split("."))[0],
    r = r[1]  ||  "",
    this.eventListeners[n]  ||  (this.eventListeners[n] = []),
    this.eventListeners[n].push({

        name: r,
        handler: t
    });
return this
}
off(e, t) {

    var n,
    r,
    i,
    o,
    a,
    s = (e  ||  "").split(" "),
    l = s.length;
    if (this._cache  &&  this._cache.delete("allEventListeners"),
    !e)
    for (r in this.eventListeners)
    this._off(r);
    for (n = 0; n < l; n++)
    if (o = (i = s[n].split("."))[0],
    a = i[1],
    o)
    this.eventListeners[o]  &&  this._off(o, a, t);
    else
    for (r in this.eventListeners)
    this._off(r, a, t);
    return this
}
dispatchEvent(e) {

    var t = {

        target: this,
        type: e.type,
        evt: e
    };
return this.fire(e.type, t),
this
}
addEventListener(e, t) {

    return this.on(e, (function(e) {

        t.call(this, e.evt)
    }
)),
this
}
removeEventListener(e) {

    return this.off(e),
    this
}
_delegate(e, t, n) {

    var i = this;
    this.on(e, (function(e) {

        for (var o = e.target.findAncestors(t, !0, i), a = 0; a < o.length; a++)
        (e = r.Util.cloneObject(e)).currentTarget = o[a],
        n.call(o[a], e)
    }
))
}
remove() {

    return this.isDragging()  &&  this.stopDrag(),
    s.a._dragElements.delete(this._id),
    this._remove(),
    this
}
_clearCaches() {

    this._clearSelfAndDescendantCache("absoluteTransform"),
    this._clearSelfAndDescendantCache("absoluteOpacity"),
    this._clearSelfAndDescendantCache("absoluteScale"),
    this._clearSelfAndDescendantCache("stage"),
    this._clearSelfAndDescendantCache("visible"),
    this._clearSelfAndDescendantCache("listening")
}
_remove() {

    this._clearCaches();
    var e = this.getParent();
    e  &&  e.children  &&  (e.children.splice(this.index, 1),
    e._setChildrenIndices(),
    this.parent = null)
}
destroy() {

    return this.remove(),
    this
}
getAttr(e) {

    var t = "get" + r.Util._capitalize(e);
    return r.Util._isFunction(this[t]) ? this[t]() : this.attrs[e]
}
getAncestors() {

    for (var e = this.getParent(), t = []; e; )
    t.push(e),
    e = e.getParent();
    return t
}
getAttrs() {

    return this.attrs  ||  {
    }
}
setAttrs(e) {

    return this._batchTransformChanges(()=>{

        var t, n;
        if (!e)
        return this;
        for (t in e)
        "children"  ! ==   t  &&  (n = "set" + r.Util._capitalize(t),
        r.Util._isFunction(this[n]) ? this[n](e[t]) : this._setAttr(t, e[t]))
    }
),
this
}
isListening() {

    return this._getCache("listening", this._isListening)
}
_isListening(e) {

    if (!this.listening())
    return !1;
    const t = this.getParent();
    return !t  ||  t   == =  e  ||  this   == =  e  ||  t._isListening(e)
}
isVisible() {

    return this._getCache("visible", this._isVisible)
}
_isVisible(e) {

    if (!this.visible())
    return !1;
    const t = this.getParent();
    return !t  ||  t   == =  e  ||  this   == =  e  ||  t._isVisible(e)
}
shouldDrawHit(e, t=!1) {

    if (e)
    return this._isVisible(e)  &&  this._isListening(e);
    var n = this.getLayer()
    ,
    r = !1;
    return s.a._dragElements.forEach(e=>{

        "dragging"  ! ==   e.dragStatus  ||  "Stage"  ! ==   e.node.nodeType  &&  e.node.getLayer()  ! ==   n  ||  (r = !0)
    }
),
t = !t  &&  !a.a.hitOnDragEnabled  &&  r,
this.isListening()  &&  this.isVisible()  &&  !t
}
show() {

    return this.visible(!0),
    this
}
hide() {

    return this.visible(!1),
    this
}
getZIndex() {

    return this.index  ||  0
}
getAbsoluteZIndex() {

    var e,
    t,
    n,
    r,
    i = this.getDepth(),
    o = this,
    a = 0;
    return "Stage"  ! ==   o.nodeType  &&  function s(l) {

        for (e = [],
        t = l.length,
        n = 0; n < t; n++)
        r = l[n],
        a++,
        "Shape"  ! ==   r.nodeType  &&  (e = e.concat(r.getChildren().slice())),
        r._id   == =  o._id  &&  (n = t);
        0 < e.length  &&  e[0].getDepth()  <=  i  &&  s(e)
    }(o.getStage().getChildren()),
a
}
getDepth() {

    for (var e = 0, t = this.parent; t; )
    e++,
    t = t.parent;
    return e
}
_batchTransformChanges(e) {

    this._batchingTransformChange = !0,
    e(),
    this._batchingTransformChange = !1,
    this._needClearTransformCache  &&  (this._clearCache("transform"),
    this._clearSelfAndDescendantCache("absoluteTransform")),
    this._needClearTransformCache = !1
}
setPosition(e) {

    return this._batchTransformChanges(()=>{

        this.x(e.x),
        this.y(e.y)
    }
),
this
}
getPosition() {

    return {

        x: this.x(),
        y: this.y()
    }
}
getRelativePointerPosition() {

    if (!this.getStage())
    return null;
    var e = this.getStage().getPointerPosition();
    if (!e)
    return null;
    var t = this.getAbsoluteTransform().copy();
    return t.invert(),
    t.point(e)
}
getAbsolutePosition(e) {

    let t = !1
    ,
    n = this.parent;
    for (; n; ) {

        if (n.isCached()) {

            t = !0;
            break
        }
    n = n.parent
}
t  &&  !e  &&  (e = !0);
var i = this.getAbsoluteTransform(e).getMatrix()
,
o = new r.Transform;
e = this.offset();
return o.m = i.slice(),
o.translate(e.x, e.y),
o.getTranslation()
}
setAbsolutePosition(e) {

    var t = this._clearTransform();
    this.attrs.x = t.x,
    this.attrs.y = t.y,
    delete t.x,
    delete t.y,
    this._clearCache("transform");
    var n = this._getAbsoluteTransform().copy();
    return n.invert(),
    n.translate(e.x, e.y),
    e = {

        x: this.attrs.x + n.getTranslation().x,
        y: this.attrs.y + n.getTranslation().y
    },
this._setTransform(t),
this.setPosition({

    x: e.x,
    y: e.y
}),
this._clearCache("transform"),
this._clearSelfAndDescendantCache("absoluteTransform"),
this
}
_setTransform(e) {

    for (var t in e)
    this.attrs[t] = e[t]
}
_clearTransform() {

    var e = {

        x: this.x(),
        y: this.y(),
        rotation: this.rotation(),
        scaleX: this.scaleX(),
        scaleY: this.scaleY(),
        offsetX: this.offsetX(),
        offsetY: this.offsetY(),
        skewX: this.skewX(),
        skewY: this.skewY()
    };
return this.attrs.x = 0,
this.attrs.y = 0,
this.attrs.rotation = 0,
this.attrs.scaleX = 1,
this.attrs.scaleY = 1,
this.attrs.offsetX = 0,
this.attrs.offsetY = 0,
this.attrs.skewX = 0,
this.attrs.skewY = 0,
e
}
move(e) {

    var t = e.x
    ,
    n = e.y
    ,
    r = this.x();
    e = this.y();
    return void 0  ! ==   t  &&  (r  +=  t),
    void 0  ! ==   n  &&  (e  +=  n),
    this.setPosition({

        x: r,
        y: e
    }),
this
}
_eachAncestorReverse(e, t) {

    var n,
    r,
    i = [],
    o = this.getParent();
    if (!t  ||  t._id  ! ==   this._id) {

        for (i.unshift(this);
        o  &&  (!t  ||  o._id  ! ==   t._id);
    )
    i.unshift(o),
    o = o.parent;
    for (n = i.length,
    r = 0; r < n; r++)
    e(i[r])
}
}
rotate(e) {

    return this.rotation(this.rotation() + e),
    this
}
moveToTop() {

    if (!this.parent)
    return r.Util.warn("Node has no parent. moveToTop function is ignored."),
    !1;
    var e = this.index;
    return e < this.parent.getChildren().length - 1  &&  (this.parent.children.splice(e, 1),
    this.parent.children.push(this),
    this.parent._setChildrenIndices(),
    !0)
}
moveUp() {

    if (!this.parent)
    return r.Util.warn("Node has no parent. moveUp function is ignored."),
    !1;
    var e = this.index;
    return e < this.parent.getChildren().length - 1  &&  (this.parent.children.splice(e, 1),
    this.parent.children.splice(e + 1, 0, this),
    this.parent._setChildrenIndices(),
    !0)
}
moveDown() {

    if (!this.parent)
    return r.Util.warn("Node has no parent. moveDown function is ignored."),
    !1;
    var e = this.index;
    return 0 < e  &&  (this.parent.children.splice(e, 1),
    this.parent.children.splice(e - 1, 0, this),
    this.parent._setChildrenIndices(),
    !0)
}
moveToBottom() {

    if (!this.parent)
    return r.Util.warn("Node has no parent. moveToBottom function is ignored."),
    !1;
    var e = this.index;
    return 0 < e  &&  (this.parent.children.splice(e, 1),
    this.parent.children.unshift(this),
    this.parent._setChildrenIndices(),
    !0)
}
setZIndex(e) {

    if (!this.parent)
    return r.Util.warn("Node has no parent. zIndex parameter is ignored."),
    this;
    (e < 0  ||  e  >=  this.parent.children.length)  &&  r.Util.warn("Unexpected value " + e + " for zIndex property. zIndex is just index of a node in children of its parent. Expected value is from 0 to " + (this.parent.children.length - 1) + ".");
    var t = this.index;
    return this.parent.children.splice(t, 1),
    this.parent.children.splice(e, 0, this),
    this.parent._setChildrenIndices(),
    this
}
getAbsoluteOpacity() {

    return this._getCache("absoluteOpacity", this._getAbsoluteOpacity)
}
_getAbsoluteOpacity() {

    var e = this.opacity()
    ,
    t = this.getParent();
    return t  &&  !t._isUnderCache  &&  (e  *=  t.getAbsoluteOpacity()),
    e
}
moveTo(e) {

    return this.getParent()  ! ==   e  &&  (this._remove(),
    e.add(this)),
    this
}
toObject() {

    var e,
    t,
    n,
    i = {
    },
o = this.getAttrs();
for (e in i.attrs = {
},
o)
t = o[e],
r.Util.isObject(t)  &&  !r.Util._isPlainObject(t)  &&  !r.Util._isArray(t)  ||  (n = "function"  ==  typeof this[e]  &&  this[e],
delete o[e],
n = n ? n.call(this) : null,
o[e] = t,
n  ! ==   t  &&  (i.attrs[e] = t));
return i.className = this.getClassName(),
r.Util._prepareToStringify(i)
}
toJSON() {

    return JSON.stringify(this.toObject())
}
getParent() {

    return this.parent
}
findAncestors(e, t, n) {

    var r = [];
    t  &&  this._isMatch(e)  &&  r.push(this);
    for (var i = this.parent; i; ) {

        if (i   == =  n)
        return r;
        i._isMatch(e)  &&  r.push(i),
        i = i.parent
    }
return r
}
isAncestorOf(e) {

    return !1
}
findAncestor(e, t, n) {

    return this.findAncestors(e, t, n)[0]
}
_isMatch(e) {

    if (!e)
    return !1;
    if ("function"  ==  typeof e)
    return e(this);
    for (var t, n = e.replace(/ /g, "").split(", "), i = n.length, o = 0; o < i; o++)
    if (t = n[o],
    r.Util.isValidSelector(t)  ||  (r.Util.warn('Selector "' + t + '" is invalid. Allowed selectors examples are "#foo", ".bar" or "Group".'),
    r.Util.warn('If you have a custom shape with such className, please change it to start with upper letter like "Triangle".'),
    r.Util.warn("Konva is awesome, right?")),
    "#"   == =  t.charAt(0)) {

        if (this.id()   == =  t.slice(1))
        return !0
    } else if ("."   == =  t.charAt(0)) {

    if (this.hasName(t.slice(1)))
    return !0
} else if (this.className   == =  t  ||  this.nodeType   == =  t)
return !0;
return !1
}
getLayer() {

    var e = this.getParent();
    return e ? e.getLayer() : null
}
getStage() {

    return this._getCache("stage", this._getStage)
}
_getStage() {

    var e = this.getParent();
    return e ? e.getStage() : void 0
}
fire(e, t={
}, n) {

return t.target = t.target  ||  this,
n ? this._fireAndBubble(e, t) : this._fire(e, t),
this
}
getAbsoluteTransform(e) {

    return e ? this._getAbsoluteTransform(e) : this._getCache("absoluteTransform", this._getAbsoluteTransform)
}
_getAbsoluteTransform(e) {

    var t;
    if (e)
    return t = new r.Transform,
    this._eachAncestorReverse((function(e) {

        var n = e.transformsEnabled();
        "all"   == =  n ? t.multiply(e.getTransform()) : "position"   == =  n  &&  t.translate(e.x() - e.offsetX(), e.y() - e.offsetY())
    }
), e),
t;
if (t = this._cache.get("absoluteTransform")  ||  new r.Transform,
this.parent ? this.parent.getAbsoluteTransform().copyInto(t) : t.reset(),
e = this.transformsEnabled(),
"all"   == =  e)
t.multiply(this.getTransform());
else if ("position"   == =  e) {

    const e = this.attrs.x  ||  0
    ,
    n = this.attrs.y  ||  0
    ,
    r = this.attrs.offsetX  ||  0
    ,
    i = this.attrs.offsetY  ||  0;
    t.translate(e - r, n - i)
}
return t.dirty = !1,
t
}
getAbsoluteScale(e) {

    for (var t = this; t; )
    t._isUnderCache  &&  (e = t),
    t = t.getParent();
    var n = this.getAbsoluteTransform(e).decompose();
    return {

        x: n.scaleX,
        y: n.scaleY
    }
}
getAbsoluteRotation() {

    return this.getAbsoluteTransform().decompose().rotation
}
getTransform() {

    return this._getCache("transform", this._getTransform)
}
_getTransform() {

    var e = this._cache.get("transform")  ||  new r.Transform;
    e.reset();
    var t = this.x()
    ,
    n = this.y()
    ,
    i = a.a.getAngle(this.rotation())
    ,
    o = null  ! ==   (c = this.attrs.scaleX)  &&  void 0  ! ==   c ? c : 1
    ,
    s = null  ! ==   (u = this.attrs.scaleY)  &&  void 0  ! ==   u ? u : 1
    ,
    l = this.attrs.skewX  ||  0
    ,
    a = this.attrs.skewY  ||  0
    ,
    c = this.attrs.offsetX  ||  0
    ,
    u = this.attrs.offsetY  ||  0;
    return 0   == =  t  &&  0   == =  n  ||  e.translate(t, n),
    0  ! ==   i  &&  e.rotate(i),
    0   == =  l  &&  0   == =  a  ||  e.skew(l, a),
    1   == =  o  &&  1   == =  s  ||  e.scale(o, s),
    0   == =  c  &&  0   == =  u  ||  e.translate(-1 * c, -1 * u),
    e.dirty = !1,
    e
}
clone(e) {

    var t,
    n,
    i,
    o,
    a,
    s = r.Util.cloneObject(this.attrs);
    for (t in e)
    s[t] = e[t];
    var l = new this.constructor(s);
    for (t in this.eventListeners)
    for (i = (n = this.eventListeners[t]).length,
    o = 0; o < i; o++)
    (a = n[o]).name.indexOf("konva") < 0  &&  (l.eventListeners[t]  ||  (l.eventListeners[t] = []),
    l.eventListeners[t].push(a));
    return l
}
_toKonvaCanvas(e) {

    e = e  ||  {
    };
var t = this.getClientRect()
,
n = this.getStage()
,
r = (void 0  ! ==   e.x ? e : t).x
,
i = (void 0  ! ==   e.y ? e : t).y
,
a = e.pixelRatio  ||  1;
n = new o.b({

    width: e.width  ||  t.width  ||  (n ? n.width() : 0),
    height: e.height  ||  t.height  ||  (n ? n.height() : 0),
    pixelRatio: a
}),
a = n.getContext();
return a.save(),
(r  ||  i)  &&  a.translate(-1 * r, -1 * i),
this.drawScene(n),
a.restore(),
n
}
toCanvas(e) {

    return this._toKonvaCanvas(e)._canvas
}
toDataURL(e) {

    var t = (e = e  ||  {
    }).mimeType  ||  null
,
n = e.quality  ||  null;
n = this._toKonvaCanvas(e).toDataURL(t, n);
return e.callback  &&  e.callback(n),
n
}
toImage(e) {

    if (!e  ||  !e.callback)
    throw "callback required for toImage method config argument";
    var t = e.callback;
    delete e.callback,
    r.Util._urlToImage(this.toDataURL(e), (function(e) {

        t(e)
    }
))
}
setSize(e) {

    return this.width(e.width),
    this.height(e.height),
    this
}
getSize() {

    return {

        width: this.width(),
        height: this.height()
    }
}
getClassName() {

    return this.className  ||  this.nodeType
}
getType() {

    return this.nodeType
}
getDragDistance() {

    return void 0  ! ==   this.attrs.dragDistance ? this.attrs.dragDistance : this.parent ? this.parent.getDragDistance() : a.a.dragDistance
}
_off(e, t, n) {

    for (var r, i, o = this.eventListeners[e], a = 0; a < o.length; a++)
    if (r = o[a].name,
    i = o[a].handler,
    !("konva"   == =  r  &&  "konva"  ! ==   t  ||  t  &&  r  ! ==   t  ||  n  &&  n  ! ==   i)) {

        if (o.splice(a, 1),
        0   == =  o.length) {

            delete this.eventListeners[e];
            break
        }
    a--
}
}
_fireChangeEvent(e, t, n) {

    this._fire(e + "Change", {

        oldVal: t,
        newVal: n
    })
}
addName(e) {

    var t;
    return this.hasName(e)  ||  (t = this.name(),
    this.name(t ? t + " " + e : e)),
    this
}
hasName(e) {

    if (!e)
    return !1;
    const t = this.name();
    return !!t  &&  -1  ! ==   (t  ||  "").split(/\s/g).indexOf(e)
}
removeName(e) {

    var t = (this.name()  ||  "").split(/\s/g);
    e = t.indexOf(e);
    return -1  ! ==   e  &&  (t.splice(e, 1),
    this.name(t.join(" "))),
    this
}
setAttr(e, t) {

    var n = this["set" + r.Util._capitalize(e)];
    return r.Util._isFunction(n) ? n.call(this, t) : this._setAttr(e, t),
    this
}
_requestDraw() {

    if (a.a.autoDrawEnabled) {

        const e = this.getLayer()  ||  this.getStage();
        null  ==  e  ||  e.batchDraw()
    }
}
_setAttr(e, t) {

    var n = this.attrs[e];
    n   == =  t  &&  !r.Util.isObject(t)  ||  (null  ==  t ? delete this.attrs[e] : this.attrs[e] = t,
    this._shouldFireChangeEvents  &&  this._fireChangeEvent(e, n, t),
    this._requestDraw())
}
_setComponentAttr(e, t, n) {

    var r;
    void 0  ! ==   n  &&  ((r = this.attrs[e])  ||  (this.attrs[e] = this.getAttr(e)),
    this.attrs[e][t] = n,
    this._fireChangeEvent(e, r, n))
}
_fireAndBubble(e, t, n) {

    var r;
    t  &&  "Shape"   == =  this.nodeType  &&  (t.target = this),
    ("mouseenter"   == =  e  ||  "mouseleave"   == =  e)  &&  (n  &&  (this   == =  n  ||  this.isAncestorOf  &&  this.isAncestorOf(n))  ||  "Stage"   == =  this.nodeType  &&  !n)  ||  (this._fire(e, t),
    r = ("mouseenter"   == =  e  ||  "mouseleave"   == =  e)  &&  n  &&  n.isAncestorOf  &&  n.isAncestorOf(this)  &&  !n.isAncestorOf(this.parent),
    (t  &&  !t.cancelBubble  ||  !t)  &&  this.parent  &&  this.parent.isListening()  &&  !r  &&  (n  &&  n.parent ? this._fireAndBubble.call(this.parent, e, t, n) : this._fireAndBubble.call(this.parent, e, t)))
}
_getProtoListeners(e) {

    let t = this._cache.get("allEventListeners");
    if (!t) {

        t = {
        };
    let e = Object.getPrototypeOf(this);
    for (; e; )
    if (e.eventListeners) {

        for (var n in e.eventListeners) {

            const r = e.eventListeners[n]
            ,
            i = t[n]  ||  [];
            t[n] = r.concat(i)
        }
    e = Object.getPrototypeOf(e)
} else
e = Object.getPrototypeOf(e);
this._cache.set("allEventListeners", t)
}
return t[e]
}
_fire(e, t) {

    (t = t  ||  {
    }).currentTarget = this,
t.type = e;
const n = this._getProtoListeners(e);
if (n)
for (var r = 0; r < n.length; r++)
n[r].handler.call(this, t);
const i = this.eventListeners[e];
if (i)
for (r = 0; r < i.length; r++)
i[r].handler.call(this, t)
}
draw() {

    return this.drawScene(),
    this.drawHit(),
    this
}
_createDragElement(e) {

    var t = e ? e.pointerId : void 0
    ,
    n = this.getStage();
    e = this.getAbsolutePosition(),
    n = n._getPointerById(t)  ||  n._changedPointerPositions[0]  ||  e;
    s.a._dragElements.set(this._id, {

        node: this,
        startPointerPos: n,
        offset: {

            x: n.x - e.x,
            y: n.y - e.y
        },
    dragStatus: "ready",
    pointerId: t
})
}
startDrag(e, t=!0) {

    s.a._dragElements.has(this._id)  ||  this._createDragElement(e),
    s.a._dragElements.get(this._id).dragStatus = "dragging",
    this.fire("dragstart", {

        type: "dragstart",
        target: this,
        evt: e  &&  e.evt
    }, t)
}
_setDragPosition(e, t) {

    var n = this.getStage()._getPointerById(t.pointerId);
    if (n) {

        if (n = {

            x: n.x - t.offset.x,
            y: n.y - t.offset.y
        },
    t = this.dragBoundFunc(),
    void 0  ! ==   t) {

        const i = t.call(this, n, e);
        i ? n = i : r.Util.warn("dragBoundFunc did not return any value. That is unexpected behavior. You must return new absolute position from dragBoundFunc.")
    }
this._lastPos  &&  this._lastPos.x   == =  n.x  &&  this._lastPos.y   == =  n.y  ||  (this.setAbsolutePosition(n),
this._requestDraw()),
this._lastPos = n
}
}
stopDrag(e) {

    const t = s.a._dragElements.get(this._id);
    t  &&  (t.dragStatus = "stopped"),
    s.a._endDragBefore(e),
    s.a._endDragAfter(e)
}
setDraggable(e) {

    this._setAttr("draggable", e),
    this._dragChange()
}
isDragging() {

    var e = s.a._dragElements.get(this._id);
    return !!e  &&  "dragging"   == =  e.dragStatus
}
_listenDrag() {

    this._dragCleanup(),
    this.on("mousedown.konva touchstart.konva", (function(e) {

        var t;
        (void 0   == =  e.evt.button  ||  0  <=  a.a.dragButtons.indexOf(e.evt.button))  &&  !this.isDragging()  &&  (t = !1,
        s.a._dragElements.forEach(e=>{

            this.isAncestorOf(e.node)  &&  (t = !0)
        }
),
t  ||  this._createDragElement(e))
}
))
}
_dragChange() {

    var e,
    t;
    this.attrs.draggable ? this._listenDrag() : (this._dragCleanup(),
    this.getStage()  &&  (e = (t = s.a._dragElements.get(this._id))  &&  "dragging"   == =  t.dragStatus,
    t = t  &&  "ready"   == =  t.dragStatus,
    e ? this.stopDrag() : t  &&  s.a._dragElements.delete(this._id)))
}
_dragCleanup() {

    this.off("mousedown.konva"),
    this.off("touchstart.konva")
}
isClientRectOnScreen(e={

    x: 0,
    y: 0
}) {

const t = this.getStage();
return !!t  &&  (e = {

    x: -e.x,
    y: -e.y,
    width: t.width() + e.x,
    height: t.height() + e.y
},
r.Util.haveIntersection(e, this.getClientRect()))
}
static create(e, t) {

    return r.Util._isString(e)  &&  (e = JSON.parse(e)),
    this._createNode(e, t)
}
static _createNode(e, t) {

    var n,
    i,
    o,
    s = a.prototype.getClassName.call(e),
    l = e.children;
    if (t  &&  (e.attrs.container = t),
    a.a[s]  ||  (r.Util.warn('Can not find a node with class name "' + s + '". Fallback to "Shape".'),
    s = "Shape"),
    n = new a.a[s](e.attrs),
    l)
    for (i = l.length,
    o = 0; o < i; o++)
    n.add(a._createNode(l[o]));
    return n
}
}
a.prototype.nodeType = "Node",
a.prototype._attrsAffectingSize = [],
a.prototype.eventListeners = {
},
a.prototype.on.call(a.prototype, n, (function() {

    this._batchingTransformChange ? this._needClearTransformCache = !0 : (this._clearCache("transform"),
    this._clearSelfAndDescendantCache("absoluteTransform"))
}
)),
a.prototype.on.call(a.prototype, "visibleChange.konva", (function() {

    this._clearSelfAndDescendantCache("visible")
}
)),
a.prototype.on.call(a.prototype, "listeningChange.konva", (function() {

    this._clearSelfAndDescendantCache("listening")
}
)),
a.prototype.on.call(a.prototype, "opacityChange.konva", (function() {

    this._clearSelfAndDescendantCache("absoluteOpacity")
}
));
const c = i.a.addGetterSetter;
c(a, "zIndex"),
c(a, "absolutePosition"),
c(a, "position"),
c(a, "x", 0, Object(t.d)()),
c(a, "y", 0, Object(t.d)()),
c(a, "globalCompositeOperation", "source-over", Object(t.f)()),
c(a, "opacity", 1, Object(t.d)()),
c(a, "name", "", Object(t.f)()),
c(a, "id", "", Object(t.f)()),
c(a, "rotation", 0, Object(t.d)()),
i.a.addComponentsGetterSetter(a, "scale", ["x", "y"]),
c(a, "scaleX", 1, Object(t.d)()),
c(a, "scaleY", 1, Object(t.d)()),
i.a.addComponentsGetterSetter(a, "skew", ["x", "y"]),
c(a, "skewX", 0, Object(t.d)()),
c(a, "skewY", 0, Object(t.d)()),
i.a.addComponentsGetterSetter(a, "offset", ["x", "y"]),
c(a, "offsetX", 0, Object(t.d)()),
c(a, "offsetY", 0, Object(t.d)()),
c(a, "dragDistance", null, Object(t.d)()),
c(a, "width", 0, Object(t.d)()),
c(a, "height", 0, Object(t.d)()),
c(a, "listening", !0, Object(t.a)()),
c(a, "preventDefault", !0, Object(t.a)()),
c(a, "filters", null, (function(e) {

    return this._filterUpToDate = !1,
    e
}
)),
c(a, "visible", !0, Object(t.a)()),
c(a, "transformsEnabled", "all", Object(t.f)()),
c(a, "size"),
c(a, "dragBoundFunc"),
c(a, "draggable", !1, Object(t.a)()),
i.a.backCompat(a, {

    rotateDeg: "rotate",
    setRotationDeg: "setRotation",
    getRotationDeg: "getRotation"
})
}
