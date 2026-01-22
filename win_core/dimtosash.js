/**
 * Module: DimToSash
 * Original ID: 352
 * Exports: DimToSash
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
t.DimToSash = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(1);
a = h.Dimension,
i(c, a),
c.prototype.locate = function() {

    var e,
    t,
    n = this.hardware.centerPosition,
    r = this.hardware.manager.sash,
    i = this.hardware.hardwareShapeDirection();
    r.polygon.isRectangle()  &&  s.default.Utils.EQ_0(i.dot(s.default.vector(0, 1))) ? (e = s.default.line(s.default.point(r.polygon.box.xmax, 0), s.default.vector(-1, 0)),
    t = n.projectionOn(e),
    this.from = s.default.point(n.x, n.y),
    this.to = s.default.point(t.x, n.y)) : (e = s.default.vector((this.position   == =  l.Direction.Right ? 1 : -1) * this.margin, 0),
    r = s.default.line(s.default.point(0, r.polygon.box.ymax), s.default.vector(0, 1)),
    t = n.projectionOn(r),
    this.from = s.default.point(n.x, n.y).translate(e),
    this.to = s.default.point(n.x, t.y).translate(e))
}
,
c.prototype.onEdit = function(e, t) {

    var n = this.topFrame
    ,
    r = n.view
    ,
    i = this.hardware.parent;
    i = !(i instanceof h.SlideSash)  ||  i.host.locksSameHeight;
    this.hardware.setDistanceToSash(e, t, i),
    r.shapeManager.optimizeHandleDim(),
    n.sashManager.thefts.forEach((function(e) {

        e.updatePoly(),
        e.draw(r)
    }
)),
r.refresh()
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.position = this.position,
    e
}
,
c.prototype.deserialize = function(e) {

    void 0  ! ==   e  &&  (a.prototype.deserialize.call(this, e),
    this.position = e.position)
}
,
c.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this.position = e.position,
    this
}
,
i = c;
function c(e) {

    var t = a.call(this, e)  ||  this;
    return t.hardware = e,
    t.margin = 280,
    t.position = l.Direction.Right,
    t
}
t.DimToSash = i
}
