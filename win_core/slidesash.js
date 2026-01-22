/**
 * Module: SlideSash
 * Original ID: 390
 * Exports: SlideSash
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
t.SlideSash = void 0;
var l,
h = s(n(0)),
c = n(8),
u = n(2),
p = n(11),
d = n(1),
f = n(13);
l = d.Sash,
i(g, l),
g.prototype.updatePoly = function(e) {

    l.prototype.updatePoly.call(this, e),
    this.switchPtStyle()
}
,
Object.defineProperty(g.prototype, "interlockOnRight", {

    get: function() {

        var e = this;
        return !!this.host.sashes.find((function(t) {

            return (t.trackIndex   == =  e.trackIndex - 1  ||  t.trackIndex   == =  e.trackIndex + 1)  &&  t.columnIndex   == =  e.columnIndex + 1
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "interlockOnLeft", {

    get: function() {

        var e = this;
        return !!this.host.sashes.find((function(t) {

            return (t.trackIndex   == =  e.trackIndex - 1  ||  t.trackIndex   == =  e.trackIndex + 1)  &&  t.columnIndex   == =  e.columnIndex - 1
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "fixedWidth", {

    get: function() {

        return this._fixedWidth
    },
set: function(e) {

    var t = this.parent
    , n = this._fixedWidth;
    this._fixedWidth = e,
    t.remainingWidth  <=  0  &&  (this._fixedWidth = n)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "trackNo", {

    get: function() {

        return this.host.trackIndexToNo(this.trackIndex)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "locks", {

    get: function() {

        return a(this.hardwareManager.locks, this.hardwareManager.lock2s)
    },
enumerable: !1,
configurable: !0
}),
g.prototype.toJSON = function() {

    var e = l.prototype.toJSON.call(this);
    return e.trackIndex = this.trackIndex,
    e.columnIndex = this.columnIndex,
    e.fixedWidth = this.fixedWidth,
    e.isFixed = this.isFixed,
    e.attrs = this.attrs,
    e
}
,
g.prototype.deserialize = function(e) {

    return l.prototype.deserialize.call(this, e),
    e = this.fixData(e),
    this.trackIndex = e.trackIndex,
    this.columnIndex = e.columnIndex,
    this._fixedWidth = e.fixedWidth,
    this.host.bottomDims[this.columnIndex].hidden = -1   == =  this._fixedWidth,
    this.isFixed = e.isFixed,
    e.attrs  &&  (this.attrs = e.attrs),
    this
}
,
g.prototype.fixData = function(e) {

    return void 0   == =  e.isFixed  &&  void 0  ! ==   e.hm.isFixed  &&  (e.isFixed = e.hm.isFixed),
    e
}
,
g.prototype.switchPtStyle = function() {

    if (!this.host.asPtDoor)
    return this.pushSashHardwareManager.openDirection = f.OpenDirection.None,
    this.pushSashHardwareManager.hingeCount = 0,
    void this.pushSashHardwareManager.recreate();
    var e = this.hardwareManager.openDirection
    ,
    t = f.OpenDirection.None;
    0   == =  this.columnIndex  &&  e   == =  f.OpenDirection.Left ? t = f.OpenDirection.Left : this.columnIndex   == =  this.host.columnCount - 1  &&  e   == =  f.OpenDirection.Right  &&  (t = f.OpenDirection.Right),
    e = t   == =  f.OpenDirection.Left  &&  0   == =  this.columnIndex  ||  t   == =  f.OpenDirection.Right  &&  this.columnIndex   == =  this.host.columnCount - 1,
    this.pushSashHardwareManager.hingeCount = e ? 3 : 0,
    this.pushSashHardwareManager.openDirection = t,
    this.pushSashHardwareManager.openToward = 0   == =  this.trackIndex ? f.OpenToward.Inward : f.OpenToward.Outward,
    this.pushSashHardwareManager.recreate()
}
,
g.prototype.updateFixedSashToFixedGlass = function() {

    var e = this
    ,
    t = this.topFrame
    ,
    n = this.isFixed  &&  c.DrawParams.Ins.fixedSashToFixedGlass
    ,
    r = a(t.mulManager.bars, t.frameManager.bars);
    this.polygon.edges.forEach((function(i, o) {

        var a, s;
        i instanceof h.default.Arc  ||  (r.some((function(e) {

            return u.Utils.polyConcideSeg(e.polygon, i)
        }
))  &&  n ? e.frameManager._edgeWidth[o] = 1 : (s = e.polygon.box.center,
a = t.profileSizeManager.sash,
0 < h.default.segment(s, s.translate(0, -9999)).intersect(i).length ? a = t.profileSizeManager.upSash : 0 < h.default.segment(s, s.translate(0, 9999)).intersect(i).length  &&  (a = t.profileSizeManager.downSash),
((s = p.EdgeFinder.Instance.findDirection(e.polygon, o))   == =  p.Direction.Right  &&  e.interlockOnRight  ||  s   == =  p.Direction.Left  &&  e.interlockOnLeft)  &&  (a = t.profileSizeManager.interlock),
e.frameManager._edgeWidth[o] = a))
}
)),
this.isFixed  &&  this.hardwareManager.hardwares.forEach((function(e) {

    return e.hidden = !0
}
))
}
,
i = g;
function g(e, t, n, r, i, o, a) {

    return void 0   == =  r  &&  (r = d.ShapeType.Sash),
    void 0   == =  i  &&  (i = -1),
    void 0   == =  o  &&  (o = -1),
    void 0   == =  a  &&  (a = -1),
    r = l.call(this, e, t, n, r)  ||  this,
    r.host = e,
    r.trackIndex = i,
    r.columnIndex = o,
    r._fixedWidth = a,
    r.isFixed = !1,
    r.attrs = {
    },
r.hardwareManager = new f.SlideHardwareManager(r),
r.pushSashHardwareManager = new f.PushSashHardwareManager(r),
r.pushSashHardwareManager.openDirection = f.OpenDirection.None,
r.pushSashHardwareManager.handle.hidden = !0,
r
}
t.SlideSash = i
}
