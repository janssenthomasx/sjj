/**
 * Module: TopView
 * Original ID: 404
 * Exports: TopView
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
t.TopView = void 0;
var l,
h = s(n(0)),
c = n(5),
u = n(10),
p = n(17),
d = n(2),
f = n(8),
g = n(11),
y = n(13),
m = n(1);
l = m.Shape,
i(v, l),
v.optimize = function(e) {

    this.optimizeDefaultOffset(e),
    this.optimizeTowardNote(e),
    0  ! ==   e.length  &&  (e.forEach((function(t) {

        t.topView.updatePoly(),
        t.topView.draw(e[0].view),
        t.topView.refreshCornerPresent()
    }
)),
e[0].view.refresh())
}
,
v.optimizeDefaultOffset = function(e) {

    var t,
    n,
    r,
    i,
    o;
    0  ! ==   e.length  &&  (i = e[0].view,
    t = new h.default.Box,
    e.forEach((function(e) {

        t = t.merge(e.boxWithoutTransform()),
        e.connectWalls().forEach((function(e) {

            return t = t.merge(e.polygon.box)
        }
))
}
)),
n = i.shapeManager.totalWidthDim,
i = i.shapeManager.totalHeightDim,
n  &&  !isNaN(n.box.xmax)  &&  (t = t.merge(n.box)),
i  &&  !isNaN(i.box.xmax)  &&  (t = t.merge(i.box)),
r = new h.default.Box,
e.forEach((function(e) {

    e.topView.makeShapes(),
    r = r.merge(e.topView.box)
}
)),
i = Math.abs(r.ymin  ||  0),
o = h.default.vector(0, t.max.ymax + i + 5),
e.forEach((function(e) {

    return e.topView.defaultOffset = o
}
)))
}
,
v.optimizeTowardNote = function(e) {

    0  ! ==   e.length  &&  e.slice().sort((function(e, t) {

        return e.polygon.box.center.x - t.polygon.box.center.x
    }
)).forEach((function(e, t) {

    return e.topView.towardShown = 0   == =  t
}
))
}
,
Object.defineProperty(v.prototype, "box", {

    get: function() {

        var e, t = new h.default.Box, n = Number.MAX_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER;
        return this.shapes.forEach((function(e) {

            e = e[0].box,
            t = t.merge(e),
            e.ymin < n  &&  (n = e.ymin)
        }
)),
this.shapesOfText.forEach((function(e) {

    e = e.box,
    t = t.merge(e),
    e.ymin < r  &&  (r = e.ymin)
}
)),
n < r  &&  (t = t.merge(h.default.point(t.center.x, t.ymin - 50).box)),
!isNaN(t.xmax)  &&  this.gshape  &&  this.gshape.parent  &&  (e = this.getParentMatrices(),
t = new m.WinPolygon(t.toSegments()).clone().transform(d.Utils.applyMatrixMultiply(e)).box),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "frame", {

    get: function() {

        return this.host
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "bound", {

    get: function() {

        return this.frame.polygon.box
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "totalBound", {

    get: function() {

        var e = this.frame.boxWithoutTransform()
        , t = this.frame.view.shapeManager.totalWidthDim
        , n = this.frame.view.shapeManager.totalHeightDim;
        return t  &&  !isNaN(t.box.xmax)  &&  (e = e.merge(t.box)),
        n  &&  !isNaN(n.box.xmax)  &&  (e = e.merge(n.box)),
        this.frame.connectWalls().forEach((function(t) {

            return e = e.merge(t.polygon.box)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashProfileShape", {

    get: function() {

        return p.PolygonCreator.Ins.joinRelativePro([h.default.vector(0, f.DrawParams.Ins.tvProfileSize), h.default.vector(f.DrawParams.Ins.tvProfileSize, 0), h.default.vector(0, -f.DrawParams.Ins.tvProfileSize)], h.default.point(-f.DrawParams.Ins.tvProfileSize / 2, -f.DrawParams.Ins.tvProfileSize / 2))
    },
enumerable: !1,
configurable: !0
}),
v.prototype.makeShapes = function() {

    if (!this.polygon.isEmpty)
    return this.shapes = [],
    this.shapesOfText = [],
    f.DrawParams.Ins.withoutDims ? this : (this.hidden ? this.frame.remove(this) : this.frame.add(this),
    this.hidden ? this : (this.createFrameDiagram(),
    this.createSashesDiagram(),
    this.towardShown  &&  this.markInnerOuter(),
    void (this.frame.isCornerJoinerRoot()  &&  this.markFacedPosition())))
}
,
v.prototype.updatePoly = function(e) {

    var t;
    e  &&  (this.polygon = e),
    this.polygon.isEmpty  ||  (this.makeShapes(),
    t = this.defaultOffset.add(this.offset),
    this.shapes.forEach((function(e) {

        return e[0].translate(t)
    }
)),
this.shapesOfText.forEach((function(e) {

    return e.translate(t)
}
)))
}
,
v.prototype.refreshCornerPresent = function() {

    var e = this.frame.view;
    new g.FrameUtil(e).getFrameConnectedComponents(this.frame).forEach((function(t) {

        t instanceof m.CornerJoiner ? (t.draw(e),
        t.skewCornerFrame(t.skewAngle, t.skewValue, e, m.SkewPartEnum.TopView)) : t instanceof m.Connector  &&  t.skewTCorner()
    }
))
}
,
v.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    l.prototype.recycle.call(this, !1),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [],
this.shapes = []),
0  ! ==   this.vshapesOfText.length  &&  (this.vshapesOfText.forEach((function(e) {

    e.hide(),
    e.moveTo(e.getLayer())
}
)),
this.recycleFromGroup(this.vshapesOfText),
this.vshapesOfText = [],
this.shapesOfText = [])
}
,
v.prototype.translate = function(e) {

    this.shapes.forEach((function(t) {

        return t[0].translate(e)
    }
)),
this.shapesOfText.forEach((function(t) {

    return t.translate(e)
}
))
}
,
v.prototype.draw = function(e) {

    var t = this;
    this.color = d.ShapeColor.dim,
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
void 0   == =  this.gshape  &&  (this.gshape = f.Artisan.recycleGroup(e.activeLayer),
this.gshape.setAttr("data", {

    parent: this.host,
    type: "topView"
}),
this.gshape.moveTo(this.getParentGShape(e))),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshapes.length
    , o = i ? f.Artisan.recycleShape(n[0], e) : t.vshapes[r];
    n[1].fcolor  &&  "none"  ! ==   n[1].fcolor ? n[1].fcolor = t.color : n[1].fcolor = "none",
    n[1].stroke  &&  (n[1].stroke = t.color),
    o.setAttr("data", Object.assign({

        poly: n[0],
        drag: !0
    }, n[1])),
o.setAttr("robot", t),
o.setAttr("tool", c.ToolType.editTopViewDragRobot),
o.setAttr("hitFunc", (function(e) {

    return n[0].makeHitRegion(o, e)
}
)),
i  &&  (t.vshapes[r] = o).moveTo(t.gshape)
}
)),
this.vshapesOfText.splice(this.shapesOfText.length).forEach((function(e) {

    e.moveTo(e.getLayer()),
    e.hide()
}
)),
this.shapesOfText.forEach((function(n, r) {

    var i = r  >=  t.vshapesOfText.length
    , o = i ? f.Artisan.recycleShape(n, e) : t.vshapesOfText[r];
    n.color = t.color,
    o.setAttr("data", {

        poly: n
    }),
o.setAttr("robot", t),
o.setAttr("tool", c.ToolType.editTopViewDragRobot),
i  &&  (t.vshapesOfText[r] = o).moveTo(t.gshape)
}
))
}
,
v.prototype.toJSON = function() {

    return {

        offset: this.offset.toJSON(),
        hidden: this.hidden
    }
}
,
v.prototype.deserialize = function(e) {

    this.offset = e ? h.default.vector(e.offset.x, e.offset.y) : h.default.vector(),
    this.hidden = !(!e  ||  !e.hidden)  &&  e.hidden
}
,
v.prototype.createFrameDiagram = function() {

    var e,
    t,
    n;
    this.frame instanceof m.ThreedArcFrame ? (n = this.frame.threedChordLength,
    e = this.bound.center.x - n / 2,
    t = this.bound.center.x + n / 2,
    n = h.default.point(this.bound.center.x, 0),
    n = this.frame.arcFaceInner ? n.translate(h.default.vector(0, this.frame.threedHeight)) : n.translate(h.default.vector(0, -this.frame.threedHeight)),
    this.shapes.push(this.dashArc(h.default.point(e, 0), h.default.point(t, 0), n, 5)),
    this.shapes.push(this.line(h.default.point(e, 40), h.default.point(e, -40), 25)),
    this.shapes.push(this.line(h.default.point(t, 40), h.default.point(t, -40), 25))) : (this.shapes.push(this.dashLine(h.default.point(this.bound.xmin, 0), h.default.point(this.bound.xmax, 0), 5)),
    this.shapes.push(this.line(h.default.point(this.bound.xmin, 40), h.default.point(this.bound.xmin, -40), 25)),
    this.shapes.push(this.line(h.default.point(this.bound.xmax, 40), h.default.point(this.bound.xmax, -40), 25)))
}
,
v.prototype.createSashesDiagram = function() {

    var e = this
    ,
    t = this.frame.sashManager;
    a(t.sashes, t.kfcSashes, t.shadePushSashes).filter((function(e) {

        return e instanceof m.PushSash
    }
)).forEach((function(t) {

    var n = t.hardwareManager;
    (f.DrawParams.Ins.proUpDownOpenTopView ? n.isUpOpen  ||  n.isDownOpen : n.openDirection   == =  y.OpenDirection.Up  ||  n.openDirection   == =  y.OpenDirection.Down) ? e.pushSashShapeTrapezoid(t) : e.pushSashShape(t)
}
)),
a(t.doubleSashes, t.doubleKfcSashes, t.doubleShadePushSashes).forEach((function(t) {

    return e.doubleSashShape(t)
}
)),
t.slides.forEach((function(t) {

    return e.slideShape(t)
}
)),
a(t.folds, t.foldShades).forEach((function(t) {

    return e.foldShape(t)
}
))
}
,
v.prototype.markInnerOuter = function() {

    var e = f.DrawParams.Ins.enLangMode ? 320 : 220
    ,
    t = f.DrawParams.Ins.dimFontSize * (10 / 12)
    ,
    n = f.DrawParams.Ins.dimFontSize / 30
    ,
    r = h.default.point(this.bound.xmin, 0).translate(-e, 0)
    ,
    i = f.DrawParams.Ins.reverseInnerOuter ? f.DrawParams.Ins.lang("inside") : f.DrawParams.Ins.lang("outside");
    e = f.DrawParams.Ins.reverseInnerOuter ? f.DrawParams.Ins.lang("outside") : f.DrawParams.Ins.lang("inside"),
    n = new m.Text(i, r.translate(0, -(t / 2 + n)), m.TextAlign.Center, !0, f.DrawParams.Ins.dimFontSize / 2, !1);
    this.shapesOfText.push(n),
    t = new m.Text(e, r.translate(0, t / 2), m.TextAlign.Center, !0, f.DrawParams.Ins.dimFontSize / 2, !1),
    this.shapesOfText.push(t),
    n = this.line(r.translate(-(n.width / 2 + 10), 0), r.translate(n.width / 2 + 10, 0), 5),
    this.shapes.push(n)
}
,
v.prototype.markFacedPosition = function() {

    var e = new h.default.Box;
    this.shapes.forEach((function(t) {

        return e = e.merge(t[0].box)
    }
));
var t = e.ymax + 150
,
n = h.default.point(this.bound.center.x, 0)
,
r = (r = p.PolygonCreator.Ins.joinRelativePro([h.default.vector(-80, 80), h.default.vector(50, 0), h.default.vector(0, 100), h.default.vector(60, 0), h.default.vector(0, -100), h.default.vector(50, 0)])).translate(h.default.vector(r.box.center, n)).translate(h.default.vector(0, t))
,
i = new m.Text(f.DrawParams.Ins.lang("faced"), n.translate(0, t))
,
o = r.box.xmax - r.box.xmin;
n = i.width,
t = (50 + o + n) / 2;
r.translate(h.default.vector(o / 2 - t, 0)),
i.translate(h.default.vector(t - n / 2, 0)),
this.shapesOfText.push(i),
this.shapes.push([r, {

        fcolor: this.color,
        stroke: "none"
    }])
}
,
v.prototype.pushSashShape = function(e) {

    var t = e.polygon.box
    ,
    n = this.sashShapes(e)
    ,
    r = e.hardwareManager
    ,
    i = r.openDirection
    ,
    o = f.DrawParams.Ins.reverseInnerOuter ? this.reverseToward(r.openToward) : r.openToward;
    n.forEach((function(e) {

        var n, a, s;
        i  ! ==   y.OpenDirection.Up  &&  i  ! ==   y.OpenDirection.Down  &&  r.openDirection  ! ==   y.OpenDirection.None  &&  (r.openDirection  ! ==   y.OpenDirection.Float ? r.openDirection  ! ==   y.OpenDirection.Up_Rotate  &&  r.openDirection  ! ==   y.OpenDirection.Down_Rotate  &&  (r.openDirection  ! ==   y.OpenDirection.Left_Rotate  &&  r.openDirection  ! ==   y.OpenDirection.Right_Rotate ? (n = o   == =  y.OpenToward.Inward ? f.DrawParams.Ins.tvProfileSize / 2 : -f.DrawParams.Ins.tvProfileSize / 2,
        a = r.isLeftOpen ? h.default.point(t.xmin, n) : h.default.point(t.xmax, n),
        n = o   == =  y.OpenToward.Outward  &&  r.isRightOpen  ||  o   == =  y.OpenToward.Inward  &&  r.isLeftOpen ? -1 : 1,
        e[0].rotate(-n * (Math.PI / 180) * f.DrawParams.Ins.tvOpenDegree, a)) : (s = h.default.point(t.center.x, 0),
        a = r.openDirection   == =  y.OpenDirection.Right_Rotate ? -1 : 1,
        e[0].rotate(a * (Math.PI / 180) * f.DrawParams.Ins.tvOpenDegree, s))) : (s = 80 * (o   == =  y.OpenToward.Outward ? -1 : 1),
        e[0].translate(h.default.vector(0, s))))
    }
)),
this.shapes = this.shapes.concat(n)
}
,
v.prototype.pushSashShapeTrapezoid = function(e) {

    e = this.sashShapesTrapezoid(e),
    this.shapes = this.shapes.concat(e)
}
,
v.prototype.doubleSashShape = function(e) {

    var t = this;
    e.sashes.forEach((function(n, r) {

        t.pushSashShape(n),
        t.sashNumber(n, 0, e.expandHorizontally, r + 1, 200)
    }
))
}
,
v.prototype.foldShape = function(e) {

    var t = this
    ,
    n = []
    ,
    r = f.DrawParams.Ins.reverseInnerOuter ? this.reverseToward(e.openToward) : e.openToward
    ,
    i = r   == =  y.OpenToward.Inward ? f.DrawParams.Ins.tvProfileSize / 2 : -f.DrawParams.Ins.tvProfileSize / 2
    ,
    o = -1;
    e.sashes.slice(0, e.leftCount).forEach((function(s, l) {

        var c, u = s.polygon.box, p = t.sashShapes(s), d = h.default.point(l % 2  ==  0 ? u.xmin : u.xmax, i), g = (l % 2  ==  0 ? -1 : 1) * (r   == =  y.OpenToward.Inward ? 1 : -1);
        p.forEach((function(e) {

            return e[0].rotate(-g * (Math.PI / 180) * f.DrawParams.Ins.tvOpenDegree, d)
        }
)),
0 < l  &&  (c = t.groupBound(p).xmin,
p.forEach((function(e) {

    return e[0].translate(h.default.vector(o - c, 0))
}
))),
o = t.groupBound(p).xmax,
0 < l  &&  !e.expandHorizontally  ||  n.push.apply(n, a(p)),
t.sashNumber(s, 0, e.expandHorizontally, s.sashNumber, 200)
}
));
var s = -1;
e.sashes.slice(e.leftCount).reverse().forEach((function(o, l) {

    var c, u = o.polygon.box, p = t.sashShapes(o), d = h.default.point(l % 2  ==  1 ? u.xmin : u.xmax, i), g = (l % 2  ==  1 ? -1 : 1) * (r   == =  y.OpenToward.Inward ? 1 : -1);
    p.forEach((function(e) {

        return e[0].rotate(-g * (Math.PI / 180) * f.DrawParams.Ins.tvOpenDegree, d)
    }
)),
0 < l  &&  (c = t.groupBound(p).xmax,
p.forEach((function(e) {

    return e[0].translate(h.default.vector(s - c, 0))
}
))),
s = t.groupBound(p).xmin,
e.expandHorizontally  &&  n.push.apply(n, a(p)),
t.sashNumber(o, 0, e.expandHorizontally, o.sashNumber, 200)
}
)),
this.shapes = this.shapes.concat(n)
}
,
v.prototype.slideShape = function(e) {

    var t = this
    ,
    n = g.SlideOptions.Ins.options[e.appliedOptionIndex]
    ,
    r = (f.DrawParams.Ins.tvTrackMargin + f.DrawParams.Ins.tvProfileSize) / 2 * (n.tracksCount - 1)
    ,
    i = [];
    e.sashes.forEach((function(e, o) {

        var s = t.sashShapes(e)
        , l = (f.DrawParams.Ins.reverseInnerOuter ? n.tracksCount - e.trackIndex - 1 : e.trackIndex) * (f.DrawParams.Ins.tvProfileSize + f.DrawParams.Ins.tvTrackMargin);
        s.forEach((function(e) {

            e[0].translate(h.default.vector(0, l)),
            e[0].translate(h.default.vector(0, -r))
        }
)),
i.push.apply(i, a(s.map((function(e) {

    return e[0]
}
)))),
(e = t.shapes).push.apply(e, a(s)),
t.shapes.push()
}
));
var o = new h.default.Box;
i.forEach((function(e) {

    o = o.merge(e.polygon.box)
}
)),
e.sashes.forEach((function(n, r) {

    t.sashNumber(n, t.float(n, e), e.expandHorizontally, n.columnIndex, o.ymax + 165)
}
))
}
,
v.prototype.sashShapes = function(e) {

    var t = []
    ,
    n = (this.host.view.params.sash - f.DrawParams.Ins.tvProfileSize) / 2
    ,
    r = e.polygon.box.xmin + n
    ,
    i = e.polygon.box.xmax - n;
    n = this.sashProfileShape;
    return n.translate(h.default.vector(r - n.box.xmin, 0)),
    t.push([n, {

            fcolor: this.color,
            stroke: this.color
        }]),
(n = this.sashProfileShape).translate(h.default.vector(i - n.box.xmax, 0)),
t.push([n, {

        fcolor: this.color,
        stroke: this.color
    }]),
r = h.default.point(r + f.DrawParams.Ins.tvProfileSize, 0),
i = h.default.point(i - f.DrawParams.Ins.tvProfileSize, 0),
t.push(e.type   == =  m.ShapeType.Screen ? this.waveLine(r, i) : this.line(r, i)),
t
}
,
v.prototype.sashShapesTrapezoid = function(e) {

    var t = []
    ,
    n = (this.host.view.params.sash - f.DrawParams.Ins.tvProfileSize) / 2
    ,
    r = e.polygon.box.xmin + n
    ,
    i = e.polygon.box.xmax - n;
    n = this.sashProfileShape;
    return n.translate(h.default.vector(r - n.box.xmin, 0)),
    t.push([n, {

            fcolor: this.color,
            stroke: this.color
        }]),
(n = this.sashProfileShape).translate(h.default.vector(i - n.box.xmax, 0)),
t.push([n, {

        fcolor: this.color,
        stroke: this.color
    }]),
e.hardwareManager.isUpOpen ? t.push.apply(t, a(this.upSashTrapezoid(e))) : e.hardwareManager.isDownOpen  &&  t.push.apply(t, a(this.downSashTrapezoid(e))),
t
}
,
v.prototype.upSashTrapezoid = function(e) {

    var t = []
    ,
    n = (this.host.view.params.sash - f.DrawParams.Ins.tvProfileSize) / 2
    ,
    r = e.polygon.box.xmin + n
    ,
    i = e.polygon.box.xmax - n
    ,
    o = h.default.point(r + f.DrawParams.Ins.tvProfileSize, 0)
    ,
    a = h.default.point(i - f.DrawParams.Ins.tvProfileSize, 0);
    if (o.equalTo(a))
    return [];
    var s;
    n = (f.DrawParams.Ins.reverseInnerOuter ? this.reverseToward(e.hardwareManager.openToward) : e.hardwareManager.openToward)   == =  y.OpenToward.Inward ? 5 * f.DrawParams.Ins.tvProfileSize : 5 * -f.DrawParams.Ins.tvProfileSize,
    r = h.default.point(o.x + (a.x - o.x) / 6, n),
    i = h.default.point(o.x + (a.x - o.x) / 6 * 5, n);
    return e.type   == =  m.ShapeType.Screen ? (t.push(this.waveLineSimple(o, r)),
    t.push(this.waveLineSimple(r, i)),
    t.push(this.waveLineSimple(i, a))) : (t.push(this.line(o, r)),
    t.push(this.line(r, i)),
    t.push(this.line(i, a))),
    e.hardwareManager.isLeftOpen ? (s = h.default.point(o.x + (a.x - o.x) / 6, n / 2),
    e.type   == =  m.ShapeType.Screen ? t.push(this.waveLineSimple(o, s)) : t.push(this.line(o, s))) : e.hardwareManager.isRightOpen  &&  (s = h.default.point(o.x + (a.x - o.x) / 6 * 5, n / 2),
    e.type   == =  m.ShapeType.Screen ? t.push(this.waveLineSimple(s, a)) : t.push(this.line(s, a))),
    t
}
,
v.prototype.downSashTrapezoid = function(e) {

    var t = []
    ,
    n = (this.host.view.params.sash - f.DrawParams.Ins.tvProfileSize) / 2
    ,
    r = e.polygon.box.xmin + n
    ,
    i = e.polygon.box.xmax - n
    ,
    o = h.default.point(r + f.DrawParams.Ins.tvProfileSize, 0)
    ,
    a = h.default.point(i - f.DrawParams.Ins.tvProfileSize, 0);
    if (o.equalTo(a))
    return [];
    var s,
    l = (f.DrawParams.Ins.reverseInnerOuter ? this.reverseToward(e.hardwareManager.openToward) : e.hardwareManager.openToward)   == =  y.OpenToward.Inward ? 5 * f.DrawParams.Ins.tvProfileSize : 5 * -f.DrawParams.Ins.tvProfileSize,
    c = h.default.point(o.x + (a.x - o.x) / 6, 0);
    n = h.default.point(o.x, l),
    r = h.default.point(a.x, l),
    i = h.default.point(o.x + (a.x - o.x) / 6 * 5, 0);
    return e.type   == =  m.ShapeType.Screen ? (t.push(this.waveLineSimple(c, n)),
    t.push(this.waveLineSimple(n, r)),
    t.push(this.waveLineSimple(r, i))) : (t.push(this.line(c, n)),
    t.push(this.line(n, r)),
    t.push(this.line(r, i))),
    e.hardwareManager.isLeftOpen ? (s = h.default.point(o.x + (a.x - o.x) / 3, l / 2),
    e.type   == =  m.ShapeType.Screen ? t.push(this.waveLineSimple(c, s)) : t.push(this.line(c, s))) : e.hardwareManager.isRightOpen  &&  (s = h.default.point(o.x + (a.x - o.x) / 6 * 4, l / 2),
    e.type   == =  m.ShapeType.Screen ? t.push(this.waveLineSimple(i, s)) : t.push(this.line(i, s))),
    t
}
,
v.prototype.arc = function(e, t, n, r, i) {

    void 0   == =  r  &&  (r = 15),
    void 0   == =  i  &&  (i = {
    });
var o = new m.WinPolygon;
return o.add(u.ArcUtils.CreateArcFrom3Points(e, t, n)),
o.done(),
[o,
    Object.assign({

        stroke: this.color,
        strokeWidth: r
    }, i)]
}
,
v.prototype.reverseToward = function(e) {

    return e   == =  y.OpenToward.Inward ? y.OpenToward.Outward : y.OpenToward.Inward
}
,
v.prototype.line = function(e, t, n, r) {

    void 0   == =  n  &&  (n = 15),
    void 0   == =  r  &&  (r = {
    });
var i = new m.WinPolygon;
return i.add(h.default.segment(e, t)),
i.done(),
[i,
    Object.assign({

        stroke: this.color,
        strokeWidth: n
    }, r)]
}
,
v.prototype.dashLine = function(e, t, n) {

    return this.line(e, t, n = void 0   == =  n ? 15 : n, {

        dashed: !0
    })
}
,
v.prototype.dashArc = function(e, t, n, r) {

    return this.arc(e, t, n, r = void 0   == =  r ? 15 : r, {

        dashed: !0
    })
}
,
v.prototype.waveLine = function(e, t, n) {

    void 0   == =  n  &&  (n = 10);
    t = e.distanceTo(t)[0];
    for (var r = Math.round(t / 100), i = t / r, o = [], s = 0; s < r; s++) {

        var l = [h.default.vector(i / 4, 20),
            h.default.vector(i / 2, -40),
            h.default.vector(i / 4, 20)];
        o.push.apply(o, a(l))
    }
return t = p.PolygonCreator.Ins.joinRelativePro(o, h.default.point(), !1),
t.translate(h.default.vector(e.x, e.y)),
[t,
    {

        stroke: this.color,
        strokeWidth: n
    }]
}
,
v.prototype.waveLineSimple = function(e, t, n) {

    void 0   == =  n  &&  (n = 10);
    for (var r = e.distanceTo(t)[0], i = Math.round(r / 100), o = r / i, s = [], l = 0; l < i; l++) {

        var c = [h.default.vector(o / 4, 20),
            h.default.vector(o / 2, -40),
            h.default.vector(o / 4, 20)];
        s.push.apply(s, a(c))
    }
return r = p.PolygonCreator.Ins.joinRelativePro(s, h.default.point(), !1),
r.translate(h.default.vector(e.x, e.y)),
t = h.default.vector(h.default.point(), h.default.point(1, 0)).angleTo(h.default.vector(e, t)),
[r = r.rotate(t, e),
    {

        stroke: this.color,
        strokeWidth: n
    }]
}
,
v.prototype.groupBound = function(e) {

    var t = new h.default.Box;
    return e.forEach((function(e) {

        t = t.merge(e[0].box)
    }
)),
t
}
,
v.prototype.float = function(e, t) {

    var n = 0;
    return t.sashes.forEach((function(t) {

        t  ! ==   e  &&  (t.columnIndex  ! ==   e.columnIndex  ||  (t = f.DrawParams.Ins.reverseInnerOuter ? t.trackIndex > e.trackIndex : t.trackIndex < e.trackIndex,
        n = t ? 1 : -1))
    }
)),
n
}
,
v.prototype.sashNumber = function(e, t, n, r, i) {

    void 0   == =  r  &&  (r = -1),
    void 0   == =  i  &&  (i = 160),
    t = 80 * (t = void 0   == =  t ? 0 : t),
    r = (n = void 0   == =  n  ||  n) ? h.default.vector(0, i + t) : h.default.vector(t, i + 180 * r),
    r = h.default.point((e.polygon.box.xmin + e.polygon.box.xmax) / 2, 0).translate(r),
    this.numberWithBorder(e.sashNumber, r)
}
,
v.prototype.numberWithBorder = function(e, t) {

    var n = new m.WinPolygon;
    n.addCircle(t, f.DrawParams.Ins.dimFontSize / 2),
    this.shapes.push([n, {

            stroke: this.color,
            strokeWidth: 15,
            fcolor: "none"
        }]),
this.shapesOfText.push(new m.Text(e.toString(), t))
}
,
v.prototype.getParentGShape = function(e) {

    var t = this.host;
    if (t.gshape  &&  t.gshape.parent) {

        var n = t.gshape.parent.getAttr("data");
        if (!n)
        return t.gshape;
        if (n.hasOwnProperty("cornerJoiner"))
        return n.cornerJoiner.topViewGShape  ||  t.gshape
    }
return e.activeLayer
}
,
i = v;
function v(e) {

    var t = l.call(this, m.ShapeType.TopView, e.polygon)  ||  this;
    return t.host = e,
    t.color = "yellow",
    t.vshapes = [],
    t.shapes = [],
    t.vshapesOfText = [],
    t.shapesOfText = [],
    t.defaultOffset = h.default.vector(),
    t.offset = h.default.vector(),
    t.hidden = !1,
    t.towardShown = !0,
    t.hidden = f.DrawParams.Ins.topViewHidden,
    t.hidden  ||  (t.host.add(t),
    t.updatePoly(t.polygon)),
    t
}
t.TopView = i
}
