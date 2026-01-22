/**
 * Module: DecorationSplitHelper
 * Original ID: 257
 * Exports: DecorationSplitHelper
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationSplitHelper = void 0;
var a = o(n(0))
,
s = n(2)
,
l = n(1)
,
h = n(31);
c.prototype.getRectPoly = function(e) {

    return new l.WinPolygon([a.default.segment(a.default.point(e.xmin, e.ymin), a.default.point(e.xmin, e.ymax)), a.default.segment(a.default.point(e.xmin, e.ymax), a.default.point(e.xmax, e.ymax)), a.default.segment(a.default.point(e.xmax, e.ymax), a.default.point(e.xmax, e.ymin)), a.default.segment(a.default.point(e.xmax, e.ymin), a.default.point(e.xmin, e.ymin))])
}
,
c.prototype.splitLine = function(e, t) {

    var n = []
    ,
    o = []
    ,
    l = e.filter((function(e) {

        return e.type   == =  h.DecorationComponentType.decorationLine
    }
))
,
c = this.getRectPoly(t);
return l.forEach((function(e) {

    var t = r(e.getUpdatedLines(c), 2)
    , n = t[0];
    e = t[1],
    t = a.default.segment(n, e);
    if (s.Utils.isSegHorizontal(t))
    n.x > e.x  &&  (t = t.reverse());
    else {

        if (!s.Utils.isSegVertical(t))
        throw new Error("not support");
        n.y > e.y  &&  (t = t.reverse())
    }
o.push(t)
}
)),
o.forEach((function(e, t, r) {

    for (var o = [], c = 0; c < t; c++) {

        var u = r[c];
        u = e.intersect(u);
        1   == =  u.length  &&  o.push({

            pt: u[0],
            width: l[c].semiBarWidth
        })
}
o.sort((function(t, n) {

    return t.pt.distanceTo(e.start)[0] - n.pt.distanceTo(e.start)[0]
}
));
var p = [];
for (s.Utils.isSegHorizontal(e) ? o.forEach((function(e) {

    p.push.apply(p, i([a.default.point(e.pt.x - e.width, e.pt.y), a.default.point(e.pt.x + e.width, e.pt.y)]))
}
)) : s.Utils.isSegVertical(e)  &&  o.forEach((function(e) {

    p.push.apply(p, i([a.default.point(e.pt.x, e.pt.y - e.width), a.default.point(e.pt.x, e.pt.y + e.width)]))
}
)),
p.splice(0, 0, e.start),
p.push(e.end),
c = 0; c < p.length - 1; c  +=  2) {

    var d = p[c]
    , f = p[c + 1];
    n.push.apply(n, i(h.DecorationPolyEdge.createStandardBars(d, f, l[t].semiBarWidth)))
}
}
)),
n
}
,
n = c;
function c() {
}
t.DecorationSplitHelper = n
}
