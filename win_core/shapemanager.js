/**
 * Module: ShapeManager
 * Original ID: 457
 * Exports: ShapeManager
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
o = this  &&  this.__values  ||  function(e) {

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
a = this  &&  this.__read  ||  function(e, t) {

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
s = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(a(arguments[t]));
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
t.ShapeManager = void 0;
var h,
c = l(n(0)),
u = n(17),
p = n(8),
d = n(7),
f = n(13),
g = n(2),
y = n(1),
m = n(11);
h = f.ShapeActor,
i(v, h),
Object.defineProperty(v.prototype, "cornerJoiners", {

    get: function() {

        return this.couples.filter((function(e) {

            return e instanceof y.CornerJoiner
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "connectors", {

    get: function() {

        return this.couples.filter((function(e) {

            return e instanceof y.Connector
        }
))
},
enumerable: !1,
configurable: !0
}),
v.prototype.setFrameSerials = function(e) {

    if (this.shapem.length  ! ==   e.length)
    throw new Error("Invalid frame serials.");
    this.shapem.forEach((function(t, n) {

        t.serialString = e[n]
    }
)),
this.view.refresh()
}
,
v.prototype.hitBar = function(e, t) {

    var n,
    r,
    i,
    a = this,
    s = !1,
    l = !1;
    this.view.dragRob.hitBar(e)  ||  this.view.dragRob.hide(),
    this.notes.forEach((function(t) {

        t.hitNote(e, a.view)  &&  (s = !0)
    }
));
var h = this.shapem.slice().sort((function(e, t) {

    return t.gshape.zIndex() - e.gshape.zIndex()
}
));
try {

    for (var c = o(h), u = c.next(); !u.done; u = c.next()) {

        var p = u.value
        ,
        f = p.hitBar(e, this.view)
        ,
        g = p.polygon.boundary.contains(e);
        if (g  &&  (i = p.uid),
        l = l  ||  g,
        f  &&  !s  &&  (s = !0,
        this.view.dragRob.attachTo(p),
        p.atTCorner))
        break
    }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (r = c.return)  &&  r.call(c)
} finally {

if (n)
throw n.error
}
}
this.view.eventBus.emit({

    type: d.EventType.frame_hit,
    payload: {

        frameUid: i
    }
}),
l  ||  t ? s  &&  this.walls.forEach((function(e) {

    return e.hideAssist()
}
)) : this.walls.forEach((function(t) {

    t.hitWall(e, a.view)  &&  !s  &&  (s = !0,
    a.view.dragRob.attachTo(t),
    a.emitWallSetting(t))
}
));
var y = !1;
this.subFrames.forEach((function(t) {

    t = t.hitBar(e),
    t  &&  (y = t)
}
));
var m = !1;
this.couples.forEach((function(t) {

    t.hideAssist(),
    t.hitBar(e, a.view)  &&  (m = !0)
}
));
var v = !1;
this.shapem.forEach((function(t) {

    t.extraDimManager.extraDims.forEach((function(t) {

        t.hitBar(e, a.view)  &&  (v = !0)
    }
))
}
));
var w = !1;
return this.extraPersonImages.forEach((function(t) {

    t.hitBar(e, a.view)  &&  (w = !0)
}
)),
this.view.refresh(),
s  ||  m  ||  v  ||  w  ||  y
}
,
v.prototype.emitWallSetting = function(e) {

    this.view.eventBus.emit({

        type: d.EventType.wall_settings,
        payload: new d.WallSettings(e, this.view)
    })
}
,
v.prototype.snapVertex = function(e, t) {

    var n,
    r,
    i,
    a;
    try {

        for (var s = o(this.shapem), l = s.next(); !l.done; l = s.next())
        if (h = l.value.snapVertex(e, t))
        return h
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    l  &&  !l.done  &&  (r = s.return)  &&  r.call(s)
} finally {

if (n)
throw n.error
}
}
try {

    for (var h, c = o(this.walls), u = c.next(); !u.done; u = c.next())
    if (h = u.value.snapVertex(e, t))
    return h
} catch (e) {

i = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (a = c.return)  &&  a.call(c)
} finally {

if (i)
throw i.error
}
}
}
,
v.prototype.snapEdge = function(e, t, n) {

    var r,
    i,
    a,
    s,
    l,
    h;
    try {

        for (var c = o(this.shapem), u = c.next(); !u.done; u = c.next())
        if (f = u.value.snapEdge(e, t, n))
        return f
    } catch (e) {

    r = {

        error: e
    }
} finally {

try {

    u  &&  !u.done  &&  (i = c.return)  &&  i.call(c)
} finally {

if (r)
throw r.error
}
}
try {

    for (var p = o(this.walls), d = p.next(); !d.done; d = p.next())
    if (f = d.value.snapEdge(e, t, n))
    return f
} catch (e) {

a = {

    error: e
}
} finally {

try {

    d  &&  !d.done  &&  (s = p.return)  &&  s.call(p)
} finally {

if (a)
throw a.error
}
}
try {

    for (var f, g = o(this.couples), y = g.next(); !y.done; y = g.next())
    if (f = y.value.snapEdge(e, t, n))
    return f
} catch (e) {

l = {

    error: e
}
} finally {

try {

    y  &&  !y.done  &&  (h = g.return)  &&  h.call(g)
} finally {

if (l)
throw l.error
}
}
}
,
v.prototype.openFile = function(e, t, n) {

    void 0   == =  t  &&  (t = !1),
    (n = void 0  ! ==   n  &&  n)  ||  this.clear(!1),
    n ? this.append(e) : this.deserialize(e),
    this.moveShapeToCenter(this.view.canvas.container()),
    this.updatePoly(),
    this.view.mometoManager.checkPoint(t),
    this.view.refresh()
}
,
v.prototype.openKjlFile = function(e) {

    return new m.LoadKJL(this, this.view).load(JSON.parse(e))
}
,
v.prototype.moveShapeToCenter = function(e) {

    var t = this.view.canvas
    ,
    n = (e = e  ||  t.container()).clientWidth  ||  400
    ,
    r = e.clientHeight  ||  400;
    t.width(n),
    t.height(r);
    var i,
    o,
    a = this.shapeBox;
    void 0   == =  a  ||  isNaN(a.xmin)  ||  isNaN(a.xmax)  ||  isNaN(a.ymin)  ||  isNaN(a.ymax)  ||  (i = a.xmax - a.xmin,
    o = a.ymax - a.ymin,
    e = 1,
    a = a.center,
    t.x(-a.x * (e = n / r < i / o ? n / i : r / o) + n / 2),
    t.y(-a.y * e + r / 2),
    t.scaleX(e),
    t.scaleY(e))
}
,
Object.defineProperty(v.prototype, "europeanStandard", {

    get: function() {

        return p.DrawParams.Ins.europeanStandard
    },
set: function(e) {

    e  ! ==   p.DrawParams.Ins.europeanStandard  &&  (p.DrawParams.Ins.europeanStandard = e,
    this.updatePoly(),
    f.ShapeActor.emitStructureChanged(this.view))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "reverseOpenTowardIndicator", {

    get: function() {

        return p.DrawParams.Ins.reverseOpenTowardIndicator
    },
set: function(e) {

    e  ! ==   p.DrawParams.Ins.reverseOpenTowardIndicator  &&  (p.DrawParams.Ins.reverseOpenTowardIndicator = e,
    this.updatePoly())
},
enumerable: !1,
configurable: !0
}),
v.prototype.optimizePrintSize = function() {

    var e,
    t,
    n = this.shapeBox;
    n  &&  (t = this.view.toScreen(n.low),
    n = (e = this.view.toScreen(n.high)).x - t.x,
    (t = e.y - t.y) < n ? this.scaleCanvas(2e3 / n) : this.scaleCanvas(2e3 / t))
}
,
v.prototype.scaleCanvas = function(e) {

    var t = this.view.canvas.scaleX()
    ,
    n = this.view.canvas.getPointerPosition()
    ,
    r = n ? n.x : 0
    ,
    i = n ? n.y : 0
    ,
    o = r / t - this.view.canvas.x() / t;
    n = i / t - this.view.canvas.y() / t,
    e  *=  t;
    this.view.canvas.scale({

        x: e,
        y: e
    }),
this.view.canvas.position({

    x: -(o - r / e) * e,
    y: -(n - i / e) * e
}),
this.view.canvas.batchDraw()
}
,
v.prototype.scaleCanvasByCenter = function(e) {

    void 0   == =  e  &&  (e = !0);
    var t = this.view.canvas
    ,
    n = this.view.canvas.scaleX()
    ,
    r = .5 * t.width()
    ,
    i = .5 * t.height()
    ,
    o = r / n - this.view.canvas.x() / n;
    t = i / n - this.view.canvas.y() / n,
    n = e ? 1.08 * n : n / 1.08;
    this.view.canvas.scale({

        x: n,
        y: n
    }),
this.view.canvas.position({

    x: -(o - r / n) * n,
    y: -(t - i / n) * n
}),
this.view.canvas.batchDraw()
}
,
Object.defineProperty(v.prototype, "labelFontSize", {

    get: function() {

        return p.DrawParams.Ins.labelFontSize
    },
set: function(e) {

    "string"  ==  typeof e  &&  (e = parseFloat(e)),
    p.DrawParams.Ins.labelFontSize = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimFontSize", {

    get: function() {

        return p.DrawParams.Ins.dimFontSize
    },
set: function(e) {

    "string"  ==  typeof e  &&  (e = parseFloat(e)),
    p.DrawParams.Ins.dimFontSize = e,
    p.DrawParams.Ins.dimFontH = .75 * e,
    p.DrawParams.Ins.dimLineH = .25 * e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimPrintSizeFixed", {

    get: function() {

        return p.DrawParams.Ins.dimPrintSizeFixed
    },
set: function(e) {

    p.DrawParams.Ins.dimPrintSizeFixed = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimPrintSize", {

    get: function() {

        return p.DrawParams.Ins.dimPrintSize
    },
set: function(e) {

    "string"  ==  typeof e  &&  (e = parseFloat(e)),
    p.DrawParams.Ins.dimPrintSize = e
},
enumerable: !1,
configurable: !0
}),
v.prototype.toDataWithDimName = function(e) {

    void 0   == =  e  &&  (e = 1),
    this.shapeMode = f.dimModeEnum.calculate;
    var t = this.view.dimManager.visualIDimInfos.map((function(e) {

        return {

            name: e.name,
            value: e.value
        }
}
));
e = this.toData(e);
return this.shapeMode = f.dimModeEnum.normal,
{

    data: e,
    dims: t
}
}
,
v.prototype.toData = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = 1),
    this.optimizePrintSize();
    var n = p.DrawParams.Ins.dimFontSize
    ,
    r = p.DrawParams.Ins.dimFontH;
    p.DrawParams.Ins.dimPrintSizeFixed  &&  (a = this.view.canvas.scaleX(),
    p.DrawParams.Ins.dimFontSize = p.DrawParams.Ins.dimPrintSize / a,
    p.DrawParams.Ins.dimFontH = .75 * p.DrawParams.Ins.dimPrintSize / a),
    this.updateDim(!0),
    p.DrawParams.Ins.dimPrintSizeFixed  &&  (this.refreshTotalWidth(),
    this.refreshTotalHeight(),
    y.TopView.optimize(this.shapem));
    var i = this.shapeBox
    ,
    o = this.view.toScreen(i.low)
    ,
    a = this.view.toScreen(i.high);
    i = a.x - o.x,
    a = a.y - o.y;
    return this.view.activeLayer.on(d.EventType.drawscene_webcc, (function(e) {

        e.can  &&  (t.view.postDraw(e.can, void 0, !1),
        t.view.activeLayer.off(d.EventType.drawscene_webcc))
    }
)),
e = this.view.canvas.toDataURL({

    x: o.x,
    y: o.y,
    width: i,
    height: a,
    pixelRatio: e
}),
p.DrawParams.Ins.dimPrintSizeFixed  &&  (p.DrawParams.Ins.dimFontSize = n,
p.DrawParams.Ins.dimFontH = r),
this.updateDim(!0),
p.DrawParams.Ins.dimPrintSizeFixed  &&  (this.refreshTotalWidth(),
this.refreshTotalHeight(),
y.TopView.optimize(this.shapem)),
this.moveShapeToCenter(),
e
}
,
v.prototype.toSimpleData = function() {

    this.asSimpleView = !0;
    var e = this.toData(2);
    return this.asSimpleView = !1,
    e
}
,
v.prototype.toNoDimData = function() {

    p.DrawParams.Ins.withoutDims = !0,
    this.updatePoly();
    var e = this.toData();
    return p.DrawParams.Ins.withoutDims = !1,
    this.updatePoly(),
    e
}
,
v.prototype.toData2d = function() {

    p.DrawParams.Ins.withoutDims = !0,
    this.updatePoly();
    var e = JSON.stringify(new m.Json2d(this).serialize());
    return p.DrawParams.Ins.withoutDims = !1,
    this.updatePoly(),
    e
}
,
v.prototype.toDataCC = function() {

    return JSON.stringify(new m.JsonCc(this.view).serialize())
}
,
v.prototype.toTopViewData = function(e) {

    var t = this;
    if (void 0   == =  e  &&  (e = 1),
    0   == =  this.shapem.length)
    return "";
    this.optimizePrintSize();
    var n = g.ShapeColor.dim;
    g.ShapeColor.dim = "black";
    var r = new c.default.Box;
    this.shapem.forEach((function(e) {

        e.topView.updatePoly(),
        e.topView.draw(t.view),
        r = r.merge(e.topView.box),
        e.gshape  &&  e.gshape.children  &&  e.gshape.children.forEach((function(e) {

            var t = e.getAttr("data");
            t.type  &&  "topView"   == =  t.type  ||  e.hide()
        }
))
}
)),
this.couples.forEach((function(e) {

    return e.vshapesHide(!0)
}
)),
this.walls.forEach((function(e) {

    e.vshape  &&  e.vshape.hide()
}
)),
r = new c.default.Box(r.xmin - 30, r.ymin - 30, r.xmax + 30, r.ymax + 30),
r = new u.WinPolygon(r.toSegments()).parallelPoly(0, !0).box;
var i = this.view.toScreen(r.low)
,
o = this.view.toScreen(r.high)
,
a = o.x - i.x;
o = o.y - i.y,
e = this.view.canvas.toDataURL({

    x: i.x,
    y: i.y,
    width: a,
    height: o,
    pixelRatio: e
});
return g.ShapeColor.dim = n,
this.shapem.forEach((function(e) {

    e.topView.updatePoly(),
    e.topView.draw(t.view),
    e.gshape  &&  e.gshape.children  &&  e.gshape.children.forEach((function(e) {

        return e.show()
    }
))
}
)),
this.couples.forEach((function(e) {

    return e.vshapesHide(!1)
}
)),
this.walls.forEach((function(e) {

    e.vshape  &&  e.vshape.show()
}
)),
this.moveShapeToCenter(),
e
}
,
v.prototype.toNoTopViewData = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = 1);
    var n = [];
    return this.shapem.forEach((function(e, r) {

        n[r] = e.topView.hidden,
        e.topView.hidden = !0,
        e.topView.updatePoly(),
        e.topView.draw(t.view)
    }
)),
e = this.toData(e),
this.shapem.forEach((function(e, r) {

    e.topView.hidden = n[r],
    e.topView.updatePoly(),
    e.topView.draw(t.view)
}
)),
e
}
,
v.prototype.toTopViewSimpleData = function(e) {

    return void 0   == =  e  &&  (e = 1),
    this.asSimpleView = !0,
    e = this.toTopViewData(e),
    this.asSimpleView = !1,
    e
}
,
v.prototype.toNoTopViewSimpleData = function(e) {

    return void 0   == =  e  &&  (e = 1),
    this.asSimpleView = !0,
    e = this.toNoTopViewData(e),
    this.asSimpleView = !1,
    e
}
,
v.prototype.updateDim = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = !1),
    this.shapem.forEach((function(n) {

        n.dim.updatePoly(),
        n.extraDimManager.updatePoly(),
        n.dim.draw(t.view, e),
        n.extraDimManager.draw(t.view),
        n.updatePullingHeightLabels(),
        n.pullingHeightLabels.forEach((function(e) {

            return e.draw(t.view)
        }
)),
n.topView.updatePoly(),
n.topView.draw(t.view)
}
)),
this.couples.forEach((function(e) {

    e.dimForWidth.updatePoly(),
    e.dimForWidth.draw(t.view),
    e instanceof y.CornerJoiner  &&  (e.updateText(),
    e.dimForWidth.hidden = !0),
    e.draw(t.view)
}
)),
this.walls.forEach((function(e) {

    e.dims.forEach((function(e) {

        e.updatePoly(),
        e.draw(t.view)
    }
))
}
)),
this.notes.forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
)),
this.view.refresh()
}
,
v.prototype.updatePoly = function() {

    var e = this;
    s(this.shapem, this.couples, this.walls, this.notes, this.subFrames).forEach((function(t) {

        t.updatePoly(),
        t.draw(e.view)
    }
)),
this.view.refresh()
}
,
v.prototype.draw = function() {

    var e = this;
    s(this.shapem, this.couples, this.walls, this.notes, this.subFrames).forEach((function(t) {

        t.draw(e.view)
    }
)),
this.view.refresh()
}
,
Object.defineProperty(v.prototype, "shapeBox", {

    get: function() {

        var e, t = new c.default.Box;
        return this.shapem.forEach((function(e) {

            isNaN(e.box.xmax)  ||  (t = t.merge(e.box))
        }
)),
this.walls.forEach((function(e) {

    isNaN(e.box.xmax)  ||  (t = t.merge(e.box))
}
)),
this.couples.forEach((function(e) {

    e = e.box(),
    isNaN(e.xmax)  ||  (t = t.merge(e))
}
)),
this.notes.forEach((function(e) {

    isNaN(e.box.xmax)  ||  (t = t.merge(e.box))
}
)),
this.extraPersonImages.forEach((function(e) {

    isNaN(e.box.xmax)  ||  (t = t.merge(e.box))
}
)),
this.totalWidthDim  &&  (e = this.totalWidthDim.box,
isNaN(e.xmax)  ||  (t = t.merge(e))),
this.totalHeightDim  &&  (e = this.totalHeightDim.box,
isNaN(e.xmax)  ||  (t = t.merge(e))),
new c.default.Box(t.xmin - 120, t.ymin - 120, t.xmax + 120, t.ymax + 120)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "shapeMode", {

    get: function() {

        return this.view.dimManager.mode
    },
set: function(e) {

    this.view.dimManager.mode = e
},
enumerable: !1,
configurable: !0
}),
v.prototype.changePolygon = function(e) {

    var t,
    n = this;
    0  ! ==   this.shapem.length  &&  (t = [],
    this.shapem.forEach((function(e) {

        e.selected  &&  t.push(e)
    }
)),
0   == =  t.length ? this.shapem.forEach((function(t) {

    t.hideAssist(),
    t.changePolygon(e++ % 4, n.view)
}
)) : t.forEach((function(t) {

    t.hideAssist(),
    t.changePolygon(e++ % 4, n.view)
}
)),
this.view.refresh())
}
,
Object.defineProperty(v.prototype, "isDirty", {

    get: function() {

        return this.view.mometoManager.isDirty
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "area", {

    get: function() {

        var e = 0;
        return this.shapem.forEach((function(t) {

            t instanceof y.ThreedArcFrame ? e  +=  t.area : e  +=  t.polygon.area
        }
)),
p.UnitConvertion.Ins.area(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "boxArea", {

    get: function() {

        var e = 0;
        return this.shapem.forEach((function(t) {

            t instanceof y.ThreedArcFrame ? e  +=  t.area : e  +=  t.polygon.boxArea
        }
)),
p.UnitConvertion.Ins.area(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "computedArea", {

    get: function() {

        return p.DrawParams.Ins.useBoxArea ? this.boxArea : this.area
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "connectorsArea", {

    get: function() {

        var e = 0;
        return this.connectors.forEach((function(t) {

            return e  +=  t.polygon.area
        }
)),
p.UnitConvertion.Ins.area(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "cornerJoinersArea", {

    get: function() {

        var e = 0;
        return this.cornerJoiners.filter((function(e) {

            return e.type   == =  y.ShapeType.CornerJoiner
        }
)).forEach((function(t) {

    return e  +=  t.polygon.area
}
)),
p.UnitConvertion.Ins.area(e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "cornerJoinersAreaX2", {

    get: function() {

        return p.DrawParams.Ins.cornerJoinersAreaX2
    },
set: function(e) {

    p.DrawParams.Ins.cornerJoinersAreaX2 = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "useBoxArea", {

    get: function() {

        return p.DrawParams.Ins.useBoxArea
    },
set: function(e) {

    p.DrawParams.Ins.useBoxArea = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "fixedBeadShown", {

    get: function() {

        return p.DrawParams.Ins.fixedBeadShown
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.fixedBeadShown = e,
    this.updatePoly(),
    this.draw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "withTurningFrame", {

    get: function() {

        return p.DrawParams.Ins.withTurningFrame
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.withTurningFrame = e,
    this.shapem.map((function(e) {

        return e.mulManager.glasses
    }
)).flat().forEach((function(n) {

    n.withTurningFrame = e,
    n.updatePoly(),
    n.draw(t.view)
}
)),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "withTurningFrameForSash", {

    get: function() {

        return p.DrawParams.Ins.withTurningFrameForSash
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.withTurningFrameForSash = e,
    s(this.shapem.map((function(e) {

        return e.sashManager.sashes
    }
)).flat(), this.shapem.map((function(e) {

    return e.sashManager.doubleSashes
}
)).flat()).forEach((function(n) {

    n.withTurningFrame = e,
    n.updatePoly(),
    n.draw(t.view)
}
)),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashMullionFixedToSashBottom", {

    get: function() {

        return p.DrawParams.Ins.sashMullionFixedToSashBottom
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.sashMullionFixedToSashBottom = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "displayTurningLabel", {

    get: function() {

        return p.DrawParams.Ins.displayTurningFrame
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.displayTurningFrame = e,
    this.shapem.map((function(e) {

        return e.mulManager.glasses
    }
)).flat().forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
)))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "displayTurningLabelForSash", {

    get: function() {

        return p.DrawParams.Ins.displayTurningFrameForSash
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.displayTurningFrameForSash = e,
    s(this.shapem.map((function(e) {

        return e.sashManager.sashes
    }
)).flat(), this.shapem.map((function(e) {

    return e.sashManager.doubleSashes
}
)).flat()).forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
)))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "InnerEmptyTrackDetect", {

    get: function() {

        return p.DrawParams.Ins.InnerEmptyTrackDetect
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.InnerEmptyTrackDetect = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideLockType", {

    get: function() {

        return p.DrawParams.Ins.slideLockType
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.slideLockType = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideLockCode", {

    get: function() {

        return p.DrawParams.Ins.slideLockCode
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.slideLockCode = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideLockName", {

    get: function() {

        return p.DrawParams.Ins.slideLockName
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.slideLockName = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashBeadShown", {

    get: function() {

        return p.DrawParams.Ins.sashBeadShown
    },
set: function(e) {

    void 0  ! ==   e  &&  (p.DrawParams.Ins.sashBeadShown = e,
    this.updatePoly(),
    this.draw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "frameEdgeJointWay", {

    get: function() {

        return p.DrawParams.Ins.frameEdgeJointWay
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.frameEdgeJointWay = e,
    this.shapem.forEach((function(e) {

        e.frameManager.setDefaultEdgeJointWay(),
        e.updateFrame(!0),
        e.draw(t.view)
    }
)),
this.view.mometoManager.checkPoint(),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideFrameEdgeJointWay", {

    get: function() {

        return p.DrawParams.Ins.slideFrameEdgeJointWay
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.slideFrameEdgeJointWay = e,
    this.shapem.forEach((function(e) {

        e.frameManager.setDefaultEdgeJointWay(),
        e.updateFrame(!0),
        e.draw(t.view)
    }
)),
this.view.mometoManager.checkPoint(),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "fixedBeadJointWay", {

    get: function() {

        return p.DrawParams.Ins.fixedBeadJointWay
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.fixedBeadJointWay = e,
    this.shapem.map((function(e) {

        return e.mulManager.glasses
    }
)).flat().forEach((function(e) {

    e.bead  &&  (e.bead.frameManager.setDefaultEdgeJointWay(),
    e.bead.updateFrame(!0),
    e.bead.draw(t.view))
}
)),
this.view.mometoManager.checkPoint(),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashEdgeJointWay", {

    get: function() {

        return p.DrawParams.Ins.sashEdgeJointWay
    },
set: function(e) {

    var t = this;
    void 0  ! ==   e  &&  (p.DrawParams.Ins.sashEdgeJointWay = e,
    this.shapem.map((function(e) {

        return e.sashManager.allSashes
    }
)).flat().forEach((function(e) {

    e.frameManager.setDefaultEdgeJointWay(),
    e.updatePoly(),
    e.draw(t.view)
}
)),
this.view.mometoManager.checkPoint(),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "topViewHidden", {

    get: function() {

        return p.DrawParams.Ins.topViewHidden
    },
set: function(e) {

    p.DrawParams.Ins.topViewHidden = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "shadeDescHidden", {

    get: function() {

        return p.DrawParams.Ins.shadeDescHidden
    },
set: function(e) {

    p.DrawParams.Ins.shadeDescHidden = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "proUpDownOpenTopView", {

    get: function() {

        return p.DrawParams.Ins.proUpDownOpenTopView
    },
set: function(e) {

    var t = this;
    e  ! ==   p.DrawParams.Ins.proUpDownOpenTopView  &&  (p.DrawParams.Ins.proUpDownOpenTopView = e,
    this.shapem.map((function(e) {

        return e.topView
    }
)).forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
)),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "reverseInnerOuter", {

    get: function() {

        return p.DrawParams.Ins.reverseInnerOuter
    },
set: function(e) {

    var t = this;
    e  ! ==   p.DrawParams.Ins.reverseInnerOuter  &&  (p.DrawParams.Ins.reverseInnerOuter = e,
    this.shapem.map((function(e) {

        return e.topView
    }
)).forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
)),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "height", {

    get: function() {

        var e;
        return this.shapem.forEach((function(t) {

            e = void 0   == =  e ? t.polygon.box : e.merge(t.polygon.box)
        }
)),
p.UnitConvertion.Ins.lengthForOutput(e ? e.ymax - e.ymin : 0)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "width", {

    get: function() {

        var e;
        this.shapem.forEach((function(t) {

            e = void 0   == =  e ? t.polygon.box : e.merge(t.polygon.box)
        }
)),
this.couples.forEach((function(t) {

    e = void 0   == =  e ? t.polygon.box : e.merge(t.polygon.box)
}
));
var t = e ? e.xmax - e.xmin : 0;
return p.UnitConvertion.Ins.lengthForOutput(t)
},
enumerable: !1,
configurable: !0
}),
v.prototype.setFrameSize = function(e, t, n) {

    var r;
    void 0   == =  n  &&  (n = !1),
    1   == =  this.shapem.length  &&  ((r = this.shapem[0]).resize(p.UnitConvertion.Ins.unitlessLength(e), p.UnitConvertion.Ins.unitlessLength(t), n),
    r.updatePoly(),
    r.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
}
,
Object.defineProperty(v.prototype, "darkMode", {

    set: function(e) {

        var t = this;
        g.ShapeColor.darkMode  ! ==   e  &&  (g.ShapeColor.darkMode = e,
        g.ShapeColor.dim = e ? "yellow" : "blue",
        this.shapem.forEach((function(e) {

            e.dim.draw(t.view),
            e.extraDimManager.draw(t.view),
            e.topView.draw(t.view),
            e.sashManager.allSashes.forEach((function(e) {

                return e.draw(t.view)
            }
    ))
}
)),
this.walls.forEach((function(e) {

    return e.dims.forEach((function(e) {

        return e.draw(t.view)
    }
))
}
)),
this.notes.forEach((function(e) {

    return e.draw(t.view)
}
)),
this.extraPersonImages.forEach((function(e) {

    return e.draw(t.view)
}
)),
y.Area.calcSerial(this.shapem),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "preventScale", {

    get: function() {

        return p.DrawParams.Ins.preventScale
    },
set: function(e) {

    p.DrawParams.Ins.preventScale = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "customDimEditor", {

    get: function() {

        return p.DrawParams.Ins.customDimEditor
    },
set: function(e) {

    p.DrawParams.Ins.customDimEditor = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "readonly", {

    get: function() {

        return p.DrawParams.Ins.readonly
    },
set: function(e) {

    var t = this;
    p.DrawParams.Ins.readonly = e,
    this.view.toolManager.releaseTool(),
    s(this.shapem, this.couples, this.walls, this.notes).forEach((function(e) {

        return e.draw(t.view)
    }
)),
this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "withoutGlassSerial", {

    get: function() {

        return p.DrawParams.Ins.withoutGlassSerial
    },
set: function(e) {

    p.DrawParams.Ins.withoutGlassSerial = e,
    y.Area.calcSerial(this.shapem),
    this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashOutwardOpen", {

    get: function() {

        return p.DrawParams.Ins.sashOutwardOpen
    },
set: function(e) {

    p.DrawParams.Ins.sashOutwardOpen = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashDoubleWayOpen", {

    get: function() {

        return p.DrawParams.Ins.sashDoubleWayOpen
    },
set: function(e) {

    p.DrawParams.Ins.sashDoubleWayOpen = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "narrowScreenStyle", {

    get: function() {

        return p.DrawParams.Ins.narrowScreenStyle
    },
set: function(e) {

    var t = this;
    p.DrawParams.Ins.narrowScreenStyle = e,
    this.shapem.forEach((function(e) {

        e.sashManager.allSashes.filter((function(e) {

            return e.type   == =  y.ShapeType.Screen
        }
)).forEach((function(e) {

    e.draw(t.view)
}
))
}
)),
this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimToGroundShown", {

    get: function() {

        return p.DrawParams.Ins.dimToGroundShown
    },
set: function(e) {

    p.DrawParams.Ins.dimToGroundShown = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimToSashShown", {

    get: function() {

        return p.DrawParams.Ins.dimToSashShown
    },
set: function(e) {

    p.DrawParams.Ins.dimToSashShown = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimToMidShown", {

    get: function() {

        return p.DrawParams.Ins.dimToMidShown
    },
set: function(e) {

    p.DrawParams.Ins.dimToMidShown = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "areaSerials", {

    get: function() {

        return p.DrawParams.Ins.serials
    },
set: function(e) {

    e.fixedGlass  &&  (p.DrawParams.Ins.serials.fixedGlass = e.fixedGlass),
    e.sashGlass  &&  (p.DrawParams.Ins.serials.sashGlass = e.sashGlass),
    e.screenNet  &&  (p.DrawParams.Ins.serials.screenNet = e.screenNet),
    y.Area.calcSerial(this.shapem)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "asSimpleView", {

    set: function(e) {

        var t = this;
        p.DrawParams.Ins.asSimpleView  ! ==   e  &&  (p.DrawParams.Ins.asSimpleView = e,
        this.shapem.forEach((function(e) {

            e.children.forEach((function(e) {

                e instanceof y.Dim ? e.draw(t.view, !0) : e.draw(t.view)
            }
    ))
}
)),
this.couples.forEach((function(e) {

    return e.draw(t.view)
}
)),
this.walls.forEach((function(e) {

    return e.draw(t.view)
}
)),
this.notes.forEach((function(e) {

    return e.draw(t.view)
}
)),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "strictWheel", {

    set: function(e) {

        p.DrawParams.Ins.strictWheel = e
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "selectedFrame", {

    get: function() {

        return this.shapem.find((function(e) {

            return e.selected
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "profileSize", {

    get: function() {

        var e = this.selectedFrame;
        e = e ? e.profileSizeManager.output() : this.view.params.outputProfileSizes();
        return this.unitProfileSize(e),
        e
    },
set: function(e) {

    var t = this;
    this.validateProfileSize(e),
    this.unitlessProfileSize(e),
    e.cornerJoiner  &&  (this.view.params.cornerJoiner = e.cornerJoiner),
    e.connector  &&  (this.view.params.connector = e.connector);
    var n = this.selectedFrame;
    n  ||  Object.assign(this.view.params, e),
    n = n ? [n] : this.shapem,
    n.forEach((function(n) {

        Object.assign(n.profileSizeManager, e),
        n.updatePoly(),
        n.draw(t.view)
    }
)),
y.Area.calcSerial(n),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
v.prototype.validateProfileSize = function(e) {

    function t(e) {

        return "number"  !=  typeof e  ||  e  <=  0
    }
if (Object.hasOwnProperty("frame")  &&  t(e.frame)  ||  Object.hasOwnProperty("frameMullion")  &&  t(e.frameMullion)  ||  Object.hasOwnProperty("sash")  &&  t(e.sash)  ||  Object.hasOwnProperty("upSash")  &&  t(e.upSash)  ||  Object.hasOwnProperty("downSash")  &&  t(e.downSash)  ||  Object.hasOwnProperty("interlock")  &&  t(e.interlock)  ||  Object.hasOwnProperty("screen")  &&  t(e.screen)  ||  Object.hasOwnProperty("sashMullion")  &&  t(e.sashMullion)  ||  Object.hasOwnProperty("kfcWaist")  &&  t(e.kfcWaist)  ||  Object.hasOwnProperty("bead")  &&  t(e.bead)  ||  Object.hasOwnProperty("antiTheft")  &&  t(e.antiTheft)  ||  Object.hasOwnProperty("antiTheftMullion")  &&  t(e.antiTheftMullion)  ||  Object.hasOwnProperty("decorationBar")  &&  t(e.decorationBar)  ||  Object.hasOwnProperty("cornerJoiner")  &&  t(e.cornerJoiner)  ||  Object.hasOwnProperty("connector")  &&  t(e.connector)  ||  Object.hasOwnProperty("shadeSash")  &&  t(e.shadeSash)  ||  Object.hasOwnProperty("shadeMullion")  &&  t(e.shadeMullion))
throw new Error("Profile size must be valid numeric.")
}
,
v.prototype.unitlessProfileSize = function(e) {

    var t,
    n,
    r = Object.keys(e);
    try {

        for (var i = o(r), a = i.next(); !a.done; a = i.next()) {

            var s = a.value
            ,
            l = e[s];
            l  &&  (e[s] = p.UnitConvertion.Ins.unitlessLength(l))
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
v.prototype.unitProfileSize = function(e) {

    var t,
    n,
    r = Object.keys(e);
    try {

        for (var i = o(r), a = i.next(); !a.done; a = i.next()) {

            var s = a.value
            ,
            l = e[s];
            l  &&  (e[s] = p.UnitConvertion.Ins.length(l))
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
Object.defineProperty(v.prototype, "defaultProfileSize", {

    set: function(e) {

        this.validateProfileSize(e),
        this.unitlessProfileSize(e);
        var t = this.selectedFrame;
        t  ||  Object.assign(this.view.params, e),
        (t ? [t] : this.shapem).forEach((function(t) {

            e.frame  &&  (t.profileSizeManager._frame = e.frame),
            e.frameMullion  &&  (t.profileSizeManager._frameMullion = e.frameMullion),
            e.sash  &&  (t.profileSizeManager._sash = e.sash),
            e.upSash  &&  (t.profileSizeManager._upSash = e.upSash),
            e.downSash  &&  (t.profileSizeManager._downSash = e.downSash),
            e.screen  &&  (t.profileSizeManager._screen = e.screen),
            e.sashMullion  &&  (t.profileSizeManager._sashMullion = e.sashMullion),
            e.kfcWaist  &&  (t.profileSizeManager._kfcWaist = e.kfcWaist),
            e.bead  &&  (t.profileSizeManager._bead = e.bead),
            e.antiTheft  &&  (t.profileSizeManager._antiTheft = e.antiTheft),
            e.antiTheftMullion  &&  (t.profileSizeManager._antiTheftMullion = e.antiTheftMullion),
            e.shadeSash  &&  (t.profileSizeManager._shadeSash = e.shadeSash),
            e.shadeMullion  &&  (t.profileSizeManager._shadeMullion = e.shadeMullion)
        }
)),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "barNormal", {

    get: function() {

        return g.ShapeColor.barNormal
    },
set: function(e) {

    var t = this;
    g.ShapeColor.barNormal = e;
    var n = (n = this.shapem.some((function(e) {

        return e.selected
    }
)))  ||  this.couples.some((function(e) {

    return e.highlighted
}
));
this.shapem.forEach((function(r) {

    n  &&  !r.selected  ||  (r.colorManager.barNormal = e,
    r.draw(t.view))
}
)),
this.couples.forEach((function(r) {

    n  &&  !r.highlighted  ||  (r.colorManager.barNormal = e,
    r.draw(t.view))
}
)),
n  ||  this.subFrames.forEach((function(t) {

    t.colorManager.barNormal = e,
    t.draw()
}
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "beadNormal", {

    get: function() {

        return g.ShapeColor.beadNormal
    },
set: function(e) {

    var t = this;
    g.ShapeColor.beadNormal = e;
    var n = this.shapem.some((function(e) {

        return e.selected
    }
));
this.shapem.forEach((function(r) {

    n  &&  !r.selected  ||  (r.colorManager.beadNormal = e,
    r.draw(t.view))
}
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "highlightColor", {

    get: function() {

        return g.ShapeColor.barHighlight
    },
set: function(e) {

    g.ShapeColor.barHighlight = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "brickColor", {

    get: function() {

        return g.ShapeColor.brick
    },
set: function(e) {

    var t = this;
    g.ShapeColor.brick = e,
    g.FillPattern.Instance.Prepare(),
    this.walls.forEach((function(e) {

        return e.draw(t.view)
    }
)),
this.view.mometoManager.checkPoint(),
setTimeout((function() {

    return t.view.refresh()
}
), 100)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "glassColor", {

    get: function() {

        return g.ShapeColor.glass
    },
set: function(e) {

    var t = this;
    g.ShapeColor.glass = e;
    var n = this.shapem.some((function(e) {

        return e.selected
    }
));
this.shapem.forEach((function(r) {

    n  &&  !r.selected  ||  (r.colorManager.glass = e,
    r.draw(t.view))
}
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "handleHeights", {

    get: function() {

        var e, t, n, r, i, a, s = [];
        try {

            for (var l = o(this.shapem), h = l.next(); !h.done; h = l.next()) {

                var c = h.value.sashManager.allSashes;
                try {

                    for (var u = (n = void 0,
                    o(c)), p = u.next(); !p.done; p = u.next()) {

                        var d = p.value
                        , f = d.mulManager.glasses.filter((function(e) {

                            return e instanceof y.Glass  ||  e instanceof y.ScreenFiller
                        }
                ))
                , g = 0 < f.length ? f[0].serial.text : ""
                , m = d.hardwareManager.hardwares;
                try {

                    for (var v = (i = void 0,
                    o(m)), w = v.next(); !w.done; w = v.next()) {

                        var b, S, _ = w.value;
                        _ instanceof y.Handle  &&  !_.hidden  &&  (b = _.dimToSash.hidden,
                        S = _.dim.hidden,
                        _.dimToSash.hidden = !1,
                        _.dimToSash.updatePoly(),
                        _.dim.hidden = !1,
                        _.dim.updatePoly(),
                        s.push({

                            title: g,
                            toSash: _.dimToSash.value,
                            toGround: _.dim.value
                        }),
                    _.dimToSash.hidden = b,
                    _.dimToSash.updatePoly(),
                    _.dimToSash.draw(this.view),
                    _.dim.hidden = S,
                    _.dim.updatePoly(),
                    _.dim.draw(this.view))
                }
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    w  &&  !w.done  &&  (a = v.return)  &&  a.call(v)
} finally {

if (i)
throw i.error
}
}
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    p  &&  !p.done  &&  (r = u.return)  &&  r.call(u)
} finally {

if (n)
throw n.error
}
}
}
} catch (t) {

e = {

    error: t
}
} finally {

try {

    h  &&  !h.done  &&  (t = l.return)  &&  t.call(l)
} finally {

if (e)
throw e.error
}
}
return this.view.refresh(),
s
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "handleColor", {

    get: function() {

        return g.ShapeColor.handle
    },
set: function(e) {

    var t = this;
    g.ShapeColor.handle = e;
    var n = this.shapem.some((function(e) {

        return e.selected
    }
));
this.shapem.forEach((function(r) {

    n  &&  !r.selected  ||  (r.colorManager.hardware = e,
    r.draw(t.view))
}
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideOptions", {

    get: function() {

        return m.SlideOptions.Ins.options.map((function(e, t) {

            return {

                index: t,
                serial: e.serial
            }
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "totalWidthShown", {

    get: function() {

        return !!this.totalWidthDim
    },
set: function(e) {

    e ? this.showTotalWidth() : this.hideTotalWidth()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "totalHeightShown", {

    get: function() {

        return !!this.totalHeightDim
    },
set: function(e) {

    e ? this.showTotalHeight() : this.hideTotalHeight()
},
enumerable: !1,
configurable: !0
}),
v.prototype.exportDxf = function(e) {

    void 0   == =  e  &&  (e = !1);
    var t = new m.DxfExporter(this.view).export();
    if (!e)
    return t;
    t  &&  this.triggerDownloadBlob(new Blob([t]), "data.dxf")
}
,
v.prototype.exportJson = function() {

    this.triggerDownload(this.serialize(), "data.json")
}
,
v.prototype.recognize = function(e) {

    new m.HandDrawnRecognition(this).recognize(e)
}
,
v.prototype.export = function(e) {

    void 0   == =  e  &&  (e = "windoor.png"),
    this.triggerDownload(this.toData(), e, !1)
}
,
v.prototype.export3dJson = function(e, t) {

    return void 0   == =  t  &&  (t = !1),
    e = JSON.stringify(new m.Json3d(this.view, e).output()),
    t ? this.triggerDownload(e, "data3d.json") : e
}
,
v.prototype.translate = function(e) {

    this.shapem.forEach((function(t) {

        return t.translate(e)
    }
)),
this.couples.forEach((function(t) {

    return t.translate(e)
}
)),
this.walls.forEach((function(t) {

    return t.translate(e)
}
)),
this.notes.forEach((function(t) {

    return t.translate(e)
}
))
}
,
Object.defineProperty(v.prototype, "isEmpty", {

    get: function() {

        return 0   == =  this.shapem.length  &&  0   == =  this.couples.length  &&  0   == =  this.walls.length
    },
enumerable: !1,
configurable: !0
}),
v.prototype.triggerDownload = function(e, t, n) {

    (n = void 0   == =  n  ||  n)  &&  (e = "data:text/json;
    charset=utf-8, " + encodeURIComponent(e)),
    n = document.createElement("a"),
    n.setAttribute("href", e),
    n.setAttribute("download", t),
    document.body.appendChild(n),
    n.click(),
    document.body.removeChild(n)
}
,
v.prototype.triggerDownloadBlob = function(e, t) {

    void 0   == =  t  &&  (t = "file.txt");
    var n = URL.createObjectURL(e);
    e = document.createElement("a");
    e.href = n,
    e.download = t,
    document.body.appendChild(e),
    e.dispatchEvent(new MouseEvent("click", {

        bubbles: !0,
        cancelable: !0,
        view: window
    })),
document.body.removeChild(e)
}
,
Object.defineProperty(v.prototype, "windowLayout", {

    get: function() {

        var e = this.couples.map((function(e) {

            return e.polygon
        }
))
, t = this.shapem.map((function(e) {

    return e.polygon.boundary
}
)).filter((function(e) {

    return !(e instanceof y.ThreedArcFrame)
}
))
, n = (e = s(t, e).sort((function(e, t) {

    return e.box.center.x - t.box.center.x
}
)).map((function(e) {

    return e.orientation   == =  c.default.ORIENTATION.CCW ? e.polygon.clone().reverse() : e.polygon.clone()
}
)),
new c.default.Polygon);
e.forEach((function(e) {

    return n = c.default.BooleanOperations.unify(n, e)
}
));
e = n.splitToIslands();
var r = [];
return e.forEach((function(e) {

    e = Array.from(e.edges);
    var t = [];
    e.forEach((function(e) {

        var n, r;
        e.shape instanceof c.default.Arc ? (n = [],
        (r = g.Utils.splitArcToPoints(e.shape, 50)).slice(0, r.length - 1).forEach((function(e) {

            return n.push(e.toJSON())
        }
)),
t.push({

    name: "arc",
    arcSplitPoint: n
})) : e.shape instanceof c.default.Segment  &&  t.push(e.shape.toJSON())
}
)),
r.push(t)
}
)),
r
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "ccBar", {

    get: function() {

        if (!this.view.keys.mini)
        return new m.CcBar(this)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "fillerUtils", {

    get: function() {

        return new m.FillerUtils(this, this.view)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "barWidthUtils", {

    get: function() {

        return new m.BarWidthUtils(this, this.view)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "shadeUtil", {

    get: function() {

        return new m.ShadeUtil(this, this.view)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "drawingSummary", {

    get: function() {

        return new m.DrawingSummary(this)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "frameIdentity", {

    get: function() {

        return new m.FrameIdentity(this)
    },
enumerable: !1,
configurable: !0
}),
v.prototype.refreshDimStatus = function() {

    0  ! ==   this.shapem.length  &&  (this.shapem[0].dim.updatePoly(),
    this.shapem[0].dim.draw(this.view),
    this.refreshTotalWidth(),
    this.refreshTotalHeight())
}
,
Object.defineProperty(v.prototype, "showInnerSpaceDim", {

    get: function() {

        return p.DrawParams.Ins.showInnerSpaceDim
    },
set: function(e) {

    var t = this;
    p.DrawParams.Ins.showInnerSpaceDim  ! ==   e  &&  (p.DrawParams.Ins.showInnerSpaceDim = e,
    this.shapem.forEach((function(e) {

        e.updatePoly(),
        e.draw(t.view)
    }
)),
this.view.refresh(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "drawPolyType", {

    get: function() {

        return p.DrawParams.Ins.drawPolyType
    },
set: function(e) {

    var t, n = this;
    p.DrawParams.Ins.drawPolyType  ! ==   e  &&  (p.DrawParams.Ins.drawPolyType = e,
    t = !1,
    e   == =  u.DrawPolyType.steelPlastic  &&  (t = !0),
    this.shapem.forEach((function(e) {

        e.mulManager.splitter.lines.forEach((function(e) {

            e.start.steel = t,
            e.end.steel = t
        }
)),
e.updatePoly(),
e.draw(n.view)
}
)),
this.view.refresh(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "frameSerialShown", {

    get: function() {

        return p.DrawParams.Ins.frameSerialShown
    },
set: function(e) {

    var t = this;
    p.DrawParams.Ins.frameSerialShown = e,
    this.shapem.forEach((function(e) {

        e.serial.hidden = !p.DrawParams.Ins.frameSerialShown,
        e.serial.updatePoly(),
        e.serial.draw(t.view)
    }
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashAsDoor", {

    get: function() {

        return p.DrawParams.Ins.sashAsDoor
    },
set: function(e) {

    p.DrawParams.Ins.sashAsDoor = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashOpen", {

    get: function() {

        return p.DrawParams.Ins.sashOpen
    },
set: function(e) {

    p.DrawParams.Ins.sashOpen = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "areas", {

    get: function() {

        return s(this.shapem.map((function(e) {

            return e.mulManager.glasses
        }
)).flat(), this.shapem.map((function(e) {

    return e.sashManager.allSashes
}
)).flat().map((function(e) {

    return e.mulManager.glasses
}
)).flat())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "glassSpec", {

    get: function() {

        return 0   == =  this.areas.length ? new g.GlassSpec : p.DrawParams.Ins.glassSpec.clone()
    },
set: function(e) {

    var t = this
    , n = Object.assign(p.DrawParams.Ins.glassSpec.clone(), e);
    p.DrawParams.Ins.glassSpec = n.clone(),
    this.areas.forEach((function(e) {

        e instanceof y.Glass  &&  (e.glassSpec = n.clone(),
        e.updatePoly(),
        e.draw(t.view))
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
v.prototype.setGlassSpec = function(e, t) {

    var n = this;
    this.areas.forEach((function(r) {

        r instanceof y.Glass  &&  (!1   == =  t  &&  r.host instanceof y.Sash  ||  !0   == =  t  &&  r.host instanceof y.Frame  ||  (Object.assign(r.glassSpec, e),
        r.updatePoly(),
        r.draw(n.view)))
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
}
,
Object.defineProperty(v.prototype, "glassWithShade", {

    set: function(e) {

        var t = this;
        this.areas.forEach((function(n) {

            n instanceof y.Glass  &&  (n.withShade = e,
            n.updatePoly(),
            n.draw(t.view))
        }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "scriptGlassSpecBased", {

    get: function() {

        return p.DrawParams.Ins.scriptGlassSpecBased
    },
set: function(e) {

    var t = this;
    e  ! ==   p.DrawParams.Ins.scriptGlassSpecBased  &&  (p.DrawParams.Ins.scriptGlassSpecBased = e,
    this.shapem.forEach((function(e) {

        var n = e.mulManager.glasses;
        e = e.sashManager.allSashes.map((function(e) {

            return e.mulManager.glasses
        }
)).flat();
s(n, e).filter((function(e) {

    return !(e instanceof y.Shade)
}
)).forEach((function(e) {

    e.updatePoly(),
    e.draw(t.view)
}
))
}
)),
this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "slideLockSummay", {

    get: function() {

        return this.shapem.map((function(e) {

            return e.sashManager.slides
        }
)).flat().map((function(e) {

    if (e = e.sashes.find((function(e) {

        return e.attrs.lockName
    }
)),
e)
return e.attrs.lockName
}
)).filter((function(e) {

    return e
}
)).pop()  ||  ""
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "multiLockPointSummay", {

    get: function() {

        return !this.shapem.map((function(e) {

            return s(e.sashManager.sashes, e.sashManager.doubleSashes.map((function(e) {

                return e.sashes
            }
    )).flat())
}
)).flat().some((function(e) {

    return !e.hardwareManager.multiLockPoints
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "fixedSashToFixedGlass", {

    get: function() {

        return p.DrawParams.Ins.fixedSashToFixedGlass
    },
set: function(e) {

    var t = this;
    p.DrawParams.Ins.fixedSashToFixedGlass = e,
    this.shapem.filter((function(e) {

        return e.sashManager  &&  0 < e.sashManager.slides.length
    }
)).forEach((function(e) {

    e.sashManager.slides.filter((function(e) {

        return e.sashes.some((function(e) {

            return e.isFixed
        }
))
}
)).forEach((function(e) {

    e.sashes.filter((function(e) {

        return e.isFixed
    }
)).forEach((function(e) {

    e.updateFixedSashToFixedGlass(),
    e.updatePoly(),
    e.draw(t.view)
}
))
}
))
}
)),
this.view.mometoManager.checkPoint(),
this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "equalSplitGlass", {

    get: function() {

        return !1
    },
set: function(e) {
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dragModifyOnFrame", {

    get: function() {

        return p.DrawParams.Ins.dragModifyOnFrame
    },
set: function(e) {

    p.DrawParams.Ins.dragModifyOnFrame = e
},
enumerable: !1,
configurable: !0
}),
v.prototype.setGlassForDoTask = function(e) {

    this.areas.forEach((function(t) {

        t instanceof y.Glass  &&  e(t)
    }
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
}
,
v.prototype.setCouplesForDoTask = function(e) {

    this.couples.forEach((function(t) {

        e(t)
    }
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
}
,
Object.defineProperty(v.prototype, "nonGapFrame", {

    get: function() {

        return p.DrawParams.Ins.nonGapFrame
    },
set: function(e) {

    p.DrawParams.Ins.nonGapFrame = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "nonGapFixedBead", {

    get: function() {

        return p.DrawParams.Ins.nonGapFixedBead
    },
set: function(e) {

    p.DrawParams.Ins.nonGapFixedBead = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "nonGapSash", {

    get: function() {

        return p.DrawParams.Ins.nonGapSash
    },
set: function(e) {

    p.DrawParams.Ins.nonGapSash = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "nonGapSashBead", {

    get: function() {

        return p.DrawParams.Ins.nonGapSashBead
    },
set: function(e) {

    p.DrawParams.Ins.nonGapSashBead = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "nonGapRound", {

    get: function() {

        return p.DrawParams.Ins.nonGapRound
    },
set: function(e) {

    p.DrawParams.Ins.nonGapRound = e,
    this.updatePoly()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimColor", {

    get: function() {

        return g.ShapeColor.dim
    },
set: function(e) {

    var t = this;
    g.ShapeColor.dim = e,
    this.shapem.forEach((function(e) {

        e.topView.updatePoly(),
        e.topView.draw(t.view)
    }
)),
this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "dimFontBold", {

    get: function() {

        return p.DrawParams.Ins.dimFontBold
    },
set: function(e) {

    p.DrawParams.Ins.dimFontBold = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "windowStrokeColor", {

    get: function() {

        return g.ShapeColor.windowStrokeColor
    },
set: function(e) {

    g.ShapeColor.windowStrokeColor = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "windowStrokeWidth", {

    get: function() {

        return p.DrawParams.Ins.windowStrokeWidth
    },
set: function(e) {

    p.DrawParams.Ins.windowStrokeWidth = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "disableDrag", {

    get: function() {

        return p.DrawParams.Ins.disableDrag
    },
set: function(e) {

    p.DrawParams.Ins.disableDrag = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "pullingHeightMigrate", {

    get: function() {

        return p.DrawParams.Ins.pullingHeightMigrate
    },
set: function(e) {

    p.DrawParams.Ins.pullingHeightMigrate = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "roundUpShadeCounts", {

    get: function() {

        return p.DrawParams.Ins.roundUpShadeCounts
    },
set: function(e) {

    p.DrawParams.Ins.roundUpShadeCounts = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "sashNumber", {

    get: function() {

        var e = 0;
        return this.shapem.forEach((function(t) {

            e  +=  t.sashManager.allSashes.filter((function(e) {

                return e.type   == =  y.ShapeType.Sash
            }
    )).length
}
)),
e
},
enumerable: !1,
configurable: !0
}),
i = v;
function v(e) {

    return h.call(this, e)  ||  this
}
t.ShapeManager = i
}
