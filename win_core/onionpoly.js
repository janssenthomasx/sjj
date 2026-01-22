/**
 * Module: OnionPoly
 * Original ID: 324
 * Exports: OnionPoly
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
t.OnionPoly = void 0;
var a,
s = o(n(0)),
l = n(17);
a = l.WinPolygon,
i(h, a),
Object.defineProperty(h.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
h.create = function(e, t) {

    var n = Math.PI / 180 * 45
    ,
    r = t - t * Math.cos(n)
    ,
    i = e.translate(s.default.vector(0, t * Math.sin(n) / 3))
    ,
    o = i.translate(s.default.vector(r - t, 0));
    e = i.translate(s.default.vector(t - r, 0));
    return l.PolygonCreator.Ins.joinAbsolute(i, [s.default.arc(e, t, Math.PI + n, Math.PI, !1), s.default.vector(-r, 0), s.default.vector(-r, 2 * r), s.default.vector(r, 2 * r), s.default.vector(r, 0), s.default.arc(o, t, 0, -n, !1)], !1).edges
}
,
h.prototype.initPoly = function() {

    this.ctlRobs.set(1, {

        arc: !1,
        endpoint: !0
    }),
this.ctlRobs.set(2, {

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(3, {

    arc: !1,
    endpoint: !0
})
}
,
h.prototype._clone = function() {

    return new h(this.cpt.clone(), this.radius, [])
}
,
h.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.onion,
    e.cpt = this.cpt.toJSON(),
    e.radius = this.radius,
    e
}
,
h.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
h.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
h.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    try {

        var r,
        i,
        o,
        c = void 0,
        u = s.default.segment(this.edge(2).start, this.edge(2).end).middle(),
        p = u.translate(0, 1),
        d = s.default.vector(-t.x, t.y);
        c = 1   == =  e ? (t.y = 0,
        r = a.prototype.dragEdgeSmartly.call(this, e, t, n),
        (i = new l.DescriptivePolygonPoints(r)).lineMirror(u, p),
        i.buildWinEdges()) : 3   == =  e ? (t.y = 0,
        r = a.prototype.dragEdgeSmartly.call(this, e, t, n),
        (i = new l.DescriptivePolygonPoints(r)).lineMirror(p, u),
        i.buildWinEdges()) : 0   == =  e ? (r = a.prototype.dragEdge.call(this, 0, t, n),
        i = new l.DescriptivePolygonPoints(r),
        o = r.dragEdge(4, d, n),
        i.vertexes[0] = o.vertices[0].clone(),
        i.lineMirror(u, p),
        i.buildWinEdges()) : 4   == =  e ? (r = a.prototype.dragEdge.call(this, 4, t, n),
        i = new l.DescriptivePolygonPoints(r),
        o = r.dragEdge(0, d, n),
        i.vertexes[0] = o.vertices[0].clone(),
        i.lineMirror(p, u),
        i.buildWinEdges()) : a.prototype.dragEdge.call(this, e, t, n).edges;
        return new h(this.cpt, this.radius, c)
    } catch (e) {

    return console.warn(("" + e).split(/\r?\n/)[0]),
    this
}
}
,
h.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    0  ! ==   e ? (2   == =  e ? e = 1 : 4   == =  e  &&  (e = 3),
    this.dragEdge(e, t, r)) : (t.x = 0,
    r = a.prototype.dragVertex.call(this, e, t, n, r),
    new h(this.cpt, this.radius, r.edges))
}
,
h.prototype.dragArc = function(e, t) {

    if (2   == =  e) {

        t.x = 0;
        var n = a.prototype.dragArc.call(this, e, t);
        return new h(this.cpt, this.radius, n.edges)
    }
var r = 0;
return 0   == =  e ? r = 4 : 1   == =  e ? r = 3 : 3   == =  e ? r = 1 : 4   == =  e  &&  (r = 0),
n = s.default.vector(-t.x, t.y),
n = a.prototype.dragArc.call(this, e, t).dragArc(r, n),
new h(this.cpt, this.radius, n.edges)
}
,
h.prototype.editDim = function(e, t, n) {

    if (2  ! ==   e  &&  4  ! ==   e)
    return r = 3   == =  e ? this.transform(s.default.matrix(t, 0, 0, t, 0, 0)) : a.prototype.editDim.call(this, e, t, n),
    new h(this.cpt, this.radius, r.edges);
    var r = a.prototype.editDim.call(this, e, t, n);
    return new h(this.cpt, this.radius, r.edges)
}
,
h.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[2] = {

        idx: 2,
        dimShow: !0
    },
e
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.cpt = e,
    n.radius = t,
    n
}
t.OnionPoly = i
}
