/**
 * Module: HoleStyle
 * Original ID: 358
 * Exports: GlassHole, HoleStyle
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
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.GlassHole = t.HoleStyle = void 0;
var l,
h = s(n(0)),
c = n(5),
u = n(11),
p = n(2),
d = n(8),
f = n(7),
g = n(1);
(n = l = t.HoleStyle  ||  (t.HoleStyle = {
})).Circle = "circle",
n.Square = "square",
n.Custom = "custom";
var y;
y = g.Shape,
i(m, y),
Object.defineProperty(m.prototype, "boxSize", {

    get: function() {

        var e = this.size.split("x");
        return (e = 1   == =  e.length ? [e[0], e[0]] : e).map((function(e) {

            return Number.parseFloat(e)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "circleSize", {

    get: function() {

        return Number.parseFloat(this.size)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "boundarySize", {

    get: function() {

        if (this.style  ! ==   l.Square)
        return Number.parseFloat(this.size);
        var e = this.boxSize;
        return Math.max.apply(Math, a(e))
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "position", {

    get: function() {

        var e = this.constraint[0]
        , t = this.constraint[1]
        , n = this.dimBasedPolygon.box;
        e = e.direction   == =  u.Direction.Left ? n.xmin + e.distance : n.xmax - e.distance,
        t = t.direction   == =  u.Direction.Up ? n.ymin + t.distance : n.ymax - t.distance;
        return h.default.point(e, t)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "dimBasedPolygon", {

    get: function() {

        return this.dimToProfile ? this.glass.polygonWithBars() : this.glass.polygon.clone()
    },
enumerable: !1,
configurable: !0
}),
m.prototype.locate = function(e) {

    var t = this.dimBasedPolygon
    ,
    n = t.box;
    t = this.dimIntersects(t, e);
    t.left  &&  t.right  &&  t.up  &&  t.down  &&  (this.constraint[0].direction = e.x < n.center.x ? u.Direction.Left : u.Direction.Right,
    this.constraint[0].distance = e.x < n.center.x ? e.x - n.xmin : n.xmax - e.x,
    this.constraint[1].direction = e.y < n.center.y ? u.Direction.Up : u.Direction.Down,
    this.constraint[1].distance = e.y < n.center.y ? e.y - n.ymin : n.ymax - e.y)
}
,
m.prototype.hit = function(e, t) {

    return this.selected = this.holeShape()[0].contains(e),
    this.updatePoly(),
    this.draw(t),
    this.selected  &&  this.emitSettings(t),
    this.selected
}
,
m.prototype.validateSize = function() {

    if (this.style   == =  l.Circle) {

        if (!isNaN(+this.size))
        return
    } else {

    var e = this.size.split("x");
    if (e.length  <=  2  &&  e.every((function(e) {

        return !isNaN(+e)
    }
)))
return
}
this.size = "100"
}
,
m.prototype.updatePoly = function() {

    this.shapes = [],
    this.hidden ? this.glass.remove(this) : this.glass.add(this),
    this.validateSize();
    var e = this.glass.polygon.parallelPoly(this.boundarySize / 2, !0);
    if (this.hidden = !e.contains(this.position),
    this.hidden)
    return this;
    if (this.shapes.push(this.holeShape()),
    this.shapes.push(this.textShape()),
    !this.glass.polygon.isRectangle()  ||  this.glass.parent instanceof g.Sash)
    return this.hMarginDim.hidden = this.vMarginDim.hidden = !0,
    this.hMarginDim.updatePoly(),
    this.vMarginDim.updatePoly(),
    this;
    var t,
    n = this.position;
    e = this.dimBasedPolygon,
    e = this.dimIntersects(e, n);
    return e.left  &&  e.right  &&  (t = this.constraint[0].direction   == =  u.Direction.Left,
    this.hMarginDim.from = n,
    this.hMarginDim.to = t ? e.left : e.right,
    this.hMarginDim.updatePoly()),
    e.up  &&  e.down  &&  (t = this.constraint[1].direction   == =  u.Direction.Up,
    this.vMarginDim.from = n,
    this.vMarginDim.to = t ? e.up : e.down,
    this.vMarginDim.updatePoly()),
    this
}
,
m.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
));
var n = this.selected ? p.ShapeColor.barHighlight : p.ShapeColor.darkMode ? "yellow" : "blue";
this.shapes.forEach((function(r, i) {

    var o = i  >=  t.vshapes.length
    , a = Array.isArray(r) ? r[0] : r
    , s = o ? d.Artisan.recycleShape(a, e) : t.vshapes[i];
    s.setAttr("tool", c.ToolType.editGlassHole),
    s.setAttr("robot", t),
    s.moveToTop(),
    a = {

        poly: a,
        fcolor: n,
        stroke: n,
        drag: !0
    },
r instanceof g.Text ? r.color = n : (a = Object.assign(a, r[1]),
s.hitFunc((function(e) {

    return r[0].makeHitRegion(s, e)
}
))),
s.setAttr("data", a),
o  &&  (t.vshapes[i] = s,
t.addToGroup([s]))
}
)),
this.children.forEach((function(t) {

    return t.draw(e)
}
))
}
,
m.prototype.translate = function(e) {

    var t = this.constraint[0].direction   == =  u.Direction.Left;
    this.constraint[0].distance  +=  (t ? 1 : -1) * e.x,
    t = this.constraint[1].direction   == =  u.Direction.Up,
    this.constraint[1].distance  +=  (t ? 1 : -1) * e.y,
    this.shapes.forEach((function(t) {

        (Array.isArray(t) ? t[0] : t).translate(e)
    }
))
}
,
m.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    y.prototype.recycle.call(this, !0),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
m.prototype.toJSON = function() {

    return {

        style: this.style,
        size: this.size,
        constraint: this.constraint,
        dimToProfile: this.dimToProfile,
        vDim: this.vMarginDim.toJSON(),
        hDim: this.hMarginDim.toJSON()
    }
}
,
m.prototype.deserialize = function(e) {

    return this.style = e.style  ||  l.Circle,
    this.size = "number"  ==  typeof e.size ? e.size.toString() : e.size,
    this.constraint = e.constraint,
    this.dimToProfile = e.dimToProfile,
    e.vDim  &&  this.vMarginDim.deserialize(e.vDim),
    e.hDim  &&  this.hMarginDim.deserialize(e.hDim),
    this
}
,
m.prototype.dataForArtisan = function() {

    var e,
    t = this.position,
    n = 0,
    r = 0;
    return this.style   == =  l.Square ? (n = (e = o(this.boxSize.map((function(e) {

        return e / 2
    }
)), 2))[0],
r = e[1]) : n = this.circleSize / 2,
{

    x: t.x,
    y: t.y,
    size: n,
    height: r,
    style: this.style
}
}
,
m.prototype.holeShape = function() {

    var e,
    t,
    n = this.position;
    return this.style   == =  l.Circle ? (t = new g.WinPolygon).addCircle(n, this.circleSize / 2) : t = (e = g.PolygonCreator.Ins).rectangleShape.apply(e, a([n], this.boxSize)),
    [t,
        {

            fcolor: "none",
            stroke: this.selected ? p.ShapeColor.barHighlight : "black"
        }]
}
,
m.prototype.textShape = function() {

    var e = this.boundarySize / 2 + d.DrawParams.Ins.dimFontH / 2 + 16
    ,
    t = h.default.vector(0, this.constraint[1].direction   == =  u.Direction.Up ? e : -e);
    e = this.style   == =  l.Circle ? "φ" : "",
    t = new g.Text(e + this.size.toString(), this.position.translate(t));
    return this.selected  &&  (t.color = p.ShapeColor.barHighlight),
    t
}
,
m.prototype.dimIntersects = function(e, t) {

    var n = h.default.line(t, h.default.vector(0, 1))
    ,
    r = h.default.line(t, h.default.vector(1, 0));
    n = e.intersect(n),
    r = e.intersect(r);
    return {

        left: n.filter((function(e) {

            return e.leftTo(h.default.line(t, h.default.vector(-1, 0)))
        }
)).pop(),
right: n.filter((function(e) {

    return !e.leftTo(h.default.line(t, h.default.vector(-1, 0)))
}
)).pop(),
up: r.filter((function(e) {

    return e.leftTo(h.default.line(t, h.default.vector(0, -1)))
}
)).pop(),
down: r.filter((function(e) {

    return !e.leftTo(h.default.line(t, h.default.vector(0, -1)))
}
)).pop()
}
}
,
m.prototype.emitSettings = function(e) {

    e.eventBus.emit({

        type: f.EventType.glass_hole_settings,
        payload: new f.GlassHoleSettings(this, e)
    })
}
,
i = m;
function m(e, t, n) {

    void 0   == =  t  &&  (t = "100"),
    void 0   == =  n  &&  (n = l.Circle);
    var r = y.call(this, g.ShapeType.GLassHole, e.polygon)  ||  this;
    return r.glass = e,
    r.size = t,
    r.style = n,
    r.vshapes = [],
    r.shapes = [],
    r.vMarginDim = new g.Dimension(r),
    r.hMarginDim = new g.Dimension(r),
    r.constraint = [{

            direction: u.Direction.Left,
            distance: 0
        },
    {

        direction: u.Direction.Up,
        distance: 0
    }],
r.dimToProfile = !1,
r.selected = !1,
r.hidden = !1,
r.glass.add(r),
r.hMarginDim.tool = r.vMarginDim.tool = c.ToolType.editGlassHoleDim,
r
}
t.GlassHole = i
}
