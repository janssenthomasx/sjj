/**
 * Module: Indicator
 * Original ID: 383
 * Exports: Indicator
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Indicator = void 0;
var o,
a = n(2),
s = n(8),
l = n(1);
o = l.Shape,
i(h, o),
h.prototype.create = function() {

    return this.ignore()  ||  (this.manager.sash.add(this),
    this.shapes = [],
    this.createShapes()),
    this
}
,
h.prototype.ignore = function() {

    return !1
}
,
h.prototype.draw = function(e) {

    var t = this;
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length;
    r = i ? s.Artisan.recycleShape(n.poly, e) : t.vshape[r];
    r.setAttr("data", {

        poly: n.poly,
        fcolor: "none",
        dashed: n.dashed,
        strokeWidth: s.DrawParams.Ins.windowStrokeWidth,
        stroke: a.ShapeColor.windowStrokeColor
    }),
r.setAttr("robot", t),
i  &&  (t.vshape[t.vshape.length] = r,
t.addToGroup([r]))
}
))
}
,
h.prototype.updatePoly = function() {

    this.shapes = [],
    this.create()
}
,
h.prototype.translate = function(e) {

    this.shapes.forEach((function(t) {

        t.poly.translate(e)
    }
))
}
,
h.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    o.prototype.recycle.call(this, !0),
    0  ! ==   this.vshape.length  &&  (this.vshape.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshape),
this.vshape = [])
}
,
i = h;
function h(e) {

    var t = o.call(this, l.ShapeType.Indicator, e.sash.innerPoly[0])  ||  this;
    return t.manager = e,
    t.vshape = [],
    t.shapes = [],
    t
}
t.Indicator = i
}
