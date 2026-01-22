/**
 * Module: RoundedRectanglePolygon
 * Original ID: 339
 * Exports: RoundedRectanglePolygon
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
t.RoundedRectanglePolygon = void 0;
var a,
s = o(n(0)),
l = n(7),
h = n(17);
a = h.WinPolygon,
i(c, a),
c.create = function(e, t, n, r) {

    void 0   == =  e  &&  (e = s.default.point()),
    void 0   == =  t  &&  (t = 2400),
    void 0   == =  n  &&  (n = 1920);
    var i = (r = void 0   == =  r ? 600 : r) - r / 2 * Math.SQRT2;
    return (n = new h.WinPolygon(h.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, n - 2 * r), [s.default.vector(r, r), -i], s.default.vector(t - r, 0), [s.default.vector(r, -r), -i], s.default.vector(0, 2 * r - n), [s.default.vector(-r, -r), -i], s.default.vector(-t + r, 0), [s.default.vector(-r, r), -i]], e.translate(s.default.vector(-t / 2, -n / 2)), !1).edges)).translate(s.default.vector(n.box.center, e))
}
,
Object.defineProperty(c.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = h.PolyType.roundedRectanglePolygon,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e.br = this.borderRadius,
    e.it = this.isTangency,
    e
}
,
c.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this
}
,
c.prototype.dragEdge = function(e, t) {

    var n = this.edges
    ,
    r = s.default.line(n[e].start, n[e].end);
    if (t = t.projectionOn(r.norm),
    1   == =  e  ||  3   == =  e  ||  5   == =  e  ||  7   == =  e)
    return this;
    0   == =  e ? (n[0] = n[0].translate(t),
    n[2] = s.default.segment(n[2].start.translate(t), n[2].end),
    n[6] = s.default.segment(n[6].start, n[6].end.translate(t)),
    n[1] = n[1].translate(t),
    n[7] = n[7].translate(t),
    this.width = n[0].distanceTo(n[4])[0]) : 4   == =  e ? (n[4] = n[4].translate(t),
    n[2] = s.default.segment(n[2].start, n[2].end.translate(t)),
    n[6] = s.default.segment(n[6].start.translate(t), n[6].end),
    n[3] = n[3].translate(t),
    n[5] = n[5].translate(t),
    this.width = n[0].distanceTo(n[4])[0]) : 2   == =  e ? (n[2] = n[2].translate(t),
    n[0] = s.default.segment(n[0].start, n[0].end.translate(t)),
    n[4] = s.default.segment(n[4].start.translate(t), n[4].end),
    n[1] = n[1].translate(t),
    n[3] = n[3].translate(t),
    this.height = n[2].distanceTo(n[6])[0]) : 6   == =  e  &&  (n[6] = n[6].translate(t),
    n[0] = s.default.segment(n[0].start.translate(t), n[0].end),
    n[4] = s.default.segment(n[4].start, n[4].end.translate(t)),
    n[5] = n[5].translate(t),
    n[7] = n[7].translate(t),
    this.height = n[2].distanceTo(n[6])[0]);
    var i = new s.default.Box;
    return n.forEach((function(e) {

        return i = i.merge(e.box)
    }
)),
this.cpt = i.center,
new c(this.cpt, this.width, this.height, this.borderRadius, this.isTangency, n)
}
,
c.prototype.editDim = function(e, t, n) {

    var r = (e + 1) % this.edges.length;
    return 1   == =  e  ||  3   == =  e  ||  5   == =  e  ||  7   == =  e ? this.dragEdge(r, n) : this
}
,
c.prototype.editArcDim = function(e, t) {
}
,
c.prototype.editChordDim = function(e, t) {

    return this
}
,
c.prototype.dragVertex = function() {

    return this
}
,
c.prototype._clone = function() {

    return new c(this.cpt, this.width, this.height, this.borderRadius, this.isTangency, this.edges)
}
,
c.prototype.initPoly = function() {

    for (var e = 0; e < 8; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    })
}
,
c.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: l.EventType.rounded_rectang_frame_settings,
        payload: new l.RoundedRectangFrameSettings(e, e.view)
    })
}
,
c.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[1] = {

        idx: 1,
        dimShow: !1
    },
e[3] = {

    idx: 3,
    dimShow: !1
},
e[5] = {

    idx: 5,
    dimShow: !1
},
e[7] = {

    idx: 7,
    dimShow: !1
},
e
}
,
i = c;
function c(e, t, n, r, i, o) {

    return void 0   == =  i  &&  (i = !0),
    o = a.call(this, o  ||  c.create(e, t, n, r).edges)  ||  this,
    o.cpt = e,
    o.width = t,
    o.height = n,
    o.borderRadius = r,
    o.isTangency = i,
    o
}
t.RoundedRectanglePolygon = i
}
