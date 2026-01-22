/**
 * Module: HardwareOnEdge
 * Original ID: 368
 * Exports: HardwareOnEdge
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
t.HardwareOnEdge = void 0;
var a,
s = o(n(0)),
l = n(2);
a = n(1).Hardware,
i(h, a),
Object.defineProperty(h.prototype, "_distanceFromBaseline", {

    get: function() {

        return 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "edgeIndex", {

    get: function() {

        return this._edgeIndex
    },
set: function(e) {

    this._edgeIndex = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "offset", {

    get: function() {

        return this.edge ? this.edge.length * this._percentOffset : 0
    },
set: function(e) {

    this.edge  &&  (this.percentOffset = e / this.edge.length)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isOffsetReadable", {

    get: function() {

        return !!this.edge  &&  (this.edge.start.y   == =  this.edge.end.y ? this.edge.start.x > this.edge.end.x : this.edge.start.y > this.edge.end.y)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "readableOffset", {

    get: function() {

        if (!this.edge)
        return 0;
        var e = this.isOffsetReadable ? this._percentOffset : 1 - this._percentOffset;
        return this.edge.length * e
    },
set: function(e) {

    this.edge  &&  (e = this.isOffsetReadable ? e : this.edge.length - e,
    this.percentOffset = e / this.edge.length)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "projectionPosition", {

    get: function() {

        return l.Utils.edgeDirPt(this.edge, this.edge.length * this._percentOffset, this.edge.start)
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
h.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this._edgeIndex = e.edgeIndex,
    this
}
,
h.prototype.translate = function(e) {

    a.prototype.translate.call(this, e)
}
,
h.prototype.toJSON = function() {

    return Object.assign(a.prototype.toJSON.call(this), {

        edgeIndex: this._edgeIndex
    })
}
,
h.prototype.deserialize = function(e) {

    return a.prototype.deserialize.call(this, e),
    this._edgeIndex = e.edgeIndex,
    this
}
,
h.prototype.preCreate = function() {

    this.edgeValidate(),
    -1   == =  this._edgeIndex  &&  this.computeEdge(),
    a.prototype.preCreate.call(this)
}
,
h.prototype.hardwareShapeDirection = function() {

    return this.edge.tangentInStart()
}
,
h.prototype.edgeValidate = function() {

    this.edge  ||  (this._edgeIndex = -1),
    this._ignoreArcEdge  &&  this.edge instanceof s.default.Arc  &&  (this._edgeIndex = -1)
}
,
h.prototype.positionOffsetDirection = function() {

    var e = this.edge;
    return e instanceof s.default.Segment ? this.positionOffsetDirectionOnSegment(e) : this.positionOffsetDirectionOnArc(e)
}
,
h.prototype.positionOffset = function() {

    return this.positionOffsetDirection().multiply(this._distanceFromBaseline)
}
,
h.prototype.positionOffsetDirectionOnSegment = function(e) {

    return this.polygon.orientation   == =  s.default.ORIENTATION.CCW ? e.tangentInStart().rotate90CCW() : e.tangentInStart().rotate90CW()
}
,
h.prototype.positionOffsetDirectionOnArc = function(e) {

    var t = s.default.vector(this.projectionPosition, e.center).normalize();
    return this.polygon.orientation   == =  s.default.ORIENTATION.CW  &&  e.counterClockwise  ||  this.polygon.orientation   == =  s.default.ORIENTATION.CCW  &&  !e.counterClockwise ? t.invert() : t
}
,
h.prototype.alignTo = function(e, t) {
}
,
h.prototype.move = function(e, t, n) {

    var r = this.topFrame.view;
    this.percentOffset = e,
    this.updatePoly(),
    this.draw(r)
}
,
h.prototype.snapHardware = function(e, t) {

    var n = this.edge
    ,
    r = e.edge;
    if (n  &&  !s.default.line(n.start, n.end).incidentTo(s.default.line(r.start, r.end)))
    for (var i = 0; i < 2; i++) {

        var o = 0   == =  i
        ,
        a = o ? s.default.vector(0, 1) : s.default.vector(1, 0)
        ,
        l = s.default.line(this.position, a).intersect(r).pop();
        if (l  &&  (a = s.default.line(this.projectionPosition, a).intersect(r).pop(),
        !(a  &&  (a.equalTo(r.start)  ||  a.equalTo(r.end))  ||  o  &&  100 < Math.abs(t.y - l.y)  ||  !o  &&  100 < Math.abs(t.x - l.x))))
        return {

            snapLine: s.default.segment(this.position, l),
            snapTarget: this,
            snapOnX: o
        }
}
}
,
i = h;
function h(e, t) {

    return t = a.call(this, e, t)  ||  this,
    t.manager = e,
    t._ignoreArcEdge = !1,
    t._edgeIndex = -1,
    t
}
t.HardwareOnEdge = i
}
