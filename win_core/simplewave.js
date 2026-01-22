/**
 * Module: SimpleWave
 * Original ID: 189
 * Exports: SimpleWave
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SimpleWave = void 0;
var o,
a = n(2),
s = n(30),
l = n(10);
o = s.SimpleLine,
i(h, o),
h.prototype.split = function(e, t) {

    return new s.SimpleWaveCut(e, this).split(t)
}
,
h.prototype._clone = function(e) {

    return new h(e)
}
,
h.prototype.clone = function() {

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
h.prototype.toJSON = function() {

    if (0  ! ==   this.segs.length) {

        var e = o.prototype.toJSON.call(this);
        return e.name = s.CutLineType.simpleWave,
        e
    }
}
,
h.deserialize = function(e) {

    var t = [];
    e.segs.forEach((function(e) {

        "segment"   == =  e.name ? t.push(a.Utils.parseSegment(e)) : t.push(a.Utils.parseArc(e))
    }
));
var n = new h(t);
return n.innerEdgeIdx = e.innerEdgeIdx,
n
}
,
h.prototype.intersect = function(e) {

    if (0   == =  this.segs.length)
    return [];
    var t,
    n = this.segs[0],
    r = this.segs[this.segs.length - 1];
    return !e.contains(n.start)  &&  !e.contains(n.end)  ||  0   == =  (t = e.intersect(n)).length ? [] : (a.Utils.sortPoints(n.center, n.end, t, !0),
    n = t[0],
    !e.contains(r.start)  &&  !e.contains(r.end)  ||  0   == =  (t = e.intersect(r)).length ? [] : (a.Utils.sortPoints(r.center, r.start, t, !0),
    [n, t[0]]))
}
,
h.prototype.createShape = function(e, t, n) {

    return n = l.ArcUtils.CreateArcFrom3Points(t, n, e.middle()),
    n.counterClockwise = e.counterClockwise,
    new l.ShapeElement(n)
}
,
h.prototype.createLink = function(e, t, n) {

    var r = this.segs
    ,
    i = [];
    if (n)
    for (var o = 0; o < r.length; o++) {

        var a = r[o];
        0   == =  o ? i.push(this.createShape(a, e, a.end)) : o   == =  r.length - 1 ? i.push(this.createShape(a, a.start, t)) : i.push(new l.ShapeElement(a.clone()))
    }
else
for (o = r.length - 1; 0  <=  o; o--) {

    var s;
    a = r[o];
    0   == =  o ? ((s = this.createShape(a, e, a.end)).value = s.value.reverse(),
    i.push(s)) : o   == =  r.length - 1 ? ((s = this.createShape(a, a.start, t)).value = s.value.reverse(),
    i.push(s)) : i.push(new l.ShapeElement(a.reverse()))
}
return i
}
,
Object.defineProperty(h.prototype, "constrolStart", {

    get: function() {

        return this.segs[0].end.equalTo(this.segs[1].start) ? 0   == =  this.innerEdgeIdx : 0  ! ==   this.innerEdgeIdx
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "constrolEnd", {

    get: function() {

        return this.segs[0].end.equalTo(this.segs[1].start) ? this.innerEdgeIdx   == =  this.segs.length - 1 : this.innerEdgeIdx  ! ==   this.segs.length - 1
    },
enumerable: !1,
configurable: !0
}),
i = h;
function h(e, t) {

    return void 0   == =  t  &&  (t = s.CutLineType.simpleWave),
    t = o.call(this, e, t)  ||  this,
    t.segs = e,
    t
}
t.SimpleWave = i
}
