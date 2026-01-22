/**
 * Module: Sash
 * Original ID: 388
 * Exports: Sash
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
t.Sash = void 0;
var l,
h = s(n(0)),
c = n(8),
u = n(7),
p = n(2),
d = n(13),
f = n(1);
l = f.Shape,
i(g, l),
Object.defineProperty(g.prototype, "mulHeight", {

    get: function() {

        if (0   == =  this.mulManager.splitter.lines.length)
        return 0;
        var e = this.mulManager.splitter.lines[0].line;
        return e instanceof h.default.Line  &&  h.default.Utils.EQ_0(e.norm.x) ? this.polygon.box.ymax - e.pt.y : 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "inScreenSashGroup", {

    get: function() {

        var e = this;
        if (!this.isStandalone)
        return !1;
        var t = this.topFrame.sashManager.sashes.filter((function(t) {

            return t.polyId.equalTo(e.polyId)
        }
));
if (2  ! ==   t.length)
return !1;
var n = void 0  ! ==   t.find((function(e) {

    return e.type   == =  f.ShapeType.Sash
}
));
t = void 0  ! ==   t.find((function(e) {

    return e.type   == =  f.ShapeType.Screen
}
));
return n  &&  t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "serial", {

    get: function() {

        var e = this.mulManager.glasses.find((function(e) {

            return e.serial.text
        }
));
return e ? e.serial.text : ""
},
enumerable: !1,
configurable: !0
}),
g.prototype.box = function() {

    return this.polygon.box
}
,
Object.defineProperty(g.prototype, "isCircle", {

    get: function() {

        return void 0  ! ==   this.polygon.circlePolygon()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "isStandalone", {

    get: function() {

        return this.parent instanceof f.Frame
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "jointWay", {

    get: function() {

        return this.frameManager.getJointWay(0)
    },
set: function(e) {

    var t = this;
    this.polygon.edges.forEach((function(n, r) {

        t.frameManager.ejw[r] = e
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "profileSize", {

    get: function() {

        return this.topFrame.profileSizeManager.get(this.type)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "dragModify", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "usedPoly", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "avaiablePoly", {

    get: function() {

        return this.mulManager ? this.mulManager.splitter.avaiablePoly : this.frameManager.innerPoly.map((function(e) {

            return e.clone()
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "coexistType", {

    get: function() {

        return [this.type   == =  f.ShapeType.Sash ? f.ShapeType.Screen : f.ShapeType.Sash, f.ShapeType.AntiTheft]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "highlighted", {

    get: function() {

        return this.frameManager.bars.every((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "inactive", {

    get: function() {

        return this.frameManager.bars.every((function(e) {

            return !e.highlighted
        }
))  &&  this.mulManager.inactive
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "selected", {

    get: function() {

        return this.frameManager.selected  ||  this.mulManager.glasses.some((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
g.prototype.applyFiller = function() {

    this.mulManager.fillerManager.defaultType = this.type   == =  f.ShapeType.ShadePushSash ? f.ShapeType.Shade : this.type   == =  f.ShapeType.Screen ? f.ShapeType.Screen : f.ShapeType.Glass,
    this.mulManager.fillerManager.createFiller(!0)
}
,
g.prototype.delete = function() {

    this.mulManager.delete(this.topFrame.view)
}
,
g.prototype.toJSON = function() {

    return {

        type: this.type,
        polyId: this.polyId.toJSON(),
        enabled: this.enabled,
        offvec: this.offvec.toJSON(),
        fm: this.frameManager.toJSON(),
        mm: this.mulManager.toJSON(),
        hm: this.hardwareManager ? this.hardwareManager.toJSON() : null,
        dm: this.dim.toJSON()
    }
}
,
g.prototype.deserialize = function(e) {

    var t = e.type  ! ==   this.type;
    return this.type = e.type,
    t  &&  this.applyFiller(),
    this.polyId = p.PolyId.createByJson(e.polyId),
    this.enabled = e.enabled,
    this.offvec = h.default.vector(e.offvec.x, e.offvec.y),
    this.frameManager.deserialize(e.fm),
    this.mulManager.deserialize(e.mm),
    e.hm  &&  this.hardwareManager.deserialize(e.hm),
    e.mm  &&  e.mm.dbs  &&  this.mulManager.decorationBarManager.deserialize(e.mm.dbs),
    e.dm  &&  this.dim.deserialize(e.dm),
    this
}
,
g.prototype.addMullion = function(e) {

    return e = this.mulManager.addMullion(e),
    this.dim.updatePoly(),
    e
}
,
g.prototype.addDecorationBar = function(e, t) {

    return this.mulManager.addDecorationBar(e, t)
}
,
g.prototype.dragMullion = function(e, t) {

    return e.parentId   == =  this.id  &&  (t = this.mulManager.dragMullion(e, t),
    this.dim.updatePoly(),
    t)
}
,
g.prototype.dragInnerMullion = function(e, t, n) {

    return e.parentId   == =  this.id  &&  (n = this.mulManager.dragInnerMullion(e, t, n),
    this.dim.updatePoly(),
    n)
}
,
g.prototype.updatePoly = function(e) {

    var t = 0;
    e  &&  (t = e.box.ymax - this.polygon.box.ymax,
    this.polygon = e.translate(this.offvec)),
    this.clearChildren(),
    this.frameManager.recreateBars(),
    c.DrawParams.Ins.sashMullionFixedToSashBottom  &&  t  &&  this.applyMullionPositions(t),
    this.mulManager.updatePoly(),
    this.hardwareManager  &&  this.hardwareManager.recreate(),
    this.dim.updatePoly(this.polygon),
    this.add(this.dim),
    this.add(this.borders),
    this.borders.updatePoly()
}
,
g.prototype.translate = function(e) {

    this.frameManager.translate(e),
    this.mulManager.translate(e),
    this.hardwareManager  &&  this.hardwareManager.translate(e),
    this.dim.translate(e)
}
,
g.prototype.highlight = function(e) {

    this.frameManager.highlight(e),
    e  ||  this.mulManager.highlight(e)
}
,
g.prototype.hitTest = function(e) {

    var t = p.Utils.applyMatrixMultiply(this.topFrame.getParentMatrices());
    return this.polygon.clone().transform(t).contains(e)
}
,
g.prototype.hitBar = function(e, t) {

    var n = p.HitResult.None
    ,
    r = this.mulManager.hitBar(e, t);
    if (r  ! ==   p.HitResult.None) {

        if (this.frameManager.hideAssist(),
        r   == =  p.HitResult.Glass  &&  !this.frameManager.selected)
        return this.frameManager.highlight(!0),
        this.mulManager.highlight(!1),
        p.HitResult.All;
        this.frameManager.highlight(!1)
    }
return n = this.frameManager.hitBar(e, t),
(n = r  ! ==   p.HitResult.None ? p.HitResult.None : n)   == =  p.HitResult.Control  ||  r   == =  p.HitResult.Control ? p.HitResult.Control : n   == =  p.HitResult.Bar ? (t.eventBus.emit({

    type: u.EventType.sash_bar_settings,
    payload: new u.SashBarSettings(this.hardwareManager, this.frameManager.activeBarIndex, t)
}),
p.HitResult.Bar) : r   == =  p.HitResult.Bar  ||  r   == =  p.HitResult.Bead ? r : (r = r   == =  p.HitResult.Glass ? p.HitResult.None : r,
n   == =  p.HitResult.None  &&  r   == =  p.HitResult.None ? p.HitResult.None : p.HitResult.All)
}
,
g.prototype.updateFrame = function(e) {

    void 0   == =  e  &&  (e = !1),
    this.mulManager.updatePoly(),
    this.dim.updatePoly()
}
,
g.prototype.hideAssist = function() {

    this.frameManager.hideAssist(),
    this.mulManager.hideAssist()
}
,
g.prototype.snapEdge = function(e, t, n) {

    return this.mulManager.snapEdge(e, t, n)
}
,
g.prototype.findBarByPolyId = function(e) {

    return a(this.frameManager.bars, this.mulManager.bars).find((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
g.prototype.applyMullionPositions = function(e) {

    this.mulManager.splitter.lines.forEach((function(t) {

        var n;
        t.line instanceof h.default.Line  &&  t.equalSplit   == =  p.EqualSplitType.None  &&  (n = t.line,
        p.Utils.isParallel(n, h.default.line(h.default.point(), h.default.point(1, 0)))  &&  t.translate(h.default.vector(0, e)))
    }
))
}
,
i = g;
function g(e, t, n, r) {

    return void 0   == =  r  &&  (r = f.ShapeType.Sash),
    t = l.call(this, r, t)  ||  this,
    t.polyId = n,
    t.innerPoly = [],
    t.enabled = !0,
    t.offvec = h.default.vector(),
    t.offvecEnabled = !1,
    t.sashNumber = 0,
    e.add(t),
    e = t.polygon.edges.map((function() {

        return p.EdgeJointWay.Vertical
    }
)),
t.frameManager = new d.FrameManager(t, r   == =  f.ShapeType.ShadePushSash ? e : []),
e = t.type   == =  f.ShapeType.ShadePushSash ? f.ShapeType.Shade : t.type   == =  f.ShapeType.Screen ? f.ShapeType.Screen : f.ShapeType.Glass,
t.mulManager = new d.MullionManager(t, e),
t.dim = new f.Dim(t),
t.borders = new f.Border(t, !0),
t.borders.updatePoly(),
t
}
t.Sash = i
}
