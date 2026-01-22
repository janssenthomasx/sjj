/**
 * Module: EndpointHinge
 * Original ID: 379
 * Exports: EndpointHinge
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
t.EndpointHinge = void 0;
var a,
s = o(n(0)),
l = n(1);
a = l.Hinge,
i(h, a),
Object.defineProperty(h.prototype, "hardwareShapeLength", {

    get: function() {

        return this.sash.polygon.isEmpty  ||  -1   == =  this.manager.hingeEdgeIndex ? -1 : this.sash.polygon.edge(this.manager.hingeEdgeIndex).length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "draggable", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
h.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this
}
,
h.prototype.recreate = function() {

    return new h(this.manager).cloneFrom(this)
}
,
h.prototype.hardwareShapeDirection = function() {

    var e = this.edge;
    return this.sash.polygon.orientation   == =  s.default.ORIENTATION.CCW ? 0   == =  this._percentOffset ? e.tangentInStart().rotate(Math.PI / 4) : e.tangentInEnd().rotate(-Math.PI / 4) : 0   == =  this._percentOffset ? e.tangentInStart().rotate(-Math.PI / 4) : e.tangentInEnd().rotate(Math.PI / 4)
}
,
h.prototype.defaultPercentOffsets = function() {

    return [0,
        1]
}
,
i = h;
function h(e) {

    var t = a.call(this, e)  ||  this;
    return t.manager = e,
    t.editTool = void 0,
    t.hardwareShape = l.HardwareShape.EndpointHinge,
    t.dim.hidden = !0,
    t
}
t.EndpointHinge = i
}
