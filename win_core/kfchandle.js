/**
 * Module: KfcHandle
 * Original ID: 378
 * Exports: KfcHandle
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
t.KfcHandle = void 0;
var a,
s = o(n(0)),
l = n(13),
h = n(1);
a = h.HardwareOnMullion,
i(c, a),
Object.defineProperty(c.prototype, "color", {

    get: function() {

        return this.topFrame.colorManager.hardware
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "oppositeOffset", {

    get: function() {

        var e = this.manager.openDirection   == =  l.OpenDirection.Left
        , t = this.edge.start.x < this.edge.end.x;
        return e  &&  t  ||  !e  &&  !t
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "hardwareShapeLength", {

    get: function() {

        return this.topFrame.profileSizeManager.get(h.ShapeType.KfcWaist)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "handlePosition", {

    get: function() {

        return this.position
    },
enumerable: !1,
configurable: !0
}),
c.prototype.hardwareShapeDirection = function() {

    return s.default.vector(0, 1)
}
,
c.prototype.move = function(e, t, n) {

    var r = this.topFrame.view;
    this.percentOffset = n  &&  n.oppositeOffset  ! ==   this.oppositeOffset ? 1 - e : e,
    this.updatePoly(),
    this.draw(r)
}
,
c.prototype.setDistanceToGround = function(e, t) {

    var n = this.topFrame.view;
    this.allHardwaresAlignedWith().forEach((function(n) {

        return n.translateY(t - e)
    }
)),
this.translateY(t - e),
n.refresh()
}
,
c.prototype.setDistanceToSash = function(e, t) {

    this.setDistanceToGround(e, t)
}
,
c.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this
}
,
c.prototype.recreate = function() {

    return new c(this.manager).cloneFrom(this)
}
,
c.prototype.computeAutoOffset = function() {

    return this.oppositeOffset ? .8 : .2
}
,
c.prototype.translateY = function(e) {

    var t = this.topFrame.view;
    this.sash.mulManager.dragMullion(this.bar, s.default.vector(0, e)),
    this.sash.updatePoly(),
    this.sash.draw(t)
}
,
i = c;
function c(e) {

    var t = a.call(this, e, h.ShapeType.Handle)  ||  this;
    return t.manager = e,
    t.hardwareShape = h.HardwareShape.KfcHandle,
    t
}
t.KfcHandle = i
}
