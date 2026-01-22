/**
 * Module: ShadeHandleType
 * Original ID: 419
 * Exports: Shade, ShadeHandleType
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
t.Shade = t.ShadeHandleType = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(13),
c = n(2),
u = n(1);
(n = a = t.ShadeHandleType  ||  (t.ShadeHandleType = {
}))[n.None = 0] = "None",
n[n.Center = 1] = "Center",
n[n.Left = 2] = "Left",
n[n.Right = 3] = "Right",
n[n.Both = 4] = "Both";
var p;
p = u.Area,
i(d, p),
Object.defineProperty(d.prototype, "dragModify", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "withBead", {

    get: function() {

        return this._withBead
    },
set: function(e) {

    this._withBead = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "padding", {

    get: function() {

        return this.mulManager.padding
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "gap", {

    get: function() {

        return this.mulManager.computedGap
    },
enumerable: !1,
configurable: !0
}),
d.prototype.paddingDesc = function(e) {

    return l.DrawParams.Ins.lang("padding") + (Math.round(100 * e) / 100).toString()
}
,
d.prototype.gapDesc = function(e) {

    return l.DrawParams.Ins.lang("gap") + (Math.round(100 * e) / 100).toString()
}
,
d.prototype.updateBead = function() {

    this._withBead  &&  !this.bead ? this.bead = new u.Bead(this) : !this._withBead  &&  this.bead  &&  (this.remove(this.bead),
    this.bead = void 0)
}
,
d.prototype.translate = function(e) {

    this.bead  &&  this.bead.translate(e),
    this.mulManager.translate(e),
    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
)),
this.paddingLabel.translate(e),
this.gapLabel.translate(e)
}
,
d.prototype.toJSON = function() {

    return {

        type: this.type,
        pid: this.polygon.polyId.toJSON(),
        mm: this.mulManager.toJSON(),
        ht: this.handleType,
        wbd: this._withBead,
        bd: this.bead ? this.bead.toJSON() : void 0,
        glab: this.gapLabel.toJSON(),
        plab: this.paddingLabel.toJSON(),
        attrs: this.attrs
    }
}
,
d.prototype.deserialize = function(e) {

    this.mulManager.deserialize(e.mm),
    this.handleType = e.ht  ||  a.None,
    this._withBead = void 0   == =  e.wbd ? !this.beadHidden : e.wbd,
    this.updatePoly(),
    e.bd  &&  this.bead  &&  this.bead.deserialize(e.bd),
    e.attrs  &&  (this.attrs = e.attrs)
}
,
d.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e),
    this.polygon.isEmpty  ||  (this.updateBead(),
    this.shapes = this.makeHandleShapes(),
    this.mulManager.updatePoly(),
    this.paddingLabel.text = this.paddingDesc(this.padding),
    this.paddingLabel.updatePoly(),
    this.gapLabel.text = this.gapDesc(this.gap),
    this.gapLabel.updatePoly())
}
,
d.prototype.draw = function(e) {

    var t = this;
    p.prototype.draw.call(this, e),
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length
    , o = i ? l.Artisan.recycleShape(n, e) : t.vshape[r];
    o.setAttr("data", {

        poly: n,
        fcolor: c.ShapeColor.barNormal,
        drag: !1
    }),
o.setAttr("robot", t),
i  &&  (t.vshape[r] = o,
t.addToGroup([o]))
}
)),
this.paddingLabel.draw(e),
this.gapLabel.draw(e)
}
,
d.prototype.makeHandleShapes = function() {

    var e = this
    ,
    t = this.polygon.box
    ,
    n = t.xmax - t.xmin
    ,
    r = [];
    return this.handleType   == =  a.Center ? r = [t.center.x] : this.handleType   == =  a.Left ? r = [t.xmin + .1 * n] : this.handleType   == =  a.Right ? r = [t.xmax - .1 * n] : this.handleType   == =  a.Both  &&  (r = [t.xmin + .1 * n, t.xmax - .1 * n]),
    r.map((function(t) {

        return t = s.default.line(s.default.point(t, 0), s.default.vector(1, 0)),
        t = e.polygon.intersect(t),
        t = s.default.segment(t[0], t[1]),
        u.HardwareShapeCreator.Ins._roundRect(30, t.length + 30).translate(s.default.vector(s.default.point(), t.middle()))
    }
))
}
,
d.prototype.highlight = function(e) {

    this.mulManager.bars.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
i = d;
function d(e, t) {

    var n = p.call(this, e, t)  ||  this;
    return n.host = e,
    n.polygon = t,
    n.tapIdx = 2,
    n.shapes = [],
    n.offvec = s.default.vector(),
    n.handleType = a.None,
    n.attrs = {
    },
n.type = u.ShapeType.Shade,
e.add(n),
n._withBead = !n.beadHidden,
n.mulManager = new h.ShadeManager(n),
n.paddingLabel = new u.Label(n, n.polygon.box.center.translate(s.default.vector(0, -50))),
n.paddingLabel.hidden = l.DrawParams.Ins.shadeDescHidden,
n.paddingLabel.draggable = !0,
n.gapLabel = new u.Label(n, n.polygon.box.center.translate(s.default.vector(0, 50))),
n.gapLabel.hidden = l.DrawParams.Ins.shadeDescHidden,
n.gapLabel.draggable = !0,
n.updatePoly(),
n
}
t.Shade = i
}
