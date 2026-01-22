/**
 * Module: GothicPoly
 * Original ID: 315
 * Exports: GothicPoly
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
t.GothicPoly = void 0;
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
    return l.PolygonCreator.Ins.joinAbsolute(i, [s.default.arc(e, t, Math.PI + n, Math.PI, !1), s.default.vector(-r, 0), s.default.vector(r, 0), s.default.arc(o, t, 0, -n, !1)], !1).edges
}
,
h.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
}
,
h.prototype._clone = function() {

    return new h(this.cpt.clone(), this.radius, [])
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.gothic,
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

        var r = 0   == =  e ? 2 : 0;
        if (0   == =  e  ||  2   == =  e) {

            var i = s.default.vector(-t.x, t.y)
            ,
            o = a.prototype.dragEdge.call(this, e, t, n).dragEdge(r, i, n);
            return new h(this.cpt, this.radius, o.edges)
        }
    var l = a.prototype.dragEdge.call(this, e, t, n).edges;
    return new h(this.cpt, this.radius, l)
} catch (e) {

return console.warn(("" + e).split(/\r?\n/)[0]),
this
}
}
,
h.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e = 1   == =  e ? 0 : e, t, r)
}
,
h.prototype.dragArc = function(e, t) {

    if (1   == =  e) {

        var n = a.prototype.dragArc.call(this, e, t);
        return new h(this.cpt, this.radius, n.edges)
    }
var r = 0;
return 0   == =  e  &&  (r = 2),
n = s.default.vector(-t.x, t.y),
n = a.prototype.dragArc.call(this, e, t).dragArc(r, n),
new h(this.cpt, this.radius, n.edges)
}
,
h.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.cpt = e,
    n.radius = t,
    n
}
t.GothicPoly = i
}
