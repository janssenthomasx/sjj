/**
 * Module: SemiArcPro2
 * Original ID: 194
 * Exports: SemiArcPro2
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
o = this  &&  this.__read  ||  function(e, t) {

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
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SemiArcPro2 = void 0;
var l,
h = s(n(0)),
c = n(1),
u = n(10),
p = n(30);
l = p.SemiArcPro,
i(d, l),
Object.defineProperty(d.prototype, "dimHiddenPos", {

    get: function() {

        return [0]
    },
enumerable: !1,
configurable: !0
}),
d.prototype.split = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 0),
    this.polygon = e,
    this.mulSize = t,
    this.frmSize = n,
    !this.validBoundary())
    return [];
    this.initVariables();
    var r = this.makeOuterSemiArc();
    this._semiArc = this.makeInnerSemiArc(r);
    e = this.makeTrackArea(this.mulSize);
    var i = e.track
    ,
    o = (t = this.arcOffset(r, this.mulSize / 2),
    n = this.arcOffset(r, -this.mulSize / 2),
    t = this.closeShape(t, n),
    n.middle());
    n = this.cutByBoundary(t, i, o);
    return n.mulShape = r,
    r = this.cutByPolygon(i, t),
    i = r.find((function(e) {

        return e.contains(o)
    }
)),
t = r.filter((function(e) {

    return e  ! ==   i
}
)),
r = this.placeMiddleCrossties(i, this.middleCrosstiesCount, this.mulSize),
this.returnFormat(a([n], e.inner, e.side, r, t))
}
,
d.prototype.dragInnerEdge = function(e, t) {

    return 4   == =  e ? this.trackAreaHeight  +=  t.y : 1   == =  e ? this.sideAreaWidth  +=  t.x : 2   == =  e ? this.sideAreaWidth  +=  t.length * (0 < t.y ? 1 : -1) : 3   == =  e  &&  (this.sideAreaWidth  -=  t.x / 2),
    this
}
,
d.prototype.toJSON = function() {

    return {

        name: this.type,
        l: this.location.toJSON(),
        mcc: this.middleCrosstiesCount,
        mcr: this.middleCrosstiesRatio,
        tah: this.trackAreaHeight,
        saw: this.sideAreaWidth
    }
}
,
d.deserialize = function(e) {

    var t = new d(h.default.point(e.l.x, e.l.y));
    return t.middleCrosstiesCount = e.mcc,
    t.middleCrosstiesRatio = e.mcr  ||  [],
    t.trackAreaHeight = e.tah,
    t.sideAreaWidth = e.saw,
    t
}
,
d.prototype.clone = function() {

    var e = new d(this.location, this.sameWithOuterArcCenter, this.arcCenter, this.arcRadius, this.arcAngle, this.middleCrosstiesCount, this.middleCrosstiesRatio, this.sideCrosstiesHidden, this.horizontallySideCrossties);
    return e._semiArc = this._semiArc,
    e.innerEdgeIdx = this.innerEdgeIdx,
    e.trackAreaHeight = this.trackAreaHeight,
    e.sideAreaWidth = this.sideAreaWidth,
    e
}
,
d.prototype.validBoundary = function() {

    var e = this.polygon.box
    ,
    t = e.ymax - e.ymin;
    return 1200 < e.xmax - e.xmin  &&  1300 < t
}
,
d.prototype.initVariables = function() {

    var e = this.polygon.box
    ,
    t = e.xmax - e.xmin;
    e = e.ymax - e.ymin;
    this.trackAreaHeight  ||  (this.trackAreaHeight = t / 2 + 300 < e ? t / 2 : e - 300),
    this.sideAreaWidth  ||  (this.sideAreaWidth = 600)
}
,
d.prototype.makeInnerSemiArc = function(e) {

    var t = this.sideAreaWidth - this.frmSize - this.mulSize / 2
    ,
    n = h.default.Arc.arcSE(e.center, e.start.translate(t, 0), e.end.translate(-t, 0), !0);
    e = h.default.segment(n.start.translate(0, 90), n.start),
    t = h.default.segment(n.end, n.end.translate(0, 90));
    return u.Frametify.findParallelEdges([e, n, t], Array(3).fill(this.mulSize / 2), !0, h.default.ORIENTATION.CCW, !1)[1]
}
,
d.prototype.makeOuterSemiArc = function() {

    var e = this.polygon.box
    ,
    t = e.ymin + this.trackAreaHeight - this.frmSize - this.mulSize / 2
    ,
    n = h.default.point(e.xmin, t);
    t = h.default.point(e.xmax, t);
    return u.ArcUtils.CreateArcFrom3Points(n, t, h.default.point(e.center.x, e.ymin))
}
,
d.prototype.arcOffset = function(e, t) {

    return h.default.arc(e.center, e.r.valueOf() + t, e.startAngle, e.endAngle)
}
,
d.prototype.closeShape = function(e, t) {

    return t = t.reverse(),
    new c.WinPolygon([e, h.default.segment(e.end, t.start), t, h.default.segment(t.end, e.start)])
}
,
d.prototype.cut = function(e, t, n) {

    var r = new h.default.Multiline([t]);
    t = e.intersect(t),
    r = r.split(t);
    return e.cut(r).find((function(e) {

        return e.contains(n)
    }
))  ||  e
}
,
d.prototype.boundary = function(e) {

    return e = e.box,
    {

        bottom: h.default.line(h.default.point(0, e.ymax), h.default.vector(0, 1)),
        top: h.default.line(h.default.point(0, e.ymin), h.default.vector(0, 1)),
        left: h.default.line(h.default.point(e.xmin, 0), h.default.vector(1, 0)),
        right: h.default.line(h.default.point(e.xmax, 0), h.default.vector(1, 0))
    }
}
,
d.prototype.cutByBoundary = function(e, t, n) {

    return e = e.polygon.clone(),
    t = this.boundary(t),
    e = this.cut(e, t.bottom, n),
    e = this.cut(e, t.top, n),
    e = this.cut(e, t.left, n),
    e = this.cut(e, t.right, n),
    this.fPolygonToWinPolygon(e)
}
,
d.prototype.cutByPolygon = function(e, t) {

    var n = this
    ,
    r = e.polygon.clone()
    ,
    i = t.polygon.clone();
    return e.orientation  ! ==   t.orientation  &&  (i = i.reverse()),
    i = h.default.BooleanOperations.subtract(r, i),
    Array.from(i.faces).map((function(e) {

        var t = new h.default.Polygon;
        return t.addFace(e),
        t
    }
)).map((function(e) {

    return n.fPolygonToWinPolygon(e)
}
))
}
,
d.prototype.fPolygonToWinPolygon = function(e) {

    return new c.WinPolygon(Array.from(e.faces)[0].shapes)
}
,
i = d;
function d() {

    var e = null  ! ==   l  &&  l.apply(this, arguments)  ||  this;
    return e.type = p.CutLineType.semiArcPro2,
    e.horizontallySideCrossties = !0,
    e.trackAreaHeight = 0,
    e.sideAreaWidth = 0,
    e.mulSize = 0,
    e.frmSize = 0,
    e
}
t.SemiArcPro2 = i
}
