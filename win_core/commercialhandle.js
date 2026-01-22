/**
 * Module: CommercialHandle
 * Original ID: 376
 * Exports: CommercialHandle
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
t.CommercialHandle = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(1);
a = h.Handle,
i(c, a),
c.prototype.hardwareShapeDirection = function() {

    var e = this.edge.tangentInStart();
    return this.polygon.orientation   == =  s.default.ORIENTATION.CCW ? e.invert() : e
}
,
Object.defineProperty(c.prototype, "hardwareShapeLength", {

    get: function() {

        return .5 * this.edge.length
    },
enumerable: !1,
configurable: !0
}),
c.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this
}
,
c.prototype.recreate = function() {

    return new c(this.manager).cloneFrom(this)
}
,
i = c;
function c() {

    var e = null  ! ==   a  &&  a.apply(this, arguments)  ||  this;
    return e.hardwareShape = h.HardwareShape.CommercialHandle,
    e.editTool = l.ToolType.editCommercialHandle,
    e._ignoreArcEdge = !0,
    e
}
t.CommercialHandle = i
}
