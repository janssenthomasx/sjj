/**
 * Module: SimpleWaveCut
 * Original ID: 190
 * Exports: SimpleWaveCut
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
t.SimpleWaveCut = void 0;
var s,
l = a(n(0)),
h = n(58),
c = n(30),
u = n(10);
s = c.SimpleLineCut,
i(p, s),
p.prototype.findParallelEdges = function(e) {

    var t = this.sline.segments.map((function(t) {

        return .5 * e
    }
));
return [new c.SimpleWave(h.Frametify.findParallelEdges(this.sline.segments, t, !0)),
    new c.SimpleWave(h.Frametify.findParallelEdges(this.sline.segments, t, !1))]
}
,
p.prototype.createMullion = function(e, t, n) {

    var r,
    i;
    if (!e.IsMullion)
    return [];
    var a = []
    ,
    s = [];
    e.edges.forEach((function(e) {

        return a.push(new u.ShapeElement(e.clone()))
    }
));
for (var h = 0; h < t.segments.length - 1; h++)
!function(e) {

    var r = t.segments[e]
    ,
    i = n.segments[e];
    s.push(a.find((function(e) {

        return e.value.start.equalTo(r.end)
    }
))),
s.push(a.find((function(e) {

    return e.value.start.equalTo(i.end)
}
)))
}(h);
u.Splitter.doubleLinked(a);
for (var c = 0; c < s.length; c  +=  2)
this.createBridge(a, s[c], s[c + 1]);
var p = []
,
d = this;
try {

    for (var f = o(a), g = f.next(); !g.done; g = f.next())
    !function(t) {

        if (!t.visited) {

            var n = u.Splitter.findPoly(t)
            ,
            r = d.sline.segments.findIndex((function(e) {

                var t = !1;
                return n.edges.forEach((function(n) {

                    n instanceof l.default.Arc  &&  n.center.equalTo(e.center)  &&  (t = !0)
                }
        )),
        t
    }
));
t = d.sline.segments[r],
t = t instanceof l.default.Segment ? l.default.line(t.start, t.end) : t;
n.checkMullion(t),
n.spLine.line = d.sline.clone(),
n.spLine.line.innerEdgeIdx = r,
n.polyId = e.polyId.clone(),
p.push(n)
}
}(g.value)
} catch (e) {

r = {

    error: e
}
} finally {

try {

    g  &&  !g.done  &&  (i = f.return)  &&  i.call(f)
} finally {

if (r)
throw r.error
}
}
return p
}
,
i = p;
function p(e, t) {

    var n = s.call(this, e, t)  ||  this;
    return n.polygon = e,
    n.sline = t,
    n.splitPoly = [],
    n.edgesOnLine = [],
    n
}
t.SimpleWaveCut = i
}
