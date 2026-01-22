/**
 * Module: SimpleInnerArc
 * Original ID: 177
 * Exports: SimpleInnerArc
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
t.SimpleInnerArc = void 0;
var a,
s = o(n(0)),
l = n(86),
h = n(2),
c = n(30);
a = c.SimpleLine,
i(u, a),
u.create = function(e) {

    var t = s.default.point(0, 0)
    ,
    n = []
    ,
    r = s.default.point(t.x + e / 2, t.y);
    n.push(s.default.segment(r, r = s.default.point(r.x, r.y - 90)));
    var i = l.ArcUtils.CreateArcFrom3Points(r, r = s.default.point(t.x - e / 2, r.y), s.default.point(t.x, r.y - e / 4));
    return n.push(i),
    n.push(s.default.segment(r, s.default.point(t.x - e / 2, t.y))),
    n
}
,
u.prototype._clone = function(e) {

    return new u(0, e)
}
,
u.prototype.toJSON = function() {

    var e = a.prototype.toJSON.call(this);
    return e.name = c.CutLineType.simpleInnerArc,
    e
}
,
u.deserialize = function(e) {

    var t = new u(0, c.SimpleLine.deserialize(e).segments);
    return t.innerEdgeIdx = e.innerEdgeIdx,
    t
}
,
u.prototype.dragVertex = function(e, t, n) {

    if (1   == =  e) {

        var r = this.segments[1].middle();
        e = s.default.vector(r, n),
        n = s.default.vector(r, n.translate(t)),
        t = 1;
        if (!n.projectionOn(e).normalize().equalTo(e.normalize()))
        throw new Error("drag reverse not support");
        return t = Math.sqrt(n.x * n.x + n.y * n.y) / Math.sqrt(e.x * e.x + e.y * e.y),
        new u(0, this.scale(t))
    }
}
,
u.prototype.scale = function(e) {

    var t = this.segments[1].middle()
    ,
    n = this.segments;
    return n.forEach((function(r, i) {

        n[i] = r.translate(-t.x, -t.y).transform(s.default.matrix(e, 0, 0, e, 0, 0)).translate(t.x, t.y)
    }
)),
n
}
,
u.prototype.dragArc = function(e, t, n) {

    return new u(0, a.prototype.dragArc.call(this, e, t, n).segments)
}
,
Object.defineProperty(u.prototype, "width", {

    get: function() {

        return this.segments[0].distanceTo(this.segments[2])[0]
    },
set: function(e) {

    var t = s.default.vector(this.segs[0].start, this.segs[2].end)
    , n = h.Utils.vecDirPt(t, e, this.segs[0].end)
    , r = h.Utils.vecDirPt(t, e, this.segs[0].start);
    t = s.default.vector(s.default.segment(this.segs[0].end, this.segs[2].start).middle(), this.segs[1].middle()),
    e = this.height;
    this.segs[2] = s.default.segment(n, r),
    this.segs[1] = l.ArcUtils.CreateArcFrom3Points(this.segs[0].end, n, h.Utils.vecDirPt(t, e, s.default.segment(this.segs[0].end, this.segs[2].start).middle()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "height", {

    get: function() {

        var e = this.segments[1]
        , t = e.start
        , n = e.end;
        n = s.default.segment(t, n);
        return e.middle().distanceTo(n)[0]
    },
set: function(e) {

    var t = this.segments[1]
    , n = t.start
    , r = t.end
    , i = s.default.segment(n, r).middle();
    t = s.default.segment(i, t.middle()),
    i = h.Utils.lineDirPt(t, e, i),
    i = l.ArcUtils.CreateArcFrom3Points(n, r, i);
    this.segs[1] = i
},
enumerable: !1,
configurable: !0
}),
i = u;
function u(e, t) {

    return a.call(this, t  ||  u.create(e), c.CutLineType.simpleInnerArc)  ||  this
}
t.SimpleInnerArc = i
}
