/**
 * Module: DimToMid
 * Original ID: 353
 * Exports: DimToMid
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
t.DimToMid = void 0;
var a,
s = o(n(0)),
l = n(8);
a = n(1).Dimension,
i(h, a),
h.prototype.locate = function() {

    var e = this.hardware.sash.polygon.orientation   == =  s.default.ORIENTATION.CCW
    ,
    t = this.hardware.edge
    ,
    n = this.hardware.centerPosition;
    e = t.tangentInStart().rotate((e ? 1 : -1) * (Math.PI / 2)).multiply(this.margin);
    this.from = n.projectionOn(s.default.line(t.start, t.end)).translate(e),
    this.to = t.middle().translate(e)
}
,
h.prototype.onEdit = function(e, t) {

    var n,
    r = this.hardware.topFrame.view,
    i = this.hardware.edge;
    0   == =  e ? this.hardware.autoOffset = !0 : (n = .5 < this.hardware.percentOffset ? 1 : -1,
    this.hardware.percentOffset = .5 + n * (e / i.length)),
    this.hardware.updatePoly(),
    this.hardware.draw(r),
    r.refresh()
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.atv = this.actived,
    e
}
,
h.prototype.deserialize = function(e) {

    void 0  ! ==   e  &&  (a.prototype.deserialize.call(this, e),
    this.actived = e.atv)
}
,
h.prototype.cloneFrom = function(e) {

    return a.prototype.cloneFrom.call(this, e),
    this.actived = e.actived,
    this
}
,
h.prototype.createShapes = function() {

    return s.default.Utils.EQ_0(s.default.segment(this.from, this.to).length)  ||  a.prototype.createShapes.call(this),
    this
}
,
h.prototype.ignoreCreating = function() {

    return a.prototype.ignoreCreating.call(this)  ||  !this.actived
}
,
i = h;
function h(e) {

    var t = a.call(this, e)  ||  this;
    return t.hardware = e,
    t.margin = 180,
    t.actived = l.DrawParams.Ins.dimToMidShown,
    t
}
t.DimToMid = i
}
