/**
 * Module: CompoundLineCircle
 * Original ID: 183
 * Exports: CompoundLineCircle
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
t.CompoundLineCircle = void 0;
var s,
l = a(n(0)),
h = n(2),
c = n(30),
u = n(17);
s = c.CompoundLine,
i(p, s),
p.prototype.create = function() {

    var e = this.innerPoly.box.center;
    this.slines.splice(0, this.slines.length),
    e = p.createCompound(this.radius, this._side, e),
    this.slines = e.slines,
    this.innerPoly = e.innerPoly
}
,
p.createCompound = function(e, t, n) {

    if (void 0   == =  n  &&  (n = l.default.point()),
    t < 2)
    throw new Error("side must  >= 2");
    if (12 < t)
    throw new Error("side must  <= 12");
    var r = new u.CirclePoly(l.default.point(), e)
    ,
    i = []
    ,
    o = 2 * Math.PI / t
    ,
    a = l.default.point(0, -e)
    ,
    s = l.default.vector(1, 0);
    i.push(l.default.line(a, s));
    for (var h = 1; h < t; h++)
    i.push(l.default.line(a.rotate(h * o), s.rotate(h * o)));
    var c = l.default.vector(n.x, n.y);
    return i.forEach((function(e) {

        e.pt = e.pt.translate(c)
    }
)),
r = new p(i, r.translate(c)),
r.radius = e,
r._side = t,
r
}
,
Object.defineProperty(p.prototype, "side", {

    get: function() {

        return this._side
    },
set: function(e) {

    this._side  ! ==   e  &&  (this._side = e,
    this.create())
},
enumerable: !1,
configurable: !0
}),
p.prototype.clone = function() {

    var e = [];
    this.slines.forEach((function(t) {

        return e.push(t.clone())
    }
));
var t = new p(e, this.innerPoly.clone());
return t.innerEdgeIdx = this.innerEdgeIdx,
t._side = this.side,
t.radius = this.radius,
t
}
,
p.prototype.dragInnerEdge = function(e, t, n, r) {

    return e = o(this.dragInnerEdgeHelper(e, t, n), 3),
    t = e[0],
    n = e[1],
    e = e[2],
    this.isCompoundLineOut(n, r) ? this : (n = new p(t, n),
    n.radius = this.radius * e,
    n._side = this._side,
    n)
}
,
p.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.name = c.CutLineType.compoundLineCircle,
    e.radius = this.radius,
    e.side = this._side,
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
n.radius = e.radius,
n._side = e.side,
n
}
,
i = p;
function p(e, t) {

    return t = s.call(this, e, t, c.CutLineType.compoundLineCircle)  ||  this,
    t._side = 4,
    t.radius = 0,
    t
}
t.CompoundLineCircle = i
}
