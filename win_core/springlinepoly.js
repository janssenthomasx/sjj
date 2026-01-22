/**
 * Module: SpringlinePoly
 * Original ID: 314
 * Exports: SpringlinePoly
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
t.SpringlinePoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17);
a = h.WinPolygon,
i(c, a),
Object.defineProperty(c.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
c.prototype.initPoly = function() {

    this.ctlRobs.set(0, {

        arc: !1,
        endpoint: !0
    }),
this.ctlRobs.set(1, {

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(2, {

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(3, {

    arc: !0,
    endpoint: !0
})
}
,
c.create = function(e, t, n, r) {

    return h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, n), s.default.vector(t, 0), s.default.vector(0, -n), [s.default.vector(-t, 0), -r]], e.translate(s.default.vector(-t / 2, -n / 2)), !1).edges
}
,
c.prototype._clone = function() {

    return new c(this.cpt.clone(), this.width, this.height, this.arcHeight, [])
}
,
c.prototype.scale = function(e) {

    return this.height  *=  e,
    a.prototype.scale.call(this, e)
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.springline,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e.arcHeight = this.arcHeight,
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

        if (2   == =  e) {

            var r = s.default.vector(-t.x, t.y)
            ,
            i = a.prototype.dragEdge.call(this, e, t, n);
            (l = new h.DescriptivePolygonPoints(i)).vertexes[0].x = l.vertexes[0].x + r.x,
            l.vertexes[0].y = l.vertexes[3].y,
            l.vertexes[1].x = l.vertexes[1].x + r.x,
            l.vertexes[1].y = l.vertexes[2].y;
            var o = l.buildWinEdges();
            return new c(this.cpt, this.width, this.height, this.arcHeight, o)
        }
    if (0  ! ==   e)
    return o = a.prototype.dragEdge.call(this, e, t, n).edges,
    new c(this.cpt, this.width, this.height, this.arcHeight, o);
    var l;
    r = s.default.vector(-t.x, t.y),
    i = a.prototype.dragEdge.call(this, e, t, n);
    return (l = new h.DescriptivePolygonPoints(i)).vertexes[2].x = l.vertexes[2].x + r.x,
    l.vertexes[2].y = l.vertexes[1].y,
    l.vertexes[3].x = l.vertexes[3].x + r.x,
    l.vertexes[3].y = l.vertexes[0].y,
    o = l.buildWinEdges(),
    new c(this.cpt, this.width, this.height, this.arcHeight, o)
} catch (e) {

return console.warn(("" + e).split(/\r?\n/)[0]),
this
}
}
,
c.prototype.dragVertex = function() {

    return this
}
,
c.prototype.dragArc = function(e, t) {

    return t = a.prototype.dragArc.call(this, e, t),
    new c(this.cpt, this.width, this.height, this.arcHeight, t.edges)
}
,
c.prototype.editDim = function(e, t, n) {

    var r = this.edge(3)
    ,
    i = new h.DescriptivePolygonPoints(this)
    ,
    o = i.vertexes.length;
    return i.vertexes[e].x = i.vertexes[e].x + n.x,
    i.vertexes[e].y = i.vertexes[e].y + n.y,
    i.vertexes[(e + 1) % o].x = i.vertexes[(e + 1) % o].x + n.x,
    i.vertexes[(e + 1) % o].y = i.vertexes[(e + 1) % o].y + n.y,
    i = i.buildWinEdges(),
    r instanceof s.default.Arc  &&  (r.start.equalTo(i[3].start) ? r.end.equalTo(i[3].end)  ||  (i[3] = l.ArcUtils.getArcWithSameChord(r, i[3].end, !1)) : i[3] = l.ArcUtils.getArcWithSameChord(r, i[3].start, !0)),
    new c(this.cpt, this.width, this.height, this.arcHeight, i)
}
,
c.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[3] = {

        idx: 3,
        dimShow: !0
    },
e
}
,
i = c;
function c(e, t, n, r, i) {

    return i = a.call(this, i  ||  c.create(e, t, n, r))  ||  this,
    i.cpt = e,
    i.width = t,
    i.height = n,
    i.arcHeight = r,
    i
}
t.SpringlinePoly = i
}
