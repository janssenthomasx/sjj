/**
 * Module: PeakPentagonPoly
 * Original ID: 329
 * Exports: PeakPentagonPoly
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
t.PeakPentagonPoly = void 0;
var a,
s = o(n(0)),
l = n(17),
h = n(7);
a = l.WinPolygon,
i(c, a),
Object.defineProperty(c.prototype, "cutAnglesCount", {

    get: function() {

        return 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
c.create = function(e, t, n, r) {

    var i = t;
    t = i / 2,
    n = n,
    r = n - r;
    return new l.WinPolygon(l.PolygonCreator.Ins.joinPointsWithSegment([s.default.point(0, 0), s.default.point(i, -0), s.default.point(i, -r), s.default.point(t, -n), s.default.point(0, -r)])).translate(s.default.vector(s.default.point(t, -n / 2), e)).edges
}
,
c.prototype._clone = function() {

    return new c(this.cpt.clone(), this.width, this.height, this.triangleHeight, [])
}
,
c.prototype.initPoly = function() {

    for (var e = 0; e < 6; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    })
}
,
c.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: h.EventType.peak_pentagon_frame_settings,
        payload: new h.PeakPentagonFrameSettings(e, e.view)
    })
}
,
c.prototype.scale = function(e) {

    return this.width  *=  e,
    this.height  *=  e,
    this.triangleHeight  *=  e,
    a.prototype.scale.call(this, e)
}
,
c.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = l.PolyType.peakPentagon,
    e.cpt = this.cpt.toJSON(),
    e.width = this.width,
    e.height = this.height,
    e.triangleHeight = this.triangleHeight,
    e
}
,
c.prototype.translate = function(e) {

    return a.prototype.translate.call(this, e),
    this.cpt = this.cpt.translate(e),
    this
}
,
c.prototype.rotate = function(e, t) {

    return a.prototype.rotate.call(this, e, t),
    this.cpt = this.cpt.rotate(e, t),
    this
}
,
c.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    try {

        if (1   == =  e  ||  4   == =  e)
        return this.width  +=  2 * t.dot(s.default.vector(1   == =  e ? 1 : -1, 0)),
        new c(this.cpt, this.width, this.height, this.triangleHeight);
        if (2   == =  e  ||  3   == =  e)
        return this.height  +=  t.dot(s.default.vector(0, -1)),
        this.cpt = this.cpt.translate(t.projectionOn(s.default.vector(0, -1)).multiply(.5)),
        new c(this.cpt, this.width, this.height, this.triangleHeight);
        var r = a.prototype.dragEdge.call(this, e, t, n);
        return this.compute(r.edges),
        new c(this.cpt, this.width, this.height, this.triangleHeight, r.edges)
    } catch (e) {

    return console.warn(("" + e).split(/\r?\n/)[0]),
    this
}
}
,
c.prototype.dragVertex = function(e, t) {

    if (0   == =  e  ||  1   == =  e) {

        var n = t.dot(s.default.vector(0   == =  e ? -1 : 1, 0))
        ,
        r = t.dot(s.default.vector(0, 1));
        return this.width  +=  2 * n,
        this.height  +=  r,
        this.cpt = this.cpt.translate(s.default.vector(0, r / 2)),
        new c(this.cpt, this.width, this.height, this.triangleHeight)
    }
return 2   == =  e  ||  4   == =  e ? (n = t.dot(s.default.vector(2   == =  e ? 1 : -1, 0)),
r = t.dot(s.default.vector(0, -1)),
this.width  +=  2 * n,
this.height  +=  r,
this.cpt = this.cpt.translate(s.default.vector(0, -r / 2)),
new c(this.cpt, this.width, this.height, this.triangleHeight)) : (t = t.dot(s.default.vector(0, -1)),
this.triangleHeight  +=  t,
this.height  +=  t,
this.cpt = this.cpt.translate(s.default.vector(0, -t / 2)),
new c(this.cpt, this.width, this.height, this.triangleHeight))
}
,
c.prototype.editDim = function(e, t, n) {

    return 1   == =  e ? this.dragEdge(1, n.multiply(.5)) : 2   == =  e ? this.dragEdge(0, n.invert()) : 0   == =  e ? this.dragEdge(0, n) : 3  ! ==   e  &&  4  ! ==   e ? this.transform(s.default.matrix(t, 0, 0, t, 0, 0)) : (e = this.edge(3   == =  e ? 2 : 3),
    e = e.length + n.dot(e.tangentInStart()),
    e  <=  this.width / 2 ? this : (e = Math.sqrt(Math.pow(e, 2) - Math.pow(this.width / 2, 2)),
    e = s.default.vector(0, this.triangleHeight - e),
    this.dragVertex(3, e)))
}
,
c.prototype.compute = function(e) {

    var t = e[3].start
    ,
    n = e[0];
    this.width = n.length,
    this.height = t.distanceTo(n)[0],
    this.triangleHeight = Math.abs(e[3].start.y - e[3].end.y),
    this.cpt = s.default.segment(t, n.middle()).middle()
}
,
i = c;
function c(e, t, n, r, i) {

    return i = a.call(this, i  ||  c.create(e, t, n, r))  ||  this,
    i.cpt = e,
    i.width = t,
    i.height = n,
    i.triangleHeight = r,
    i
}
t.PeakPentagonPoly = i
}
