/**
 * Module: PushSashHardwareManager
 * Original ID: 450
 * Exports: PushSashHardwareManager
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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PushSashHardwareManager = void 0;
var s,
l = n(8),
h = n(13),
c = n(1);
s = h.PushableHardwareManager,
i(u, s),
Object.defineProperty(u.prototype, "hardwares", {

    get: function() {

        return a(this.hinges, [this.handle])
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openToward", {

    get: function() {

        return this._openToward
    },
set: function(e) {

    this._openToward = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openDirection", {

    get: function() {

        return this._openDirection
    },
set: function(e) {

    this._openDirection = e,
    this.isDownOpen  &&  (this._openToward = h.OpenToward.Inward),
    this.hinges.forEach((function(e) {

        return e.edgeIndex = -1
    }
)),
this.handle instanceof c.HardwareOnEdge  &&  (this.handle.edgeIndex = -1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hingeType", {

    get: function() {

        return this._hingeType
    },
set: function(e) {

    var t = this;
    e  ! ==   this._hingeType  &&  (this.hinges.forEach((function(e) {

        return t.sash.remove(e)
    }
)),
this._hingeType = e,
this.hingeCount = 2,
this.hinges.forEach((function(t) {

    return t.hardwareShape = e
}
)))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hingeCount", {

    get: function() {

        return this._hingeCount
    },
set: function(e) {

    var t = this;
    e = 1   == =  (e = 5 < (e = e < 0 ? 0 : e) ? 5 : e) ? 2 : e,
    this._hingeCount = e,
    this.hinges.forEach((function(e) {

        return t.sash.remove(e)
    }
)),
this.initHinges(),
this.hinges.forEach((function(e) {

    return e.hardwareShape = t._hingeType
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleType", {

    get: function() {

        return this.handle.hardwareShape
    },
set: function(e) {

    this.handle.recycle();
    var t = this.handle;
    this.handle = this.createHandle(e),
    this.handle.copyCommonSettings(t),
    this.handle.hardwareShape = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hingeEdgeIndex", {

    get: function() {

        return 0 < this.hinges.length ? this.hinges[0].edgeIndex : -1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleEdgeIndex", {

    get: function() {

        return this.handle instanceof c.HardwareOnFrame ? this.handle.edgeIndex : -1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "dimToGroundHidden", {

    get: function() {

        return this.handle.dim.hidden
    },
set: function(e) {

    this.handle.dim.hidden = e
},
enumerable: !1,
configurable: !0
}),
u.prototype.create = function() {

    return this.hinges.forEach((function(e) {

        return e.create()
    }
)),
this.handle.create(),
this.indicator.create(),
this.indicatorForSlide.create(),
this
}
,
u.prototype.recreate = function() {

    var e = this;
    this.hinges.forEach((function(t, n) {

        return e.hinges[n] = t.recreate()
    }
)),
this.hinges.forEach((function(e) {

    return e.create()
}
)),
this.handle = this.handle.recreate().updatePoly(),
this.indicator = new c.IndicatorForSash(this).create(),
this.indicatorForSlide = new c.IndicatorForSlide(this).create()
}
,
u.prototype.updatePoly = function() {

    this.hinges.forEach((function(e) {

        return e.updatePoly()
    }
)),
this.handle.updatePoly(),
this.indicator.updatePoly(),
this.indicatorForSlide.updatePoly()
}
,
u.prototype.translate = function(e) {

    this.hinges.forEach((function(t) {

        return t.translate(e)
    }
)),
this.handle.translate(e),
this.indicator.translate(e),
this.indicatorForSlide.translate(e)
}
,
u.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.hingeType = this._hingeType,
    e.hingeCount = this._hingeCount,
    e.handle = this.handle.toJSON(),
    e.hinges = this.hinges.map((function(e) {

        return e.toJSON()
    }
)),
e.slide = this.slide,
e.mlp = this.multiLockPoints,
e
}
,
u.prototype.deserialize = function(e) {

    return s.prototype.deserialize.call(this, e),
    this.handleType = e.handle.hardwareShape,
    this.handle.deserialize(e.handle),
    this.hingeType = e.hingeType  ||  c.HardwareShape.Hinge,
    this.hingeCount = e.hingeCount  ||  0,
    this.hinges.forEach((function(t, n) {

        n = e.hinges[n],
        n  &&  t.deserialize(n)
    }
)),
e.slide  &&  (this.slide = e.slide),
void 0  ! ==   e.mlp  &&  (this.multiLockPoints = e.mlp),
this
}
,
u.prototype.draw = function(e) {

    s.prototype.draw.call(this, e),
    this.indicator.draw(e),
    this.indicatorForSlide.draw(e)
}
,
u.prototype.fixData = function(e) {

    return void 0   == =  (e = s.prototype.fixData.call(this, e)).handle.hardwareShape  &&  (e.handle.hardwareShape = c.HardwareShape.Handle),
    void 0   == =  e.hinges  &&  (e.hinges = []),
    void 0   == =  e.hingeType  &&  (e.hingeType = c.HardwareShape.Hinge),
    e
}
,
u.prototype.createHandle = function(e) {

    switch (e) {

        case c.HardwareShape.CommercialHandle:
        case c.HardwareShape.CommercialHandle2:
        case c.HardwareShape.CommercialHandle3:
        case c.HardwareShape.CommercialHandle4:
        case c.HardwareShape.CommercialHandle5:
        case c.HardwareShape.CommercialHandle6:
        case c.HardwareShape.CommercialHandle7:
        case c.HardwareShape.CommercialHandle8:
        case c.HardwareShape.CommercialHandle13:
        case c.HardwareShape.CommercialHandle14:
        return new c.CommercialHandle(this);
        case c.HardwareShape.CrossHandle:
        case c.HardwareShape.CommercialHandle9:
        case c.HardwareShape.CommercialHandle10:
        case c.HardwareShape.CommercialHandle11:
        case c.HardwareShape.CommercialHandle12:
        var t = new c.CrossHandle(this);
        return e  ! ==   c.HardwareShape.CommercialHandle9  &&  e  ! ==   c.HardwareShape.CommercialHandle10  ||  (t.isVertical = !0),
        t;
        case c.HardwareShape.Handle2:
        case c.HardwareShape.Handle3:
        case c.HardwareShape.Handle4:
        case c.HardwareShape.Handle5:
        return c.Handle.forDoor(this, e);
        default:
        return new c.Handle(this)
    }
}
,
u.prototype.initHinges = function() {

    this.hinges.splice(this._hingeCount);
    for (var e = 0; e < this._hingeCount; e++) {

        var t = new (this._hingeType   == =  c.HardwareShape.EndpointHinge ? c.EndpointHinge : c.Hinge)(this);
        this.hinges[e] = t
    }
}
,
i = u;
function u(e) {

    var t = s.call(this, e)  ||  this;
    return t._hingeCount = 0,
    t._hingeType = c.HardwareShape.Hinge,
    t.slide = h.OpenDirection.None,
    t.hinges = [],
    t.handle = new c.Handle(t),
    t.indicator = new c.IndicatorForSash(t),
    t.indicatorForSlide = new c.IndicatorForSlide(t),
    t.multiLockPoints = !0,
    t.initHinges(),
    e = !l.DrawParams.Ins.sashOutwardOpen,
    t._openToward = t.sash.type   == =  c.ShapeType.Screen ? e ? h.OpenToward.Outward : h.OpenToward.Inward : e ? h.OpenToward.Inward : h.OpenToward.Outward,
    t.handle.dim.hidden = !l.DrawParams.Ins.dimToGroundShown,
    t.handle.dimToSash.hidden = !l.DrawParams.Ins.dimToSashShown,
    t
}
t.PushSashHardwareManager = i
}
