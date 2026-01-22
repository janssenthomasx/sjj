/**
 * Module: Partition
 * Original ID: 199
 * Exports: Partition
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
t.Partition = void 0;
var a = o(n(0))
,
s = n(10);
l.prototype.run = function(e) {

    if (e  <=  1)
    return [this.poly];
    for (var t = this.poly.box, n = this.vdir ? (t.xmax - t.xmin) / e : (t.ymax - t.ymin) / e, r = [], o = this.vdir ? a.default.vector(-1, 0) : a.default.vector(0, 1), l = 1; l < e; l++) {

        var h = this.vdir ? a.default.point(t.xmin + l * n, 0) : a.default.point(0, t.ymin + l * n);
        r.push(a.default.line(o.clone(), h))
    }
var c = []
,
u = this.poly;
return r.forEach((function(e, t) {

    e = new s.SplitterLine(u, e).partition(),
    t   == =  r.length - 1 ? 2  <=  r.length  &&  !e[0].isIntersect(r[t - 1]) ? c.push.apply(c, i([e[1], e[0]])) : c.push.apply(c, i(e)) : u = e[0].isIntersect(r[t + 1]) ? (c.push(e[1]),
    e[0]) : (c.push(e[0]),
    e[1])
}
)),
c
}
,
l.prototype.runTwo = function(e) {

    return new s.SplitterLine(this.poly, e).partition()
}
,
l.prototype.runByLines = function(e, t) {

    var n = this;
    if (void 0   == =  t  &&  (t = !0),
    0   == =  e.length)
    throw new Error("lineArray length cannot be 0");
    e.forEach((function(e, t, n) {

        if (1  ! ==   e.length  &&  2  ! ==   e.length)
        throw new Error("lineArray element length must be 1 or 2");
        if (0  ! ==   t  &&  t  ! ==   n.length - 1  &&  1   == =  e.length)
        throw new Error("only first or last element can has single child")
    }
));
var r,
o,
a = [],
l = this.poly;
if (1   == =  e.length) {

    if (1  ! ==   (d = e[0]).length)
    return a.push(this.runByTwoLines(l, d[0], d[1])),
    a;
    var h = new s.SplitterLine(l, e[0][0]).partition();
    return a.push.apply(a, i(h)),
    a
}
var c = 0
,
u = e.length - 1;
e.forEach((function(e, i, a) {

    var h;
    0   == =  i  &&  1   == =  e.length  &&  (c++,
    h = new s.SplitterLine(l, e[0]).partition(),
    r = t   == =  n.polygonSomeLeftToLine(h[0], e[0]) ? h[0] : h[1]),
    i   == =  a.length - 1  &&  1   == =  e.length  &&  (u--,
    h = new s.SplitterLine(l, e[0]).partition(),
    o = t  ! ==   n.polygonSomeLeftToLine(h[0], e[0]) ? h[0] : h[1])
}
));
for (var p = c; p  <=  u; p++) {

    var d = e[p];
    a.push(this.runByTwoLines(l, d[0], d[1]))
}
return r  &&  (a = (h = [r]).concat.apply(h, i(a))),
o  &&  a.push(o),
a
}
,
l.prototype.polygonSomeLeftToLine = function(e, t) {

    e = e.vertices;
    var n = !1;
    return e.forEach((function(e) {

        e.leftTo(t)  &&  (n = !0)
    }
)),
n
}
,
l.prototype.runByTwoLines = function(e, t, n) {

    var r = new s.SplitterLine(e, t).partition();
    e = r[0].isIntersect(n) ? r[0] : r[1];
    return ((r = new s.SplitterLine(e, n).partition())[0].isIntersect(t) ? r[0] : r[1]).clone()
}
,
n = l;
function l(e, t) {

    void 0   == =  t  &&  (t = !0),
    this.poly = e,
    this.vdir = t
}
t.Partition = n
}
