/**
 * Module: RegularPoly
 * Original ID: 312
 * Exports: RegularPoly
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
t.RegularPoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(8),
c = n(2),
u = n(7),
p = n(17);
a = p.WinPolygon,
i(d, a),
Object.defineProperty(d.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
d.create = function(e, t, n) {

    if (n < 3)
    throw new Error("edgeCount must be greater than 2");
    var r = []
    ,
    i = 2 * Math.PI / n;
    t = s.default.point(0, -t);
    r.push(n % 2 ? t : t.rotate(-i / 2));
    for (var o = 1; o < n; o++)
    r.push(r[0].rotate(o * i));
    var a = p.PolygonCreator.Ins.joinPointsWithSegment(r);
    return a.forEach((function(t, n) {

        return a[n] = t.translate(s.default.vector(e.x, e.y))
    }
)),
a
}
,
d.prototype._clone = function() {

    return new d(this.cpt.clone(), this.radius, this.edgeCount, [])
}
,
d.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
}
,
d.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = p.PolyType.regular,
    e.cpt = this.cpt.toJSON(),
    e.radius = this.radius,
    e.edgeCount = this.edgeCount,
    e
}
,
d.prototype.changeEdgesCount = function(e) {

    return new d(this.cpt.clone(), this.radius, e)
}
,
d.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
d.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
d.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r = this.cpt
    ,
    i = s.default.vector(r, n);
    n = s.default.vector(r, n.translate(t)),
    t = n.projectionOn(i);
    if (!t.normalize().equalTo(i.normalize()))
    throw new Error("drag reverse not support");
    var o = Math.sqrt(n.x * n.x + n.y * n.y) / Math.sqrt(i.x * i.x + i.y * i.y)
    ,
    a = this.edges;
    return a.forEach((function(e, t) {

        a[t] = e.translate(-r.x, -r.y).transform(s.default.matrix(o, 0, 0, o, 0, 0)).translate(r.x, r.y)
    }
)),
new d(this.cpt.clone(), this.radius, this.edgeCount, a)
}
,
d.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t, r)
}
,
d.prototype.dragArc = function(e, t) {

    var n,
    r = this.edges,
    i = r[e];
    e = i.middle().translate(t),
    t = s.default.line(i.start, i.end).distanceTo(e)[0];
    return t > h.DrawParams.Ins.arcDummy  ||  i instanceof s.default.Segment  &&  1 < t ? (e = l.ArcUtils.CreateArcFrom3Points(i.start, i.end, e),
    i = s.default.line(i.start, i.end),
    n = e.middle().distanceTo(i)[0],
    n = e.middle().leftTo(i) ? -n : n,
    r.forEach((function(e, t) {

        var i = s.default.segment(e.start, e.end);
        i = s.default.line(i.middle(), i.tangentInStart()),
        i = c.Utils.lineDirPt(i, n, i.pt);
        r[t] = l.ArcUtils.CreateArcFrom3Points(e.start, e.end, i)
    }
))) : r.forEach((function(e, t) {

    r[t] = s.default.segment(e.start, e.end)
}
)),
new d(this.cpt.clone(), this.radius, this.edgeCount, r)
}
,
d.prototype.initDimInfo = function() {

    return this.edges.map((function(e, t) {

        return {

            idx: t,
            dimShow: 0   == =  t
        }
}
))
}
,
d.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
d.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: u.EventType.regular_frame_settings,
        payload: new u.RegularFrameSettings(e, e.view)
    })
}
,
i = d;
function d(e, t, n, r) {

    return r = a.call(this, r  ||  d.create(e, t, n))  ||  this,
    r.cpt = e,
    r.radius = t,
    r.edgeCount = n,
    r
}
t.RegularPoly = i
}
