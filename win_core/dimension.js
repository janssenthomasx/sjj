/**
 * Module: Dimension
 * Original ID: 348
 * Exports: Dimension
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
t.Dimension = void 0;
var l,
h = s(n(0)),
c = n(5),
u = n(2),
p = n(17),
d = n(8),
f = n(1);
l = f.Shape,
i(g, l),
Object.defineProperty(g.prototype, "dimShow", {

    get: function() {

        return !this.hidden
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "box", {

    get: function() {

        var e = new h.default.Box;
        return this.hidden  ||  this.shapes.forEach((function(t) {

            t.forEach((function(t) {

                e = e.merge(t.box)
            }
    ))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "value", {

    get: function() {

        return this.length
    },
set: function(e) {
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "length", {

    get: function() {

        var e = this.from.distanceTo(this.to)[0];
        return Math.round(100 * e) / 100
    },
enumerable: !1,
configurable: !0
}),
g.prototype.applyDiff = function(e) {

    h.default.Utils.EQ_0(e - this.value)  ||  this.onEdit(e, this.value)
}
,
g.prototype.onEdit = function(e, t) {
}
,
g.prototype.updatePoly = function() {

    return this.reset(),
    this.ignoreCreating()  ||  (this.locate(),
    this.createShapes()),
    this
}
,
g.prototype.ignoreCreating = function() {

    return d.DrawParams.Ins.withoutDims  ||  this.hidden
}
,
g.prototype.reset = function() {

    this.shapes = [],
    this.host  &&  (this.hidden ? this.host.remove(this) : this.host.add(this))
}
,
g.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    l.prototype.recycle.call(this),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
g.prototype.translate = function(e) {

    this.from = this.from.translate(e),
    this.to = this.to.translate(e),
    this.shapes.forEach((function(t) {

        return t.forEach((function(n, r) {

            return t[r] = n.translate(e)
        }
))
}
))
}
,
g.prototype.toJSON = function() {

    return {

        name: this.name,
        from: this.from.toJSON(),
        to: this.to.toJSON(),
        hidden: this.hidden,
        offset: this.offset.toJSON()
    }
}
,
g.prototype.deserialize = function(e, t) {

    this.name = e.name  ||  "",
    this.from = e.from  &&  null  ! ==   e.from.x  &&  null  ! ==   e.from.y ? h.default.point(e.from.x, e.from.y) : h.default.point(),
    this.to = e.to  &&  null  ! ==   e.to.x  &&  null  ! ==   e.to.y ? h.default.point(e.to.x, e.to.y) : h.default.point(),
    this.hidden = e.hidden,
    this.offset = h.default.vector(e.offset.x, e.offset.y)
}
,
g.prototype.cloneFrom = function(e) {

    return this.from = e.from.clone(),
    this.to = e.to.clone(),
    this.offset = e.offset.clone(),
    this.hidden = e.hidden,
    this.name = e.name,
    this
}
,
g.prototype.draw = function(e, t) {

    var n = this;
    (t = void 0  ! ==   t  &&  t)  ||  (this.displayLength = void 0),
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(t, r) {

    var i = r  >=  n.vshapes.length
    , o = i ? d.Artisan.recycleShape(t, e) : n.vshapes[r];
    o.moveToTop(),
    o.setAttr("tool", n.tool),
    o.setAttr("robot", n),
    o.setAttr("data", {

        segs: t,
        stroke: u.ShapeColor.darkMode ? "yellow" : "blue",
        drag: !0,
        dimInfo: n
    }),
i  &&  (n.vshapes[r] = o,
(r = n.top).gshape  &&  r.gshape.add(o))
}
))
}
,
g.prototype.locate = function() {
}
,
g.prototype.createShapes = function() {

    var e = this
    ,
    t = h.default.segment(this.from, this.to).translate(this.offset)
    ,
    n = [t.start,
        t.end].map((function(n) {

        var r = t.tangentInStart().rotate90CW();
        return h.default.segment(h.default.point(n.x, n.y).translate(r.multiply(-e.sideLength)), h.default.point(n.x, n.y).translate(r.multiply(e.sideLength)))
    }
));
return this.shapes = [a(n, [t])],
this
}
,
i = g;
function g(e, t, n) {

    void 0   == =  t  &&  (t = h.default.point()),
    void 0   == =  n  &&  (n = h.default.point());
    var r = l.call(this, f.ShapeType.Dim, new p.WinPolygon)  ||  this;
    return r.host = e,
    r.from = t,
    r.to = n,
    r.tool = c.ToolType.editDimension,
    r.name = "",
    r.offset = h.default.vector(),
    r.hidden = !1,
    r.shapes = [],
    r.vshapes = [],
    r.sideLength = 30,
    r
}
t.Dimension = i
}
