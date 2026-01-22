/**
 * Module: a
 * Original ID: 49
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
t = n(9);
var r = n(35);
n = n(18);
class a extends r.a {

    constructor() {

        super(...arguments),
        this.children = []
    }
getChildren(e) {

    if (!e)
    return this.children  ||  [];
    const t = this.children  ||  [];
    var n = [];
    return t.forEach((function(t) {

        e(t)  &&  n.push(t)
    }
)),
n
}
hasChildren() {

    return 0 < this.getChildren().length
}
removeChildren() {

    return this.getChildren().forEach(e=>{

        e.parent = null,
        e.index = 0,
        e.remove()
    }
),
this.children = [],
this._requestDraw(),
this
}
destroyChildren() {

    return this.getChildren().forEach(e=>{

        e.parent = null,
        e.index = 0,
        e.destroy()
    }
),
this.children = [],
this._requestDraw(),
this
}
add(...e) {

    if (1 < arguments.length) {

        for (var t = 0; t < arguments.length; t++)
        this.add(arguments[t]);
        return this
    }
return e = e[0],
e.getParent() ? e.moveTo(this) : (this._validateAdd(e),
e.index = this.getChildren().length,
e.parent = this,
e._clearCaches(),
this.getChildren().push(e),
this._fire("add", {

    child: e
}),
this._requestDraw()),
this
}
destroy() {

    return this.hasChildren()  &&  this.destroyChildren(),
    super.destroy(),
    this
}
find(e) {

    return this._generalFind(e, !1)
}
findOne(e) {

    return e = this._generalFind(e, !0),
    0 < e.length ? e[0] : void 0
}
_generalFind(e, t) {

    var n = [];
    return this._descendants(r=>{

        var a = r._isMatch(e);
        return a  &&  n.push(r),
        !(!a  ||  !t)
    }
),
n
}
_descendants(e) {

    for (const t of this.getChildren()) {

        if (e(t))
        return !0;
        if (t.hasChildren()  &&  t._descendants(e))
        return !0
    }
return !1
}
toObject() {

    var e = r.a.prototype.toObject.call(this);
    return e.children = [],
    this.getChildren().forEach(t=>{

        e.children.push(t.toObject())
    }
),
e
}
isAncestorOf(e) {

    for (var t = e.getParent(); t; ) {

        if (t._id   == =  this._id)
        return !0;
        t = t.getParent()
    }
return !1
}
clone(e) {

    var t = r.a.prototype.clone.call(this, e);
    return this.getChildren().forEach((function(e) {

        t.add(e.clone())
    }
)),
t
}
getAllIntersections(e) {

    var t = [];
    return this.find("Shape").forEach((function(n) {

        n.isVisible()  &&  n.intersects(e)  &&  t.push(n)
    }
)),
t
}
_clearSelfAndDescendantCache(e) {

    var t;
    super._clearSelfAndDescendantCache(e),
    this.isCached()  ||  null   == =  (t = this.children)  ||  void 0   == =  t  ||  t.forEach((function(t) {

        t._clearSelfAndDescendantCache(e)
    }
))
}
_setChildrenIndices() {

    var e;
    null   == =  (e = this.children)  ||  void 0   == =  e  ||  e.forEach((function(e, t) {

        e.index = t
    }
)),
this._requestDraw()
}
drawScene(e, t) {

    var n = this.getLayer()
    ,
    r = e  ||  n  &&  n.getCanvas()
    ,
    a = r  &&  r.getContext();
    e = this._getCanvasCache(),
    n = e  &&  e.scene,
    e = r  &&  r.isCache;
    return (this.isVisible()  ||  e)  &&  (n ? (a.save(),
    n = this.getAbsoluteTransform(t).getMatrix(),
    a.transform(n[0], n[1], n[2], n[3], n[4], n[5]),
    this._drawCachedSceneCanvas(a),
    a.restore()) : this._drawChildren("drawScene", r, t)),
    this
}
drawHit(e, t) {

    if (!this.shouldDrawHit(t))
    return this;
    var n = this.getLayer()
    ,
    r = e  ||  n  &&  n.hitCanvas;
    e = r  &&  r.getContext(),
    n = this._getCanvasCache();
    return n  &&  n.hit ? (e.save(),
    n = this.getAbsoluteTransform(t).getMatrix(),
    e.transform(n[0], n[1], n[2], n[3], n[4], n[5]),
    this._drawCachedHitCanvas(e),
    e.restore()) : this._drawChildren("drawHit", r, t),
    this
}
_drawChildren(e, t, n) {

    var r,
    a,
    o = t  &&  t.getContext(),
    a = this.clipWidth(),
    s = this.clipHeight(),
    l = this.clipFunc(),
    h = a  &&  s  ||  l,
    c = n   == =  this;
    h  &&  (o.save(),
    u = (r = this.getAbsoluteTransform(n)).getMatrix(),
    o.transform(u[0], u[1], u[2], u[3], u[4], u[5]),
    o.beginPath(),
    l ? l.call(this, o, this) : (a = this.clipX(),
    l = this.clipY(),
    o.rect(a, l, a, s)),
    o.clip(),
    u = r.copy().invert().getMatrix(),
    o.transform(u[0], u[1], u[2], u[3], u[4], u[5]));
    var u = !c  &&  "source-over"  ! ==   this.globalCompositeOperation()  &&  "drawScene"   == =  e;
    u  &&  (o.save(),
    o._applyGlobalCompositeOperation(this)),
    null   == =  (c = this.children)  ||  void 0   == =  c  ||  c.forEach((function(r) {

        r[e](t, n)
    }
)),
u  &&  o.restore(),
h  &&  o.restore()
}
getClientRect(e) {

    var t,
    n,
    r,
    a,
    o,
    a,
    s = (e = e  ||  {
    }).skipTransform,
l = e.relativeTo,
h = this;
null   == =  (t = this.children)  ||  void 0   == =  t  ||  t.forEach((function(t) {

    t.visible()  &&  (0   == =  (t = t.getClientRect({

        relativeTo: h,
        skipShadow: e.skipShadow,
        skipStroke: e.skipStroke
    })).width  &&  0   == =  t.height  ||  (o = void 0   == =  n ? (n = t.x,
r = t.y,
a = t.x + t.width,
t.y + t.height) : (n = Math.min(n, t.x),
r = Math.min(r, t.y),
a = Math.max(a, t.x + t.width),
Math.max(o, t.y + t.height))))
}
));
for (var c = this.find("Shape"), u = !1, p = 0; p < c.length; p++)
if (c[p]._isVisible(this)) {

    u = !0;
    break
}
return a = u  &&  void 0  ! ==   n ? {

    x: n,
    y: r,
    width: a - n,
    height: o - r
} : {

x: 0,
y: 0,
width: 0,
height: 0
},
s ? a : this._transformedRect(a, l)
}
}
t.a.addComponentsGetterSetter(a, "clip", ["x", "y", "width", "height"]),
t.a.addGetterSetter(a, "clipX", void 0, Object(n.d)()),
t.a.addGetterSetter(a, "clipY", void 0, Object(n.d)()),
t.a.addGetterSetter(a, "clipWidth", void 0, Object(n.d)()),
t.a.addGetterSetter(a, "clipHeight", void 0, Object(n.d)()),
t.a.addGetterSetter(a, "clipFunc")
}
