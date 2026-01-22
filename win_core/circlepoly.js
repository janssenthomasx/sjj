/**
 * Module: CirclePoly
 * Original ID: 318
 * Exports: CirclePoly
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
t.CirclePoly = void 0;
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

    return [s.default.circle(e, t).toArc()]
}
,
h.prototype._clone = function() {

    return new h(this.cpt.clone(), this.radius, [])
}
,
h.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.circle,
    e.cpt = this.cpt.toJSON(),
    e.radius = this.radius,
    e
}
,
h.prototype.scale = function(e) {

    return this.radius  *=  e,
    a.prototype.scale.call(this, e)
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

    var r = this
    ,
    i = (t = (n = void 0   == =  n ? s.default.point() : n).translate(t).distanceTo(this.cpt)[0],
    t / this.radius)
    ,
    o = this.edges;
    return o.forEach((function(e, t) {

        o[t] = e.translate(-r.cpt.x, -r.cpt.y).transform(s.default.matrix(i, 0, 0, i, 0, 0)).translate(r.cpt.x, r.cpt.y)
    }
)),
new h(this.cpt.clone(), t, o)
}
,
h.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t, r)
}
,
h.prototype.dragArc = function(e, t) {

    return t = this.edges[0].middle().translate(t),
    new h(this.cpt.clone(), this.cpt.distanceTo(t)[0])
}
,
h.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[0].dimShow = !0,
    e
}
,
h.prototype.editDim = function(e, t, n) {

    var r = this.transform(s.default.matrix(t, 0, 0, t, 0, 0));
    t = r.edges[0];
    return this.radius = t.r.valueOf(),
    this.cpt = t.center,
    r
}
,
i = h;
function h(e, t, n) {

    return n = a.call(this, n  ||  h.create(e, t))  ||  this,
    n.cpt = e,
    n.radius = t,
    n
}
t.CirclePoly = i
}
