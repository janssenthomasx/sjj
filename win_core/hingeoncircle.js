/**
 * Module: HingeOnCircle
 * Original ID: 375
 * Exports: HingeOnCircle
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
t.HingeOnCircle = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(59),
c = n(1);
a = c.HardwareOnCircle,
i(u, a),
Object.defineProperty(u.prototype, "dockDirection", {

    get: function() {

        return (this.manager.isVertical ? [l.Direction.Left, l.Direction.Right] : [l.Direction.Up, l.Direction.Down])[this.index]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "index", {

    get: function() {

        var e = this;
        return this.manager.hinges.findIndex((function(t) {

            return t   == =  e
        }
))
},
enumerable: !1,
configurable: !0
}),
u.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this
}
,
u.prototype.recreate = function() {

    return new u(this.manager).cloneFrom(this)
}
,
u.prototype.hardwareShapeDirection = function() {

    return this.manager.isLeftOpen  ||  this.manager.isRightOpen ? s.default.vector(1, 0) : s.default.vector(0, 1)
}
,
u.prototype.fixData = function(e) {

    return void 0   == =  (e = a.prototype.fixData.call(this, e)).hardwareShape  &&  (e.hardwareShape = c.HardwareShape.HingeOnCircle),
    e
}
,
i = u;
function u(e) {

    var t = a.call(this, e, h.ShapeType.Hinge)  ||  this;
    return t.manager = e,
    t._distanceFromBaseline = 0,
    t.hardwareShape = c.HardwareShape.HingeOnCircle,
    t.dim.hidden = !0,
    t
}
t.HingeOnCircle = i
}
