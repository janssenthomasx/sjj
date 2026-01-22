/**
 * Module: PointedEarPolygon
 * Original ID: 304
 * Exports: PointedEarPolygon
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
t.PointedEarPolygon = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(11),
c = n(87),
u = n(17),
p = n(7),
d = n(10),
f = n(2);
a = u.WinPolygon,
i(g, a),
Object.defineProperty(g.prototype, "controlDimFlag", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "earSize", {

    get: function() {

        return this.size / 3 * 1
    },
enumerable: !1,
configurable: !0
}),
g.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.type = u.PolyType.pointedEar,
    e.cpt = this.position.toJSON(),
    e.ep = this.earPosition,
    e.fr = this.floatReverse,
    e.hb = this.hasBase,
    e.ph = this.pullingHeight,
    e
}
,
g.prototype._clone = function() {

    return new g(this.position)
}
,
g.prototype.initPoly = function() {

    for (var e = 1; e < 5; e++)
    this.ctlRobs.set(e, {

        arc: !1,
        endpoint: !0
    });
this.ctlRobs.set(5, {

    arc: !1,
    endpoint: !1
}),
this.ctlRobs.set(0, {

    arc: !1,
    endpoint: !1
}),
this.imIdx = new Map([[0, 0], [1, 1], [2, 2], [3, 3], [4, 3], [5, 4], [6, 5]])
}
,
g.prototype.initLayout = function() {

    var e,
    t = this;
    switch (this.clear(),
    this.earPosition) {

        case h.Direction.Left:
        e = this.initLeftEarEdges(!this.floatReverse);
        break;
        case h.Direction.Up:
        e = this.initTopEarEdges(!this.floatReverse);
        break;
        case h.Direction.Right:
        e = this.initRightEarEdges(!this.floatReverse);
        break;
        default:
        e = this.initBottomEarEdges(!this.floatReverse)
    }
e.forEach((function(e) {

    return t.add(e)
}
)),
this.pullingHeight = Array(e.length).fill(0),
this.done(),
this.translate(s.default.vector(this.position.x, this.position.y))
}
,
g.prototype.initRightEarEdges = function(e) {

    return e = (e = void 0   == =  e  ||  e) ? 1 : -1,
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, e * this.size), s.default.vector(-(this.size - this.earSize), 0), s.default.vector(0, e * -this.size), s.default.vector(this.size, 0), s.default.vector(-this.earSize, e * this.earSize), s.default.vector(0, -e * this.earSize)], s.default.point((this.size - this.earSize) / 2, e * -this.size / 2), !1).edges
}
,
g.prototype.initLeftEarEdges = function(e) {

    return e = (e = void 0   == =  e  ||  e) ? 1 : -1,
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, e * this.size), s.default.vector(this.size - this.earSize, 0), s.default.vector(0, e * -this.size), s.default.vector(-this.size, 0), s.default.vector(this.earSize, e * this.earSize), s.default.vector(0, -e * this.earSize)], s.default.point(-(this.size - this.earSize) / 2, e * -this.size / 2), !1).edges
}
,
g.prototype.initTopEarEdges = function(e) {

    return e = (e = void 0   == =  e  ||  e) ? 1 : -1,
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(e * this.size, 0), s.default.vector(0, this.size - this.earSize), s.default.vector(e * -this.size, 0), s.default.vector(0, -this.size), s.default.vector(e * this.earSize, this.earSize), s.default.vector(-e * this.earSize, 0)], s.default.point(e * -this.size / 2, -(this.size - this.earSize) / 2), !1).edges
}
,
g.prototype.initBottomEarEdges = function(e) {

    return e = (e = void 0   == =  e  ||  e) ? 1 : -1,
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(e * this.size, 0), s.default.vector(0, -(this.size - this.earSize)), s.default.vector(e * -this.size, 0), s.default.vector(0, this.size), s.default.vector(e * this.earSize, -this.earSize), s.default.vector(-e * this.earSize, 0)], s.default.point(e * -this.size / 2, (this.size - this.earSize) / 2), !1).edges
}
,
g.prototype.frametify = function(e, t) {

    return new d.PointedEarFrametify(this).run(e, t)
}
,
g.prototype.idxFromInner = function(e) {

    return this.imIdx.get(e)
}
,
g.prototype.dragEdge = function(e, t, n) {

    void 0   == =  n  &&  (n = s.default.point());
    var r = this.edges
    ,
    i = r.length - 1;
    r[e] = r[e].translate(t);
    var o;
    n = r[e];
    return 0   == =  e ? (t = r[i - 1]).pe = s.default.line(n.start, n.end).intersect(s.default.line(t.start, t.end))[0].clone() : d.Frametify.edgeIntersection(r.slice(0, i), (e + i - 1) % i),
    4   == =  e ? (o = r[0],
    n.pe = s.default.line(o.start, o.end).intersect(s.default.line(n.start, n.end))[0].clone()) : d.Frametify.edgeIntersection(r.slice(0, i), e),
    0  ! ==   e  &&  3  ! ==   e  ||  (o = r[0],
    e = r[3],
    o.ps = s.default.line(e.start, e.end).intersect(s.default.line(o.start, o.end))[0].clone()),
    r[i] = s.default.segment(r[i - 1].end.clone(), s.default.line(r[0].start, r[0].end).intersect(s.default.line(r[3].start, r[3].end))[0]),
    r = new g(this.position, this.earPosition, this.floatReverse, r),
    r.hasBase = this.hasBase,
    r.pullingHeight = this.pullingHeight,
    r
}
,
g.prototype.dragArc = function(e, t) {

    return this.dragEdge(e, t)
}
,
g.prototype.dragVertex = function(e, t, n, r) {

    return void 0   == =  r  &&  (r = s.default.point()),
    this.dragEdge(e, t)
}
,
g.prototype.initDimInfo = function() {

    var e = a.prototype.initDimInfo.call(this);
    return e[0].dimShow = !1,
    e[2] = {

        idx: 2,
        dimShow: !0
    },
e[3] = {

    idx: 3,
    dimShow: !0
},
e[4] = {

    idx: 4,
    dimShow: !1
},
e[5] = {

    idx: 5,
    dimShow: !0,
    mulHide: !0
},
e
}
,
g.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: p.EventType.pointed_ear_frame_settings,
        payload: new p.PointedEarsFrameSettings(e, e.view)
    })
}
,
g.prototype.parallelPoly = function(e, t) {

    var n = [];
    e instanceof Array ? e.forEach((function(e) {

        return n.push(e)
    }
)) : this.edges.forEach((function(t) {

    return n.push(e)
}
));
var r = new u.WinPolygon(this.edges.map((function(e) {

    return e.clone()
}
)).slice(0, this.edges.length - 1));
return d.Frametify.findPoly(r, n, t)
}
,
g.prototype.editDim = function(e, t, n) {

    if (1   == =  e) {

        var r = (i = this.edges)[this.edges.length - 2].end.translate(n.invert());
        return i[this.edges.length - 2] = s.default.segment(i[this.edges.length - 2].start, r),
        i[this.edges.length - 1] = s.default.segment(r, i[this.edges.length - 1].end),
        (o = this.cloneWith(i)).hasBase = this.hasBase,
        o.pullingHeight = this.pullingHeight,
        o
    }
if (4  ! ==   e)
return this.dragEdge(e, n);
var i,
o;
r = (i = this.edges)[3].end.translate(n);
return i[3] = s.default.segment(i[3].start, r),
i[4] = s.default.segment(r, i[4].end),
(o = this.cloneWith(i)).hasBase = this.hasBase,
o.pullingHeight = this.pullingHeight,
o
}
,
g.prototype.updatePullingHeightLabel = function(e) {

    var t = this.pullingHeight[1];
    !this.hasBase  &&  t  &&  (e.text = l.DrawParams.Ins.lang("pulling_height") + t.toString(),
    e.position = this.edge(1).middle(),
    e.position = e.position.translate(s.default.vector(0, .75 * e.fontSize / 2 - t))),
    e.hidden = !t,
    e.updatePoly()
}
,
g.prototype.pullingHeightMigration = function(e, t) {

    var n,
    r,
    i = this.pullingHeight[1];
    !this.hasBase  &&  i  &&  (r = this.edges,
    n = new u.WinPolygon(c.PolygonCreator.Ins.joinPointsWithSegment([r[0].start, r[0].end, r[2].start, r[2].end])),
    (r = e.splitter.subs.filter((function(e) {

        return !e.IsMullion  &&  n.contains(e.box.center)
    }
)).sort((function(e, t) {

    return e.polygon.box.ymax - t.polygon.box.ymax
}
)).pop())  &&  (e.splitter.setPullingHeight(r.polyId, i),
t.setVirtual(new f.PolyId(1, -1), !0),
this.pullingHeight[1] = 0,
this.hasBase = !0))
}
,
i = g;
function g(e, t, n, r) {

    void 0   == =  t  &&  (t = h.Direction.Right),
    void 0   == =  n  &&  (n = !1);
    var i = a.call(this, r)  ||  this;
    return i.position = e,
    i.earPosition = t,
    i.floatReverse = n,
    i.size = 2100,
    i.hasBase = !0,
    i.pullingHeight = [],
    r  ||  i.initLayout(),
    i
}
t.PointedEarPolygon = i
}
