/**
 * Module: EdgeFinder
 * Original ID: 81
 * Exports: Direction, EdgeFinder, Right, Up, Down, None
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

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
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Direction = t.EdgeFinder = void 0;
var o,
a = i(n(0)),
s = n(2),
l = n(13);
Object.defineProperty(h, "Instance", {

    get: function() {

        return h.instance = h.instance ? h.instance : new h
    },
enumerable: !1,
configurable: !0
}),
h.prototype.findIndex = function(e, t, n) {

    return n = n  ||  t.edges,
    n = this.find(e, n, t.orientation),
    n ? t.findIndex(n) : -1
}
,
h.prototype.findIndex2 = function(e, t) {

    return e   == =  o.Up ? e = o.Down : e   == =  o.Down  &&  (e = o.Up),
    e = this.find(e, t.edges, t.orientation),
    e ? t.findIndex(e) : -1
}
,
h.prototype.find = function(e, t, n) {

    var r;
    if (0  ! ==   t.length)
    return r = (n   == =  a.default.ORIENTATION.CW ? this.slopeInCWRect : this.slopeInCCWRect).get(e),
    (t = t.sort((function(t, n) {

        var i = t instanceof a.default.Segment ? t : a.default.segment(t.start, t.end)
        , s = n instanceof a.default.Segment ? n : a.default.segment(n.start, n.end);
        t = a.default.Utils.EQ_0(i.slope - 2 * Math.PI) ? 0 : i.slope,
        n = a.default.Utils.EQ_0(s.slope - 2 * Math.PI) ? 0 : s.slope;
        if (r = void 0  ! ==   r ? r : 0,
        n = Math.abs(t - r) - Math.abs(n - r),
        a.default.Utils.EQ_0(n))
        switch (e) {

            case o.Up:
            return s.start.y - i.start.y;
            case o.Down:
            return i.start.y - s.start.y;
            case o.Left:
            return i.start.x - s.start.x;
            default:
            return s.start.x - i.start.x
        }
    return n
}
)))[0]
}
,
h.prototype.findDirection = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = [o.Left,
        o.Right,
        o.Up,
        o.Down].find((function(n) {

        return h.Instance.findIndex(n, e)   == =  t
    }
));
return n  &&  (r   == =  o.Up ? r = o.Down : r   == =  o.Down  &&  (r = o.Up)),
r
}
,
h.prototype.findConnectedEdge = function(e, t) {

    var n = -1;
    return {

        bar: t.find((function(t, r) {

            return t.polygon.edges.some((function(t, r) {

                if (2   == =  e.intersect(t).length)
                return n = r,
                !0
            }
    ))
}
)),
edgeIndex: n
}
}
,
h.prototype.isPolygonConnected = function(e, t) {

    var n,
    i,
    o,
    a,
    s = e.edges,
    l = t.edges;
    try {

        for (var h = r(s), c = h.next(); !c.done; c = h.next()) {

            var u = c.value;
            try {

                for (var p = (o = void 0,
                r(l)), d = p.next(); !d.done; d = p.next()) {

                    var f = d.value;
                    if (2   == =  u.intersect(f).length)
                    return !0
                }
        } catch (e) {

        o = {

            error: e
        }
} finally {

try {

    d  &&  !d.done  &&  (a = p.return)  &&  a.call(p)
} finally {

if (o)
throw o.error
}
}
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    c  &&  !c.done  &&  (i = h.return)  &&  i.call(h)
} finally {

if (n)
throw n.error
}
}
return !1
}
,
h.prototype.isPolygonConnectedWithEdge = function(e, t) {

    var n,
    i;
    t = t.edges;
    try {

        for (var o = r(t), l = o.next(); !l.done; l = o.next()) {

            var h = l.value;
            if (!(h instanceof a.default.Arc)  &&  s.Utils.segCoincide(e, h))
            return !0
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (n)
throw n.error
}
}
return !1
}
,
h.prototype.connectedEdgeIndex = function(e, t) {

    for (var n, i, o = e.edges, a = t.edges, s = 0; s < o.length; s++) {

        var l = o[s];
        try {

            for (var h = (n = void 0,
            r(a)), c = h.next(); !c.done; c = h.next()) {

                var u = c.value;
                if (2   == =  l.intersect(u).length)
                return s
            }
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    c  &&  !c.done  &&  (i = h.return)  &&  i.call(h)
} finally {

if (n)
throw n.error
}
}
}
return -1
}
,
Object.defineProperty(h.prototype, "slopeInCWRect", {

    get: function() {

        return new Map([[o.Up, 0], [o.Down, Math.PI], [o.Left, Math.PI / 2], [o.Right, Math.PI / 2 * 3]])
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "slopeInCCWRect", {

    get: function() {

        return new Map([[o.Down, 0], [o.Up, Math.PI], [o.Right, Math.PI / 2], [o.Left, Math.PI / 2 * 3]])
    },
enumerable: !1,
configurable: !0
}),
h.prototype.getOppositeDirection = function(e) {

    return e   == =  o.Left ? o.Right : e   == =  o.Right ? o.Left : e   == =  o.Up ? o.Down : e   == =  o.Down ? o.Up : o.None
}
,
h.prototype.getOpenDirectionToDirection = function(e) {

    return e   == =  l.OpenDirection.Left ? o.Left : e   == =  l.OpenDirection.Right ? o.Right : e   == =  l.OpenDirection.Up ? o.Up : e   == =  l.OpenDirection.Down ? o.Down : o.None
}
,
n = h;
function h() {
}
t.EdgeFinder = n,
(t = o = t.Direction  ||  (t.Direction = {
})).Left = "left",
t.Right = "right",
t.Up = "up",
t.Down = "down",
t.None = "None"
}
