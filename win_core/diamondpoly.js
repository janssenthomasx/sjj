/**
 * Module: DiamondPoly
 * Original ID: 307
 * Exports: DiamondPoly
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
t.DiamondPoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(8),
c = n(2),
u = n(17);
a = u.WinPolygon,
i(p, a),
Object.defineProperty(p.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
p.create = function(e, t, n) {

    return u.PolygonCreator.Ins.joinRelative(e, [s.default.vector(0, -n / 2), s.default.vector(t / 2, n / 2), s.default.vector(-t / 2, n / 2), s.default.vector(-t / 2, -n / 2)]).edges
}
,
p.prototype._clone = function() {

    return new p(this.cpt.clone(), this.width, this.height, [])
}
,
p.prototype.scale = function(e) {

    return this.width  *=  e,
    this.height  *=  e,
    a.prototype.scale.call(this, e)
}
,
p.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = u.PolyType.diamond,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e
}
,
p.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
p.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
p.prototype.dragEdge = function(e, t, n) {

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
new p(this.cpt, this.width, this.height, a)
}
,
p.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    e = this.edges[e].start,
    t = e.translate(t),
    s.default.Utils.EQ_0(this.cpt.x - e.x) ? this.height = 2 * Math.abs(this.cpt.y - t.y) : this.width = 2 * Math.abs(this.cpt.x - t.x),
    new p(this.cpt, this.width, this.height)
}
,
p.prototype.dragArc = function(e, t) {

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
new p(this.cpt, this.width, this.height, r)
}
,
p.prototype.initDimInfo = function() {

    return this.edges.map((function(e, t) {

        return {

            idx: t,
            dimShow: 0   == =  t
        }
}
))
}
,
p.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
i = p;
function p(e, t, n, r) {

    return r = a.call(this, r  ||  p.create(e, t, n))  ||  this,
    r.cpt = e,
    r.width = t,
    r.height = n,
    r
}
t.DiamondPoly = i
}
