/**
 * Module: HandleOnCircle
 * Original ID: 374
 * Exports: HandleOnCircle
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
t.HandleOnCircle = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(59),
c = n(1),
u = n(13);
a = c.HardwareOnCircle,
i(p, a),
Object.defineProperty(p.prototype, "dockDirection", {

    get: function() {

        switch (this.manager.openDirection) {

            case u.OpenDirection.Up:
            return l.Direction.Down;
            case u.OpenDirection.Down:
            return l.Direction.Up;
            case u.OpenDirection.Left:
            return l.Direction.Right;
            default:
            return l.Direction.Left
        }
},
enumerable: !1,
configurable: !0
}),
p.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this
}
,
p.prototype.recreate = function() {

    return new p(this.manager).cloneFrom(this)
}
,
p.prototype.hardwareShapeDirection = function() {

    switch (this.manager.openDirection) {

        case u.OpenDirection.Down:
        case u.OpenDirection.Up:
        return s.default.vector(1, 0);
        default:
        return u.OpenDirection.Right,
        s.default.vector(0, 1)
    }
}
,
p.prototype.fixData = function(e) {

    return void 0   == =  (e = a.prototype.fixData.call(this, e)).hardwareShape  &&  (e.hardwareShape = c.HardwareShape.Handle),
    e
}
,
i = p;
function p(e) {

    var t = a.call(this, e, h.ShapeType.Handle)  ||  this;
    return t.manager = e,
    t.hardwareShape = c.HardwareShape.Handle,
    t.dim.hidden = !0,
    t
}
t.HandleOnCircle = i
}
