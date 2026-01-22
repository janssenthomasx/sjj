/**
 * Module: IndicatorForSlide
 * Original ID: 385
 * Exports: IndicatorForSlide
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
t.IndicatorForSlide = void 0;
var a,
s = o(n(0)),
l = n(1),
h = n(13);
a = l.Indicator,
i(c, a),
Object.defineProperty(c.prototype, "openDirection", {

    get: function() {

        return this.manager instanceof h.PushSashHardwareManager ? this.manager.slide : this.manager.openDirection
    },
enumerable: !1,
configurable: !0
}),
c.prototype.ignore = function() {

    return this.openDirection   == =  h.OpenDirection.None  ||  this.manager.sash.isFixed
}
,
c.prototype.createShapes = function() {

    var e = this.polygon.box
    ,
    t = e.xmax - e.xmin;
    e = e.ymax - e.ymin,
    t = this.manager instanceof h.PushSashHardwareManager  ||  !this.manager.isVertical ? this.arrowShapes(t / 3, e / 5) : this.arrowShapes(e / 3, t / 5);
    this.manager instanceof h.SlideHardwareManager  &&  this.manager.pullupEnabled  &&  !this.manager.isVertical  &&  this.makeTail(t, e / 5, this.openDirection);
    var n = this.angleMap.get(this.openDirection);
    this.shapes.forEach((function(e) {

        return e.poly.rotate(n, s.default.point())
    }
));
var r = this.polygon.box.center;
return this.shapes.forEach((function(e) {

    return e.poly.translate(s.default.vector(r.x, r.y))
}
)),
this
}
,
c.prototype.arrowShapes = function(e, t) {

    var n = t / 5
    ,
    r = s.default.point(-e / 2, 0);
    t = [r.translate(n, n),
        r.translate(n, -n)],
    n = new l.WinPolygon;
    return n.add(s.default.segment(t[0], r)),
    n.add(s.default.segment(r, t[1])),
    n.done(),
    this.shapes[this.shapes.length] = {

        poly: n,
        dashed: !1
    },
e = r.translate(e, 0),
(n = new l.WinPolygon).add(s.default.segment(r, e)),
n.done(),
this.shapes[this.shapes.length] = {

    poly: n,
    dashed: !1
},
e
}
,
c.prototype.makeTail = function(e, t, n) {

    var r = new l.WinPolygon;
    n = n   == =  h.OpenDirection.Left ? 1 : -1;
    r.add(s.default.segment(e, e.translate(0, t * n))),
    r.done(),
    this.shapes[this.shapes.length] = {

        poly: r,
        dashed: !1
    }
}
,
i = c;
function c(e) {

    var t = a.call(this, e)  ||  this;
    return t.manager = e,
    t.angleMap = new Map([[h.OpenDirection.Left, 0], [h.OpenDirection.Right, Math.PI], [h.OpenDirection.Up, Math.PI / 2], [h.OpenDirection.Down, Math.PI / 2 * 3]]),
    t
}
t.IndicatorForSlide = i
}
