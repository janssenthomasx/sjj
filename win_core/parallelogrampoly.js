/**
 * Module: ParallelogramPoly
 * Original ID: 320
 * Exports: ParallelogramPoly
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
t.ParallelogramPoly = void 0;
var a,
s = o(n(0)),
l = n(17);
a = l.WinPolygon,
i(h, a),
h.create = function(e, t) {

    var n = t;
    return l.PolygonCreator.Ins.joinRelative(e, [s.default.vector(-t / 2, -n / 2), s.default.vector(0, n), s.default.vector(t, 0), s.default.vector(0, -n)]).edges
}
,
h.prototype.scale = function(e) {

    return this.width  *=  e,
    a.prototype.scale.call(this, e)
}
,
h.prototype._clone = function() {

    return new h(this.cpt.clone(), this.width, [])
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.parallelogram,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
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

    return void 0   == =  n  &&  (n = s.default.point()),
    n = a.prototype.dragEdge.call(this, e, t, n),
    new h(this.cpt.clone(), 0, n.edges)
}
,
h.prototype.dragVertex = function(e, t, n, r) {

    var i;
    if (void 0   == =  r  &&  (r = s.default.point()),
    0   == =  e)
    i = 1;
    else if (1   == =  e)
    i = 0;
    else if (2   == =  e)
    i = 3;
    else {

        if (3  ! ==   e)
        return this;
        i = 2
    }
return r = a.prototype.dragVertex.call(this, e, t, n, r).dragVertex(i, t, n, r),
new h(this.cpt, 0, r.edges)
}
,
h.prototype.dragArc = function(e, t) {

    var n = 1   == =  e  ||  3   == =  e ? 1   == =  e ? 3 : 1 : 0   == =  e ? 1 : 0;
    t = a.prototype.dragArc.call(this, e, t).dragArc(n, t);
    return new h(this.cpt, 0, t.edges)
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.cpt = e,
    n.width = t,
    n
}
t.ParallelogramPoly = i
}
