/**
 * Module: HardwareOnCircle
 * Original ID: 371
 * Exports: HardwareOnCircle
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
t.HardwareOnCircle = void 0;
var a,
s = o(n(0)),
l = (o = n(1),
n(11));
a = o.Hardware,
i(h, a),
Object.defineProperty(h.prototype, "circle", {

    get: function() {

        return this.sash.polygon.circlePolygon()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "projectionPosition", {

    get: function() {

        var e = this.circle
        , t = e.center
        , n = e.r;
        switch (this.dockDirection) {

            case l.Direction.Down:
            return s.default.point(t.x, t.y + n);
            case l.Direction.Up:
            return s.default.point(t.x, t.y - n);
            case l.Direction.Right:
            return s.default.point(t.x + n, t.y);
            default:
            return s.default.point(t.x - n, t.y)
        }
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "position", {

    get: function() {

        return this.projectionPosition.translate(this.positionOffset())
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "centerPosition", {

    get: function() {

        return this.position
    },
enumerable: !1,
configurable: !0
}),
h.prototype.alignTo = function(e, t) {
}
,
h.prototype.positionOffset = function() {

    return s.default.vector(this.projectionPosition, this.circle.center).normalize().multiply(this._distanceFromBaseline)
}
,
i = h;
function h() {

    var e = null  ! ==   a  &&  a.apply(this, arguments)  ||  this;
    return e._distanceFromBaseline = e.sash.profileSize / 2,
    e
}
t.HardwareOnCircle = i
}
