/**
 * Module: module_1921
 * Original ID: 1921
 */

(t, r, e) => {

    "use strict";
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.DisplayObject = r.Container = r.Bounds = void 0;
var n = e(3722),
i = e(2645),
o = e(4777);
/*!
* @pixi/display - v5.2.4
* Compiled Sun,
03 May 2020 22:38:52 UTC
*
* @pixi/display is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
n.settings.SORTABLE_CHILDREN = !1;
// Class: a
var a = function() {

    this.minX = 1 / 0,
    this.minY = 1 / 0,
    this.maxX = -1 / 0,
    this.maxY = -1 / 0,
    this.rect = null
};
r.Bounds = a,
a.prototype.isEmpty = function() {

    return this.minX > this.maxX  ||  this.minY > this.maxY
},
a.prototype.clear = function() {

    this.minX = 1 / 0,
    this.minY = 1 / 0,
    this.maxX = -1 / 0,
    this.maxY = -1 / 0
},
a.prototype.getRectangle = function(t) {

    return this.minX > this.maxX  ||  this.minY > this.maxY ? i.Rectangle.EMPTY : ((t = t  ||  new i.Rectangle(0, 0, 1, 1)).x = this.minX, t.y = this.minY, t.width = this.maxX - this.minX, t.height = this.maxY - this.minY, t)
},
a.prototype.addPoint = function(t) {

    this.minX = Math.min(this.minX, t.x),
    this.maxX = Math.max(this.maxX, t.x),
    this.minY = Math.min(this.minY, t.y),
    this.maxY = Math.max(this.maxY, t.y)
},
a.prototype.addQuad = function(t) {

    var r = this.minX,
    e = this.minY,
    n = this.maxX,
    i = this.maxY,
    o = t[0],
    a = t[1];
    r = o < r ? o : r,
    e = a < e ? a : e,
    n = o > n ? o : n,
    i = a > i ? a : i,
    r = (o = t[2]) < r ? o : r,
    e = (a = t[3]) < e ? a : e,
    n = o > n ? o : n,
    i = a > i ? a : i,
    r = (o = t[4]) < r ? o : r,
    e = (a = t[5]) < e ? a : e,
    n = o > n ? o : n,
    i = a > i ? a : i,
    r = (o = t[6]) < r ? o : r,
    e = (a = t[7]) < e ? a : e,
    n = o > n ? o : n,
    i = a > i ? a : i,
    this.minX = r,
    this.minY = e,
    this.maxX = n,
    this.maxY = i
},
a.prototype.addFrame = function(t, r, e, n, i) {

    this.addFrameMatrix(t.worldTransform, r, e, n, i)
},
a.prototype.addFrameMatrix = function(t, r, e, n, i) {

    var o = t.a,
    a = t.b,
    s = t.c,
    u = t.d,
    l = t.tx,
    c = t.ty,
    h = this.minX,
    d = this.minY,
    v = this.maxX,
    p = this.maxY,
    f = o * r + s * e + l,
    m = a * r + u * e + c;
    h = f < h ? f : h,
    d = m < d ? m : d,
    v = f > v ? f : v,
    p = m > p ? m : p,
    h = (f = o * n + s * e + l) < h ? f : h,
    d = (m = a * n + u * e + c) < d ? m : d,
    v = f > v ? f : v,
    p = m > p ? m : p,
    h = (f = o * r + s * i + l) < h ? f : h,
    d = (m = a * r + u * i + c) < d ? m : d,
    v = f > v ? f : v,
    p = m > p ? m : p,
    h = (f = o * n + s * i + l) < h ? f : h,
    d = (m = a * n + u * i + c) < d ? m : d,
    v = f > v ? f : v,
    p = m > p ? m : p,
    this.minX = h,
    this.minY = d,
    this.maxX = v,
    this.maxY = p
},
a.prototype.addVertexData = function(t, r, e) {

    for (var n = this.minX, i = this.minY, o = this.maxX, a = this.maxY, s = r; s < e; s  +=  2) {

        var u = t[s],
        l = t[s + 1];
        n = u < n ? u : n,
        i = l < i ? l : i,
        o = u > o ? u : o,
        a = l > a ? l : a
    }
this.minX = n,
this.minY = i,
this.maxX = o,
this.maxY = a
},
a.prototype.addVertices = function(t, r, e, n) {

    this.addVerticesMatrix(t.worldTransform, r, e, n)
},
a.prototype.addVerticesMatrix = function(t, r, e, n, i, o) {

    var a = t.a,
    s = t.b,
    u = t.c,
    l = t.d,
    c = t.tx,
    h = t.ty;
    i = i  ||  0,
    o = o  ||  0;
    for (var d = this.minX, v = this.minY, p = this.maxX, f = this.maxY, m = e; m < n; m  +=  2) {

        var g = r[m],
        x = r[m + 1],
        y = a * g + u * x + c,
        w = l * x + s * g + h;
        d = Math.min(d, y - i),
        p = Math.max(p, y + i),
        v = Math.min(v, w - o),
        f = Math.max(f, w + o)
    }
this.minX = d,
this.minY = v,
this.maxX = p,
this.maxY = f
},
a.prototype.addBounds = function(t) {

    var r = this.minX,
    e = this.minY,
    n = this.maxX,
    i = this.maxY;
    this.minX = t.minX < r ? t.minX : r,
    this.minY = t.minY < e ? t.minY : e,
    this.maxX = t.maxX > n ? t.maxX : n,
    this.maxY = t.maxY > i ? t.maxY : i
},
a.prototype.addBoundsMask = function(t, r) {

    var e = t.minX > r.minX ? t.minX : r.minX,
    n = t.minY > r.minY ? t.minY : r.minY,
    i = t.maxX < r.maxX ? t.maxX : r.maxX,
    o = t.maxY < r.maxY ? t.maxY : r.maxY;
    if (e  <=  i  &&  n  <=  o) {

        var a = this.minX,
        s = this.minY,
        u = this.maxX,
        l = this.maxY;
        this.minX = e < a ? e : a,
        this.minY = n < s ? n : s,
        this.maxX = i > u ? i : u,
        this.maxY = o > l ? o : l
    }
},
a.prototype.addBoundsMatrix = function(t, r) {

    this.addFrameMatrix(r, t.minX, t.minY, t.maxX, t.maxY)
},
a.prototype.addBoundsArea = function(t, r) {

    var e = t.minX > r.x ? t.minX : r.x,
    n = t.minY > r.y ? t.minY : r.y,
    i = t.maxX < r.x + r.width ? t.maxX : r.x + r.width,
    o = t.maxY < r.y + r.height ? t.maxY : r.y + r.height;
    if (e  <=  i  &&  n  <=  o) {

        var a = this.minX,
        s = this.minY,
        u = this.maxX,
        l = this.maxY;
        this.minX = e < a ? e : a,
        this.minY = n < s ? n : s,
        this.maxX = i > u ? i : u,
        this.maxY = o > l ? o : l
    }
},
a.prototype.pad = function(t, r) {

    t = t  ||  0,
    r = r  ||  (0  ! ==   r ? t : 0),
    this.isEmpty()  ||  (this.minX  -=  t, this.maxX  +=  t, this.minY  -=  r, this.maxY  +=  r)
},
a.prototype.addFramePad = function(t, r, e, n, i, o) {

    t  -=  i,
    r  -=  o,
    e  +=  i,
    n  +=  o,
    this.minX = this.minX < t ? this.minX : t,
    this.maxX = this.maxX > e ? this.maxX : e,
    this.minY = this.minY < r ? this.minY : r,
    this.maxY = this.maxY > n ? this.maxY : n
};
// Class: s
var s = function(t) {

    function r() {

        t.call(this),
        this.tempDisplayObjectParent = null,
        this.transform = new i.Transform,
        this.alpha = 1,
        this.visible = !0,
        this.renderable = !0,
        this.parent = null,
        this.worldAlpha = 1,
        this._lastSortedIndex = 0,
        this._zIndex = 0,
        this.filterArea = null,
        this.filters = null,
        this._enabledFilters = null,
        this._bounds = new a,
        this._boundsID = 0,
        this._lastBoundsID = -1,
        this._boundsRect = null,
        this._localBoundsRect = null,
        this._mask = null,
        this._destroyed = !1,
        this.isSprite = !1,
        this.isMask = !1
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    _tempDisplayObjectParent: {

        configurable: !0
    },
x: {

    configurable: !0
},
y: {

    configurable: !0
},
worldTransform: {

    configurable: !0
},
localTransform: {

    configurable: !0
},
position: {

    configurable: !0
},
scale: {

    configurable: !0
},
pivot: {

    configurable: !0
},
skew: {

    configurable: !0
},
rotation: {

    configurable: !0
},
angle: {

    configurable: !0
},
zIndex: {

    configurable: !0
},
worldVisible: {

    configurable: !0
},
mask: {

    configurable: !0
}
};
return r.mixin = function(t) {

    for (var e = Object.keys(t), n = 0;
    n < e.length;
    ++n) {

        var i = e[n];
        Object.defineProperty(r.prototype, i, Object.getOwnPropertyDescriptor(t, i))
    }
},
e._tempDisplayObjectParent.get = function() {

    return null   == =  this.tempDisplayObjectParent  &&  (this.tempDisplayObjectParent = new r),
    this.tempDisplayObjectParent
},
r.prototype.updateTransform = function() {

    this._boundsID++,
    this.transform.updateTransform(this.parent.transform),
    this.worldAlpha = this.alpha * this.parent.worldAlpha
},
r.prototype.calculateBounds = function() {
},
r.prototype._recursivePostUpdateTransform = function() {

    this.parent ? (this.parent._recursivePostUpdateTransform(), this.transform.updateTransform(this.parent.transform)) : this.transform.updateTransform(this._tempDisplayObjectParent.transform)
},
r.prototype.getBounds = function(t, r) {

    return t  ||  (this.parent ? (this._recursivePostUpdateTransform(), this.updateTransform()) : (this.parent = this._tempDisplayObjectParent, this.updateTransform(), this.parent = null)),
    this._boundsID  ! ==   this._lastBoundsID  &&  (this.calculateBounds(), this._lastBoundsID = this._boundsID),
    r  ||  (this._boundsRect  ||  (this._boundsRect = new i.Rectangle), r = this._boundsRect),
    this._bounds.getRectangle(r)
},
r.prototype.getLocalBounds = function(t) {

    var r = this.transform,
    e = this.parent;
    this.parent = null,
    this.transform = this._tempDisplayObjectParent.transform,
    t  ||  (this._localBoundsRect  ||  (this._localBoundsRect = new i.Rectangle), t = this._localBoundsRect);
    var n = this.getBounds(!1, t);
    return this.parent = e,
    this.transform = r,
    n
},
r.prototype.toGlobal = function(t, r, e) {

    return void 0   == =  e  &&  (e = !1),
    e  ||  (this._recursivePostUpdateTransform(), this.parent ? this.displayObjectUpdateTransform() : (this.parent = this._tempDisplayObjectParent, this.displayObjectUpdateTransform(), this.parent = null)),
    this.worldTransform.apply(t, r)
},
r.prototype.toLocal = function(t, r, e, n) {

    return r  &&  (t = r.toGlobal(t, e, n)),
    n  ||  (this._recursivePostUpdateTransform(), this.parent ? this.displayObjectUpdateTransform() : (this.parent = this._tempDisplayObjectParent, this.displayObjectUpdateTransform(), this.parent = null)),
    this.worldTransform.applyInverse(t, e)
},
r.prototype.render = function(t) {
},
r.prototype.setParent = function(t) {

    if (!t  ||  !t.addChild) throw new Error("setParent: Argument must be a Container");
    return t.addChild(this),
    t
},
r.prototype.setTransform = function(t, r, e, n, i, o, a, s, u) {

    return void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = 0),
    void 0   == =  e  &&  (e = 1),
    void 0   == =  n  &&  (n = 1),
    void 0   == =  i  &&  (i = 0),
    void 0   == =  o  &&  (o = 0),
    void 0   == =  a  &&  (a = 0),
    void 0   == =  s  &&  (s = 0),
    void 0   == =  u  &&  (u = 0),
    this.position.x = t,
    this.position.y = r,
    this.scale.x = e  ||  1,
    this.scale.y = n  ||  1,
    this.rotation = i,
    this.skew.x = o,
    this.skew.y = a,
    this.pivot.x = s,
    this.pivot.y = u,
    this
},
r.prototype.destroy = function() {

    this.parent  &&  this.parent.removeChild(this),
    this.removeAllListeners(),
    this.transform = null,
    this.parent = null,
    this._bounds = null,
    this._currentBounds = null,
    this._mask = null,
    this.filters = null,
    this.filterArea = null,
    this.hitArea = null,
    this.interactive = !1,
    this.interactiveChildren = !1,
    this._destroyed = !0
},
e.x.get = function() {

    return this.position.x
},
e.x.set = function(t) {

    this.transform.position.x = t
},
e.y.get = function() {

    return this.position.y
},
e.y.set = function(t) {

    this.transform.position.y = t
},
e.worldTransform.get = function() {

    return this.transform.worldTransform
},
e.localTransform.get = function() {

    return this.transform.localTransform
},
e.position.get = function() {

    return this.transform.position
},
e.position.set = function(t) {

    this.transform.position.copyFrom(t)
},
e.scale.get = function() {

    return this.transform.scale
},
e.scale.set = function(t) {

    this.transform.scale.copyFrom(t)
},
e.pivot.get = function() {

    return this.transform.pivot
},
e.pivot.set = function(t) {

    this.transform.pivot.copyFrom(t)
},
e.skew.get = function() {

    return this.transform.skew
},
e.skew.set = function(t) {

    this.transform.skew.copyFrom(t)
},
e.rotation.get = function() {

    return this.transform.rotation
},
e.rotation.set = function(t) {

    this.transform.rotation = t
},
e.angle.get = function() {

    return this.transform.rotation * i.RAD_TO_DEG
},
e.angle.set = function(t) {

    this.transform.rotation = t * i.DEG_TO_RAD
},
e.zIndex.get = function() {

    return this._zIndex
},
e.zIndex.set = function(t) {

    this._zIndex = t,
    this.parent  &&  (this.parent.sortDirty = !0)
},
e.worldVisible.get = function() {

    var t = this;
    do {

        if (!t.visible) return !1;
        t = t.parent
    } while (t);
return !0
},
e.mask.get = function() {

    return this._mask
},
e.mask.set = function(t) {

    if (this._mask) {

        var r = this._mask.maskObject  ||  this._mask;
        r.renderable = !0,
        r.isMask = !1
    }
if (this._mask = t, this._mask) {

    var e = this._mask.maskObject  ||  this._mask;
    e.renderable = !1,
    e.isMask = !0
}
},
Object.defineProperties(r.prototype, e),
r
}(o.EventEmitter);

function u(t, r) {

    return t.zIndex   == =  r.zIndex ? t._lastSortedIndex - r._lastSortedIndex : t.zIndex - r.zIndex
}
r.DisplayObject = s,
s.prototype.displayObjectUpdateTransform = s.prototype.updateTransform;
// Class: l
var l = function(t) {

    function r() {

        t.call(this),
        this.children = [],
        this.sortableChildren = n.settings.SORTABLE_CHILDREN,
        this.sortDirty = !1
    }
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    width: {

        configurable: !0
    },
height: {

    configurable: !0
}
};
return r.prototype.onChildrenChange = function() {
},
r.prototype.addChild = function(t) {

    var r = arguments,
    e = arguments.length;
    if (e > 1)
    for (var n = 0; n < e; n++) this.addChild(r[n]);
    else t.parent  &&  t.parent.removeChild(t),
    t.parent = this,
    this.sortDirty = !0,
    t.transform._parentID = -1,
    this.children.push(t),
    this._boundsID++,
    this.onChildrenChange(this.children.length - 1),
    this.emit("childAdded", t, this, this.children.length - 1),
    t.emit("added", this);
    return t
},
r.prototype.addChildAt = function(t, r) {

    if (r < 0  ||  r > this.children.length) throw new Error(t + "addChildAt: The index " + r + " supplied is out of bounds " + this.children.length);
    return t.parent  &&  t.parent.removeChild(t),
    t.parent = this,
    this.sortDirty = !0,
    t.transform._parentID = -1,
    this.children.splice(r, 0, t),
    this._boundsID++,
    this.onChildrenChange(r),
    t.emit("added", this),
    this.emit("childAdded", t, this, r),
    t
},
r.prototype.swapChildren = function(t, r) {

    if (t  ! ==   r) {

        var e = this.getChildIndex(t),
        n = this.getChildIndex(r);
        this.children[e] = r,
        this.children[n] = t,
        this.onChildrenChange(e < n ? e : n)
    }
},
r.prototype.getChildIndex = function(t) {

    var r = this.children.indexOf(t);
    if (-1   == =  r) throw new Error("The supplied DisplayObject must be a child of the caller");
    return r
},
r.prototype.setChildIndex = function(t, r) {

    if (r < 0  ||  r  >=  this.children.length) throw new Error("The index " + r + " supplied is out of bounds " + this.children.length);
    var e = this.getChildIndex(t);
    (0, o.removeItems)(this.children, e, 1),
    this.children.splice(r, 0, t),
    this.onChildrenChange(r)
},
r.prototype.getChildAt = function(t) {

    if (t < 0  ||  t  >=  this.children.length) throw new Error("getChildAt: Index (" + t + ") does not exist.");
    return this.children[t]
},
r.prototype.removeChild = function(t) {

    var r = arguments,
    e = arguments.length;
    if (e > 1)
    for (var n = 0; n < e; n++) this.removeChild(r[n]);
    else {

        var i = this.children.indexOf(t);
        if (-1   == =  i) return null;
        t.parent = null,
        t.transform._parentID = -1,
        (0, o.removeItems)(this.children, i, 1),
        this._boundsID++,
        this.onChildrenChange(i),
        t.emit("removed", this),
        this.emit("childRemoved", t, this, i)
    }
return t
},
r.prototype.removeChildAt = function(t) {

    var r = this.getChildAt(t);
    return r.parent = null,
    r.transform._parentID = -1,
    (0, o.removeItems)(this.children, t, 1),
    this._boundsID++,
    this.onChildrenChange(t),
    r.emit("removed", this),
    this.emit("childRemoved", r, this, t),
    r
},
r.prototype.removeChildren = function(t, r) {

    void 0   == =  t  &&  (t = 0);
    var e,
    n = t,
    i = "number"  ==  typeof r ? r : this.children.length,
    o = i - n;
    if (o > 0  &&  o  <=  i) {

        e = this.children.splice(n, o);
        for (var a = 0; a < e.length; ++a) e[a].parent = null,
        e[a].transform  &&  (e[a].transform._parentID = -1);
        this._boundsID++,
        this.onChildrenChange(t);
        for (var s = 0; s < e.length; ++s) e[s].emit("removed", this),
        this.emit("childRemoved", e[s], this, s);
        return e
    }
if (0   == =  o  &&  0   == =  this.children.length) return [];
throw new RangeError("removeChildren: numeric values are outside the acceptable range.")
},
r.prototype.sortChildren = function() {

    for (var t = !1, r = 0, e = this.children.length; r < e; ++r) {

        var n = this.children[r];
        n._lastSortedIndex = r,
        t  ||  0   == =  n.zIndex  ||  (t = !0)
    }
t  &&  this.children.length > 1  &&  this.children.sort(u),
this.sortDirty = !1
},
r.prototype.updateTransform = function() {

    this.sortableChildren  &&  this.sortDirty  &&  this.sortChildren(),
    this._boundsID++,
    this.transform.updateTransform(this.parent.transform),
    this.worldAlpha = this.alpha * this.parent.worldAlpha;
    for (var t = 0, r = this.children.length; t < r; ++t) {

        var e = this.children[t];
        e.visible  &&  e.updateTransform()
    }
},
r.prototype.calculateBounds = function() {

    this._bounds.clear(),
    this._calculateBounds();
    for (var t = 0; t < this.children.length; t++) {

        var r = this.children[t];
        if (r.visible  &&  r.renderable)
        if (r.calculateBounds(), r._mask) {

            var e = r._mask.maskObject  ||  r._mask;
            e.calculateBounds(),
            this._bounds.addBoundsMask(r._bounds, e._bounds)
        } else r.filterArea ? this._bounds.addBoundsArea(r._bounds, r.filterArea) : this._bounds.addBounds(r._bounds)
}
this._lastBoundsID = this._boundsID
},
r.prototype._calculateBounds = function() {
},
r.prototype.render = function(t) {

    if (this.visible  &&  !(this.worldAlpha  <=  0)  &&  this.renderable)
    if (this._mask  ||  this.filters  &&  this.filters.length) this.renderAdvanced(t);
    else {

        this._render(t);
        for (var r = 0, e = this.children.length; r < e; ++r) this.children[r].render(t)
    }
},
r.prototype.renderAdvanced = function(t) {

    t.batch.flush();
    var r = this.filters,
    e = this._mask;
    if (r) {

        this._enabledFilters  ||  (this._enabledFilters = []),
        this._enabledFilters.length = 0;
        for (var n = 0; n < r.length; n++) r[n].enabled  &&  this._enabledFilters.push(r[n]);
        this._enabledFilters.length  &&  t.filter.push(this, this._enabledFilters)
    }
e  &&  t.mask.push(this, this._mask),
this._render(t);
for (var i = 0, o = this.children.length; i < o; i++) this.children[i].render(t);
t.batch.flush(),
e  &&  t.mask.pop(this, this._mask),
r  &&  this._enabledFilters  &&  this._enabledFilters.length  &&  t.filter.pop()
},
r.prototype._render = function(t) {
},
r.prototype.destroy = function(r) {

    t.prototype.destroy.call(this),
    this.sortDirty = !1;
    var e = "boolean"  ==  typeof r ? r : r  &&  r.children,
    n = this.removeChildren(0, this.children.length);
    if (e)
    for (var i = 0; i < n.length; ++i) n[i].destroy(r)
},
e.width.get = function() {

    return this.scale.x * this.getLocalBounds().width
},
e.width.set = function(t) {

    var r = this.getLocalBounds().width;
    this.scale.x = 0  ! ==   r ? t / r : 1,
    this._width = t
},
e.height.get = function() {

    return this.scale.y * this.getLocalBounds().height
},
e.height.set = function(t) {

    var r = this.getLocalBounds().height;
    this.scale.y = 0  ! ==   r ? t / r : 1,
    this._height = t
},
Object.defineProperties(r.prototype, e),
r
}(s);
r.Container = l,
l.prototype.containerUpdateTransform = l.prototype.updateTransform
}
