/**
 * Module: DescriptivePolygonPoints
 * Original ID: 306
 * Exports: DescriptivePolygonPoints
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
t.DescriptivePolygonPoints = void 0;
var i = r(n(0))
,
o = n(10)
,
a = n(2)
,
s = (h.prototype.clone = function() {

    var e = new h;
    return e.vertexIndex = this.vertexIndex,
    e.vertex = this.vertex,
    e.type = this.type,
    e.nextPtIndex = this.nextPtIndex,
    e.prevPtIndex = this.prevPtIndex,
    e.controlPoint = this.controlPoint.clone(),
    e.ccw = this.ccw,
    e
}
,
h);
l.prototype.buildWinEdges = function() {

    var e = this
    ,
    t = [];
    return this.relationData.forEach((function(n, r, a) {

        if ("segment"   == =  n.type) {

            var s = n.vertexIndex
            , l = n.nextPtIndex;
            t.push(i.default.segment(e.vertexes[s], e.vertexes[l]))
        } else {

        if ("arc"  ! ==   n.type)
        throw new Error("unknown edge type2, DescriptivePolygonPoints");
        s = n.vertexIndex,
        l = n.nextPtIndex;
        var h = n.controlPoint;
        n = n.ccw,
        h = o.ArcUtils.CreateArcFrom3Points(e.vertexes[s], e.vertexes[l], h);
        h.counterClockwise = n,
        i.default.Utils.GE(h.startAngle, 2 * Math.PI)  &&  (h.startAngle  -=  2 * Math.PI),
        i.default.Utils.LE(h.startAngle, 2 * -Math.PI)  &&  (h.startAngle  +=  2 * Math.PI),
        i.default.Utils.GE(h.endAngle, 2 * Math.PI)  &&  (h.endAngle  -=  2 * Math.PI),
        i.default.Utils.LE(h.endAngle, 2 * -Math.PI)  &&  (h.endAngle  +=  2 * Math.PI),
        t.push(h)
    }
}
)),
t
}
,
l.prototype.lineMirror = function(e, t, n, r) {

    var o = this;
    void 0   == =  n  &&  (n = !1),
    void 0   == =  r  &&  (r = !1);
    var s = i.default.line(e, t);
    if (2  ! ==   this.polygon.intersect(s).length)
    throw new Error("mirror type not support2");
    var l = this.vertexes.length
    ,
    h = this.vertexes.findIndex((function(e, t) {

        return t = o.vertexes[(t - 1 + l) % l],
        !t.leftTo(s)  &&  !t.on(s)  &&  (e.leftTo(s)  ||  e.on(s))
    }
));
if (-1   == =  h)
throw new Error("startPt not found");
var c = this.vertexes.findIndex((function(e, t) {

    return t = o.vertexes[(t + 1) % l],
    !t.leftTo(s)  &&  !t.on(s)  &&  (e.leftTo(s)  ||  e.on(s))
}
));
if (-1   == =  c)
throw new Error("endPt not found");
if (c   == =  h)
throw new Error("startPt equals to endPt");
if (t = 2 * (h < c ? c - h + 1 : c + l - h + 1),
this.vertexes[h].on(s)  &&  t--,
this.vertexes[c].on(s)  &&  t--,
t  ! ==   l)
throw new Error("mirror type not support1");
var u,
p = (c + 1) % l,
d = 0,
f = 0;
for (this.vertexes[c].on(s)  &&  (f = 1); p  ! ==   h; )
this.vertexes[p] = a.Utils.mirrorLine(this.vertexes[(c + l - d - f) % l], s),
d++,
p = (p + 1) % l;
for (p = (c + 1) % l,
d = 0; p  ! ==   h; ) {

    var g = this.relationData[(c - 1 + l - d - f) % l];
    (u = this.relationData[p]).controlPoint = a.Utils.mirrorLine(g.controlPoint, s),
    u.type = g.type,
    u.ccw = g.ccw,
    d++,
    p = (p + 1) % l
}
this.vertexes[c].on(s)  &&  (g = this.relationData[(c - 1 + l) % l],
(u = this.relationData[c]).controlPoint = a.Utils.mirrorLine(g.controlPoint, s),
u.type = g.type,
u.ccw = g.ccw)
}
,
n = l;
function l(e) {

    var t = this;
    this.polygon = e,
    this.vertexes = [],
    this.relationData = [];
    e = e.edges;
    var n = e.length;
    if (n < 3)
    throw new Error("edge cannot be smaller than 3");
    e.forEach((function(e, r) {

        t.vertexes.push(e.start.clone());
        var o = new s;
        if (o.vertexIndex = r,
        o.vertex = e.ps,
        o.prevPtIndex = (r - 1 + n) % n,
        o.nextPtIndex = (r + 1) % n,
        e instanceof i.default.Arc)
        o.type = "arc",
        o.controlPoint = e.middle(),
        o.ccw = e.counterClockwise;
        else {

            if (!(e instanceof i.default.Segment))
            throw new Error("unknown edge type1, DescriptivePolygonPoints");
            o.type = "segment",
            o.controlPoint = e.middle()
        }
    t.relationData.push(o)
}
))
}
function h() {

    this.vertexIndex = -1,
    this.vertex = i.default.point(),
    this.type = "",
    this.nextPtIndex = -1,
    this.prevPtIndex = -1,
    this.controlPoint = i.default.point(),
    this.ccw = !1
}
t.DescriptivePolygonPoints = n
}
