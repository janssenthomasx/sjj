/**
 * Module: Couple
 * Original ID: 405
 * Exports: Couple
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
l = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Couple = void 0;
var h,
c = l(n(0)),
u = n(10),
p = n(13),
d = n(8),
f = n(2),
g = n(1);
h = g.Bar,
i(y, h),
Object.defineProperty(y.prototype, "params", {

    get: function() {

        return this.view.params
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "area", {

    get: function() {

        return this.polygon.area
    },
enumerable: !1,
configurable: !0
}),
y.prototype.box = function() {

    var e = new c.default.Box;
    return this.shapes.forEach((function(t) {

        return e = e.merge(t.box)
    }
)),
e
}
,
y.prototype.windowBox = function() {

    var e = new c.default.Box;
    return this.shapes.forEach((function(t) {

        return e = e.merge(t.box)
    }
)),
e
}
,
y.prototype.onEditWidth = function(e) {

    this.resize(e)
}
,
y.prototype.onEditHeight = function(e) {

    this.resize(e)
}
,
y.prototype.draw = function(e) {

    var t,
    n = this;
    void 0   == =  this.gshape  &&  (t = this.parent ? this.parent.gshape : void 0,
    this.gshape = d.Artisan.recycleGroup(e.activeLayer, t),
    this.gshape.setAttr("data", {
    }),
this.gshape.setAttr("robot", this),
this.gshape.moveToBottom()),
0   == =  this.vshapes.length  &&  (this.shapes.forEach((function(t, r) {

    t = d.Artisan.recycleShape(t, e),
    t.moveToBottom(),
    n.vshapes[r] = t
}
)),
(t = this.gshape).add.apply(t, a(this.vshapes))),
this.shapes.forEach((function(e, t) {

    var r = n.vshapes[t];
    t = n.colorManager.barNormal;
    n.type   == =  g.ShapeType.WallCornerJoiner  &&  (t = f.FillPatternType.Brick),
    r.setAttr("data", {

        poly: e,
        fcolor: t,
        drag: n.draggable
    }),
r.setAttr("robot", n),
r.setAttr("tool", n.toolType)
}
)),
this.dimForWidth.draw(e)
}
,
Object.defineProperty(y.prototype, "length", {

    get: function() {

        return this.centerEdge.length
    },
enumerable: !1,
configurable: !0
}),
y.prototype.hideAssist = function() {

    this.robot  &&  this.robot.hide()
}
,
y.prototype.hitBar = function(e, t) {

    if (void 0  ! ==   this.robot  &&  this.robot.hitTest(e))
    return !0;
    var n = f.Utils.applyMatrixMultiply(this.getParentMatrices());
    e = this.polygon.clone().transform(n).contains(e);
    return e ? this.highlight(!this.highlighted) : this.highlight(!1),
    this.showRobot(t),
    e
}
,
y.prototype.updatePoly = function(e) {

    h.prototype.updatePoly.call(this, e),
    this.dimForWidth.updatePoly()
}
,
y.prototype.translate = function(e) {

    h.prototype.translate.call(this, e),
    this.robot  &&  this.robot.translate(e),
    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
)),
this.dimForWidth.translate(e)
}
,
y.prototype.snapEdge = function(e, t, n) {

    var r,
    i;
    if (!(n instanceof y  &&  n.id   == =  this.id)) {

        n = this.outerEdges;
        try {

            for (var o = s(n), a = o.next(); !a.done; a = o.next()) {

                var l = a.value;
                if (e instanceof c.default.Segment  &&  f.Utils.canSnap(e, l, t))
                return l
            }
    } catch (e) {

    r = {

        error: e
    }
} finally {

try {

    a  &&  !a.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (r)
throw r.error
}
}
}
}
,
y.prototype.toJSON = function() {

    return {

        uid: this.uid,
        type: this.type,
        polygon: this.polygon.toJSON(),
        cm: this.colorManager.toJSON(),
        size: this.size,
        dimW: this.dimForWidth.toJSON(),
        st: this.screwTimes,
        attrs: this.attrs
    }
}
,
y.deCouple = function(e, t) {

    return new (e.type   == =  g.ShapeType.Connector ? g.Connector : e.type   == =  g.ShapeType.WallCornerJoiner ? g.WallCornerJoiner : e.type   == =  g.ShapeType.PanoramicCornerJoiner ? g.PanoramicCornerJoiner : g.CornerJoiner)(new g.WinPolygon, t).deserialize(e, t)
}
,
y.prototype.dragLength = function(e, t) {

    var n = this.centerEdge;
    n = c.default.vector(n.start, n.end),
    t = t.projectionOn(n),
    n = this.polygon.edges;
    n[e] = n[e].translate(t),
    u.Frametify.edgeIntersection(n, e),
    u.Frametify.edgeIntersection(n, (e - 1 + n.length) % n.length),
    n = this.polygon.cloneWith(n),
    this.polygon.translate(t),
    this.updatePoly(n)
}
,
y.prototype.vshapesHide = function(e) {

    this.vshapes  &&  this.vshapes.forEach((function(t) {

        e ? t.hide() : t.show()
    }
))
}
,
i = y;
function y(e, t, n) {

    return t = h.call(this, e, t, t)  ||  this,
    t.view = n,
    t.uid = 0,
    t.shapes = [],
    t.draggable = !1,
    t.screwTimes = 1,
    t.attrs = {
    },
t.uid = t.view.shapeManager.generateUID(),
t.colorManager = new p.ColorManager,
t.dimForWidth = new g.SizeDim(t, !1, !1, d.DrawParams.Ins.dimFontH),
t
}
t.Couple = i
}
