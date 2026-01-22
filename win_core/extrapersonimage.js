/**
 * Module: ExtraPersonImage
 * Original ID: 421
 * Exports: ExtraPersonImage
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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExtraPersonImage = void 0;
var s,
l = a(n(0)),
h = n(1),
c = n(1),
u = n(8),
p = n(17),
d = n(5),
f = n(2);
s = c.Shape,
i(g, s),
Object.defineProperty(g.prototype, "box", {

    get: function() {

        var e = new l.default.Box;
        return this.shapes.forEach((function(t) {

            return e = e.merge(t.box)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
g.prototype.hitBar = function(e, t) {

    return this.selected = this.shapes.some((function(t) {

        return t.contains(e)
    }
)),
this.draw(t),
this.selected
}
,
g.prototype.updatePoly = function() {

    return this.shapes = [],
    this.createShapes(),
    this
}
,
g.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    s.prototype.recycle.call(this),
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

    this.pt = this.pt.translate(e),
    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
g.prototype.toJSON = function() {

    return {

        pt: this.pt.toJSON(),
        fpt: this.fillerPatternType
    }
}
,
g.prototype.deserialize = function(e, t) {

    this.pt = l.default.point(e.pt.x, e.pt.y),
    this.fillerPatternType = e.fpt;
    e = d.ExtraPersonImageTool.getImageInfo(),
    e = o(e.get(this.fillerPatternType), 6);
    this.imageWidth = e[0],
    this.imageHeight = e[1],
    this.dimValue = e[2],
    this.dimPortion = e[3],
    this.heightVec = e[4],
    this.dimNameVec = e[5],
    this.updatePoly(),
    this.draw(t)
}
,
g.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
));
var n = this.selected ? "yellow" : "white"
,
r = f.ShapeColor.darkMode ? "yellow" : "black";
this.shapes.forEach((function(i, o) {

    var a = o  >=  t.vshapes.length
    , s = a ? u.Artisan.recycleShape(i, e) : t.vshapes[o];
    s.setAttr("tool", d.ToolType.editExtraPersonImage),
    s.setAttr("robot", t),
    s.setAttr("data", {

        poly: i,
        fcolor: f.FillPattern.Instance.Patterns.get(t.fillerPatternType),
        stroke: n,
        drag: !0
    }),
i instanceof h.Text  &&  (i.color = r),
s.moveToTop(),
a  &&  (t.vshapes[o] = s,
t.addToGroup([s]))
}
))
}
,
g.prototype.delete = function(e) {

    return !!this.selected  &&  (this.hideAssist(),
    this.remove(),
    !0)
}
,
Object.defineProperty(g.prototype, "scaleFactor", {

    get: function() {

        return this.dimValue / (this.imageHeight * this.dimPortion)
    },
enumerable: !1,
configurable: !0
}),
g.prototype.createShapes = function() {

    this.shapes = [];
    var e = this.scaleFactor
    ,
    t = this.imageWidth * e
    ,
    n = this.imageHeight * e
    ,
    r = p.PolygonCreator.Ins.joinRelative(this.pt, [l.default.vector(-t / 2, -n / 2), l.default.vector(0, n), l.default.vector(t, 0), l.default.vector(0, -n)]);
    this.shapes.push(r);
    var i = this.dimValue / 10;
    r = l.default.vector().add(l.default.vector(-t / 2, -n / 2)).add(this.heightVec.multiply(e)),
    r = new h.Text(i.toString() + "cm", this.pt.translate(r));
    this.shapes.push(r),
    r = u.DrawParams.Ins.lang("groundLevel"),
    e = l.default.vector().add(l.default.vector(-t / 2, -n / 2)).add(this.dimNameVec.multiply(e)),
    e = new h.Text(r, this.pt.translate(e), this.fillerPatternType   == =  f.FillPatternType.Man ? h.TextAlign.Left : h.TextAlign.Right),
    this.shapes.push(e)
}
,
i = g;
function g(e, t, n, r, i, o, a, h) {

    void 0   == =  e  &&  (e = f.FillPatternType.Man),
    void 0   == =  t  &&  (t = 0),
    void 0   == =  n  &&  (n = 0),
    void 0   == =  r  &&  (r = 1),
    void 0   == =  i  &&  (i = 0),
    void 0   == =  o  &&  (o = l.default.point()),
    void 0   == =  a  &&  (a = l.default.vector()),
    void 0   == =  h  &&  (h = l.default.vector());
    var u = s.call(this, c.ShapeType.ExtraPersonImage, new p.WinPolygon)  ||  this;
    return u.fillerPatternType = e,
    u.imageWidth = t,
    u.imageHeight = n,
    u.dimPortion = r,
    u.dimValue = i,
    u.pt = o,
    u.heightVec = a,
    u.dimNameVec = h,
    u.selected = !1,
    u.vshapes = [],
    u.shapes = [],
    u
}
t.ExtraPersonImage = i
}
