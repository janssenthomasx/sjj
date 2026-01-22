/**
 * Module: IndicatorForSash
 * Original ID: 384
 * Exports: IndicatorForSash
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
t.IndicatorForSash = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(11),
c = n(2),
u = n(1),
p = n(13);
a = u.Indicator,
i(d, a),
Object.defineProperty(d.prototype, "pushableIndicatorDashed", {

    get: function() {

        var e = this.manager.openToward   == =  p.OpenToward.Outward;
        return l.DrawParams.Ins.reverseOpenTowardIndicator ? !e : e
    },
enumerable: !1,
configurable: !0
}),
d.prototype.createShapes = function() {

    if (this.manager.openDirection   == =  p.OpenDirection.Float)
    return this.createFloatIndicator(),
    this;
    if (-1  ! ==   this.manager.openDirection.indexOf("Rotate"))
    return this.createRotateIndicator(),
    this;
    var e,
    t = this.manager.hingeEdgeIndex,
    n = this.manager.handleEdgeIndex;
    return this.manager instanceof p.CirclePushSashHardwareManager  ||  this.manager.openDirection   == =  p.OpenDirection.None ? this : (-1   == =  t  &&  -1   == =  n  ||  this.manager.sash instanceof u.PushSash  &&  this.manager.sash.slide  ! ==   p.OpenDirection.None ? (t = h.EdgeFinder.Instance.findIndex(u.HardwareOnFrame.directionByOpenDirection(this.manager.openDirection), this.polygon),
    n = h.EdgeFinder.Instance.findIndex(u.HardwareOnFrame.directionByOpenDirection(this.manager.openDirection, !0), this.polygon)) : -1   == =  t  &&  -1  ! ==   n ? void 0  ! ==   (e = this.manager.properHingeIndexByHandle(this.manager.handleEdgeIndex))  &&  (t = e) : -1  ! ==   t  &&  -1   == =  n  &&  void 0  ! ==   (e = this.manager.properHandleIndexByHinge(this.manager.hingeEdgeIndex))  &&  (n = e),
    -1   == =  t  ||  -1   == =  n  ||  (t = this.polygon.edge(t),
    n = this.polygon.edge(n),
    this.createNormalIndicator(t, n),
    this.createAdditionalIndicator(t, n)),
    this)
}
,
d.prototype.createNormalIndicator = function(e, t) {

    var n = l.DrawParams.Ins.europeanStandard ? t : e
    ,
    r = l.DrawParams.Ins.europeanStandard ? e : t
    ,
    i = n.middle();
    e = [r.start,
        r.end].map((function(e) {

        if (e.equalTo(n.start)  ||  e.equalTo(n.end)) {

            var t = r.length / 3 * (e.equalTo(n.start) ? -1 : 1);
            return c.Utils.edgeDirPt(r, t, e)
        }
    return e
}
)),
t = new u.WinPolygon;
t.add(s.default.segment(e[0], i)),
t.add(s.default.segment(i, e[1])),
t.done(),
this.shapes[this.shapes.length] = {

    poly: t,
    dashed: this.pushableIndicatorDashed
}
}
,
d.prototype.createAdditionalIndicator = function(e, t) {

    var n,
    r,
    i,
    o,
    a,
    h = this.polygon.edges;
    4  ! ==   h.length  ||  h.some((function(e) {

        return e instanceof s.default.Arc
    }
))  ||  -1   == =  this.manager.openDirection.indexOf("with")  ||  (n = this.topOfEdge(e),
r = this.bottomOfEdge(e),
i = this.topOfEdge(t),
o = this.bottomOfEdge(t),
h = function() {

    var e = s.default.segment(n, i).middle();
    return [s.default.segment(r, e), s.default.segment(e, o)]
}
,
e = function() {

    var e = s.default.segment(o, r).middle();
    return [s.default.segment(n, e), s.default.segment(e, i)]
}
,
t = [],
-1 < this.manager.openDirection.indexOf("with_up") ? t = (l.DrawParams.Ins.europeanStandard ? e : h)() : -1 < this.manager.openDirection.indexOf("with_down")  &&  (t = (l.DrawParams.Ins.europeanStandard ? h : e)()),
0 < t.length  &&  (a = new u.WinPolygon,
t.forEach((function(e) {

    return a.add(e)
}
)),
a.done(),
this.shapes[this.shapes.length] = {

    poly: a,
    dashed: this.pushableIndicatorDashed
}))
}
,
d.prototype.createFloatIndicator = function() {

    var e = this.polygon.box
    ,
    t = new u.WinPolygon
    ,
    n = s.default.point(e.xmin, e.ymin)
    ,
    r = s.default.point(e.xmax, e.ymax)
    ,
    i = s.default.point(e.xmin, e.ymax);
    e = s.default.point(e.xmax, e.ymin);
    t.add(s.default.segment(n, r)),
    t.add(s.default.segment(r, i)),
    t.add(s.default.segment(i, e)),
    t.done(),
    this.shapes.push({

        poly: t,
        dashed: this.pushableIndicatorDashed
    })
}
,
d.prototype.createRotateIndicator = function() {

    var e = !!l.DrawParams.Ins.reverseOpenTowardIndicator
    ,
    t = this.polygon.box
    ,
    n = t.center
    ,
    r = s.default.point(t.xmin, n.y)
    ,
    i = s.default.point(t.xmax, n.y)
    ,
    o = s.default.point(n.x, t.ymax);
    n = s.default.point(n.x, t.ymin),
    t = new u.WinPolygon;
    this.manager.openDirection   == =  p.OpenDirection.Left_Rotate ? (t.add(s.default.segment(n, i)),
    t.add(s.default.segment(i, o))) : this.manager.openDirection   == =  p.OpenDirection.Right_Rotate ? (t.add(s.default.segment(n, r)),
    t.add(s.default.segment(r, o))) : this.manager.openDirection   == =  p.OpenDirection.Up_Rotate ? (t.add(s.default.segment(r, o)),
    t.add(s.default.segment(o, i))) : (t.add(s.default.segment(r, n)),
    t.add(s.default.segment(n, i))),
    t.done(),
    this.shapes.push({

        poly: t,
        dashed: e
    }),
t = new u.WinPolygon,
this.manager.openDirection   == =  p.OpenDirection.Left_Rotate ? (t.add(s.default.segment(n, r)),
t.add(s.default.segment(r, o))) : this.manager.openDirection   == =  p.OpenDirection.Right_Rotate ? (t.add(s.default.segment(n, i)),
t.add(s.default.segment(i, o))) : this.manager.openDirection   == =  p.OpenDirection.Up_Rotate ? (t.add(s.default.segment(r, n)),
t.add(s.default.segment(n, i))) : (t.add(s.default.segment(r, o)),
t.add(s.default.segment(o, i))),
t.done(),
this.shapes.push({

    poly: t,
    dashed: !e
})
}
,
d.prototype.topOfEdge = function(e) {

    return e.start.y > e.end.y ? e.end : e.start
}
,
d.prototype.bottomOfEdge = function(e) {

    return e.start.y > e.end.y ? e.start : e.end
}
,
i = d;
function d(e) {

    var t = a.call(this, e)  ||  this;
    return t.manager = e,
    t
}
t.IndicatorForSash = i
}
