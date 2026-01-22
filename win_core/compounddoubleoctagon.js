/**
 * Module: CompoundDoubleOctagon
 * Original ID: 187
 * Exports: CompoundDoubleOctagon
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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.CompoundDoubleOctagon = void 0;
var s,
l = a(n(0)),
h = n(2),
c = n(30),
u = n(17);
s = c.CompoundLine,
i(p, s),
p.createCompound = function(e) {

    var t = new u.RegularPoly(l.default.point(0, 0), e, 8).edges
    ,
    n = t[0].length
    ,
    r = l.default.vector(0, -1.5 * e)
    ,
    i = (e = l.default.vector(0, 1.5 * e),
    r = new u.WinPolygon(u.PolygonCreator.Ins.joinPointsWithSegment([t[0].start.translate(r.add(l.default.vector(0, -n / 2.5))), t[1].start.translate(r.add(l.default.vector(0, -n / 2.5))), t[1].start.translate(r), t[2].start.translate(r), t[3].start.translate(r), t[4].start.translate(r), t[1].start.translate(e), t[2].start.translate(e), t[3].start.translate(e), t[4].start.translate(e), t[4].start.translate(e.add(l.default.vector(0, n / 2.5))), t[5].start.translate(e.add(l.default.vector(0, n / 2.5))), t[5].start.translate(e), t[6].start.translate(e), t[7].start.translate(e), t[0].start.translate(e), t[5].start.translate(r), t[6].start.translate(r), t[7].start.translate(r), t[0].start.translate(r)])),
    []);
    return r.edges.forEach((function(e) {

        i.push(e.transform(l.default.matrix(1.2, 0, 0, 1, 0, 0)))
    }
)),
new p([l.default.line(i[0].middle().clone(), l.default.vector(1, 0)), l.default.line(i[3].middle().clone(), l.default.vector(0, 1)), l.default.line(i[5].middle().clone(), l.default.vector(0, 1)), l.default.line(i[7].middle().clone(), l.default.vector(0, 1)), l.default.line(i[10].middle().clone(), l.default.vector(-1, 0)), l.default.line(i[13].middle().clone(), l.default.vector(0, -1)), l.default.line(i[15].middle().clone(), l.default.vector(0, -1)), l.default.line(i[17].middle().clone(), l.default.vector(0, -1))], new u.WinPolygon(i))
}
,
p.prototype.clone = function() {

    var e = [];
    this.slines.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = new p(e, this.innerPoly.clone());
return t.innerEdgeIdx = this.innerEdgeIdx,
t
}
,
p.prototype.dragInnerEdge = function(e, t, n, r) {

    var i,
    a,
    s = 5   == =  e  ||  15   == =  e ? (a = (i = o(this.scale(t, n, !0), 2))[0],
    i[1]) : 0   == =  e  ||  10   == =  e ? (a = (i = o(this.scale(t, n, !1), 2))[0],
    i[1]) : (a = (s = o(this.dragInnerEdgeHelper(e, t, n), 2))[0],
    s[1]);
    return this.isCompoundLineOut(s, r) ? this : new p(a, s)
}
,
p.prototype.scale = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = this.innerPoly.box.center
    ,
    i = l.default.vector(r, t);
    t = l.default.vector(r, t.translate(e)),
    e = 1;
    if (!t.projectionOn(i).normalize().equalTo(i.normalize()))
    throw new Error("drag reverse not support");
    e = Math.sqrt(t.x * t.x + t.y * t.y) / Math.sqrt(i.x * i.x + i.y * i.y);
    var o = (l.default.matrix(1, 0, 0, 1, 0, 0),
    n ? l.default.matrix(e, 0, 0, 1, 0, 0) : l.default.matrix(1, 0, 0, e, 0, 0))
    ,
    a = this.innerPoly.edges;
    a.forEach((function(e, t) {

        a[t] = e.translate(-r.x, -r.y).transform(o).translate(r.x, r.y)
    }
));
n = this.innerPoly.cloneWith(a);
var s = [];
return this.slines.forEach((function(e) {

    return s.push(l.default.line(e.pt.translate(-r.x, -r.y).transform(o).translate(r.x, r.y), e.norm))
}
)),
[s,
    n,
    e]
}
,
p.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.name = c.CutLineType.compoundDoubleOctagon,
    e
}
,
p.deserialize = function(e) {

    var t = [];
    e.slines.forEach((function(e) {

        return t.push(h.Utils.parseLine(e))
    }
));
var n = new p(t, u.PolyParser.parse(e.polygon));
return n.innerEdgeIdx = e.innerEdgeIdx,
n
}
,
i = p;
function p(e, t) {

    return s.call(this, e, t, c.CutLineType.compoundDoubleOctagon)  ||  this
}
t.CompoundDoubleOctagon = i
}
