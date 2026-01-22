/**
 * Module: Glass
 * Original ID: 357
 * Exports: Glass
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
t.Glass = void 0;
var l,
h = s(n(0)),
c = n(10),
u = n(11),
p = n(8),
d = n(2),
f = n(1);
l = f.Area,
i(g, l),
Object.defineProperty(g.prototype, "withTheft", {

    get: function() {

        var e = this
        , t = this.host;
        return t instanceof f.Frame  &&  !!t.sashManager.thefts.find((function(t) {

            return t.polyId.equalTo(e.polygon.polyId)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "colorManager", {

    get: function() {

        return this.topFrame.colorManager
    },
enumerable: !1,
configurable: !0
}),
g.prototype.highlight = function(e) {

    d.DisplayUtils.highlight(e, this.vshape[this.vshape.length - 1], d.ShapeColor.getGlass(this.where, !0))
}
,
Object.defineProperty(g.prototype, "highlighted", {

    get: function() {

        return d.DisplayUtils.isHighlight(this.vshape[this.vshape.length - 1])
    },
enumerable: !1,
configurable: !0
}),
g.prototype.delete = function() {

    var e = this;
    this.holes = this.holes.filter((function(t) {

        return !t.selected  ||  (t.recycle(!0),
        e.remove(t),
        !1)
    }
)),
this.bead  &&  (this.bead.highlight(!1),
this.bead.hideAssist())
}
,
g.prototype.makeHole = function(e, t) {

    t = new f.GlassHole(this, t),
    t.locate(e),
    this.holes.push(t)
}
,
g.prototype.polygonWithBars = function() {

    var e = this.topFrame
    ,
    t = this.polygon.edges
    ,
    n = e.frameManager.bars
    ,
    r = e.mulManager.bars;
    t = t.map((function(t, i) {

        if (!(t instanceof h.default.Segment))
        return 0;
        var o = 0
        , a = u.EdgeFinder.Instance.findConnectedEdge(t, n).bar;
        return a ? o = e.frameManager.getEdgeWidth(a.polyId.idx) : (t = u.EdgeFinder.Instance.findConnectedEdge(t, r).bar)  &&  (o = e.mulManager.splitter.lineProfileSizes[t.polyId.idx]),
        o
    }
));
return this.findOutterPoly(this.polygon, t)
}
,
g.prototype.findOutterPoly = function(e, t) {

    return new f.WinPolygon(c.Frametify.findParallelEdges(e.edges, t, !1, e.orientation, !0))
}
,
g.prototype.updatePoly = function() {

    l.prototype.updatePoly.call(this),
    this.shapes = [],
    this.renderPolygon = this.makeRenderPolygon(),
    this.withShade  &&  this.makeShadeShape(),
    this.makeGlassShape(),
    this.holes.forEach((function(e) {

        e.updatePoly()
    }
));
var e = d.Utils.centroidOfPolygon(this.renderPolygon);
this.serial  &&  (this.serial.position = e,
this.serial.updatePoly()),
e = p.DrawParams.Ins.withoutGlassSerial  ||  !this.serial ? e : this.serial.position.translate(0, .75 * p.DrawParams.Ins.labelFontSize + 20),
this.fixedSpec  &&  (this.fixedSpec.position = e,
this.fixedSpec.updatePoly()),
this.spec  &&  (this.spec.position = e,
this.spec.updatePoly())
}
,
g.prototype.toJSON = function() {

    return Object.assign(l.prototype.toJSON.call(this), {

        ws: this.withShade,
        hs: this.holes.map((function(e) {

            return e.toJSON()
        }
))
})
}
,
g.prototype.deserialize = function(e) {

    var t = this;
    l.prototype.deserialize.call(this, e),
    e.ws  &&  (this.withShade = e.ws),
    e.hs  &&  (this.holes = e.hs.map((function(e) {

        return new f.GlassHole(t).deserialize(e)
    }
)))
}
,
g.prototype.draw = function(e) {

    var t = this;
    this.updatePoly(),
    l.prototype.draw.call(this, e),
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
));
var n = this.holes.filter((function(e) {

    return !e.hidden
}
)).map((function(e) {

    return e.dataForArtisan()
}
));
this.shapes.forEach((function(r, i) {

    var o = i  >=  t.vshape.length
    , a = o ? p.Artisan.recycleShape(r[0], e) : t.vshape[i];
    a.setAttr("data", {

        poly: r[0],
        fcolor: r[1].fcolor,
        drag: !1,
        holes: n,
        stroke: d.ShapeColor.windowStrokeColor,
        strokeWidth: p.DrawParams.Ins.windowStrokeWidth
    }),
a.setAttr("robot", t),
o  &&  (t.vshape[i] = a,
t.gshape ? t.gshape.add(a) : t.addToGroup([a]))
}
)),
e.isDragging  ||  (this.serial  &&  this.serial.draw(e),
this.fixedSpec  &&  this.fixedSpec.draw(e),
this.spec  &&  this.spec.draw(e),
this.withTurningFrameLabel  &&  this.withTurningFrameLabel.draw(e)),
this.holes.forEach((function(t) {

    return t.draw(e)
}
))
}
,
g.prototype.hitArea = function(e, t) {

    return this.holes.map((function(n) {

        return n.hit(e, t)
    }
)).some((function(e) {

    return e
}
)) ? d.HitResult.GlassHole : l.prototype.hitArea.call(this, e, t)
}
,
g.prototype.makeGlassShape = function() {

    this.shapes.push([this.renderPolygon, {

            fcolor: this.colorManager.glass
        }])
}
,
g.prototype.makeShadeShape = function() {

    for (var e, t = this.renderPolygon.clone(), n = t.box, r = n.center, i = .33 * (n.ymax - n.ymin), o = Math.round(i / 32.5), s = this.colorManager.barNormal, l = [], c = 0; c < o; c++) {

        var u = h.default.line(h.default.point(r.x, n.ymin + 32.5 * (c + 1)), h.default.vector(0, 1))
        ,
        p = t.intersect(u);
        if (p.length < 2)
        break;
        var d = h.default.segment(p[0], p[1]);
        u = d.middle(),
        p = d.length,
        p = f.PolygonCreator.Ins.rectangleShape(u, p, c   == =  o - 1 ? 15 : 5);
        l.push([p, {

                fcolor: s
            }]),
    e = d
}
var g = [];
i = (n.xmax - n.xmin) / 5;
[n.xmin + i,
    n.xmax - i].forEach((function(n) {

    var i = h.default.line(h.default.point(n, r.y), h.default.vector(1, 0));
    n = t.intersect(i);
    n.length < 2  ||  (n.sort((function(e, t) {

        return e.y - t.y
    }
)),
n[1].y = e.start.y,
n = (i = h.default.segment(n[0], n[1])).middle(),
i = i.length,
i = f.PolygonCreator.Ins.rectangleShape(n, 10, i),
g.push([i, {

        fcolor: s
    }]))
}
)),
(i = this.shapes).push.apply(i, a(g, l))
}
,
Object.defineProperty(g.prototype, "Zindex", {

    get: function() {

        return d.DisplayUtils.sortTheftZIndexes(this)
    },
enumerable: !1,
configurable: !0
}),
i = g;
function g() {

    var e = null  ! ==   l  &&  l.apply(this, arguments)  ||  this;
    return e.shapes = [],
    e.withShade = !1,
    e.holes = [],
    e
}
t.Glass = i
}
