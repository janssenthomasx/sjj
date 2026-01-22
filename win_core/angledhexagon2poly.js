/**
 * Module: AngledHexagon2Poly
 * Original ID: 338
 * Exports: AngledHexagon2Poly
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
t.AngledHexagon2Poly = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(17),
c = n(7);
a = h.WinPolygon,
i(u, a),
u.create = function(e, t, n, r, i, o, a, l) {

    return void 0   == =  e  &&  (e = s.default.point()),
    void 0   == =  t  &&  (t = 2400),
    void 0   == =  n  &&  (n = 1920),
    void 0   == =  r  &&  (r = 600),
    void 0   == =  i  &&  (i = 600),
    void 0   == =  o  &&  (o = 600 - 300 * Math.sqrt(2)),
    void 0   == =  a  &&  (a = 600 - 300 * Math.sqrt(2)),
    ((l = void 0   == =  l  ||  l)  &&  (o = i - i / 2 * Math.SQRT2,
    a = i - i / 2 * Math.SQRT2),
    n = new h.WinPolygon(h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, n - i), s.default.vector(t, 0), s.default.vector(0, -n + i), [s.default.vector(-r, -i), -a], s.default.vector(2 * r - t, 0), [s.default.vector(-r, i), -o]], e.translate(s.default.vector(-t / 2, -n / 2)), !1).edges)).translate(s.default.vector(n.box.center, e))
}
,
Object.defineProperty(u.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.angledHexagon2,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e.rw = this.remainingWidth,
    e.rh = this.remainingHeight,
    e.la = this.leftArcHeight,
    e.ra = this.rightArcHeight,
    e.it = this.isTangency,
    e
}
,
u.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this
}
,
u.prototype.dragEdge = function(e, t) {

    var n,
    r,
    i = this.edges,
    o = s.default.line(i[e].start, i[e].end);
    return s.default.line(o.pt.translate(t), o.norm),
    t = t.projectionOn(o.norm),
    1   == =  e ? (i[1] = i[1].translate(t),
    l.Frametify.edgeIntersection(i, 1),
    l.Frametify.edgeIntersection(i, 0),
    this.height = i[2].length + this.remainingHeight,
    n = new s.default.Box,
    i.forEach((function(e) {

        return n = n.merge(e.box)
    }
)),
this.cpt = n.center) : 4   == =  e ? (i[4] = i[4].translate(t),
i[2] = s.default.segment(i[2].start, i[2].end.translate(t)),
i[0] = s.default.segment(i[0].start.translate(t), i[0].end),
i[3] = i[3].translate(t),
i[5] = i[5].translate(t),
this.height = i[2].length + this.remainingHeight,
r = new s.default.Box,
i.forEach((function(e) {

    return r = r.merge(e.box)
}
)),
this.cpt = r.center) : 0  ! ==   e  &&  2  ! ==   e  ||  (2   == =  e  &&  (t = t.invert()),
i = i[1],
i = s.default.segment(i.start.translate(t), i.end.translate(t.invert())),
t = this.width - 2 * this.remainingWidth,
this.width = i.length,
this.isTangency  &&  (this.remainingHeight = this.remainingWidth = (this.width - t) / 2)),
new u(this.cpt, this.width, this.height, this.remainingHeight, this.remainingWidth, this.leftArcHeight, this.rightArcHeight, this.isTangency)
}
,
u.prototype.editDim = function(e, t, n) {

    if (1   == =  e)
    return this.dragEdge(e, n);
    if (5  ! ==   e)
    return 2   == =  e ? (n = n.multiply(.5),
    this.dragEdge(0, n.invert())) : this;
    var r = this.edges
    ,
    i = s.default.line(r[5].start, r[5].end);
    e = s.default.line(i.pt.translate(n.multiply(.5)), i.norm);
    return n = n.projectionOn(i.norm),
    e = e.intersect(s.default.line(r[4].start, r[4].end))[0],
    r = s.default.segment(e, r[5].end),
    this.remainingWidth = r.length * Math.abs(Math.cos(r.slope)),
    this.isTangency  &&  (this.remainingHeight = this.remainingWidth),
    new u(this.cpt, this.width, this.height, this.remainingHeight, this.remainingWidth, this.leftArcHeight, this.rightArcHeight, this.isTangency)
}
,
u.prototype.editArcDim = function(e, t) {
}
,
u.prototype.editChordDim = function(e, t) {

    return this
}
,
u.prototype.dragVertex = function() {

    return this
}
,
u.prototype._clone = function() {

    return new u(this.cpt, this.width, this.height, this.remainingHeight, this.remainingWidth, this.leftArcHeight, this.rightArcHeight, this.isTangency, this.edges)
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

        type: c.EventType.angled_frame2_settings,
        payload: new c.AngledFrame2Settings(e, e.view)
    })
}
,
u.prototype.cloneWith = function(e) {

    var t = e[3]
    ,
    n = e[5];
    return this.rightArcHeight = t.chordHeight(),
    this.leftArcHeight = n.chordHeight(),
    a.prototype.cloneWith.call(this, e)
}
,
u.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[3] = {

        idx: 3,
        dimShow: !1
    },
e[5] = {

    idx: 5,
    dimShow: !1
},
e
}
,
i = u;
function u(e, t, n, r, i, o, s, l, h) {

    return void 0   == =  l  &&  (l = !0),
    h = a.call(this, h  ||  u.create(e, t, n, i, r, o, s, l).edges)  ||  this,
    h.cpt = e,
    h.width = t,
    h.height = n,
    h.remainingHeight = r,
    h.remainingWidth = i,
    h.leftArcHeight = o,
    h.rightArcHeight = s,
    h.isTangency = l,
    h
}
t.AngledHexagon2Poly = i
}
