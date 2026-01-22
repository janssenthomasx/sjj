/**
 * Module: QuarterCirclePoly
 * Original ID: 316
 * Exports: QuarterCirclePoly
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
t.QuarterCirclePoly = void 0;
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

    var n = e.translate(s.default.vector(-t, t));
    return l.PolygonCreator.Ins.joinRelative(e, [s.default.vector(-t, -t), s.default.vector(0, 2 * t), s.default.vector(2 * t, 0), s.default.arc(n, 2 * t, 0, -Math.PI / 2, !1)], !1).edges
}
,
h.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
}
,
h.prototype._clone = function() {

    return new h(this.position.clone(), this.radius, [])
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.quarterCircle,
    e.position = this.position.toJSON(),
    e.radius = this.radius,
    e
}
,
h.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.position = this.position.translate(e),
    this
}
,
h.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.position = this.position.rotate(e, t),
    this
}
,
h.prototype.resize = function(e, t) {

    return t = e  ||  t,
    this.radius = t ? t / 2 : this.radius,
    new h(this.position, this.radius)
}
,
h.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r = this.position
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
new h(this.position, this.radius, a)
}
,
h.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t, r)
}
,
h.prototype.dragArc = function(e, t) {

    return this
}
,
h.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.position = e,
    n.radius = t,
    n
}
t.QuarterCirclePoly = i
}
