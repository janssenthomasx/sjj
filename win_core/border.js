/**
 * Module: Border
 * Original ID: 426
 * Exports: Border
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
t.Border = void 0;
var o,
a = n(2),
s = n(8),
l = n(1);
o = l.Shape,
i(h, o),
h.prototype.updatePoly = function() {

    var e = this;
    this.borderShapes = [];
    var t,
    n,
    r = a.DisplayUtils.parentUtilsFrameOrSash(this);
    r  &&  (t = !1,
    n = this.host instanceof l.Bead,
    r instanceof l.Frame ? t = n ? s.DrawParams.Ins.nonGapFixedBead : s.DrawParams.Ins.nonGapFrame : r instanceof l.Sash  &&  (t = n ? s.DrawParams.Ins.nonGapSashBead : s.DrawParams.Ins.nonGapSash),
    t  &&  (this.borderShapes = [this.host.polygon].map((function(t) {

        return t = t.clone(),
        e.round  &&  t.round(s.DrawParams.Ins.nonGapRound),
        t
    }
))))
}
,
h.prototype.draw = function(e) {

    var t = this;
    o.prototype.draw.call(this, e),
    this.vshape.splice(this.borderShapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.borderShapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length
    , o = i ? s.Artisan.recycleShape(n, e) : t.vshape[r];
    o.setAttr("robot", t),
    o.setAttr("data", {

        poly: n,
        fcolor: "none",
        stroke: a.ShapeColor.windowStrokeColor,
        strokeWidth: s.DrawParams.Ins.windowStrokeWidth,
        drag: !1
    }),
i  &&  (t.vshape[r] = o,
t.addToGroup([o])),
o.moveToTop()
}
))
}
,
h.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    o.prototype.recycle.call(this),
    0  ! ==   this.vshape.length  &&  (this.vshape.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshape),
this.vshape = [])
}
,
h.prototype.translate = function(e) {

    this.borderShapes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
i = h;
function h(e, t) {

    void 0   == =  t  &&  (t = !1);
    var n = o.call(this, l.ShapeType.Indicator, e.polygon)  ||  this;
    return n.host = e,
    n.round = t,
    n.vshape = [],
    n.borderShapes = [],
    e.add(n),
    n
}
t.Border = i
}
