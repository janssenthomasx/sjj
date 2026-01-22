/**
 * Module: IndicatorForAntiTheft
 * Original ID: 386
 * Exports: IndicatorForAntiTheft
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
t.IndicatorForAntiTheft = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(8),
c = n(13),
u = n(2),
p = n(1);
a = p.Shape,
i(d, a),
d.prototype.create = function() {

    return this.host.withSash  ||  !this.host.openable  ||  this.host.shutManager.orientation  ! ==   c.ShutterOrientation.vertical  ||  (this.host.add(this),
    this.shapes = [],
    this.createShapes()),
    this
}
,
d.prototype.updatePoly = function() {

    this.shapes = [],
    this.create()
}
,
d.prototype.translate = function(e) {

    this.shapes.forEach((function(t) {

        t.poly.translate(e)
    }
))
}
,
d.prototype.createShapes = function() {

    var e = l.EdgeFinder.Instance.findIndex(p.HardwareOnFrame.directionByOpenDirection(c.OpenDirection.Down), this.host.polygon)
    ,
    t = l.EdgeFinder.Instance.findIndex(p.HardwareOnFrame.directionByOpenDirection(c.OpenDirection.Down, !0), this.host.polygon);
    e = this.host.polygon.edge(e),
    t = this.host.polygon.edge(t);
    return this.createNormalIndicator(e, t),
    this
}
,
d.prototype.createNormalIndicator = function(e, t) {

    var n = h.DrawParams.Ins.europeanStandard ? t : e
    ,
    r = h.DrawParams.Ins.europeanStandard ? e : t
    ,
    i = n.middle();
    e = [r.start,
        r.end].map((function(e) {

        if (e.equalTo(n.start)  ||  e.equalTo(n.end)) {

            var t = r.length / 3 * (e.equalTo(n.start) ? -1 : 1);
            return u.Utils.edgeDirPt(r, t, e)
        }
    return e
}
)),
t = new p.WinPolygon;
t.add(s.default.segment(e[0], i)),
t.add(s.default.segment(i, e[1])),
t.done(),
this.shapes[this.shapes.length] = {

    poly: t,
    dashed: !1
}
}
,
d.prototype.draw = function(e) {

    var t = this;
    this.vshape.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshape.length;
    r = i ? h.Artisan.recycleShape(n.poly, e) : t.vshape[r];
    r.setAttr("data", {

        poly: n.poly,
        fcolor: "none",
        dashed: n.dashed,
        strokeWidth: h.DrawParams.Ins.windowStrokeWidth,
        stroke: u.ShapeColor.windowStrokeColor
    }),
r.setAttr("robot", t),
i  &&  (t.vshape[t.vshape.length] = r,
t.addToGroup([r]))
}
))
}
,
d.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    a.prototype.recycle.call(this, !0),
    0  ! ==   this.vshape.length  &&  (this.vshape.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshape),
this.vshape = [])
}
,
i = d;
function d(e) {

    var t = a.call(this, p.ShapeType.Indicator, e.polygon)  ||  this;
    return t.host = e,
    t.vshape = [],
    t.shapes = [],
    t
}
t.IndicatorForAntiTheft = i
}
