/**
 * Module: AntiTheft
 * Original ID: 354
 * Exports: AntiTheft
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
t.AntiTheft = void 0;
var l,
h = s(n(0)),
c = n(13),
u = n(2),
p = n(1);
l = p.Shape,
i(d, l),
Object.defineProperty(d.prototype, "withSash", {

    get: function() {

        var e = this;
        return !!this.topFrame.sashManager.sashes.find((function(t) {

            return t.polyId.equalTo(e.polyId)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "mullionProfileSize", {

    get: function() {

        return this.topFrame.profileSizeManager.get(p.ShapeType.AntiTheftMullion)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "dragModify", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "usedPoly", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "avaiablePoly", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "coexistType", {

    get: function() {

        return [p.ShapeType.Sash, p.ShapeType.Screen]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "selected", {

    get: function() {

        return this.frameManager.selected  ||  this.shutManager.selected
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "isStandalone", {

    get: function() {

        return this.parent instanceof p.Frame
    },
enumerable: !1,
configurable: !0
}),
d.prototype.delete = function() {
}
,
d.prototype.toJSON = function() {

    return {

        type: this.type,
        polyId: this.polyId.toJSON(),
        enabled: this.enabled,
        offvec: this.offvec.toJSON(),
        fm: this.frameManager.toJSON(),
        shb: this.showHandleBars,
        gap: this.shutManager.gap,
        hdl: this.shutManager.handleW,
        ori: this.shutManager.orientation,
        hh: this.holeHeight,
        oe: this.openable
    }
}
,
d.prototype.deserialize = function(e) {

    return this.polyId = u.PolyId.createByJson(e.polyId),
    this.shutManager.polyId = this.polyId,
    e.gap  &&  (this.shutManager.gap = e.gap),
    e.hdl  &&  (this.shutManager.handleW = e.hdl),
    e.ori  &&  (this.shutManager.orientation = e.ori),
    this.enabled = e.enabled,
    this.offvec = h.default.vector(e.offvec.x, e.offvec.y),
    this.frameManager.deserialize(e.fm),
    void 0   == =  e.shb  ||  e.shb ? this.showHandleBars = !0 : this.showHandleBars = !1,
    e.hh  &&  (this.holeHeight = e.hh),
    e.oe  &&  (this.openable = e.oe),
    this
}
,
d.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e.translate(this.offvec)),
    this.clearChildren(),
    this.frameManager.recreateBars(),
    this.shutManager.updatePoly(),
    this.indicator.updatePoly()
}
,
d.prototype.translate = function(e) {

    this.frameManager.translate(e),
    this.shutManager.translate(e),
    this.indicator.translate(e)
}
,
d.prototype.highlight = function(e) {

    this.frameManager.highlight(e)
}
,
d.prototype.hitBar = function(e, t) {

    var n = this.frameManager.hitBar(e, t);
    t = this.shutManager.hitBar(e, t);
    return t  ! ==   u.HitResult.None  &&  (this.frameManager.hideAssist(),
    this.frameManager.highlight(!1)),
    n   == =  u.HitResult.Control  ||  t   == =  u.HitResult.Control ? u.HitResult.Control : n   == =  u.HitResult.None  &&  t   == =  u.HitResult.None ? u.HitResult.None : u.HitResult.All
}
,
d.prototype.updateFrame = function(e) {

    void 0   == =  e  &&  (e = !1),
    this.shutManager.updatePoly(),
    this.indicator.updatePoly()
}
,
d.prototype.hideAssist = function() {

    this.frameManager.hideAssist()
}
,
d.prototype.findBarByPolyId = function(e) {

    return a(this.frameManager.bars, this.shutManager.bars).find((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
Object.defineProperty(d.prototype, "Zindex", {

    get: function() {

        return u.DisplayUtils.sortTheftZIndexes(this),
        u.DisplayUtils.sortSashZIndexes(this)
    },
enumerable: !1,
configurable: !0
}),
i = d;
function d(e, t, n, r) {

    return t = l.call(this, p.ShapeType.AntiTheft, t)  ||  this,
    t.polyId = n,
    t.innerPoly = [],
    t.enabled = !0,
    t.offvec = h.default.vector(),
    t.offvecEnabled = !1,
    t.showHandleBars = !0,
    t.openable = !1,
    t.indicator = new p.IndicatorForAntiTheft(t),
    e.add(t),
    t.holeHeight = t.topFrame.profileSizeManager.get(p.ShapeType.AntiTheftHoleHeight),
    t.frameManager = new c.FrameManager(t),
    t.shutManager = new c.ShutterManager(t, n, r),
    t.borders = new p.Border(t),
    t.indicator.create(),
    t
}
t.AntiTheft = i
}
