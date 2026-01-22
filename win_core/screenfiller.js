/**
 * Module: ScreenFiller
 * Original ID: 420
 * Exports: ScreenFiller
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
t.ScreenFiller = void 0;
var o,
a = n(1),
s = n(59),
l = n(2),
h = n(8);
o = a.Area,
i(c, o),
c.prototype.updatePoly = function() {

    o.prototype.updatePoly.call(this),
    this.renderPolygon = this.makeRenderPolygon();
    var e = l.Utils.centroidOfPolygon(this.renderPolygon);
    this.serial  &&  (this.serial.position = e,
    this.serial.updatePoly()),
    e = h.DrawParams.Ins.withoutGlassSerial  ||  !this.serial ? e : this.serial.position.translate(0, .75 * h.DrawParams.Ins.labelFontSize + 20),
    this.fixedSpec  &&  (this.fixedSpec.position = e,
    this.fixedSpec.updatePoly()),
    this.spec  &&  (this.spec.position = e,
    this.spec.updatePoly())
}
,
c.prototype.draw = function(e) {

    this.updatePoly(),
    o.prototype.draw.call(this, e);
    var t = !this.bead;
    0   == =  this.vshape.length  &&  (this.vshape[0] = h.Artisan.recycleShape(this.polygon, e),
    this.gshape ? this.vshape[0].moveTo(this.gshape) : this.addToGroup(this.vshape)),
    this.vshape[0].setAttr("data", {

        poly: this.renderPolygon,
        fcolor: l.ShapeColor.getScreen(this.where)
    }),
this.vshape[0].setAttr("robot", this),
t  ||  (this.serial  &&  this.serial.draw(e),
this.spec  &&  this.spec.draw(e),
this.fixedSpec  &&  this.fixedSpec.draw(e))
}
,
i = c;
function c(e, t) {

    return t = o.call(this, e, t)  ||  this,
    t.host = e,
    t.glassSpec = new l.GlassSpec,
    t.type = s.ShapeType.Screen,
    t
}
t.ScreenFiller = i
}
