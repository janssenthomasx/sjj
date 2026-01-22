/**
 * Module: SimpleLine
 * Original ID: 176
 * Exports: SimpleLine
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
t.SimpleLine = void 0;
var a,
s = o(n(0)),
l = n(86),
h = n(8),
c = n(10),
u = n(2),
p = n(30);
a = p.CutLine,
i(d, a),
Object.defineProperty(d.prototype, "segments", {

    get: function() {

        return this.segs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "start", {

    get: function() {

        return this.segs[0].start
    },
set: function(e) {

    var t = this.segs[0];
    t instanceof s.default.Segment ? this.segs[0] = s.default.segment(e, t.end) : (e = s.default.vector(t.center, e).slope,
    this.segs[0] = s.default.arc(t.center, t.r.valueOf(), e, t.endAngle, t.counterClockwise))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "end", {

    get: function() {

        return this.segs[this.segs.length - 1].end
    },
set: function(e) {

    var t = this.segs[this.segs.length - 1];
    t instanceof s.default.Segment ? this.segs[this.segs.length - 1] = s.default.segment(t.start, e) : (e = s.default.vector(t.center, e).slope,
    this.segs[this.segs.length - 1] = s.default.arc(t.center, t.r.valueOf(), t.startAngle, e, t.counterClockwise))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "pt", {

    get: function() {

        return s.default.segment(this.start, this.end).middle()
    },
enumerable: !1,
configurable: !0
}),
d.prototype.middle = function() {

    if (this.segs.length % 2  !=  1)
    return e = this.segs.length / 2,
    e = --e < 0 ? 0 : e,
    this.segs[e].end;
    var e = Math.ceil(this.segs.length / 2);
    e = --e < 0 ? 0 : e;
    return this.segs[e].middle()
}
,
Object.defineProperty(d.prototype, "mpt", {

    get: function() {

        return this.middle()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "constrolStart", {

    get: function() {

        return 0  ! ==   this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "constrolEnd", {

    get: function() {

        return this.innerEdgeIdx  ! ==   this.segs.length - 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "showArc", {

    get: function() {

        return 0 < this.innerEdgeIdx  &&  this.innerEdgeIdx < this.segs.length - 1
    },
enumerable: !1,
configurable: !0
}),
d.prototype.split = function(e, t) {

    return new p.SimpleLineCut(e, this).split(t)
}
,
d.prototype._clone = function(e) {

    return new d(e)
}
,
d.prototype.clone = function() {

    var e = [];
    this.segs.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = this._clone(e);
return t.innerEdgeIdx = this.innerEdgeIdx,
t
}
,
d.prototype.toJSON = function() {

    if (0  ! ==   this.segs.length) {

        var e = [];
        return this.segs.forEach((function(t) {

            return e.push(t.toJSON())
        }
)),
{

    name: p.CutLineType.simpleLine,
    innerEdgeIdx: this.innerEdgeIdx,
    segs: e
}
}
}
,
d.deserialize = function(e) {

    var t = [];
    e.segs.forEach((function(e) {

        "segment"   == =  e.name ? t.push(u.Utils.parseSegment(e)) : t.push(u.Utils.parseArc(e))
    }
));
var n = new d(t);
return n.innerEdgeIdx = e.innerEdgeIdx,
n
}
,
d.prototype.translate = function(e) {

    for (var t = 0; t < this.segs.length; t++) {

        var n = this.segs[t];
        this.segs[t] = n.translate(e)
    }
return this
}
,
d.prototype.rotate = function(e, t) {

    for (var n = 0; n < this.segs.length; n++) {

        var r = this.segs[n];
        s.default.Segment,
        this.segs[n] = r.rotate(e, t)
    }
return this
}
,
d.prototype.findLinePos = function(e) {

    var t = this.segs[0];
    t = s.default.line(t.start, t.end);
    return e.leftTo(t) ? u.LineSide.Left : u.LineSide.Right
}
,
d.prototype.updateEndPoint = function(e) {

    return e = this.intersect(e),
    0   == =  e.length  ||  (this.start = e[0],
    this.end = e[1]),
    this
}
,
d.prototype.intersect = function(e) {

    if (0   == =  this.segs.length)
    return [];
    var t,
    n = this.segs[0].reverse(),
    r = n instanceof s.default.Segment ? s.default.line(n.start, n.end) : n,
    i = this.segs[this.segs.length - 1];
    n = i instanceof s.default.Segment ? s.default.line(i.start, i.end) : i,
    i = e.intersect(r);
    if (r instanceof s.default.Line  &&  (t = r,
    i = i.filter((function(e) {

        return s.default.line(t.pt, e).norm.equalTo(t.norm)
    }
))),
0   == =  i.length)
return [];
var o = r instanceof s.default.Line ? r.pt : r.start;
i.sort((function(e, t) {

    return o.distanceTo(e)[0] - o.distanceTo(t)[0]
}
));
var a;
r = i[0];
return i = e.intersect(n),
n instanceof s.default.Line  &&  (a = n,
i = i.filter((function(e) {

    return s.default.line(a.pt, e).norm.equalTo(a.norm)
}
))),
0   == =  i.length ? [] : (o = n instanceof s.default.Line ? n.pt : n.start,
i.sort((function(e, t) {

    return o.distanceTo(e)[0] - o.distanceTo(t)[0]
}
)),
[r, i[0]])
}
,
d.prototype.createLink = function(e, t, n) {

    var r = this.segs
    ,
    i = [];
    if (n)
    for (var o = 0; o < r.length; o++) {

        var a = r[o];
        0   == =  o ? i.push(new c.ShapeElement(s.default.segment(e, a.end))) : o   == =  r.length - 1 ? i.push(new c.ShapeElement(s.default.segment(a.start, t))) : i.push(new c.ShapeElement(a.clone()))
    }
else
for (o = r.length - 1; 0  <=  o; o--)
a = r[o],
0   == =  o ? i.push(new c.ShapeElement(s.default.segment(a.end, e))) : o   == =  r.length - 1 ? i.push(new c.ShapeElement(s.default.segment(t, a.start))) : i.push(new c.ShapeElement(a.reverse()));
return i
}
,
d.prototype.dragArc = function(e, t, n) {

    var r = [];
    return this.segments.forEach((function(e) {

        return r.push(e.clone())
    }
)),
n = n.translate(t),
t = n.distanceTo(s.default.line(this.segments[e].start, this.segments[e + 1].start))[0],
r[e] = s.default.segment(this.segments[e].start, this.segments[e + 1].start),
(t > h.DrawParams.Ins.arcDummy  ||  this.segments[e]instanceof s.default.Segment  &&  1 < t)  &&  (n = l.ArcUtils.CreateArcFrom3Points(this.segments[e].start, this.segments[e + 1].start, n),
r[e] = n),
new d(r)
}
,
i = d;
function d(e, t) {

    return void 0   == =  t  &&  (t = p.CutLineType.simpleLine),
    t = a.call(this, t)  ||  this,
    t.segs = e,
    t
}
t.SimpleLine = i
}
