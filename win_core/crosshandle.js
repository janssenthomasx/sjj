/**
 * Module: CrossHandle
 * Original ID: 377
 * Exports: CrossHandle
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
t.CrossHandle = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(1);
a = h.Hardware,
i(c, a),
Object.defineProperty(c.prototype, "maxOffset", {

    get: function() {

        return this.isVertical ? this.sash.box().xmax - this.sash.box().xmin : this.sash.box().ymax - this.sash.box().ymin
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "offset", {

    get: function() {

        return this.maxOffset * this._percentOffset
    },
set: function(e) {

    this.percentOffset = e / this.maxOffset
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "offsetPoint", {

    set: function(e) {

        this.offset = this.isVertical ? e.x - this.sash.box().xmin : e.y - this.sash.box().ymin
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "hardwareShapeLength", {

    get: function() {

        return this.divideLine.length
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
c.prototype.preCreate = function() {

    a.prototype.preCreate.call(this),
    this.computeDivideLine()
}
,
c.prototype.computeAutoOffset = function() {

    return this.isVertical ? this.manager.isLeftOpen ? .9 : .1 : .5
}
,
c.prototype.computeDivideLine = function() {

    var e = this.isVertical ? s.default.point(this.sash.box().xmin, 0).translate(this.offset, 0) : s.default.point(0, this.sash.box().ymin).translate(0, this.offset);
    e = s.default.line(e, this.isVertical ? s.default.vector(1, 0) : s.default.vector(0, 1)).intersect(this.sash.polygon.polygon).sort((function(e, t) {

        return e.x - t.x
    }
));
this.divideLine = s.default.segment(this.properPosition(e[0]), this.properPosition(e[1]))
}
,
c.prototype.isValidOffsetPoint = function(e) {

    return this.isVertical ? e.x > this.sash.box().xmin  &&  e.x < this.sash.box().xmax : e.y > this.sash.box().ymin  &&  e.y < this.sash.box().ymax
}
,
Object.defineProperty(c.prototype, "centerPosition", {

    get: function() {

        return this.position
    },
enumerable: !1,
configurable: !0
}),
c.prototype.alignedWith = function(e) {

    return this.isVertical   == =  e.isVertical  &&  (this.isVertical ? this.position.x   == =  e.position.x : this.position.y   == =  e.position.y)
}
,
c.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this.isVertical = e.isVertical,
    this
}
,
c.prototype.recreate = function() {

    return new c(this.manager).cloneFrom(this)
}
,
c.prototype.toJSON = function() {

    return Object.assign(a.prototype.toJSON.call(this), {

        isVertical: this.isVertical
    })
}
,
c.prototype.deserialize = function(e) {

    return a.prototype.deserialize.call(this, e),
    this.isVertical = e.isVertical,
    this
}
,
c.prototype.setDistanceToGround = function(e) {

    var t = this
    ,
    n = this.topFrame
    ,
    r = n.view;
    n = s.default.line(n.groundLine.pt.translate(0, -e), s.default.vector(0, 1)).intersect(this.sash.polygon.polygon);
    2   == =  n.length  &&  (e = this.allHardwaresAlignedWith(),
    this.offsetPoint = n[0],
    this.updatePoly(),
    this.draw(r),
    e.forEach((function(e) {

        e.alignTo(t),
        e.updatePoly(),
        e.draw(r)
    }
)),
r.refresh())
}
,
c.prototype.alignTo = function(e, t) {

    void 0   == =  t  &&  (t = !1),
    this.percentOffset = e.percentOffset
}
,
c.prototype.snapHardware = function(e) {

    if (this.isVertical   == =  e.isVertical  &&  e.isValidOffsetPoint(this.position)  &&  !(e.isVertical  &&  100 < Math.abs(e.position.x - this.position.x))  &&  (e.isVertical  ||  !(100 < Math.abs(e.position.y - this.position.y))))
    return e = s.default.line(this.position, this.isVertical ? s.default.vector(1, 0) : s.default.vector(0, 1)).intersect(e.sash.polygon.polygon),
    {

        snapLine: s.default.segment(this.position, s.default.segment(e[0], e[1]).middle()),
        snapTarget: this,
        snapOnX: !this.isVertical
    }
}
,
Object.defineProperty(c.prototype, "position", {

    get: function() {

        return this.divideLine.middle()
    },
enumerable: !1,
configurable: !0
}),
c.prototype.hardwareShapeDirection = function() {

    return this.isVertical ? .5 < this.percentOffset ? s.default.vector(0, 1) : s.default.vector(0, -1) : s.default.vector(1, 0)
}
,
c.prototype.properPosition = function(e) {

    var t = this.sash.polygon.edges.find((function(t) {

        return t.contains(e)
    }
));
if (!t)
throw new Error("Cannot find proper position of kfc cross handle.");
return t = t.tangentInStart(),
t = this.polygon.orientation   == =  s.default.ORIENTATION.CCW ? t.rotate90CCW() : t.rotate90CW(),
e.translate(t.multiply(this.sash.profileSize / 2))
}
,
i = c;
function c(e) {

    var t = a.call(this, e, h.ShapeType.Handle)  ||  this;
    return t.manager = e,
    t.hardwareShape = h.HardwareShape.CrossHandle,
    t.isVertical = !1,
    t.editTool = l.ToolType.editCrossHandle,
    t.divideLine = s.default.segment(),
    t
}
t.CrossHandle = i
}
