/**
 * Module: SimpleHalfHexagon
 * Original ID: 186
 * Exports: SimpleHalfHexagon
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
t.SimpleHalfHexagon = void 0;
var s,
l = a(n(0)),
h = n(30);
s = h.SimpleLine,
i(c, s),
c.create = function(e) {

    return c.joinRelative([l.default.vector(-e / 20, e / 20), l.default.vector(0, e), l.default.vector(e / 20, e / 20)])
}
,
c.joinRelative = function(e) {

    var t,
    n,
    r = [],
    i = l.default.point(0, 0);
    try {

        for (var a = o(e), s = a.next(); !s.done; s = a.next()) {

            var h = s.value
            ,
            c = i.translate(h);
            r.push(l.default.segment(i, c)),
            i = c
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (n = a.return)  &&  n.call(a)
} finally {

if (t)
throw t.error
}
}
return r
}
,
c.prototype._clone = function(e) {

    return new c(0, e)
}
,
c.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.name = h.CutLineType.simpleHexagon,
    e
}
,
c.deserialize = function(e) {

    var t = new c(0, h.SimpleLine.deserialize(e).segments);
    return t.innerEdgeIdx = e.innerEdgeIdx,
    t
}
,
c.prototype.dragVertex = function(e, t, n) {

    if (1   == =  e) {

        var r = this.segments[1].middle();
        e = l.default.vector(r, n),
        n = l.default.vector(r, n.translate(t)),
        t = 1;
        if (!n.projectionOn(e).normalize().equalTo(e.normalize()))
        throw new Error("drag reverse not support");
        return t = Math.sqrt(n.x * n.x + n.y * n.y) / Math.sqrt(e.x * e.x + e.y * e.y),
        new c(0, this.scale(t))
    }
}
,
c.prototype.scale = function(e) {

    var t = this.segments[1].middle()
    ,
    n = this.segments;
    return n.forEach((function(r, i) {

        n[i] = r.translate(-t.x, -t.y).transform(l.default.matrix(e, 0, 0, e, 0, 0)).translate(t.x, t.y)
    }
)),
n
}
,
c.prototype.dragArc = function(e, t, n) {

    return new c(0, s.prototype.dragArc.call(this, e, t, n).segments)
}
,
i = c;
function c(e, t) {

    return s.call(this, t  ||  c.create(e), h.CutLineType.simpleHexagon)  ||  this
}
t.SimpleHalfHexagon = i
}
