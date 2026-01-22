/**
 * Module: WavePoly
 * Original ID: 323
 * Exports: WavePoly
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
t.WavePoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(2),
c = n(17);
a = c.WinPolygon,
i(u, a),
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
u.create = function(e, t, n, r) {

    void 0   == =  n  &&  (n = 4e3),
    void 0   == =  r  &&  (r = 2e3);
    var i = new c.WinPolygon
    ,
    o = this.mirrorPoint(t, e)
    ,
    a = e.translate(s.default.vector(0, -r))
    ,
    h = l.ArcUtils.CreateArcFrom3Points(o, t, a)
    ,
    u = h.tangentInEnd()
    ,
    p = n / 2 - t.distanceTo(o)[0] / 2
    ,
    d = s.default.vector(-1, 0).angleTo(u.rotate90CW())
    ,
    f = Math.tan(d) * p;
    a = t.translate(-p, -f),
    u = p / Math.cos(d),
    p = a.translate(0, u),
    d = this.mirrorPoint(p, e),
    e = this.mirrorPoint(a, e),
    t = s.default.Arc.arcSE(a, t, p, !0),
    f = r - h.chordHeight() - (u - f),
    f = p.translate(s.default.vector(0, f)),
    n = f.translate(n, 0),
    o = s.default.Arc.arcSE(e, d, o, !0);
    return i.add(o),
    i.add(h),
    i.add(t),
    i.add(s.default.segment(p, f)),
    i.add(s.default.segment(f, n)),
    i.doneSmart(),
    i.translate(s.default.vector(0, r / 2)),
    i.edges
}
,
u.prototype.scale = function(e) {

    return this.width  *=  e,
    this.height  *=  e,
    this.tangentPoint = h.Utils.scalePoint(this.tangentPoint, this.polygon.box.center, e),
    a.prototype.scale.call(this, e)
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = c.PolyType.wave,
    e.position = this.position.toJSON(),
    e.tangentPoint = this.tangentPoint.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e
}
,
u.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.position = this.position.translate(e),
    this.tangentPoint = this.tangentPoint.translate(e),
    this
}
,
u.prototype.dragEdge = function(e, t, n) {

    if (void 0   == =  n  &&  (n = s.default.point()),
    3  ! ==   e  &&  5  ! ==   e)
    return 4   == =  e ? (r = t.projectionOn(s.default.vector(0, 1)),
    new u(this.position.translate(r.multiply(.5)), this.tangentPoint.translate(r.invert().multiply(.5)), this.width, this.height + r.y)) : this;
    var r = t.projectionOn(s.default.vector(1, 0));
    return 3   == =  e  &&  (r = r.invert()),
    new u(this.position, this.tangentPoint, this.width + 2 * r.x, this.height)
}
,
u.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    1   == =  e  ||  2   == =  e ? (1   == =  e  &&  (t = s.default.vector(-t.x, t.y)),
    new u(this.position, this.tangentPoint.translate(t), this.width, this.height)) : this
}
,
u.prototype.dragArc = function(e, t) {

    return 1  ! ==   e ? this : (t = t.projectionOn(s.default.vector(0, 1)),
    new u(this.position.translate(t.multiply(.5)), this.tangentPoint, this.width, this.height - t.y))
}
,
u.prototype.editDim = function(e, t, n) {

    return 5   == =  e ? new u(this.position, this.tangentPoint, this.width * t, this.height) : 4   == =  e ? new u(this.position.translate(n.multiply(.5)), this.tangentPoint.translate(n.invert().multiply(.5)), this.width, this.height + n.y) : this
}
,
u.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[0] = {

        idx: 0,
        dimShow: !1
    },
e[1] = {

    idx: 1,
    dimShow: !0
},
e[2] = {

    idx: 2,
    dimShow: !1
},
e[3] = {

    idx: 3,
    dimShow: !0
},
e[4] = {

    idx: 4,
    dimShow: !0
},
e[5] = {

    idx: 5,
    dimShow: !1
},
e
}
,
u.prototype._clone = function() {

    return new u(this.position.clone(), this.tangentPoint.clone(), this.width, this.height, [])
}
,
u.prototype.initPoly = function() {

    for (var e = 0; e < 6; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !1
    });
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !0
}),
this.ctlRobs.set(1, {

    arc: !0,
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
    endpoint: !0
}),
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !0
})
}
,
u.mirrorPoint = function(e, t) {

    return s.default.point(2 * t.x - e.x, e.y)
}
,
i = u;
function u(e, t, n, r, i) {

    return void 0   == =  n  &&  (n = 4e3),
    void 0   == =  r  &&  (r = 2e3),
    i = a.call(this, i  ||  u.create(e, t, n, r))  ||  this,
    i.position = e,
    i.tangentPoint = t,
    i.width = n,
    i.height = r,
    i
}
t.WavePoly = i
}
