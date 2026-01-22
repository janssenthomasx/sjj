/**
 * Module: DrawPolyType
 * Original ID: 135
 * Exports: WinPolygon, DrawPolyType
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n)
        return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
            a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.WinPolygon = t.DrawPolyType = void 0;
var s = a(n(0))
,
l = n(17)
,
h = n(11)
,
c = n(7)
,
u = n(8)
,
p = n(2)
,
d = n(10);
function f(e) {

    this.spLine = new p.SplitterObj,
    this.polygon = new s.default.Polygon,
    this._edges = [],
    this.ctlRobs = new Map,
    this.virtual = !1,
    this.epDock = new p.EndpointDock,
    this.edDock = new p.EdgeDock,
    this.initPoly(),
    e  &&  this.polygon.addFace(e)
}
(n = t.DrawPolyType  ||  (t.DrawPolyType = {
})).standard = "standard",
n.steelPlastic = "steelPlastic",
n.bridge = "bridge",
n.wood = "wood",
Object.defineProperty(f.prototype, "cutAnglesCount", {

    get: function() {

        return 0
    },
enumerable: !1,
configurable: !0
}),
f.prototype.round = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = 15);
    var n = this.edges
    ,
    r = []
    ,
    i = [];
    n.forEach((function(t, r) {

        var o, a, l, h, c = (r + 1) % n.length, u = n[c];
        t instanceof s.default.Segment  &&  u instanceof s.default.Segment  &&  (o = t.end.translate(t.tangentInEnd().multiply(e)),
        a = s.default.line(o, t.tangentInStart()),
        l = s.default.segment(t.start, o),
        h = u.start.translate(u.tangentInStart().multiply(e)),
        t = s.default.line(h, u.tangentInStart()),
        u = s.default.segment(h, u.end),
        t = a.intersect(t)[0],
        h = s.default.Arc.arcSE(t, o, h, !1),
        n[r] = l,
        n[c] = u,
        i[r] = h)
    }
)),
n.forEach((function(e, t) {

    r.push(e),
    i[t]  &&  r.push(i[t])
}
)),
this.clear(),
r.forEach((function(e) {

    return t.add(e)
}
)),
this.done()
}
,
f.prototype.updatePullingHeightLabel = function(e) {
}
,
f.prototype.pullingHeightMigration = function(e, t) {
}
,
Object.defineProperty(f.prototype, "controlDimFlag", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "polyId", {

    get: function() {

        return this.spLine.polyId
    },
set: function(e) {

    this.spLine.polyId = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "isEmpty", {

    get: function() {

        return 0   == =  i(this.polygon.faces).length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "boundary", {

    get: function() {

        return this
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "isSimpleClosed", {

    get: function() {

        var e = this.edges
        , t = e[0].start;
        e = e[e.length - 1].end;
        return t.equalTo(e)
    },
enumerable: !1,
configurable: !0
}),
f.prototype.initPoly = function() {
}
,
f.prototype._clone = function() {

    return new f
}
,
f.prototype.clone = function() {

    var e = this._clone();
    return e.mulShape = this.mulShape ? this.mulShape.clone() : void 0,
    e.editTool = this.editTool,
    e.spLine = this.spLine.clone(),
    e.polygon = this.polygon.clone(),
    e.virtual = this.virtual,
    e.epDock = this.epDock.clone(),
    e.edDock = this.edDock.clone(),
    e
}
,
f.prototype.cloneWith = function(e) {

    var t = this.clone();
    return t.clear(),
    e.forEach((function(e) {

        return t.add(e)
    }
)),
t.done(),
t
}
,
f.prototype.setEdges = function(e) {

    var t = this;
    return this.clear(),
    e.forEach((function(e) {

        return t.add(e)
    }
)),
this.done(),
this
}
,
f.prototype.editPoint = function(e, t) {

    var n = this.edges
    ,
    r = n[e]
    ,
    i = (e - 1 + n.length) % n.length
    ,
    o = n[i];
    return n[e] = s.default.segment(r.start.translate(t), r.end),
    n[i] = s.default.segment(o.start, o.end.translate(t)),
    this.setEdges(n),
    this
}
,
f.prototype.toJSON = function() {

    var e = this.mulShape ? this.mulShape.toJSON() : void 0;
    return {

        type: l.PolyType.polygon,
        mulShape: e,
        spLine: this.spLine.toJSON(),
        editTool: this.editTool,
        polygon: this.polygon.toJSON(),
        virtual: this.virtual
    }
}
,
f.prototype.add = function(e) {

    this._edges[this._edges.length] = e
}
,
f.prototype.pop = function() {

    this._edges.pop()
}
,
f.prototype.replaceLast = function(e) {

    this._edges[this._edges.length - 1] = e
}
,
f.prototype.arcLast = function(e) {

    if (0   == =  this._edges.length)
    return null;
    var t = this._edges[this._edges.length - 1]
    ,
    n = t.start;
    t = t.end;
    return d.ArcUtils.CreateArcFrom3Points(n, t, e)
}
,
f.prototype.doneSmart = function() {

    var e = this._edges[0]
    ,
    t = this._edges[this._edges.length - 1];
    this.add(new s.default.Segment(t.end, e.start)),
    this.done()
}
,
f.prototype.done = function() {

    var e,
    t,
    n,
    r,
    i = [];
    try {

        for (var a = o(this.polygon.faces), s = a.next(); !s.done; s = a.next()) {

            var l = s.value;
            i.push(l)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    s  &&  !s.done  &&  (t = a.return)  &&  t.call(a)
} finally {

if (e)
throw e.error
}
}
try {

    for (var h = o(i), c = h.next(); !c.done; c = h.next())
    l = c.value,
    this.polygon.deleteFace(l)
} catch (e) {

n = {

    error: e
}
} finally {

try {

    c  &&  !c.done  &&  (r = h.return)  &&  r.call(h)
} finally {

if (n)
throw n.error
}
}
this.polygon.addFace(this._edges),
this._edges = []
}
,
f.prototype.equalTo = function(e) {

    var t = this.edges
    ,
    n = e.edges;
    if (t.length  ! ==   n.length)
    return !1;
    for (var r = 0; r < t.length; r++) {

        var i = t[r]
        ,
        o = n[r];
        if (typeof i  !=  typeof o)
        return !1;
        if (i instanceof s.default.Segment) {

            if (!i.equalTo(o))
            return !1
        } else {

        if (i = i,
        o = o,
        !i.center.equalTo(o.center))
        return !1;
        if (!s.default.Utils.EQ_0(i.r.valueOf() - o.r.valueOf()))
        return !1;
        if (!i.start.equalTo(o.start))
        return !1;
        if (!o.end.equalTo(o.end))
        return !1
    }
}
return !0
}
,
Object.defineProperty(f.prototype, "stIdx", {

    get: function() {

        var e = this;
        if (!this.mulShape)
        return -1;
        var t = this.edges;
        if (t.length < 4)
        return -1;
        var n = this.mulShape.middle()
        , r = t.findIndex((function(e) {

            return e.contains(n)
        }
));
if (-1  ! ==   r)
return (r - 1 + t.length) % t.length;
var i;
r = t.findIndex((function(t) {

    return t.contains(e.mulShape.start)
}
));
return -1   == =  r  &&  (i = s.default.segment(this.mulShape.middle(), this.mulShape.start),
r = t.findIndex((function(e) {

    return 0 < e.intersect(i).length
}
))),
r
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "etIdx", {

    get: function() {

        var e = this;
        if (!this.mulShape)
        return -1;
        var t = this.edges;
        if (t.length < 4)
        return -1;
        var n = this.mulShape.middle()
        , r = t.findIndex((function(e) {

            return e.contains(n)
        }
));
if (-1  ! ==   r)
return (r + 1) % t.length;
var i;
r = t.findIndex((function(t) {

    return t.contains(e.mulShape.end)
}
));
return -1   == =  r  &&  (i = s.default.segment(this.mulShape.middle(), this.mulShape.end),
r = t.findIndex((function(e) {

    return 0 < e.intersect(i).length
}
))),
r
},
enumerable: !1,
configurable: !0
}),
f.prototype.addCircle = function(e, t) {

    this.clear(),
    this.polygon.addFace(s.default.circle(e, t = t < 0 ? .1 : t))
}
,
f.prototype.addRing = function(e, t, n) {

    this.clear(),
    n = n < 0 ? .2 : n,
    this.polygon.addFace(s.default.circle(e, t = t < 0 ? .1 : t)),
    this.polygon.addFace(s.default.circle(e, n))
}
,
f.prototype.circlePolygon = function() {

    if (1   == =  this.polygon.faces.size) {

        var e = i(this.polygon.faces);
        e = 1   == =  e[0].size ? e[0].first.shape : void 0;
        if (e instanceof s.default.Arc  &&  s.default.Utils.EQ_0(e.sweep - 2 * Math.PI))
        return s.default.circle(e.center, e.r.valueOf())
    }
}
,
f.prototype.ringPolygon = function() {

    if (2   == =  this.polygon.faces.size) {

        var e = i(this.polygon.faces)
        ,
        t = 1   == =  e[0].size ? e[0].first.shape : void 0;
        if (t instanceof s.default.Arc  &&  s.default.Utils.EQ_0(t.sweep - 2 * Math.PI)  &&  (e = 1   == =  e[1].size ? e[1].first.shape : void 0,
        e instanceof s.default.Arc  &&  s.default.Utils.EQ_0(e.sweep - 2 * Math.PI)))
        return {

            pc: t.center.clone(),
            ir: t.r.valueOf(),
            or: e.r.valueOf()
        }
}
}
,
f.prototype.clear = function() {

    var e,
    t,
    n,
    r,
    i = [];
    try {

        for (var a = o(this.polygon.faces), s = a.next(); !s.done; s = a.next()) {

            var l = s.value;
            i.push(l)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    s  &&  !s.done  &&  (t = a.return)  &&  t.call(a)
} finally {

if (e)
throw e.error
}
}
try {

    for (var h = o(i), c = h.next(); !c.done; c = h.next())
    l = c.value,
    this.polygon.deleteFace(l),
    this._edges = []
} catch (e) {

n = {

    error: e
}
} finally {

try {

    c  &&  !c.done  &&  (r = h.return)  &&  r.call(h)
} finally {

if (n)
throw n.error
}
}
}
,
f.prototype.findIndex = function(e) {

    return this.edges.findIndex((function(t) {

        return t.start.equalTo(e.start)  &&  t.end.equalTo(e.end)
    }
))
}
,
f.prototype.replaceEdge = function(e, t) {

    var n,
    r,
    i = this.edges;
    i[e] = t;
    try {

        for (var a = o(i), s = a.next(); !s.done; s = a.next()) {

            var l = s.value;
            this._edges.push(l)
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (r = a.return)  &&  r.call(a)
} finally {

if (n)
throw n.error
}
}
this.done()
}
,
f.prototype.contains = function(e) {

    return e instanceof s.default.Point ? !!this.boundary.polygon.contains(e)  ||  this.edges.some((function(t) {

        return t.start.equalTo(e)  ||  t.end.equalTo(e)
    }
)) : this.polygon.contains(e)
}
,
f.prototype.isIntersect = function(e) {

    return 0 < this.polygon.intersect(e).length
}
,
f.prototype.split = function(e, t, n) {

    return void 0   == =  n  &&  (n = 0),
    e instanceof s.default.Line ? new d.SplitterLine(this, e).split(t) : e instanceof s.default.Segment ? new d.SplitterSegment(this, e).split(t) : e instanceof s.default.Arc ? new d.SplitterArc(this, e).split(t) : e instanceof d.CutLine ? e.split(this, t, n) : [this]
}
,
f.prototype.partition = function(e, t) {

    return new d.Partition(this, t = void 0   == =  t  ||  t).run(e)
}
,
f.prototype.partitionTwo = function(e) {

    return new d.Partition(this).runTwo(e)
}
,
f.prototype.partitionSlideBySpliter = function(e, t, n) {

    return void 0   == =  n  &&  (n = !0),
    new d.PartitionOverlap(this).partitionSlideBySlideComp(e, t, n)
}
,
f.prototype.transform = function(e) {

    return this.polygon = this.polygon.transform(e),
    this
}
,
f.prototype.translate = function(e) {

    return this.polygon = this.polygon.translate(e),
    this.mulShape  &&  (this.mulShape = this.mulShape.translate(e)),
    this.spLine.line  &&  this.spLine.translate(e),
    this
}
,
f.prototype.rotate = function(e, t) {

    return this.polygon = this.polygon.rotate(e, t),
    this.mulShape  &&  (this.mulShape = this.mulShape.rotate(e, t)),
    this.spLine.line  &&  this.spLine.rotate(e, t),
    this
}
,
f.prototype.resize = function(e, t) {

    var n = this.polygon.box
    ,
    r = n.center.clone()
    ,
    i = s.default.vector(r, s.default.point());
    r = n.xmax - n.xmin,
    n = n.ymax - n.ymin,
    n = (new s.default.Matrix).scale(e ? e / r : 1, t ? t / n : 1);
    return this.translate(i).transform(n).translate(i.invert()),
    this
}
,
f.prototype.scale = function(e) {

    if (e  <=  0)
    return this;
    var t = this.polygon.box.xmax - this.polygon.box.xmin
    ,
    n = this.polygon.box.ymax - this.polygon.box.ymin;
    return this.resize(t * e, n * e)
}
,
f.prototype.frametify = function(e, t) {

    return new d.Frametify(this).run(e, t)
}
,
f.prototype.parallelPoly = function(e, t) {

    var n = [];
    return e instanceof Array ? e.forEach((function(e) {

        return n.push(e)
    }
)) : this.edges.forEach((function(t) {

    return n.push(e)
}
)),
d.Frametify.findPoly(this, n, t)
}
,
f.prototype.checkMullion = function(e) {

    var t,
    n;
    e instanceof s.default.Line ? 2   == =  (n = this.intersect(e)).length ? (t = s.default.line(n[0], n[1]),
    this.mulShape = s.default.segment(n[0], n[1]),
    t.norm.equalTo(e.norm)  ||  (this.mulShape = this.mulShape.reverse())) : this.mulShape = void 0 : e instanceof s.default.Segment ? (this.edges,
    n = this.intersect(e),
    2   == =  (n = p.Utils.distinct(n)).length ? (t = s.default.line(n[0], n[1]),
    this.mulShape = s.default.segment(n[0], n[1]),
    t.norm.equalTo(s.default.line(e.start, e.end).norm)  ||  (this.mulShape = this.mulShape.reverse())) : this.mulShape = void 0) : e instanceof s.default.Arc ? 2   == =  (n = this.intersect(e)).length ? (n = s.default.Arc.arcSE(e.center, n[0], n[1], !0),
    this.contains(n.middle())  ||  (n.counterClockwise = !n.counterClockwise),
    n.counterClockwise  ! ==   e.counterClockwise  &&  (n = n.reverse()),
    this.mulShape = n) : this.mulShape = void 0 : e instanceof d.SimpleLine  &&  (this.contains(e.segments[0].end) ? this.mulShape = e.clone().updateEndPoint(this) : this.mulShape = void 0)
}
,
f.prototype.updateMulShape = function(e, t) {

    return void 0   == =  this.mulShape  ||  (this.mulShape instanceof s.default.Segment ? t.equalTo(this.mulShape.start) ? this.mulShape = s.default.segment(e, this.mulShape.end) : this.mulShape = s.default.segment(this.mulShape.start, e) : this.mulShape instanceof s.default.Arc ? (n = this.mulShape.r.valueOf(),
    r = this.mulShape.counterClockwise,
    t.equalTo(this.mulShape.start) ? (i = s.default.vector(this.mulShape.center, e).slope,
    this.mulShape = s.default.arc(this.mulShape.center, n, i, this.mulShape.endAngle, r)) : (i = s.default.vector(this.mulShape.center, e).slope,
    this.mulShape = s.default.arc(this.mulShape.center, n, this.mulShape.startAngle, i, r))) : this.mulShape.start.equalTo(t) ? this.mulShape.start = e : this.mulShape.end = e),
    this;
    var n,
    r,
    i
}
,
f.prototype.intersect = function(e) {

    if (e instanceof s.default.Line)
    return this.polygon.intersect(e).filter((function(e, t, n) {

        return n.findIndex((function(t) {

            return t.equalTo(e)
        }
))   == =  t
}
));
if (e instanceof s.default.Arc) {

    var t = s.default.arc(e.center, e.r.valueOf(), 0, 2 * Math.PI, e.counterClockwise)
    ,
    n = this.polygon.intersect(t);
    t = [];
    return 2 < n.length ? (n.sort((function(t, n) {

        return e.start.distanceTo(t)[0] - e.start.distanceTo(n)[0]
    }
)),
t.push(n[0]),
n.splice(0, 1),
n.sort((function(t, n) {

    return e.end.distanceTo(t)[0] - e.end.distanceTo(n)[0]
}
)),
t.push(n[0])) : t = n,
t
}
return e instanceof s.default.Segment ? (t = this.polygon.intersect(e),
(t = p.Utils.distinct(t)).sort((function(t, n) {

    return t.distanceTo(e.start)[0] - n.distanceTo(e.start)[0]
}
))) : []
}
,
f.prototype.dragEdge = function(e, t, n) {

    return void 0   == =  n  &&  (n = s.default.point()),
    n = this.edges,
    n[e] = n[e].translate(t),
    t = n.length,
    d.Frametify.edgeIntersection(n, (e + t - 1) % t),
    d.Frametify.edgeIntersection(n, e),
    new f(n)
}
,
f.prototype.dragArc = function(e, t) {

    var n = this.edges
    ,
    r = n[e]
    ,
    i = r.middle().translate(t);
    t = s.default.line(r.start, r.end).distanceTo(i)[0];
    return t > u.DrawParams.Ins.arcDummy  ||  r instanceof s.default.Segment  &&  1 < t ? n[e] = d.ArcUtils.CreateArcFrom3Points(r.start, r.end, i) : n[e] = s.default.segment(r.start, r.end),
    r = n.length,
    d.Frametify.edgeIntersection(n, (e + r - 1) % r),
    d.Frametify.edgeIntersection(n, e),
    new f(n)
}
,
f.prototype.dragVertex = function(e, t, n, r) {

    void 0   == =  r  &&  (r = s.default.point());
    var i = this.edges
    ,
    o = i.length
    ,
    a = i[e];
    r = a.start.translate(t);
    return a instanceof s.default.Segment ? (n  &&  (r = Math.abs(r.x - a.end.x) > Math.abs(r.y - a.end.y) ? s.default.point(r.x, a.end.y) : s.default.point(a.end.x, r.y)),
    i[e] = s.default.segment(r, a.end)) : a instanceof s.default.Arc  &&  (i[e] = d.ArcUtils.CreateArcFrom3Points(r, a.end, a.middle().translate(t))),
    e = (e + o - 1) % o,
    o = i[e],
    o instanceof s.default.Segment ? i[e] = s.default.segment(o.start, r) : o instanceof s.default.Arc  &&  (i[e] = d.ArcUtils.CreateArcFrom3Points(o.start, r, o.middle().translate(t))),
    d.Frametify.edgeIntersection(i, e),
    new f(i)
}
,
f.prototype.dragEdgeSmartly = function(e, t, n) {

    function r(e, t, n, r) {

        var i,
        o,
        a;
        t instanceof s.default.Segment ? e[n] = s.default.segment(t.start, r.start) : (a = s.default.segment(t.start, t.end).middle(),
        i = t.middle().distanceTo(a)[0],
        o = t.middle().leftTo(s.default.line(t.start, t.end)),
        a = s.default.line(t.start, r.start),
        o = o ? a.norm : a.norm.multiply(-1),
        a = s.default.segment(t.start, r.start).middle(),
        a = p.Utils.vecDirPt(o, i, a),
        e[n] = d.ArcUtils.CreateArcFrom3Points(t.start, r.start, a))
    }
function i(e, t, n, r) {

    var i,
    o,
    a;
    t instanceof s.default.Segment ? e[n] = s.default.segment(t.start, r.start) : (a = s.default.segment(t.start, t.end).middle(),
    i = t.middle().distanceTo(a)[0],
    o = t.middle().leftTo(s.default.line(t.start, t.end)),
    a = s.default.line(r.end, t.end),
    o = o ? a.norm : a.norm.multiply(-1),
    a = s.default.segment(r.end, t.end).middle(),
    a = p.Utils.vecDirPt(o, i, a),
    e[n] = d.ArcUtils.CreateArcFrom3Points(r.end, t.end, a))
}
void 0   == =  n  &&  (n = s.default.point());
var o = this.edges
,
a = o.length
,
l = p.Utils.getPrevIdx(e, a)
,
h = p.Utils.getNextIdx(e, a)
,
c = o[l].clone()
,
u = o[h].clone();
n = o[e].translate(t);
return o[e] = n.clone(),
a = d.ArcUtils.edgeCrossPt(o[l], o[e]),
t = d.ArcUtils.edgeCrossPt(o[e], o[h]),
a  &&  t ? (d.Frametify.edgeIntersection(o, l),
d.Frametify.edgeIntersection(o, e)) : !a  &&  t ? (r(o, c, l, n),
d.Frametify.edgeIntersection(o, e)) : (a  &&  !t ? d.Frametify.edgeIntersection(o, l) : r(o, c, l, n),
i(o, u, h, n)),
new f(o)
}
,
f.prototype.inBoundary = function(e) {

    return e instanceof s.default.Segment  ||  e instanceof s.default.Arc ? new s.default.Edge(e).setInclusion(this.polygon)   == =  s.default.BOUNDARY : (e = this.polygon.distanceTo(e)[0],
    s.default.Utils.EQ_0(e))
}
,
f.prototype.isSibling = function(e) {

    var t,
    n,
    r,
    i,
    a = this.segments,
    s = e.segments;
    try {

        for (var l = o(a), h = l.next(); !h.done; h = l.next()) {

            var c = h.value;
            try {

                for (var u = (r = void 0,
                o(s)), d = u.next(); !d.done; d = u.next()) {

                    var f = d.value;
                    if (p.Utils.segCoincide(c, f))
                    return !0
                }
        } catch (e) {

        r = {

            error: e
        }
} finally {

try {

    d  &&  !d.done  &&  (i = u.return)  &&  i.call(u)
} finally {

if (r)
throw r.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    h  &&  !h.done  &&  (n = l.return)  &&  n.call(l)
} finally {

if (t)
throw t.error
}
}
return !1
}
,
Object.defineProperty(f.prototype, "IsMullion", {

    get: function() {

        return void 0  ! ==   this.mulShape
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "orientation", {

    get: function() {

        var e, t;
        try {

            var n = o(this.polygon.faces)
            , r = n.next();
            if (!r.done)
            return r.value.orientation()
        } catch (t) {

        e = {

            error: t
        }
} finally {

try {

    r  &&  !r.done  &&  (t = n.return)  &&  t.call(n)
} finally {

if (e)
throw e.error
}
}
return -1
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "edges", {

    get: function() {

        var e, t, n, r, i = [];
        try {

            for (var a = o(this.polygon.faces), s = a.next(); !s.done; s = a.next()) {

                var l = s.value;
                try {

                    for (var h = (n = void 0,
                    o(l)), c = h.next(); !c.done; c = h.next()) {

                        var u = c.value;
                        i.push(u.shape.clone())
                    }
            } catch (e) {

            n = {

                error: e
            }
    } finally {

    try {

        c  &&  !c.done  &&  (r = h.return)  &&  r.call(h)
    } finally {

    if (n)
    throw n.error
}
}
}
} catch (t) {

e = {

    error: t
}
} finally {

try {

    s  &&  !s.done  &&  (t = a.return)  &&  t.call(a)
} finally {

if (e)
throw e.error
}
}
return 0   == =  i.length ? this._edges : i
},
enumerable: !1,
configurable: !0
}),
f.prototype.edge = function(e) {

    var t = i(this.polygon.faces);
    if (0  ! ==   t.length  &&  0  ! ==   t[0].edges.length)
    return t = t[0].edges,
    e < t.length ? t[e].shape.clone() : void 0
}
,
f.prototype.idxFromInner = function(e) {

    return e
}
,
Object.defineProperty(f.prototype, "segments", {

    get: function() {

        return this.edges.filter((function(e) {

            return e instanceof s.default.Segment
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "box", {

    get: function() {

        return this.polygon.box
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "area", {

    get: function() {

        return this.polygon.area()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "perimeter", {

    get: function() {

        var e = this.edges
        , t = 0;
        return e.forEach((function(e) {

            t  +=  e.length
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "boxArea", {

    get: function() {

        var e = this.polygon.box;
        return (e.xmax - e.xmin) * (e.ymax - e.ymin)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "boxWidth", {

    get: function() {

        var e = this.polygon.box;
        return e.xmax - e.xmin
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "boxHeight", {

    get: function() {

        var e = this.polygon.box;
        return e.ymax - e.ymin
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "rectArea", {

    get: function() {

        return new f(this.edges.map((function(e) {

            return s.default.segment(e.start, e.end)
        }
))).boxArea
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "arcBoxArea", {

    get: function() {

        var e = this.edges
        , t = 0;
        return e.forEach((function(e) {

            var n;
            e instanceof s.default.Arc  &&  (n = s.default.segment(e.start, e.end).length,
            e = e.chordHeight(),
            t  +=  n * e)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
f.prototype.genPolygon = function(e) {

    var t,
    n,
    r,
    i = this.box,
    o = new f;
    return 1   == =  e ? (o.add(s.default.segment(i.low, s.default.point(i.xmax, i.ymin))),
    o.add(s.default.segment(s.default.point(i.xmax, i.ymin), i.high)),
    o.add(s.default.segment(i.high, s.default.point(i.xmin, i.ymax))),
    o.doneSmart()) : 2   == =  e ? (t = i.xmax - i.xmin,
    n = i.ymax - i.ymin,
    o.addCircle(i.center, Math.max(t, n) / 2)) : (0   == =  e ? (o.add(s.default.segment(i.low, i.high)),
    o.add(s.default.segment(i.high, s.default.point(i.xmin, i.ymax)))) : (t = i.xmax - i.xmin,
    n = i.ymax - i.ymin,
    r = s.default.point(i.xmin + t / 3, i.ymin),
    e = s.default.point(i.xmin + 2 * t / 3, i.ymin),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmax, i.ymin + n / 3),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmax, i.ymin + 2 * n / 3),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmin + 2 * t / 3, i.ymax),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmin + t / 3, i.ymax),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmin, i.ymin + 2 * n / 3),
    o.add(s.default.segment(r, e)),
    r = e,
    e = s.default.point(i.xmin, i.ymin + n / 3),
    o.add(s.default.segment(r, e))),
    o.doneSmart()),
    o
}
,
Object.defineProperty(f.prototype, "vertices", {

    get: function() {

        return this.polygon.vertices
    },
enumerable: !1,
configurable: !0
}),
f.prototype.editDim = function(e, t, n) {

    return this.dragEdge(e, n)
}
,
f.prototype.makeHitRegion = function(e, t, n) {

    void 0   == =  n  &&  (n = 40),
    this.circlePolygon() ? this.makeCircleHitRegion(e, t, n) : 1  ! ==   this.edges.length ? ([s.default.point(this.box.xmin - n, this.box.ymin - n), s.default.point(this.box.xmax + n, this.box.ymin - n), s.default.point(this.box.xmax + n, this.box.ymax + n), s.default.point(this.box.xmin - n, this.box.ymax + n)].forEach((function(e, n) {

        return 0   == =  n ? (t.beginPath(),
        void t.moveTo(e.x, e.y)) : void t.lineTo(e.x, e.y)
    }
)),
t.closePath(),
t.fillStrokeShape(e)) : this.makeLineHitRegion(e, t, n)
}
,
f.prototype.makeLineHitRegion = function(e, t, n) {

    void 0   == =  n  &&  (n = 40);
    var r = this.edge(0)
    ,
    i = s.default.line(r.start, r.end).norm
    ,
    o = r.translate(i.multiply(n));
    n = r.translate(i.invert().multiply(n));
    t.beginPath(),
    t.moveTo(o.start.x, o.start.y),
    t.lineTo(o.end.x, o.end.y),
    t.lineTo(n.end.x, n.end.y),
    t.lineTo(n.start.x, n.start.y),
    t.closePath(),
    t.fillStrokeShape(e)
}
,
f.prototype.makeCircleHitRegion = function(e, t, n) {

    void 0   == =  n  &&  (n = 40);
    var r = this.circlePolygon()
    ,
    i = r.center;
    r = r.r;
    t.beginPath(),
    t.arc(i.x, i.y, r + n, 0, 2 * Math.PI, !0),
    t.closePath(),
    t.fillStrokeShape(e)
}
,
f.prototype.initDimInfo = function() {

    var e = this.edges
    ,
    t = e.map((function(e, t) {

        return {

            idx: t,
            dimShow: !1
        }
}
))
,
n = [];
return e.forEach((function(e, r) {

    e instanceof s.default.Arc  ||  n.some((function(t) {

        return o = e,
        i = (n = t).tangentInStart(),
        r = o.tangentInStart().equalTo(i)  ||  o.tangentInEnd().equalTo(n.tangentInStart()),
        t = p.Utils.isZero(o.middle().x - n.middle().x)  ||  p.Utils.isZero(o.middle().y - n.middle().y),
        i = p.Utils.isZero(o.length - n.length),
        o = n.middle().distanceTo(s.default.line(o.start, o.end))[0],
        r  &&  t  &&  i  &&  s.default.Utils.GT(o, 0);
        var n, r, i, o
    }
))  ||  (t[r].dimShow = !0,
n.push(e))
}
)),
t
}
,
f.prototype.isRectangle = function() {

    var e,
    t,
    n = this.edges;
    if (4  ! ==   n.length)
    return !1;
    try {

        for (var r = o(n), i = r.next(); !i.done; i = r.next()) {

            var a = i.value;
            if (!(a instanceof s.default.Segment))
            return !1;
            if (!p.Utils.isHorizOrVer(a))
            return !1
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    i  &&  !i.done  &&  (t = r.return)  &&  t.call(r)
} finally {

if (e)
throw e.error
}
}
return !0
}
,
f.prototype.raiseFrameEvent = function(e) {

    e.view.eventBus.emit({

        type: c.EventType.frame_settings,
        payload: new c.FrameSettings(e, e.view)
    })
}
,
f.prototype.toSvgRaw = function() {

    var e = this.box;
    return this.clone().translate(s.default.vector(-e.center.x, -e.center.y)).translate(s.default.vector((e.xmax - e.xmin) / 2 + 100, (e.ymax - e.ymin) / 2 + 100)).polygon.svg()
}
,
f.prototype.toSvgWithDim = function(e, t, n) {

    void 0   == =  e  &&  (e = 300),
    void 0   == =  t  &&  (t = ""),
    void 0   == =  n  &&  (n = !1);
    var r = ""
    ,
    i = this.edges
    ,
    o = Math.max(this.box.xmax - this.box.xmin, this.box.ymax - this.box.ymin)
    ,
    a = e - 94 - (n ? 16 : 0)
    ,
    l = this.clone().translate(s.default.vector(-this.box.center.x, -this.box.center.y)).scale(a / o).translate(s.default.vector(e / 2, e / 2 - (n ? 8 : 0)))
    ,
    h = l.box.center
    ,
    c = h;
    if (t  &&  !n  &&  (a = s.default.line(h, s.default.vector(0, 1)),
    o = l.intersect(a),
    2   == =  o.length  &&  (a = s.default.segment(o[0], o[1]).length,
    o = t.match(/[\u0000-\u00ff]/g),
    o = o ? o.length : 0,
    9.5 * o + 16.7 * (t.length - o) > a)))
    return this.toSvgWithDim(e, t, !0);
    n  &&  (c = s.default.point(h.x, 284)),
    h = l.polygon.svg(),
    r  +=  h;
    h = l.edges;
    var p = 1
    ,
    d = l.orientation   == =  s.default.ORIENTATION.CCW;
    d  &&  (p = -1);
    var f = []
    ,
    g = "";
    return h.forEach((function(e) {

        var t;
        e instanceof s.default.Arc  &&  s.default.Utils.EQ_0(e.endAngle - e.startAngle - 2 * Math.PI) ? (t = l.box,
        f.push(s.default.segment(s.default.point(t.center.x, t.ymin - 15), s.default.point(t.xmax, t.ymin - 15)))) : (t = s.default.line(e.start, e.end),
        f.push(e.translate(t.norm.multiply(15 * p))))
    }
)),
f.forEach((function(e) {

    g  +=  e.svg({

        stroke: "red"
    }),
e = s.default.circle(e.start, 2).svg({

    stroke: "red",
    fill: "red"
}) + s.default.circle(e.end, 2).svg({

stroke: "red",
fill: "red"
}),
g  +=  e
}
)),
r  +=  g,
f.forEach((function(e, t) {

    var n = s.default.line(e.start, e.end)
    , o = n.slope
    , a = 180 * n.slope / Math.PI;
    (o  >=  3 * Math.PI / 4  &&  o  <=  5 * Math.PI / 4  ||  o > Math.PI / 4  &&  o < 3 * Math.PI / 4)  &&  (a  -=  180);
    var l = e.middle().translate(n.norm.multiply(16 * p));
    o = "" + u.UnitConvertion.Ins.lengthForOutput(i[t].length),
    e = i[t];
    e instanceof s.default.Arc  &&  (n = u.UnitConvertion.Ins.lengthForOutput(e.r.valueOf()),
    t = u.UnitConvertion.Ins.lengthForOutput(e.chordHeight()),
    o = s.default.Utils.EQ_0(Math.abs(e.endAngle - e.startAngle) - 2 * Math.PI) ? "r=" + n : o + " h=" + t + " r=" + n),
    r  +=  '\n <text font-size="16px" style="dominant-baseline:central;text-anchor:middle;" x="' + l.x + '" y="' + l.y + '" fill="blue" transform="rotate(' + a + " " + l.x + ", " + l.y + ')">' + o + "</text>\n "
}
)),
h.forEach((function(e, t) {

    var n = f.length
    , i = f[(t + 1 + n) % n];
    t = e.tangentInEnd(),
    n = i.tangentInStart(),
    i = d ? n.angleTo(t) : t.angleTo(n),
    i = Math.round(180 * i / Math.PI * 10) / 10,
    e = e.end,
    n = s.default.segment(e.translate(t.multiply(50)), e.translate(n.multiply(50))).middle();
    s.default.Utils.EQ_0(i - 90)  ||  s.default.Utils.EQ_0(i - 270)  ||  (r  +=  '\n <text font-size="14px" x="' + n.x + '" y="' + n.y + '" fill="blue" text-anchor="middle" style="dominant-baseline:central;">' + i + "°</text>\n ")
}
)),
t  &&  (r  +=  '\n <text font-size="16px" x="' + c.x + '" y="' + c.y + '" fill="blue" text-anchor="middle" style="dominant-baseline:central;
">' + t + "</text>\n "),
r
}
,
f.prototype.fixFrameCCBars = function(e) {
}
,
f.prototype.toMulCCBar = function(e) {

    delete e.belongsToCJ,
    delete e.cjCode,
    e.isReinforced = !1,
    e.reinforcedDockCount = 0,
    e.steelsCount = 0,
    e.truncateEdgeMul = !1,
    e.type = e.type   == =  h.ccTypeEnum.frame ? h.ccTypeEnum.mullion : e.type
}
,
Object.defineProperty(f.prototype, "asMulEdgeIndexes", {

    get: function() {

        return []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "bottomEdgeIndexes", {

    get: function() {

        var e = this
        , t = [];
        return this.edges.forEach((function(n, r) {

            n instanceof s.default.Segment  &&  s.default.Utils.EQ_0(e.box.ymax - n.middle().y)  &&  t.push(r)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
n = f,
t.WinPolygon = n
}
