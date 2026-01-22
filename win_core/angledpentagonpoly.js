/**
 * Module: AngledPentagonPoly
 * Original ID: 333
 * Exports: AngledPentagonPoly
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
t.AngledPentagonPoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17),
c = n(11);
a = h.WinPolygon,
i(u, a),
u.create = function(e, t, n, r, i, o) {

    return void 0   == =  e  &&  (e = s.default.point()),
    void 0   == =  n  &&  (n = 1920),
    void 0   == =  r  &&  (r = 600),
    void 0   == =  i  &&  (i = 600),
    void 0   == =  o  &&  (o = c.Direction.Up),
    i = h.PolygonCreator.Ins.joinRelativePro([s.default.vector(t = void 0   == =  t ? 1200 : t, 0), s.default.vector(0, -n), s.default.vector(-r, 0), s.default.vector(-(t - r), n - i)]),
    o   == =  c.Direction.Right ? i.transform((new s.default.Matrix).scale(-1, 1)) : o   == =  c.Direction.Down ? i.transform((new s.default.Matrix).scale(-1, -1)) : o   == =  c.Direction.Left  &&  i.transform((new s.default.Matrix).scale(1, -1)),
    i.translate(s.default.vector(i.box.center, e)),
    new u(i.edges)
}
,
Object.defineProperty(u.prototype, "cutAnglesCount", {

    get: function() {

        return 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.angledPentagon,
    e
}
,
u.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this
}
,
u.prototype.dragEdge = function(e, t) {

    var n = this.edges
    ,
    r = s.default.line(n[e].start, n[e].end)
    ,
    i = s.default.line(r.pt.translate(t), r.norm);
    return t = t.projectionOn(r.norm),
    2   == =  e ? (r = i.intersect(s.default.line(n[1].start, n[1].end))[0],
    n[1] = s.default.segment(n[1].start, r),
    n[2] = n[2].translate(t),
    n[3] = s.default.segment(n[2].end, n[3].end)) : 3   == =  e  ||  (4   == =  e ? (i = i.intersect(s.default.line(n[0].start, n[0].end))[0],
    n[4] = n[4].translate(t),
    n[3] = s.default.segment(n[3].start, n[4].start),
    n[0] = s.default.segment(i, n[0].end)) : (n[e] = n[e].translate(t),
    l.Frametify.edgeIntersection(n, e),
    l.Frametify.edgeIntersection(n, (e + n.length - 1) % n.length))),
    this.invalid(n) ? this : new u(n)
}
,
u.prototype.editDim = function(e, t, n) {

    return this.dragEdge(e, n)
}
,
u.prototype.dragVertex = function() {

    return this
}
,
u.prototype._clone = function() {

    return new u
}
,
u.prototype.initPoly = function() {

    for (var e = 0; e < 5; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    })
}
,
u.prototype.invalid = function(e) {

    return !!s.default.Utils.EQ_0(e[2].length - e[0].length)  ||  !!s.default.Utils.EQ_0(e[4].length - e[1].length)
}
,
i = u;
function u(e) {

    return a.call(this, e  ||  u.create().edges)  ||  this
}
t.AngledPentagonPoly = i
}
