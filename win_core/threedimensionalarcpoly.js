/**
 * Module: ThreeDimensionalArcPoly
 * Original ID: 319
 * Exports: ThreeDimensionalArcPoly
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
t.ThreeDimensionalArcPoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(7),
c = n(17);
a = c.WinPolygon,
i(u, a),
Object.defineProperty(u.prototype, "frontViewPolygon", {

    get: function() {

        var e = this.edges;
        return new c.WinPolygon([e[0], s.default.segment(e[0].end, e[2].start), e[2], s.default.segment(e[2].end, e[0].start)])
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "box", {

    get: function() {

        return this.frontViewPolygon.polygon.box
    },
enumerable: !1,
configurable: !0
}),
u.create = function(e, t) {

    var n = 1.5 * t;
    return c.PolygonCreator.Ins.joinRelative(s.default.point(), [s.default.vector(-n / 2, -t / 2), s.default.vector(0, t), s.default.vector(n, 0), s.default.vector(0, -t)]).translate(s.default.vector(e.x, e.y)).edges
}
,
u.prototype._clone = function() {

    return new u(this.cpt.clone(), this.height, [])
}
,
u.prototype.scale = function(e) {

    return this.height  *=  e,
    a.prototype.scale.call(this, e)
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = c.PolyType.threeDimensionalArc,
    e.cpt = this.cpt.toJSON(),
    e.height = this.height,
    e
}
,
u.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
u.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
u.prototype.dragArc = function(e, t) {

    if (1   == =  e  ||  3   == =  e) {

        var n = 1;
        1   == =  e  &&  (n = 3);
        var r = (o = a.prototype.dragArc.call(this, e, t)).edges
        ,
        i = r[e];
        if (i instanceof s.default.Segment)
        r[n] = s.default.segment(r[n].start, r[n].end);
        else {

            if (!(i instanceof s.default.Arc))
            throw new Error("not support");
            r[n] = s.default.arc(i.center, i.center.distanceTo(r[n].start)[0], s.default.segment(i.center, r[n].start).slope, s.default.segment(i.center, r[n].end).slope, !i.counterClockwise)
        }
    return new u(this.cpt, 0, r)
}
var o = a.prototype.dragArc.call(this, e, t);
return new u(this.cpt, 0, o.edges)
}
,
u.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this
}
,
u.prototype.dragEdge = function(e, t, n) {

    function r(e, t) {

        var n;
        t[1]instanceof s.default.Arc ? (n = s.default.segment(t[1].start, t[1].end),
        n = s.default.vector(0, t[1].middle().y - n.middle().y),
        n = s.default.segment(e[0].end, e[2].start).middle().translate(n),
        e[1] = l.ArcUtils.CreateArcFrom3Points(e[0].end, e[2].start, n),
        n = s.default.segment(t[3].start, t[3].end),
        n = s.default.vector(0, t[3].middle().y - n.middle().y),
        n = s.default.segment(e[2].end, e[0].start).middle().translate(n),
        e[3] = l.ArcUtils.CreateArcFrom3Points(e[2].end, e[0].start, n)) : (e[1] = s.default.segment(e[0].end, e[2].start),
        e[3] = s.default.segment(e[2].end, e[0].start))
    }
if (void 0   == =  n  &&  (n = s.default.point()),
0   == =  e) {

    var i = this.edges;
    return (h = this.edges)[0] = h[0].translate(s.default.vector(t.x, 0)),
    r(h, i),
    new u(this.cpt, 0, h)
}
if (2   == =  e)
return i = this.edges,
(h = this.edges)[2] = h[2].translate(s.default.vector(t.x, 0)),
r(h, i),
new u(this.cpt, 0, h);
if (!(this.edges[3]instanceof s.default.Arc))
return o = a.prototype.dragEdge.call(this, e, t, n),
new u(this.cpt, 0, o.edges);
var o,
h = this.edges[3].center.clone();
try {

    return (i = (o = a.prototype.dragEdge.call(this, e, t, n)).edges)[e] = s.default.arc(h, h.distanceTo(i[e].start)[0], s.default.segment(h, i[e].start).slope, s.default.segment(h, i[e].end).slope, i[e].counterClockwise),
    new u(this.cpt, 0, i)
} catch (e) {

return this
}
}
,
u.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: h.EventType.threed_arc_frame_settings,
        payload: new h.ThreedArcFrameSettings(e, e.view)
    })
}
,
i = u;
function u(e, t, n) {

    return n = a.call(this, n  ||  u.create(e, t))  ||  this,
    n.cpt = e,
    n.height = t,
    n
}
t.ThreeDimensionalArcPoly = i
}
