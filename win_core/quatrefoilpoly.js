/**
 * Module: QuatrefoilPoly
 * Original ID: 313
 * Exports: QuatrefoilPoly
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
t.QuatrefoilPoly = void 0;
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

    var n = t / 5 * 3 / 2
    ,
    r = (t - 2 * n) / 2;
    return l.PolygonCreator.Ins.joinAbsolute(e, [s.default.vector(-t / 2, -t / 2), s.default.vector(-t / 2, -t / 2 + r), s.default.arc(e.translate(s.default.vector(-t / 2, 0)), n, 1.5 * Math.PI, Math.PI / 2, !1), s.default.vector(-t / 2, t / 2 - r), s.default.vector(-t / 2, t / 2), s.default.vector(-t / 2 + r, t / 2), s.default.arc(e.translate(s.default.vector(0, t / 2)), n, Math.PI, 0, !1), s.default.vector(t / 2 - r, t / 2), s.default.vector(t / 2, t / 2), s.default.vector(t / 2, t / 2 - r), s.default.arc(e.translate(s.default.vector(t / 2, 0)), n, Math.PI / 2, 1.5 * Math.PI, !1), s.default.vector(t / 2, -t / 2 + r), s.default.vector(t / 2, -t / 2), s.default.vector(t / 2 - r, -t / 2), s.default.arc(e.translate(s.default.vector(0, -t / 2)), n, 0, Math.PI, !1)]).edges
}
,
h.prototype._clone = function() {

    return new h(this.cpt.clone(), this.rectWidth, [])
}
,
h.prototype.scale = function(e) {

    return this.rectWidth  *=  e,
    a.prototype.scale.call(this, e)
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.quatrefoil,
    e.cpt = this.cpt.toJSON(),
    e.rectWidth = this.rectWidth,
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
h.prototype.dragEdge = function(e, t) {

    return t = this.edges[e].translate(t),
    e = this.cpt.distanceTo(this.edges[e])[0],
    t = this.cpt.distanceTo(t)[0],
    s.default.Utils.EQ_0(e) ? new h(this.cpt, this.rectWidth) : new h(this.cpt, this.rectWidth * (t / e))
}
,
h.prototype.dragVertex = function(e, t, n) {

    return this.dragEdge(e, t)
}
,
h.prototype.dragArc = function(e, t) {

    return this.dragEdge(e, t)
}
,
h.prototype.editDim = function(e, t, n) {

    return this.transform(s.default.matrix(t, 0, 0, t, 0, 0))
}
,
h.prototype.initDimInfo = function() {

    return this.edges.map((function(e, t) {

        return {

            idx: t,
            dimShow: [8, 10].some((function(e) {

                return e   == =  t
            }
    ))
}
}
))
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.cpt = e,
    n.rectWidth = t,
    n
}
t.QuatrefoilPoly = i
}
