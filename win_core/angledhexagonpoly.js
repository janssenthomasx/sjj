/**
 * Module: AngledHexagonPoly
 * Original ID: 336
 * Exports: AngledHexagonPoly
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
t.AngledHexagonPoly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17),
c = n(7);
a = h.WinPolygon,
i(u, a),
u.create = function(e, t, n, r, i) {

    void 0   == =  e  &&  (e = s.default.point()),
    void 0   == =  t  &&  (t = 2400),
    void 0   == =  n  &&  (n = 1920),
    void 0   == =  r  &&  (r = 600),
    void 0   == =  i  &&  (i = 520);
    var o = new h.WinPolygon(h.PolygonCreator.Ins.joinPointsWithSegment([s.default.point(0, 0), s.default.point(t, 0), s.default.point(t, i - n), s.default.point(t - r, -n), s.default.point(r, -n), s.default.point(0, i - n)]));
    return new u(e, t, n, r, i, (o = o.translate(s.default.vector(o.box.center, e))).edges)
}
,
Object.defineProperty(u.prototype, "cutAnglesCount", {

    get: function() {

        return 2
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.angledHexagon,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e.rw = this.remainingWidth,
    e.rh = this.remainingHeight,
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
    if (t = t.projectionOn(r.norm),
    3   == =  e) {

        n[3] = n[3].translate(t),
        n[2] = s.default.segment(n[1].end, n[3].start),
        n[4] = s.default.segment(n[3].end, n[4].end);
        var o = n[2];
        if (s.default.Utils.EQ_0(o.slope - Math.PI))
        return this;
        var a = this.remainingHeight;
        this.remainingHeight = o.length * Math.abs(Math.sin(o.slope)),
        this.remainingWidth = o.length * Math.abs(Math.cos(o.slope)),
        this.height = this.height - a + this.remainingHeight,
        this.cpt = s.default.segment(n[3].middle(), n[0].middle()).middle()
    } else
2   == =  e  ||  4   == =  e  ||  (5   == =  e ? (n[5] = n[5].translate(t),
a = i.intersect(s.default.line(n[4].start, n[4].end))[0],
n[4] = s.default.segment(n[4].start, a),
o = n[4],
this.remainingWidth = o.length * Math.abs(Math.cos(o.slope)),
this.width = n[3].length + 2 * this.remainingWidth,
this.remainingHeight = o.length * Math.abs(Math.sin(o.slope)),
this.cpt = s.default.segment(n[3].middle(), n[0].middle()).middle()) : 1   == =  e ? (i = i.intersect(s.default.line(n[2].start, n[2].end))[0],
n[2] = s.default.segment(i, n[2].end),
o = n[2],
this.remainingWidth = o.length * Math.abs(Math.cos(o.slope)),
this.width = n[3].length + 2 * this.remainingWidth,
this.remainingHeight = o.length * Math.abs(Math.sin(o.slope)),
this.cpt = s.default.segment(n[3].middle(), n[0].middle()).middle()) : 0   == =  e  &&  (n[0] = n[0].translate(t),
l.Frametify.edgeIntersection(n, 0),
l.Frametify.edgeIntersection(n, (0 + n.length - 1) % n.length),
this.height = n[1].length + this.remainingHeight,
this.cpt = s.default.segment(n[3].middle(), n[0].middle()).middle()));
return new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight)
}
,
u.prototype.editDim = function(e, t, n) {

    if (2   == =  e  ||  0   == =  e)
    return (r = this.edges)[0] = r[0].translate(n.invert()),
    l.Frametify.edgeIntersection(r, 0),
    l.Frametify.edgeIntersection(r, (0 + r.length - 1) % r.length),
    this.height = r[1].length + this.remainingHeight,
    this.cpt = s.default.segment(r[3].middle(), r[0].middle()).middle(),
    new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight);
    if (1   == =  e)
    return n = n.multiply(.5),
    this.dragEdge(e, n);
    if (4   == =  e) {

        var r = this.edges
        ,
        i = s.default.line(r[4].start, r[4].end)
        ,
        o = s.default.line(i.pt.translate(n.multiply(.5)), i.norm);
        return n = n.projectionOn(i.norm),
        o = o.intersect(s.default.line(r[3].start, r[3].end))[0],
        (o = s.default.segment(o, r[4].end))instanceof s.default.Segment  &&  (this.remainingWidth = o.length * Math.abs(Math.cos(o.slope))),
        new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight)
    }
return 5  ! ==   e ? 3   == =  e ? (r = this.edges,
o = s.default.segment(r[2].start.translate(n.invert()), r[2].end),
this.remainingWidth = Math.sqrt(Math.pow(o.length, 2) - Math.pow(this.remainingHeight, 2)),
this.width = r[3].length + 2 * this.remainingWidth,
this.cpt = s.default.segment(r[3].middle(), r[0].middle()).middle(),
new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight)) : this : (r = this.edges,
o = s.default.segment(r[4].start, r[4].end.translate(n)),
this.remainingWidth = Math.sqrt(Math.pow(o.length, 2) - Math.pow(this.remainingHeight, 2)),
this.width = r[3].length + 2 * this.remainingWidth,
this.cpt = s.default.segment(r[3].middle(), r[0].middle()).middle(),
new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight))
}
,
u.prototype.dragVertex = function() {

    return this
}
,
u.prototype._clone = function() {

    return new u(this.cpt, this.width, this.height, this.remainingWidth, this.remainingHeight, this.edges)
}
,
u.prototype.initPoly = function() {

    for (var e = 0; e < 6; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    })
}
,
u.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.angled_frame_settings,
        payload: new c.AngledFrameSettings(e, e.view)
    })
}
,
i = u;
function u(e, t, n, r, i, o) {

    return o = a.call(this, o  ||  u.create(e, t, n, r, i).edges)  ||  this,
    o.cpt = e,
    o.width = t,
    o.height = n,
    o.remainingWidth = r,
    o.remainingHeight = i,
    o
}
t.AngledHexagonPoly = i
}
