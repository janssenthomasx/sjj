/**
 * Module: PointCut
 * Original ID: 116
 * Exports: PointCut
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PointCut = void 0;
var i = r(n(0))
,
o = n(2)
,
a = n(1)
,
s = n(10);
Object.defineProperty(l.prototype, "crossCount", {

    get: function() {

        return this.edgesOnLine.length
    },
enumerable: !1,
configurable: !0
}),
l.prototype.cloneElement = function() {

    var e = this
    ,
    t = []
    ,
    n = [];
    return this.splitPoly.forEach((function(r) {

        var i = r.clone();
        t.push(i),
        0  <=  e.edgesOnLine.findIndex((function(e) {

            return e   == =  r
        }
))  &&  n.push(i)
}
)),
s.Splitter.doubleLinked(t),
n
}
,
l.prototype.feedData = function(e, t) {

    var n = this;
    e.splice(0, e.length),
    t.splice(0, t.length),
    this.splitPoly.forEach((function(r) {

        e.push(r),
        0  <=  n.edgesOnLine.findIndex((function(e) {

            return e   == =  r
        }
))  &&  t.push(r)
}
)),
s.Splitter.doubleLinked(e)
}
,
l.prototype.splitEdges = function(e) {

    var t = this
    ,
    n = this.polygon;
    this.splitPoly = [],
    this.edgesOnLine = [],
    void 0   == =  n.circlePolygon() ? void 0   == =  n.ringPolygon() ? n.edges.forEach((function(n) {

        var r = n.clone()
        , i = new s.ShapeElement(r)
        , a = e.filter((function(e) {

            return n.contains(e)  &&  !n.end.equalTo(e)
        }
));
if (0  ! ==   a.length) {

    if (1   == =  a.length  &&  n.start.equalTo(a[0]))
    return t.splitPoly.push(i),
    void t.edgesOnLine.push(i);
    a.sort((function(e, t) {

        return o.Utils.edgeDistance(n, e) - o.Utils.edgeDistance(n, t)
    }
)),
a.forEach((function(e) {

    var n = r.split(e);
    2   == =  n.length  &&  (i = new s.ShapeElement(n[0]),
    t.splitPoly.push(i),
    e  ! ==   a[0]  &&  t.edgesOnLine.push(i),
    e   == =  a[a.length - 1]  &&  (i = new s.ShapeElement(n[1]),
    t.splitPoly.push(i),
    t.edgesOnLine.push(i))),
    r = n[n.length - 1]
}
))
} else
t.splitPoly.push(i)
}
)) : this.splitRing(e) : this.splitCircle(e)
}
,
l.prototype.splitCircle = function(e) {

    for (var t = new a.WinPolygon, n = 0; n < e.length; n++) {

        var r = e[n]
        ,
        o = e[(n + 1) % e.length];
        t.add(i.default.segment(r, o))
    }
t.done(),
t.orientation   == =  i.default.ORIENTATION.CCW  ||  (e = e.reverse());
var l = this.polygon.circlePolygon()
,
h = new i.default.Vector(l.center, e[0]).slope;
for (n = 0; n < e.length; n++) {

    r = e[(n + 1) % e.length];
    var c = new s.ShapeElement(i.default.arc(l.center, l.r.valueOf(), h, h = new i.default.Vector(l.center, r).slope, !0));
    this.splitPoly.push(c),
    this.edgesOnLine.push(c)
}
}
,
l.prototype.splitRing = function(e) {

    var t,
    n = this;
    2   == =  e.length ? (t = this.polygon.ringPolygon(),
    e.forEach((function(e) {

        var r = new i.default.Vector(t.pc, e).slope
        , o = i.default.arc(t.pc, t.ir, r, r + 2 * Math.PI, !0);
        o.contains(e)  ||  (o = i.default.arc(t.pc, t.or, r, r + 2 * Math.PI, !0)),
        o = new s.ShapeElement(o),
        n.splitPoly.push(o),
        n.edgesOnLine.push(o)
    }
))) : console.warn("ring supports only two point splitting!")
}
,
n = l;
function l(e) {

    this.polygon = e,
    this.splitPoly = [],
    this.edgesOnLine = []
}
t.PointCut = n
}
