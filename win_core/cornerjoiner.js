/**
 * Module: CornerJoiner
 * Original ID: 406
 * Exports: CornerJoiner, SkewPartEnum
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
a = this  &&  this.__values  ||  function(e) {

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
s = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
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
t.CornerJoiner = t.SkewPartEnum = t.hostFramePos = void 0;
var h,
c,
u = l(n(0)),
p = n(5),
d = n(65),
f = n(2),
g = n(8),
y = n(11),
m = n(7),
v = n(1);
(n = h = t.hostFramePos  ||  (t.hostFramePos = {
}))[n.left = 0] = "left",
n[n.right = 1] = "right",
(n = c = t.SkewPartEnum  ||  (t.SkewPartEnum = {
}))[n.Body = 0] = "Body",
n[n.TopView = 1] = "TopView";
var w;
w = v.Couple,
i(b, w),
Object.defineProperty(b.prototype, "size", {

    get: function() {

        return this.profileSize * this.drawMode
    },
enumerable: !1,
configurable: !0
}),
b.prototype.box = function() {

    return w.prototype.box.call(this).merge(this.skewText.box).merge(this.profileSizeText.box)
}
,
b.prototype.resize = function(e) {

    var t = this;
    this.profileSize = e / this.drawMode;
    var n = new y.FrameUtil(this.view).getCoupleEdgeConnectedComponents(this, this.cornerEdge)
    ,
    r = new y.FrameUtil(this.view).getConnectedComponentsOnce(this.hostEdge, this)
    ,
    i = this.cornerEdge.start;
    this.updatePoly(this.rebuildPoly()),
    this.draw(this.view);
    e = this.cornerEdge.start;
    var o = u.default.vector(i, e);
    n = n.filter((function(e) {

        return !(0 < r.length  &&  r.some((function(t) {

            return t.frame.id   == =  e.id
        }
)))
}
));
n.forEach((function(e) {

    return e.translate(o)
}
)),
this.skewFrame(this.view),
n.forEach((function(e) {

    e instanceof b  &&  e.skewFrame(t.view)
}
)),
this.view.shapeManager.refreshDimStatus(),
this.view.refresh()
}
,
b.prototype.draw = function(e) {

    w.prototype.draw.call(this, e),
    void 0   == =  this.skewGShape  &&  (this.skewGShape = g.Artisan.recycleGroup(e.activeLayer),
    this.skewGShape.setAttr("data", {

        isCornerGroup: !0,
        cornerJoiner: this
    }),
e.activeLayer.add(this.skewGShape)),
void 0   == =  this.topViewGShape  &&  (this.topViewGShape = g.Artisan.recycleGroup(e.activeLayer),
this.topViewGShape.setAttr("data", {

    isCornerGroup: !0,
    cornerJoiner: this
}),
e.activeLayer.add(this.topViewGShape)),
this.vshapes.find((function(e) {

    return e.attrs.data.poly instanceof v.Text  &&  "skew"   == =  e.attrs.data.type
}
))  ||  ((t = g.Artisan.recycleShape(this.skewText, e)).setAttr("data", {

    poly: this.skewText,
    type: "skew"
}),
t.setAttr("robot", this),
t.setAttr("tool", p.ToolType.editSkewText),
this.vshapes.push(t));
var t,
n = this.vshapes.find((function(e) {

    return e.attrs.data.poly instanceof v.Text  &&  "profileSize"   == =  e.attrs.data.type
}
));
n  ||  ((t = g.Artisan.recycleShape(this.profileSizeText, e)).setAttr("data", {

    poly: this.profileSizeText,
    type: "profileSize"
}),
t.setAttr("robot", this),
t.setAttr("tool", p.ToolType.editCornerJoinerProfileSizeTextTool),
this.vshapes.push(t),
n = t),
this.profileSizeTextHidden  &&  (-1  ! ==   (t = this.vshapes.findIndex((function(e) {

    return e   == =  n
}
)))  &&  this.vshapes.splice(t, 1),
n.hide())
}
,
b.prototype.skewFrame = function(e) {

    this.skewCornerFrame(this.skewAngleForBody, this.skewValueForBody, e, c.Body),
    this.skewCornerFrame(this.skewAngle, this.skewValue, e, c.TopView),
    this.autoAlignTopviews()
}
,
Object.defineProperty(b.prototype, "toolType", {

    get: function() {

        return p.ToolType.editCornerJoiner
    },
enumerable: !1,
configurable: !0
}),
b.prototype.translate = function(e) {

    w.prototype.translate.call(this, e),
    this.skewText.translate(e),
    this.profileSizeText.translate(e)
}
,
b.prototype.hitBar = function(e, t) {

    return e = w.prototype.hitBar.call(this, e, t),
    e  &&  t.eventBus.emit({

        type: m.EventType.corner_joiner_settings,
        payload: new m.CornerJoinerSettings(this, t)
    }),
e
}
,
b.prototype.toJSON = function() {

    var e = w.prototype.toJSON.call(this);
    return e.hfp = this.hostFramePos,
    e.sa = this.skewAngle,
    e.sv = this.skewValue,
    e.sab = this.skewAngleForBody,
    e.svb = this.skewValueForBody,
    e.stp = this.skewText.position.toJSON(),
    e.pst = this.profileSizeText.position.toJSON(),
    e.psth = this.profileSizeTextHidden,
    e.dm = this.drawMode,
    e.sqc = this.squareCorner,
    e.pac = this.panoramicCorner,
    e
}
,
b.prototype.deserialize = function(e, t) {

    var n = this;
    return this.uid = e.uid  ||  0,
    this.colorManager.deserialize(e.cm, t, (function(e) {

        e  &&  (n.draw(e),
        e.activeLayer.draw())
    }
)),
void 0  ! ==   e.stp  &&  (this.skewText.position = u.default.point(e.stp.x, e.stp.y)),
void 0  ! ==   e.pst  &&  (this.profileSizeText.position = u.default.point(e.pst.x, e.pst.y),
this.profileSizeTextHidden = e.psth  ||  !1),
this.skewValue = e.sv,
this.skewAngle = e.sa,
void 0   == =  e.svb  ||  void 0   == =  e.sab ? (this.skewValueForBody = this.skewValue,
this.skewAngleForBody = this.skewAngle) : (this.skewValueForBody = e.svb,
this.skewAngleForBody = e.sab),
this.hostFramePos = e.hfp,
this.polygon = v.PolyParser.parse(e.polygon),
void 0  ! ==   e.dm  &&  (this.drawMode = e.dm),
this.profileSize = e.size / this.drawMode,
void 0  ! ==   e.st  &&  (this.screwTimes = e.st),
e.attrs  &&  (this.attrs = e.attrs),
this.squareCorner = e.sqc  ||  !1,
this.panoramicCorner = e.pac  ||  !1,
this.updatePoly(this.polygon),
e.dimW  &&  (this.dimForWidth.deserialize(e.dimW),
this.dimForWidth.forHeight = u.default.Utils.EQ_0(this.polygon.mulShape.tangentInStart().y),
void 0   == =  e.pst  &&  (this.dimForWidth.hidden = !0),
this.dimForWidth.updatePoly()),
this.draw(t),
this.robot = new d.CornerRobot(t),
this.robot.attachTo(this),
this.robot.updateByPortion(d.CornerRobot.getPortionFromAngle(this.skewAngleForBody, this)),
this.robot.hide(),
this
}
,
b.prototype.updateText = function() {

    g.DrawParams.Ins.withoutDims ? this.skewText.content = "" : (this.skewText.fontSize = g.DrawParams.Ins.dimFontSize,
    this.skewText.content = (Math.round(10 * this.skewAngle) / 10).toString(),
    this.skewText.analyseSize(),
    this.skewText.content  +=  "°"),
    this.skewText.position = this.textStartPt,
    this.profileSizeText.bold = !0,
    this.profileSizeText.fontSize = g.DrawParams.Ins.dimFontSize,
    this.profileSizeText.content = this.profileSize.toString(),
    this.profileSizeText.analyseSize(),
    this.profileSizeText.position = this.textStartPt.rotate(Math.PI, this.centerEdge.middle())
}
,
Object.defineProperty(b.prototype, "cornerEdge", {

    get: function() {

        return this.hostFramePos   == =  h.left ? this.outerEdges[1] : this.outerEdges[0]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "cornerFrame", {

    get: function() {

        var e = new y.FrameUtil(this.view).getIntersectFrames(this.cornerEdge, void 0);
        return 0 < e.length ? e[0] : void 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "outerEdges", {

    get: function() {

        return [this.shapes[0].edge(0), this.shapes[1].edge(2)]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "centerEdge", {

    get: function() {

        return this.shapes[0].edge(2)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "hostEdge", {

    get: function() {

        return this.hostFramePos   == =  h.left ? this.outerEdges[0] : this.outerEdges[1]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "hostFrame", {

    get: function() {

        var e = new y.FrameUtil(this.view).getIntersectFrames(this.hostEdge, void 0);
        return 0 < e.length ? e[0] : void 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(b.prototype, "textStartPt", {

    get: function() {

        var e = this.centerEdge.ps
        , t = this.centerEdge.pe;
        if (u.default.Utils.EQ_0(e.x - t.x)) {

            var n = u.default.point(e.x, Math.min(e.y, t.y)).translate(u.default.vector(0, -g.DrawParams.Ins.dimFontH))
            , r = v.SubFrame.findBy(this);
            return r ? n.translate(u.default.vector(0, -r.profileSize)) : n
        }
    return u.default.point(Math.min(e.x, t.x), e.y).translate(u.default.vector(-g.DrawParams.Ins.dimFontH, 0))
},
enumerable: !1,
configurable: !0
}),
b.prototype.getShapesFromPolygon = function(e) {

    var t = e.edges;
    if (4  ! ==   t.length)
    throw new Error("cannot set cornerJoiner shapes since the polygon dont has 4 edges");
    var n = f.Utils.vecDirPt(u.default.vector(t[0].start, t[0].end), this.size / 2, t[0].start)
    ,
    r = f.Utils.vecDirPt(u.default.vector(t[2].end, t[2].start), this.size / 2, t[2].end)
    ,
    i = t[0].start
    ,
    o = t[1].start;
    e = t[2].start,
    t = t[3].start;
    return [v.PolygonCreator.Ins.joinRelative(n, [u.default.vector(i.x - n.x, i.y - n.y), u.default.vector(t.x - i.x, t.y - i.y), u.default.vector(r.x - t.x, r.y - t.y), u.default.vector(n.x - r.x, n.y - r.y)], !0),
        v.PolygonCreator.Ins.joinRelative(o, [u.default.vector(n.x - o.x, n.y - o.y), u.default.vector(r.x - n.x, r.y - n.y), u.default.vector(e.x - r.x, e.y - r.y), u.default.vector(o.x - e.x, o.y - e.y)], !0)]
}
,
b.prototype.updatePoly = function(e) {

    w.prototype.updatePoly.call(this, e),
    e = o(this.getShapesFromPolygon(this.polygon), 2),
    this.shapes[0] = e[0],
    this.shapes[1] = e[1],
    this.updateText(),
    this.polygon.mulShape = this.polygon.edge(1)
}
,
b.prototype.showRobot = function(e) {

    void 0   == =  this.robot  &&  (this.robot = new d.CornerRobot(e)),
    this.highlighted ? this.robot.attachTo(this) : this.robot.hide()
}
,
b.prototype.isLoop = function(e, t) {

    var n,
    r,
    i = this;
    try {

        for (var o = a(e), s = o.next(); !s.done; s = o.next()) {

            var l = function(e) {

                if (!(e instanceof b))
                return "continue";
                var n = new y.FrameUtil(t).getCoupleEdgeConnectedComponents(e, e.cornerEdge)
                ,
                r = new y.FrameUtil(t).getConnectedComponentsOnce(e.hostEdge, e);
                return n.filter((function(e) {

                    return !(0 < r.length  &&  r.some((function(t) {

                        return t.frame.id   == =  e.id
                    }
            )))
        }
)).some((function(e) {

    return e.id   == =  i.id
}
)) ? {

    value: !0
} : void 0
}(s.value);
if ("object"  ==  typeof l)
return l.value
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (r = o.return)  &&  r.call(o)
} finally {

if (n)
throw n.error
}
}
return !1
}
,
b.prototype.skewCornerFrame = function(e, t, n, r) {

    var i = this
    ,
    o = this.skewValue;
    r   == =  c.TopView ? (this.skewAngle = e,
    this.skewValue = t) : (this.skewAngleForBody = e,
    this.skewValueForBody = t);
    var s = new y.FrameUtil(n).getCoupleEdgeConnectedComponents(this, this.cornerEdge)
    ,
    l = new y.FrameUtil(n).getConnectedComponentsOnce(this.hostEdge, this)
    ,
    h = s.filter((function(e) {

        return !(0 < l.length  &&  l.some((function(t) {

            return t.frame.id   == =  e.id
        }
)))
}
));
if (!this.isLoop(h, n)) {

    if (this.skewGShape  &&  this.skewGShape.children.forEach((function(e) {

        e.moveTo(n.activeLayer)
    }
)),
0 < h.length) {

    var p = this;
    try {

        for (var d = a(h), g = d.next(); !g.done; g = d.next())
        !function(e) {

            e.gshape.parent  &&  e.gshape.parent.id()  ! ==   p.skewGShape.id()  &&  e.gshape.remove(),
            n.shapeManager.walls.filter((function(t) {

                return y.EdgeFinder.Instance.isPolygonConnected(e.polygon, t.polygon)
            }
    )).forEach((function(e) {

        return i.skewGShape.add(e.gshape)
    }
)),
p.skewGShape.add(e.gshape)
}(g.value)
} catch (e) {

S = {

    error: e
}
} finally {

try {

    g  &&  !g.done  &&  (w = d.return)  &&  w.call(d)
} finally {

if (S)
throw S.error
}
}
var m = v.SubFrame.findBy(this);
if (!m  ||  (_ = m.parts.find((function(e) {

    return e.cornerJoinerId   == =  i.id
}
)))  &&  this.skewGShape.add(_.gshape),
this.gshape.parent  &&  this.skewGShape.moveTo(this.gshape.parent),
s = this.getMinPtOnSegment(h[0].polygon, this.cornerEdge),
s)
if (r   == =  c.Body) {

    var w = u.default.line(this.centerEdge.end, this.centerEdge.start)
    ,
    S = f.Utils.lineDirPt(w, t, u.default.point())
    ,
    _ = (m = S.x,
    S.y);
    r = f.Utils.edgeToLine(this.hostEdge),
    w = f.Utils.edgeToLine(this.cornerEdge),
    S = u.default.line(this.hostEdge.middle(), this.cornerEdge.middle()),
    r = r.intersect(S)[0],
    S = w.intersect(S)[0];
    if (r.x > S.x  &&  (_ = -_),
    r.y > S.y  &&  (m = -m),
    this.skewGShape.skewX(m),
    this.skewGShape.x(-s.y * m),
    this.skewGShape.skewY(_),
    this.skewGShape.y(-s.x * _),
    !f.Utils.isSegVertical(this.cornerEdge))
    return;
    this.applyScale(_, s),
    this.applyTopView(o, h.filter((function(e) {

        return e instanceof v.Frame
    }
)), n);
var P = !1;
h.forEach((function(e) {

    var t, r, i;
    e instanceof b  &&  (P  ||  (t = e.getParentMatrices(),
    r = e.hostEdge.end,
    i = e.textStartPt,
    t = r.transform(f.Utils.applyMatrixMultiply(t)),
    r = u.default.vector(t.x - r.x, t.y - r.y),
    i = u.default.vector(e.skewText.position, i),
    i = r.add(i),
    e.skewText.translate(i),
    e.profileSizeText.translate(i),
    P = !0),
    e.skewCornerFrame(e.skewAngleForBody, e.skewValueForBody, n, c.Body))
}
))
} else {

if (!f.Utils.isSegVertical(this.cornerEdge))
return;
this.applyTopView(t, h.filter((function(e) {

    return e instanceof v.Frame
}
)), n),
h.forEach((function(e) {

    e instanceof b  &&  e.skewCornerFrame(e.skewAngle, e.skewValue, n, c.TopView)
}
))
}
}
n.activeLayer.clearCache()
}
}
,
b.prototype.autoAlignTopviews = function() {

    var e = this
    ,
    t = new y.FrameUtil(this.view)
    ,
    n = s(t.getCoupleEdgeConnectedComponents(this, this.hostEdge), [this], t.getCoupleEdgeConnectedComponents(this, this.cornerEdge));
    t = n.filter((function(e) {

        return e instanceof b
    }
)),
n = n.filter((function(e) {

    return e instanceof v.Frame
}
));
v.TopView.optimizeDefaultOffset(n),
t.forEach((function(t) {

    return t.skewCornerFrame(t.skewAngle, t.skewValue, e.view, c.TopView)
}
)),
n.forEach((function(t) {

    t.topView.updatePoly(),
    t.topView.draw(e.view)
}
)),
this.view.refresh()
}
,
b.prototype.applyScale = function(e, t) {

    var n = Math.atan(e);
    n = Math.cos(n);
    this.skewGShape.scaleX(n),
    this.skewGShape.x(t.x * (1 - n)),
    this.skewGShape.y(-e * n * t.x)
}
,
b.prototype.applyTopView = function(e, t, n) {

    var r = n.activeLayer;
    this.topViewGShape  &&  this.topViewGShape.children.forEach((function(e) {

        e.attrs.data.parent  &&  e.attrs.data.parent.gshape  &&  (r = e.attrs.data.parent.gshape),
        e.moveTo(r)
    }
));
try {

    for (var i = a(t), o = i.next(); !o.done; o = i.next()) {

        var s = o.value;
        s.topView.gshape  &&  s.topView.gshape.moveTo(this.topViewGShape)
    }
} catch (e) {

h = {

    error: e
}
} finally {

try {

    o  &&  !o.done  &&  (l = i.return)  &&  l.call(i)
} finally {

if (h)
throw h.error
}
}
var l,
h,
c,
p = 2 * Math.atan(e),
d = t[0];
d  &&  d.topView.gshape  &&  (c = d.topView.defaultOffset.add(d.topView.offset),
n = Math.cos(p),
l = Math.sin(p),
h = -Math.sin(p),
t = Math.cos(p),
p = d.topView.bound.xmin,
d.polygon.box.center.x < this.polygon.box.center.x  &&  (p = d.topView.bound.xmax),
c = c.y,
c = f.Utils.applyMatrixMultiply([u.default.matrix(1, 0, 0, 1, -p, -c), u.default.matrix(n, l, h, t, 0, 0), u.default.matrix(1, 0, 0, 1, p, c)]),
(d = d.topView.gshape.getTransform()).m[0] = c.a,
d.m[1] = c.b,
d.m[2] = c.c,
d.m[3] = c.d,
d.m[4] = c.tx,
d.m[5] = c.ty,
this.gshape.parent  &&  this.gshape.parent.attrs.data  &&  this.gshape.parent.attrs.data.isCornerGroup  &&  this.topViewGShape.moveTo(this.gshape.parent.attrs.data.cornerJoiner.topViewGShape),
this.topViewGShape._setTransform(d.decompose()))
}
,
b.prototype.getMinPtOnSegment = function(e, t) {

    var n,
    r = e.edges;
    e = f.Utils.edgeToLine(t);
    if (r.forEach((function(e) {

        e instanceof u.default.Segment  &&  f.Utils.segCoincide(e, t)  &&  (n = e)
    }
)),
void 0  ! ==   n  &&  (r = u.default.vector(t.start, t.end).normalize(),
e = u.default.vector(n.start.projectionOn(e), n.end.projectionOn(e)),
!e.equalTo(u.default.vector())))
return e.normalize().equalTo(r) ? n.end : n.start
}
,
b.create = function(e, t, n, r, i) {

    return void 0   == =  n  &&  (n = h.left),
    i = new ((i = void 0   == =  i ? v.ShapeType.CornerJoiner : i)   == =  v.ShapeType.WallCornerJoiner ? v.WallCornerJoiner : i   == =  v.ShapeType.PanoramicCornerJoiner ? v.PanoramicCornerJoiner : b)(new v.WinPolygon, r),
    r = e.projectionOn(u.default.line(t.start, t.end)),
    e = u.default.vector(e, r).normalize(),
    r = f.Utils.vecDirPt(e, i.size, t.start),
    e = f.Utils.vecDirPt(e, i.size, t.end),
    t = new v.WinPolygon([u.default.segment(t.end, e), u.default.segment(e, r), u.default.segment(r, t.start), u.default.segment(t.start, t.end)]),
    i.polygon = t,
    i.hostFramePos = n,
    i.polygon.mulShape = i.polygon.edge(1),
    n = o(i.getShapesFromPolygon(t), 2),
    t = n[0],
    n = n[1],
    i.shapes.push(t, n),
    n = d.CornerRobot.getPortionFromAngle(i.skewAngle, i),
    -1  <=  n  &&  n  <=  1  &&  ((n = o(d.CornerRobot.getSkewInfo(n, i), 3))[0],
    n[1],
    n = n[2],
    i.skewValue = n),
    i.updateText(),
    i.dimForWidth.forHeight = u.default.Utils.EQ_0(i.polygon.mulShape.tangentInStart().y),
    i.dimForWidth.hidden = !0,
    i.dimForWidth.updatePoly(),
    i
}
,
b.createFromNearest = function(e, t, n) {

    void 0   == =  n  &&  (n = v.ShapeType.CornerJoiner);
    var r = new y.FrameUtil(t)
    ,
    i = o(r.getNearestFrame(e), 3)
    ,
    a = i[0];
    e = i[1];
    if (i[2],
    a  &&  e  &&  !r.isCoincidedCouple(a))
    return i = h.left,
    r = e.polygon.box.center,
    r.leftTo(u.default.line(a.start, a.end)) ? (e = a.reverse(),
    b.create(r, e, i, t, n)) : b.create(r, a, i, t, n)
}
,
b.prototype.updateSkewAngle = function(e, t, n) {

    var r = d.CornerRobot.getPortionFromAngle(e, this);
    e = o(d.CornerRobot.getSkewInfo(r, this), 3),
    r = e[0],
    e[1],
    e = e[2];
    void 0   == =  this.robot  &&  (this.robot = new d.CornerRobot(t)),
    void 0   == =  this.robot.hostShape  &&  (this.robot.attachTo(this),
    this.robot.hide()),
    this.skewCornerFrame(r, e, t, n),
    this.autoAlignTopviews(),
    this.updatePoly(this.polygon),
    this.draw(t)
}
,
b.prototype.rebuildPoly = function() {

    var e = this.polygon.edges
    ,
    t = e[0].start
    ,
    n = this.size
    ,
    r = f.Utils.vecDirPt(u.default.vector(e[0].start, e[0].end), n, e[0].start)
    ,
    i = e[2].end;
    e = f.Utils.vecDirPt(u.default.vector(e[0].start, e[0].end), n, e[2].end);
    return new v.WinPolygon([u.default.segment(t, r), u.default.segment(r, e), u.default.segment(e, i), u.default.segment(i, t)])
}
,
b.prototype.delete = function(e) {

    return !!this.highlighted  &&  (this.hideAssist(),
    this.remove(),
    0 < new y.FrameUtil(e).getIntersectFrames(this.cornerEdge, void 0).length  &&  (this.skewGShape  &&  (this.skewGShape.children.forEach((function(t) {

        return t.moveTo(e.activeLayer)
    }
)),
this.skewGShape.hide()),
this.topViewGShape  &&  (this.topViewGShape.children.forEach((function(e) {

    var t = e.getAttr("data");
    t  &&  t.parent  &&  t.parent.gshape  &&  e.moveTo(t.parent.gshape)
}
)),
this.topViewGShape.hide())),
!0)
}
,
i = b;
function b(e, t, n) {

    return void 0   == =  n  &&  (n = v.ShapeType.CornerJoiner),
    n = w.call(this, e, n, t)  ||  this,
    n.view = t,
    n.hostFramePos = h.left,
    n.skewAngle = 90,
    n.skewValue = 1,
    n.skewAngleForBody = 180,
    n.skewValueForBody = 0,
    n.profileSize = n.params.cornerJoiner,
    n.drawMode = g.DrawParams.Ins.cornerJoinersAreaX2 ? 2 : 1,
    n.squareCorner = !1,
    n.panoramicCorner = !1,
    n.skewText = new v.Text("180°"),
    n.profileSizeText = new v.Text(n.profileSize.toString()),
    n.profileSizeTextHidden = !1,
    n.profileSizeText.bold = !0,
    n.skewText.color = f.ShapeColor.darkMode ? "yellow" : f.ShapeColor.dim,
    n.profileSizeText.color = f.ShapeColor.darkMode ? "yellow" : f.ShapeColor.dim,
    n
}
t.CornerJoiner = i
}
