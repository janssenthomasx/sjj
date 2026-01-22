/**
 * Module: SplitterLine
 * Original ID: 164
 * Exports: SplitterLine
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
t.SplitterLine = void 0;
var s,
l = a(n(0)),
h = n(2),
c = n(10);
s = c.Splitter,
i(u, s),
u.prototype.genMullionLine = function(e, t) {

    var n = e.pt.translate(e.norm.multiply(t));
    t = e.pt.translate(e.norm.multiply(-t));
    return [new l.default.Line(n, e.norm),
        new l.default.Line(t, e.norm)]
}
,
u.prototype.filterValidPts = function(e, t) {

    function n(t) {

        var n,
        r;
        try {

            for (var i = (n = void 0,
            o(e)), c = i.next(); !c.done; c = i.next())
            !function(n) {

                s.length   == =  e.length  ||  t   == =  n  ||  a.filter((function(e) {

                    return e instanceof l.default.Segment
                }
        )).some((function(e) {

            return h.Utils.segCoincide(e, l.default.segment(t, n))
        }
))  ||  [t,
    n].forEach((function(e) {

    s.some((function(t) {

        return t   == =  e
    }
))  ||  s.push(e)
}
))
}(c.value)
} catch (r) {

n = {

    error: r
}
} finally {

try {

    c  &&  !c.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
}
var r,
i,
a = t.edges,
s = [];
try {

    for (var c = o(e), u = c.next(); !u.done; u = c.next())
    n(u.value)
} catch (e) {

r = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (i = c.return)  &&  i.call(c)
} finally {

if (r)
throw r.error
}
}
return s
}
,
u.prototype.splitEdges = function(e, t) {

    var n = new c.PointCut(e);
    t = e.intersect(t);
    2 < t.length  &&  (t = this.filterValidPts(t, e)),
    n.splitEdges(t),
    n.feedData(this.splitPoly, this.edgesOnLine)
}
,
u.prototype.sortEdges = function(e) {

    var t = e.norm.rotate90CCW();
    this.edgesOnLine.sort((function(n, r) {

        return new l.default.Vector(n.value.start, e.pt).dot(t) - new l.default.Vector(r.value.start, e.pt).dot(t)
    }
))
}
,
u.prototype.createObj = function(e, t, n) {

    return new c.ShapeElement(new l.default.Segment(e.value.start, t.value.start))
}
,
i = u;
function u(e, t) {

    var n = s.call(this, e, t)  ||  this;
    return n.poly = e,
    n.splitLine = t,
    n
}
t.SplitterLine = i
}
