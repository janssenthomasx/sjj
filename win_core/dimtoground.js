/**
 * Module: DimToGround
 * Original ID: 351
 * Exports: DimToGround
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
t.DimToGround = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(1);
a = h.Dimension,
i(c, a),
c.prototype.locate = function() {

    var e = this.hardware.centerPosition
    ,
    t = this.hardware.top
    ,
    n = e.projectionOn(t.groundLine);
    t = s.default.vector((this.position   == =  l.Direction.Right ? 1 : -1) * this.margin, 0);
    this.from = s.default.point(e.x, e.y).translate(t),
    this.to = s.default.point(e.x, n.y).translate(t)
}
,
c.prototype.onEdit = function(e, t) {

    var n = this.topFrame
    ,
    r = n.view
    ,
    i = !(parent instanceof h.SlideSash)  ||  parent.host.locksSameHeight;
    this.hardware.setDistanceToGround(e, t, i),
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
    t.margin = 175,
    t.position = l.Direction.Right,
    t
}
t.DimToGround = i
}
