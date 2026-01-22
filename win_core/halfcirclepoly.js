/**
 * Module: HalfCirclePoly
 * Original ID: 322
 * Exports: HalfCirclePoly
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
t.HalfCirclePoly = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(17),
c = n(10);
a = h.WinPolygon,
i(u, a),
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
u.create = function(e, t) {

    return e = e.translate(s.default.vector(0, t / 2)),
    h.PolygonCreator.Ins.joinRelative(e, [s.default.vector(-t, 0), s.default.vector(2 * t, 0), s.default.arc(e, t, 0, Math.PI, !1)], !1).edges
}
,
u.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
}
,
Object.defineProperty(u.prototype, "bottomEdge", {

    get: function() {

        return this.edge(0)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "arcEdge", {

    get: function() {

        return this.edge(1)
    },
enumerable: !1,
configurable: !0
}),
u.prototype.frametify = function(e, t) {

    return new c.HalfCircleFrametify(this).run(e, t)
}
,
u.prototype._clone = function() {

    return new u(this.cpt.clone(), this.radius, this.bottomHidden, [])
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.halfCircle,
    e.cpt = this.cpt.toJSON(),
    e.radius = this.radius,
    e.bottomHidden = this.bottomHidden,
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
u.prototype.resize = function(e, t) {

    return e ? (this.radius = e / 2,
    new u(this.cpt, this.radius)) : t ? (this.radius = t,
    new u(this.cpt, this.radius)) : this
}
,
u.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r = this.edge(0)
    ,
    i = this.edge(1)
    ,
    o = [r,
        i];
    return 0   == =  e  &&  (o[0] = r.translate(t)),
    1   == =  e  &&  (n = s.default.vector(i.center, n),
    t = ((t = t.projectionOn(n)).dot(n) < 0 ? -1 : 1) * t.length,
    i = s.default.arc(i.center, i.r.valueOf() + t, i.startAngle, i.endAngle, i.counterClockwise),
    o[1] = i),
    c.Frametify.edgeIntersection(o, 0),
    c.Frametify.edgeIntersection(o, 1),
    this.radius = o[1].r.valueOf(),
    this.cpt = o[1].center,
    new u(this.cpt, this.radius, this.bottomHidden, o)
}
,
u.prototype.dragVertex = function(e, t, n, r) {

    void 0   == =  r  &&  (r = s.default.point());
    var i = this.edge(0)
    ,
    o = this.edge(1);
    r = [i,
        o],
    e = 0   == =  e ? t.x : -t.x,
    t = s.default.point(i.box.xmin + e, i.box.ymin),
    e = s.default.point(i.box.xmax - e, i.box.ymin);
    return t.x   == =  e.x  ||  (t.x > e.x  &&  (i = t.clone(),
    t = e.clone(),
    e = i.clone()),
    r[1] = c.ArcUtils.CreateArcFrom3Points(e, t, o.middle()),
    c.Frametify.edgeIntersection(r, 0),
    c.Frametify.edgeIntersection(r, 1),
    this.radius = r[1].r.valueOf(),
    this.cpt = r[1].center),
    new u(this.cpt, this.radius, this.bottomHidden, r)
}
,
u.prototype.dragArc = function(e, t) {

    if (0   == =  e)
    return this.dragEdge(e, t);
    if (1  ! ==   e)
    throw new Error("unknown idx");
    var n = this.edge(0);
    e = this.edge(1),
    n = [n,
        e];
    return n[1] = c.ArcUtils.CreateArcFrom3Points(e.start, e.end, e.middle().translate(t)),
    c.Frametify.edgeIntersection(n, 0),
    c.Frametify.edgeIntersection(n, 1),
    this.radius = n[1].r.valueOf(),
    this.cpt = n[1].center,
    new u(this.cpt, this.radius, this.bottomHidden, n)
}
,
u.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
u.prototype.initDimInfo = function() {

    return this.edges.map((function(e, t) {

        return {

            idx: t,
            dimShow: !0
        }
}
))
}
,
u.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: l.EventType.half_circle_frame_settings,
        payload: new l.HalfCircleFrameSettings(e, e.view)
    })
}
,
i = u;
function u(e, t, n, r) {

    return void 0   == =  n  &&  (n = !1),
    r = a.call(this, r  ||  u.create(e, t))  ||  this,
    r.cpt = e,
    r.radius = t,
    r.bottomHidden = n,
    r
}
t.HalfCirclePoly = i
}
