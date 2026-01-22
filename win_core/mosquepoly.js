/**
 * Module: MosquePoly
 * Original ID: 325
 * Exports: MosquePoly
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
t.MosquePoly = void 0;
var a,
s = o(n(0)),
l = n(2),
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
c.create = function(e, t, n, r, i) {

    void 0   == =  n  &&  (n = 4e3),
    void 0   == =  r  &&  (r = 500),
    void 0   == =  i  &&  (i = 200);
    var o = new h.WinPolygon
    ,
    a = s.default.vector(0, 1).rotate(Math.PI / 180 * -10)
    ,
    l = s.default.line(t, a)
    ,
    c = e.translate(s.default.vector(-n / 2, 0))
    ,
    u = s.default.line(c, s.default.vector(1, 0))
    ,
    p = l.intersect(u)[0];
    t = p.translate(a.rotate90CW().multiply(c.distanceTo(p)[0]));
    if (t.x  >=  e.x)
    throw new Error("leftTangentPoint.x must be less then position.x");
    return l = s.default.segment(c, t).middle(),
    u = s.default.line(l, s.default.vector(c, t).normalize()),
    p = s.default.line(c, s.default.vector(0, 1)),
    l = u.intersect(p)[0],
    u = s.default.Arc.arcSE(l, c, t, !0),
    p = t.translate(a.invert().multiply(r)),
    a = s.default.arc(p, r, 0, 2 * Math.PI).intersect(s.default.line(e, s.default.vector(1, 0))).sort((function(e, t) {

        return t.y - e.y
    }
))[0],
r = s.default.Arc.arcSE(p, t, a, !1),
p = this.mirrorPoint(p, e),
t = this.mirrorPoint(t, e),
a = s.default.Arc.arcSE(p, a, t, !1),
c = this.mirrorPoint(c, e),
e = this.mirrorPoint(l, e),
t = s.default.Arc.arcSE(e, t, c, !0),
i = c.translate(s.default.vector(0, i)),
n = i.translate(s.default.vector(-n, 0)),
o.add(u),
o.add(r),
o.add(a),
o.add(t),
o.add(s.default.segment(c, i)),
o.add(s.default.segment(i, n)),
o.doneSmart(),
o.edges
}
,
c.prototype.scale = function(e) {

    return this.width  *=  e,
    this.smArcRadius  *=  e,
    this.fixedHeight  *=  e,
    this.tangentPoint = l.Utils.scalePoint(this.tangentPoint, this.polygon.box.center, e),
    a.prototype.scale.call(this, e)
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.mosque,
    e.position = this.position.toJSON(),
    e.tangentPoint = this.tangentPoint.toJSON(),
    e.width = this.width,
    e.smArcRadius = this.smArcRadius,
    e.fixedHeight = this.fixedHeight,
    e
}
,
c.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.position = this.position.translate(e),
    this.tangentPoint = this.tangentPoint.translate(e),
    this
}
,
c.prototype.dragEdge = function(e, t, n) {

    if (void 0   == =  n  &&  (n = s.default.point()),
    4  ! ==   e  &&  6  ! ==   e)
    return 5   == =  e ? (r = t.projectionOn(s.default.vector(0, 1)),
    new c(this.position, this.tangentPoint, this.width, this.smArcRadius, this.fixedHeight + r.y)) : this;
    var r = t.projectionOn(s.default.vector(1, 0));
    return 6   == =  e  &&  (r = r.invert()),
    new c(this.position, this.tangentPoint, this.width + 2 * r.x, this.smArcRadius, this.fixedHeight)
}
,
c.prototype.dragVertex = function(e, t, n, r) {

    if (void 0   == =  r  &&  (r = s.default.point()),
    1   == =  e  ||  3   == =  e)
    return 3   == =  e  &&  (t = s.default.vector(-t.x, t.y)),
    new c(this.position, this.tangentPoint.translate(t), this.width, this.smArcRadius, this.fixedHeight);
    if (2  ! ==   e)
    return this;
    var i = this.edges[e].start
    ,
    o = t.projectionOn(s.default.vector(0, 1));
    r = i.translate(o),
    e = s.default.vector(0, 1).rotate(Math.PI / 180 * -10),
    t = s.default.line(this.tangentPoint, e),
    i = this.position.translate(s.default.vector(-this.width / 2, 0)),
    o = s.default.line(i, s.default.vector(1, 0)),
    o = t.intersect(o)[0],
    o = o.translate(e.rotate90CW().multiply(i.distanceTo(o)[0])),
    e = s.default.line(o, e.rotate90CW()),
    r = s.default.line(s.default.segment(o, r).middle(), s.default.vector(o, r).normalize()),
    o = e.intersect(r)[0].distanceTo(o)[0];
    return new c(this.position, this.tangentPoint, this.width, o, this.fixedHeight)
}
,
c.prototype.dragArc = function(e, t) {

    return this
}
,
c.prototype.editDim = function(e, t, n) {

    return 5   == =  e ? new c(this.position, this.tangentPoint, this.width, this.smArcRadius, this.fixedHeight * t) : 6  ! ==   e ? this : (e = this.width * (t - 1),
    new c(this.position, this.tangentPoint.translate(s.default.vector(-e / 2, -e / 2.5)), this.width * t, this.smArcRadius * t, this.fixedHeight))
}
,
c.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[0] = {

        idx: 0,
        dimShow: !1
    },
e[1] = {

    idx: 1,
    dimShow: !1
},
e[2] = {

    idx: 2,
    dimShow: !1
},
e[3] = {

    idx: 3,
    dimShow: !1
},
e[4] = {

    idx: 4,
    dimShow: !0
},
e[5] = {

    idx: 5,
    dimShow: !0
},
e[6] = {

    idx: 6,
    dimShow: !1
},
e
}
,
c.prototype._clone = function() {

    return new c(this.position.clone(), this.tangentPoint.clone(), this.width, this.smArcRadius, this.fixedHeight, [])
}
,
c.prototype.initPoly = function() {

    for (var e = 0; e < 6; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !1
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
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

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(4, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(6, {

    arc: !1,
    endpoint: !0
})
}
,
c.mirrorPoint = function(e, t) {

    return s.default.point(2 * t.x - e.x, e.y)
}
,
i = c;
function c(e, t, n, r, i, o) {

    return void 0   == =  n  &&  (n = 4e3),
    void 0   == =  r  &&  (r = 500),
    void 0   == =  i  &&  (i = 200),
    o = a.call(this, o  ||  c.create(e, t, n, r, i))  ||  this,
    o.position = e,
    o.tangentPoint = t,
    o.width = n,
    o.smArcRadius = r,
    o.fixedHeight = i,
    o
}
t.MosquePoly = i
}
