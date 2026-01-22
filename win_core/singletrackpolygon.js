/**
 * Module: SingleTrackPolygon
 * Original ID: 302
 * Exports: SingleTrackPolygon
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
t.SingleTrackPolygon = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(8),
c = n(10),
u = n(7),
p = n(17);
a = p.WinPolygon,
i(d, a),
d.createFromBox = function(e, t) {

    var n = s.default.point(e.xmin, e.ymin)
    ,
    r = s.default.point(e.xmin, e.ymax)
    ,
    i = s.default.point(e.xmax, e.ymax)
    ,
    o = s.default.point(e.xmax, e.ymin);
    n = [s.default.segment(n, r),
        s.default.segment(r, i),
        s.default.segment(i, o),
        s.default.segment(o, n)];
    return new d(e.center, t, n)
}
,
Object.defineProperty(d.prototype, "validEjwIds", {

    get: function() {

        var e = [];
        return this.hidden.some((function(e) {

            return e   == =  l.Direction.Left
        }
))  &&  e.push(0, 1),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Right
}
))  &&  e.push(2, 3),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Down
}
))  &&  e.push(1, 2),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Up
}
))  &&  e.push(3, 0),
[0, 1, 2, 3].filter((function(t) {

    return !e.some((function(e) {

        return e   == =  t
    }
))
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "boundary", {

    get: function() {

        return new p.WinPolygon(this.edges)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "isSimpleClosed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
d.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = p.PolyType.singleTrack,
    e.cpt = this.position.toJSON(),
    e.ep = this.hidden,
    e.ph = Array.from(this.pullingHeight),
    e
}
,
d.prototype._clone = function() {

    var e = new d(this.position, this.hidden);
    return e.pullingHeight = this.pullingHeight,
    e
}
,
d.prototype.initPoly = function() {

    for (var e = 0; e < 4; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 3]]),
this.hidden  &&  (this.hidden.some((function(e) {

    return e   == =  l.Direction.Right
}
))  &&  (this.ctlRobs.set(2, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(3, {

    arc: !1,
    endpoint: !1
})),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Left
}
))  &&  (this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(1, {

    arc: !1,
    endpoint: !1
})),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Down
}
))  &&  (this.ctlRobs.set(1, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(2, {

    arc: !1,
    endpoint: !1
})),
this.hidden.some((function(e) {

    return e   == =  l.Direction.Up
}
))  &&  (this.ctlRobs.set(3, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
})))
}
,
d.prototype.initLayout = function() {

    var e = this;
    this.initPoly(),
    this.clear(),
    p.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, this.size), s.default.vector(this.size, 0), s.default.vector(0, -this.size)], s.default.point(-this.size / 2, -this.size / 2)).edges.forEach((function(t) {

        return e.add(t)
    }
)),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
d.prototype.frametify = function(e, t) {

    return new c.SingleTrackFrametify(this).run(e, t)
}
,
d.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
d.prototype.dragEdge = function(e, t, n) {

    return void 0   == =  n  &&  (n = s.default.point()),
    n = this.edges,
    n[e] = n[e].translate(t),
    t = n.length,
    c.Frametify.edgeIntersection(n, (e + t - 1) % t),
    c.Frametify.edgeIntersection(n, e),
    n = new d(this.position, this.hidden, n),
    n.pullingHeight = this.pullingHeight,
    n
}
,
d.prototype.dragArc = function(e, t) {

    return this.dragEdge(e, t)
}
,
d.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t)
}
,
d.prototype.updatePullingHeightLabel = function(e) {

    var t = this.pullingHeight.get(l.Direction.Down);
    t  &&  (e.text = h.DrawParams.Ins.lang("pulling_height") + t.toString(),
    e.position = this.edge(1).middle(),
    e.position = e.position.translate(s.default.vector(0, .75 * e.fontSize / 2 - t))),
    e.hidden = !t,
    e.updatePoly()
}
,
d.prototype.pullingHeightMigration = function(e) {

    var t,
    n = this.pullingHeight.get(l.Direction.Down);
    !n  ||  (t = e.splitter.subs.filter((function(e) {

        return !e.IsMullion
    }
)).sort((function(e, t) {

    return e.polygon.box.ymax - t.polygon.box.ymax
}
)).pop())  &&  (e.splitter.setPullingHeight(t.polyId, n),
this.pullingHeight.clear())
}
,
d.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[0].dimShow = !1,
    e[1] = {

        idx: 1,
        dimShow: !0
    },
e[2] = {

    idx: 2,
    dimShow: !0
},
e[3].dimShow = !1,
e
}
,
d.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: u.EventType.single_track_frame_settings,
        payload: new u.SingleTrackFrameSettings(e, e.view)
    })
}
,
i = d;
function d(e, t, n) {

    void 0   == =  t  &&  (t = [l.Direction.Right]);
    var r = a.call(this, n)  ||  this;
    return r.position = e,
    r.hidden = t,
    r.size = 2100,
    r.pullingHeight = new Map,
    n  ||  r.initLayout(),
    r
}
t.SingleTrackPolygon = i
}
