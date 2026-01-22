/**
 * Module: IsoscelesTrianglePoly
 * Original ID: 317
 * Exports: IsoscelesTrianglePoly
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
t.IsoscelesTrianglePoly = void 0;
var a,
s = o(n(0)),
l = n(17),
h = n(7);
a = l.WinPolygon,
i(c, a),
Object.defineProperty(c.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
c.create = function(e, t, n) {

    return l.PolygonCreator.Ins.joinAbsolute(e, [s.default.vector(0, 2 * -n / 3), s.default.vector(-t / 2, n / 3), s.default.vector(t / 2, n / 3)]).edges
}
,
c.prototype.heightTo = function(e) {

    return this.dragVertex(0, s.default.vector(0, this.height - e), !1)
}
,
c.prototype._clone = function() {

    return new c(this.cpt.clone(), this.width, this.height, [])
}
,
c.prototype.scale = function(e) {

    return this.width  *=  e,
    this.height  *=  e,
    a.prototype.scale.call(this, e)
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.isoscelesTriangle,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e
}
,
c.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
c.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
c.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    try {

        var r = 0   == =  e ? 2 : 0;
        if (0   == =  e  ||  2   == =  e) {

            var i = s.default.vector(-t.x, t.y)
            ,
            o = a.prototype.dragEdge.call(this, e, t, n).dragEdge(r, i, n);
            return this.compute(o.edges),
            new c(this.cpt, this.width, this.height, o.edges)
        }
    var l = a.prototype.dragEdge.call(this, e, t, n).edges;
    return this.compute(l),
    new c(this.cpt, this.width, this.height, l)
} catch (e) {

return console.warn(("" + e).split(/\r?\n/)[0]),
this
}
}
,
c.prototype.compute = function(e) {

    var t = e[0].start;
    e = e[1];
    this.width = e.length,
    this.height = t.distanceTo(e)[0],
    this.cpt = t.translate(s.default.vector(0, 2 * this.height / 3))
}
,
c.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    r = this.edges[e].start.translate(t),
    0  ! ==   e ? (this.width = 2 * Math.abs(this.cpt.x - r.x),
    new c(this.cpt, this.width, this.height)) : (t = t.dot(s.default.vector(0, -1)),
    this.height  +=  t,
    this.cpt = this.cpt.translate(s.default.vector(0, -t / 3)),
    new c(this.cpt, this.width, this.height))
}
,
c.prototype.dragArc = function(e, t) {

    return this.dragEdge(e, t)
}
,
c.prototype.editDim = function(e, t, n) {

    var r = this.edge(1)
    ,
    i = this.edge(0)
    ,
    o = this.edge(2);
    if (2   == =  e) {

        var a = n.multiply(.5)
        ,
        l = s.default.segment(i.start, i.end.translate(a.invert()))
        ,
        h = s.default.segment(o.start.translate(a), o.end);
        o = s.default.segment(r.start.translate(a.invert()), r.end.translate(a)),
        a = o.start.y - l.start.y;
        return new c(this.cpt, o.length, a, [l, o, h])
    }
return t = i.length * t,
t  <=  r.length / 2 ? this : (a = Math.sqrt(Math.pow(t, 2) - Math.pow(r.length / 2, 2)),
t = r.middle().translate(0, -a),
l = s.default.segment(t, r.start),
h = s.default.segment(r.end, t),
new c(this.cpt, this.width, a, [l, r, h]))
}
,
c.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: h.EventType.isosceles_triangle_frame_settings,
        payload: new h.IsoscelesTriangleFrameSettings(e, e.view)
    })
}
,
i = c;
function c(e, t, n, r) {

    return r = a.call(this, r  ||  c.create(e, t, n))  ||  this,
    r.cpt = e,
    r.width = t,
    r.height = n,
    r
}
t.IsoscelesTrianglePoly = i
}
