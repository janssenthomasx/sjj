/**
 * Module: ExtraDimAngle
 * Original ID: 416
 * Exports: ExtraDimAngle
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
t.ExtraDimAngle = void 0;
var a,
s = o(n(0)),
l = n(5),
h = n(2),
c = n(8),
u = n(10),
p = n(1);
a = p.ExtraDim,
i(d, a),
Object.defineProperty(d.prototype, "extraDimType", {

    get: function() {

        return p.ExtraDimTypeEnum.Angle
    },
enumerable: !1,
configurable: !0
}),
d.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshapes.length
    , o = h.ShapeColor.dim;
    i = i ? c.Artisan.recycleShape(n, e) : t.vshapes[r];
    n instanceof p.Text ? (n.color = o,
    n.draggable = !1,
    i.setAttr("data", {

        poly: n,
        dimInfo: t
    })) : i.setAttr("data", {

    poly: n,
    stroke: o,
    drag: !1,
    fcolor: "none",
    dashed: !1
}),
i.setAttr("robot", t),
i.setAttr("tool", l.ToolType.editExtraDim),
i.moveToTop(),
t.vshapes[r] = i,
t.addToGroup([i])
}
))
}
,
d.prototype.create = function() {

    this.createFrameRelation();
    var e,
    t,
    n,
    r,
    i,
    o,
    a,
    l,
    f,
    g,
    y = this.params.angleLength;
    this.shapes = [],
    1   == =  this.frameRelation.length  &&  this.frameRelation[0].type   == =  p.FrameRelationEnum.frame  &&  (a = this.frameRelation[0].vertexIndex,
    this.sPt = this.host.polygon.vertices[a].clone(),
    e = (g = this.host.polygon.edges)[(a + g.length - 1) % g.length],
    t = g[a],
    n = h.Utils.vecDirPt(s.default.vector(e.start, e.end).multiply(-1), y, this.sPt),
    r = h.Utils.vecDirPt(s.default.vector(t.start, t.end), y, this.sPt),
    e instanceof s.default.Segment  &&  t instanceof s.default.Segment  &&  (o = s.default.vector(e.start.x - e.end.x, e.start.y - e.end.y),
    g = s.default.vector(t.end.x - e.end.x, t.end.y - e.end.y),
    a = Math.acos(o.dot(g) / (o.length * g.length)),
    this.value = 180 * a / Math.PI,
    c.DrawParams.Ins.withoutDims ? this.shapes = [] : (o = d.buildAngleString(a),
    g = e.end.projectionOn(s.default.line(n, r)),
    a = s.default.line(g, this.sPt),
    l = s.default.segment(e.start, t.end).middle(),
    y = a.intersect(s.default.circle(this.sPt, y)),
    f = Number.MAX_VALUE,
    y.forEach((function(e) {

        var t = e.distanceTo(l)[0];
        t < f  &&  (i = e.clone(),
        f = t)
    }
)),
void 0  ! ==   i  &&  (y = s.default.vector(),
(g = s.default.vector(e.end, g)).equalTo(y)  ||  (y = g.normalize().multiply(6 * this.params.frame)),
g = u.ArcUtils.CreateArcFrom3Points(n, r, i),
this.shapes[0] = new p.Text(o, this.sPt.translate(y), p.TextAlign.Center, !1),
this.shapes[1] = new p.WinPolygon([g, s.default.segment(r, this.sPt), s.default.segment(this.sPt, n)])))))
}
,
d.prototype.updatePtFromRelation = function() {

    var e;
    1  ! ==   this.frameRelation.length  ||  (e = this.frameRelation[0]).type   == =  p.FrameRelationEnum.frame  &&  (this.sPt = this.host.polygon.vertices[e.vertexIndex])
}
,
d.prototype.createFrameRelation = function(e) {

    e ? this.frameRelation = e : (this.frameRelation = [],
    (e = this.host.getPointPosition(this.sPt, !0))  &&  this.frameRelation.push(e))
}
,
d.buildAngleString = function(e) {

    return (Math.round(180 * e / Math.PI * 10) / 10).toString() + "°"
}
,
Object.defineProperty(d.prototype, "textNumber", {

    get: function() {

        var e, t = "0";
        return this.shapes[0]  &&  (t = (e = this.shapes[0].content).substring(0, e.length - 1)),
        Number.parseFloat(t)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "vertexIndex", {

    get: function() {

        var e;
        return 1   == =  this.frameRelation.length ? this.frameRelation[0].vertexIndex : e
    },
enumerable: !1,
configurable: !0
}),
d.prototype.applyDiff = function(e) {

    var t,
    n,
    r,
    i,
    o,
    a;
    s.default.Utils.EQ_0(e - this.value)  ||  (i = this.value,
    void 0  ! ==   (t = this.vertexIndex)  &&  (n = e / 180 * Math.PI,
    o = i / 180 * Math.PI,
    n < 0  ||  (this.value = e,
    a = this.host.polygon,
    i = (r = new p.DescriptivePolygonPoints(a).vertexes).length,
    e = h.Utils.getNextIdx(t, i),
    i = h.Utils.getPrevIdx(t, i),
    i = s.default.segment(r[i], r[e]),
    a = a.edge(t).start,
    e = r[e],
    e = s.default.segment(a, e),
    o = n - o,
    o = a.leftTo(h.Utils.edgeToLine(i)) ? e.rotate(o, a) : e.rotate(-o, a),
    (a = this.host.polygon.edges)[t] = o,
    u.Frametify.edgeIntersection(a, t),
    this.host.polygon = this.host.polygon.cloneWith(a),
    this.host.updateFrame(!0),
    this.host.draw(this.host.view))))
}
,
d.prototype.hitPolygon = function() {

    if (0   == =  this.shapes.length)
    return new p.WinPolygon;
    var e = this.shapes[0].position.clone();
    return e.y  -=  40,
    p.PolygonCreator.Ins.joinRelative(e, [s.default.vector(0, 80), s.default.vector(300, 0), s.default.vector(0, -80), s.default.vector(-300, 0)])
}
,
i = d;
function d(e, t, n) {

    void 0   == =  n  &&  (n = s.default.vector());
    var r = a.call(this, e, s.default.point(), t, n)  ||  this;
    return r.sPt = e,
    r.host = t,
    r.offVec = n,
    r.shapes = [],
    r.create(),
    r
}
t.ExtraDimAngle = i
}
