/**
 * Module: Hardware
 * Original ID: 367
 * Exports: Hardware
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Hardware = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(8),
c = n(1);
a = c.Shape,
i(u, a),
Object.defineProperty(u.prototype, "color", {

    get: function() {

        var e = this.topFrame.colorManager;
        return this.useProfileColor  &&  "string"  ==  typeof e.barNormal ? e.barNormal : e.hardware
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "sash", {

    get: function() {

        return this.manager.sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "autoOffset", {

    get: function() {

        return this._autoOffset
    },
set: function(e) {

    this._autoOffset = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "percentOffset", {

    get: function() {

        return this._percentOffset
    },
set: function(e) {

    e  <=  0  ||  1  <=  e  ||  (this._percentOffset = e,
    this._autoOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hardwareShapeLength", {

    get: function() {

        return -1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "draggable", {

    get: function() {

        return !this.sash.isCircle
    },
enumerable: !1,
configurable: !0
}),
u.prototype.alignedWith = function(e) {

    return s.default.Utils.EQ_0(this.position.y - e.position.y)
}
,
u.prototype.cloneFrom = function(e) {

    return this.hidden = e.hidden,
    this.hardwareShape = e.hardwareShape,
    this._autoOffset = e.autoOffset,
    this._percentOffset = e.percentOffset,
    this.lockDimToGround = e.lockDimToGround,
    this.lockDimToSash = e.lockDimToSash,
    this.dim = new c.DimToGround(this).cloneFrom(e.dim),
    this.dimToSash = new c.DimToSash(this).cloneFrom(e.dimToSash),
    this.useProfileColor = e.useProfileColor,
    this
}
,
u.prototype.copyCommonSettings = function(e) {

    this.dim.hidden = e.dim.hidden,
    this.dimToSash.hidden = e.dimToSash.hidden
}
,
u.prototype.ignore = function() {

    return !!this.sash.polygon.isEmpty  ||  !!this.hidden
}
,
u.prototype.create = function() {

    return this.ignore()  ||  (this.preCreate(),
    this.createShapes(),
    this.dim.updatePoly(),
    this.dimToSash.updatePoly()),
    this
}
,
u.prototype.preCreate = function() {

    this._autoOffset  &&  (this._percentOffset = this.computeAutoOffset())
}
,
u.prototype.computeAutoOffset = function() {

    return .5
}
,
u.prototype.createShapes = function() {

    this.shapes = c.HardwareShapeCreator.Ins.get(this.hardwareShape)(this.position, this.hardwareShapeDirection(), this.hardwareShapeLength)
}
,
u.prototype.draw = function(e) {

    var t = this;
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length
    , o = i ? h.Artisan.recycleShape(n, e) : t.vshape[r];
    o.setAttr("data", {

        poly: n,
        fcolor: t.color,
        drag: t.draggable,
        stroke: l.ShapeColor.windowStrokeColor,
        strokeWidth: h.DrawParams.Ins.windowStrokeWidth
    }),
o.setAttr("robot", t),
t.editTool  &&  o.setAttr("tool", t.editTool),
o.setAttr("hitFunc", (function(e) {

    return n.makeHitRegion(o, e)
}
)),
i  &&  (t.vshape[r] = o,
t.addToGroup([o]))
}
)),
this.children.forEach((function(t) {

    return t.draw(e)
}
))
}
,
u.prototype.updatePoly = function() {

    return this.shapes = [],
    this.hidden ? this.sash.remove(this) : this.sash.add(this),
    this.hidden  ||  (this.create(),
    this.dim.updatePoly(),
    this.dimToSash.updatePoly()),
    this
}
,
u.prototype.translate = function(e) {

    this.shapes.forEach((function(t) {

        t.translate(e)
    }
)),
this.dim.translate(e),
this.dimToSash.translate(e)
}
,
u.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    a.prototype.recycle.call(this, !0),
    0  ! ==   this.vshape.length  &&  (this.vshape.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshape),
this.vshape = [])
}
,
u.prototype.toJSON = function() {

    return {

        hidden: this.hidden,
        hardwareShape: this.hardwareShape,
        autoOffset: this._autoOffset,
        percentOffset: this._percentOffset,
        useProfileColor: this.useProfileColor,
        dim: this.dim.toJSON(),
        dimToSash: this.dimToSash.toJSON(),
        lockDimToGround: this.lockDimToGround,
        lockDimToSash: this.lockDimToSash
    }
}
,
u.prototype.deserialize = function(e) {

    return e = this.fixData(e),
    this.hidden = e.hidden,
    this.hardwareShape = e.hardwareShape,
    this._autoOffset = e.autoOffset,
    e.percentOffset ? this._percentOffset = e.percentOffset : this._autoOffset = !0,
    this.useProfileColor = e.useProfileColor,
    this.dim.deserialize(e.dim),
    this.dimToSash.deserialize(e.dimToSash),
    this.lockDimToGround = e.lockDimToGround,
    this.lockDimToSash = e.lockDimToSash,
    this
}
,
u.prototype.fixData = function(e) {

    return void 0   == =  e.hidden  &&  (e.hidden = !1),
    void 0   == =  e.autoOffset  &&  (e.autoOffset = !0),
    void 0   == =  e.lockDimToGround  &&  (e.lockDimToGround = !1),
    void 0   == =  e.lockDimToSash  &&  (e.lockDimToSash = !1),
    e
}
,
u.prototype.setDistanceToGround = function(e, t, n) {
}
,
u.prototype.setDistanceToSash = function(e, t, n) {
}
,
u.prototype.snapHardware = function(e, t) {
}
,
u.prototype.allSameHardwares = function() {

    var e = this;
    return this.top.view.shapeManager.shapem.map((function(t) {

        return t.sashManager.allSashes.map((function(e) {

            return e.hardwareManager.hardwares
        }
)).flat().filter((function(t) {

    return t  ! ==   e
}
)).filter((function(e) {

    return !e.hidden
}
)).filter((function(t) {

    return t.hardwareShape   == =  e.hardwareShape
}
))
}
)).flat()
}
,
u.prototype.allHardwaresAlignedWith = function() {

    var e = this;
    return this.allSameHardwares().filter((function(t) {

        return t.alignedWith(e)
    }
))
}
,
i = u;
function u(e, t) {

    return t = a.call(this, t, e.sash.polygon)  ||  this,
    t.manager = e,
    t.vshape = [],
    t._autoOffset = !0,
    t._percentOffset = 0,
    t.shapes = [],
    t.hidden = !1,
    t.lockDimToGround = !1,
    t.lockDimToSash = !1,
    t.useProfileColor = !1,
    t.dim = new c.DimToGround(t),
    t.dimToSash = new c.DimToSash(t),
    t.dimToSash.hidden = !0,
    t.hidden  ||  t.sash.add(t),
    t
}
t.Hardware = i
}
