/**
 * Module: MullionCrossLine
 * Original ID: 145
 * Exports: MullionCrossLine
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
s = this  &&  this.__values  ||  function(e) {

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
l = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.MullionCrossLine = void 0;
var h,
c = l(n(0)),
u = n(2),
p = n(1),
d = n(5);
h = d.DragDrawTool,
i(f, h),
f.prototype.makeAux = function() {

    var e,
    t;
    this.firstPt.equalTo(this.curPt) ? (t = c.default.segment(this.firstPt, c.default.point(this.firstPt.x, this.firstPt.y + 1)),
    this.aux = new p.WinPolygon([t])) : (e = c.default.vector(this.firstPt, this.curPt).slope,
    (t = [0, (t = function(e) {

            return e * Math.PI / 180
        }
)(45), t(90), t(135), t(180), t(225), t(270), t(315), t(360)]).sort((function(t, n) {

return Math.abs(t - e) - Math.abs(n - e)
}
)),
t = u.Utils.slopeDirPt(this.firstPt, this.firstPt.distanceTo(this.curPt)[0], t[0]),
this.aux = new p.WinPolygon([c.default.segment(this.firstPt, t)]))
}
,
f.prototype.finishDrag = function(e) {

    var t = this
    ,
    n = !1
    ,
    r = e.edge(0)
    ,
    i = this.view.shapeManager.snapEdge(r, r.middle());
    i  &&  (e = r.middle().projectionOn(c.default.line(i.start, i.end)),
    r = r.translate(c.default.vector(e.x - r.middle().x, e.y - r.middle().y))),
    i  ||  (r = this.adjustLineForInteger(r)),
    this.view.shapeManager.shapem.forEach((function(e) {

        var i = []
        , o = e.usedPoly;
        e.avaiablePoly.forEach((function(e) {

            o.some((function(t) {

                return e.polyId.equalTo(t)
            }
    ))  ||  i.push(e)
}
));
var s = [];
e.sashManager.allSashes.forEach((function(e) {

    return s.push.apply(s, a(e.avaiablePoly))
}
)),
a(i, s).forEach((function(e) {

    var i, o = e.intersect(r);
    1   == =  o.length ? (i = c.default.segment(r.start, o[0]).middle(),
    e.contains(i)  ||  (i = c.default.segment(o[0], r.end).middle())) : 2  <=  o.length ? i = c.default.segment(o[0], o[1]).middle() : e.contains(r)  &&  (i = r.middle()),
    i  &&  (n = !0,
    e = r.tangentInStart().rotate90CW(),
    e = c.default.line(i, e),
    t.view.shapeManager.addMullion(e))
}
))
}
)),
n  ||  this.view.toolManager.releaseTool()
}
,
f.prototype.adjustLineForInteger = function(e) {

    var t,
    n,
    r,
    i;
    try {

        for (var o = s(this.view.shapeManager.shapem), l = o.next(); !l.done; l = o.next())
        if (!l.value.polygon.isRectangle())
        return e
    } catch (e) {

    t = {

        error: e
    }
} finally {

try {

    l  &&  !l.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
try {

    for (var h = s(this.view.shapeManager.shapem), p = h.next(); !p.done  &&  "break"  ! ==   function(t) {

        var n, r, i = !1, o = [], l = t.usedPoly;
        t.avaiablePoly.forEach((function(e) {

            l.some((function(t) {

                return e.polyId.equalTo(t)
            }
    ))  ||  o.push(e)
}
));
var h = [];
t.sashManager.allSashes.forEach((function(e) {

    return h.push.apply(h, a(e.avaiablePoly))
}
)),
t = a(o, h);
try {

    for (var p = (n = void 0,
    s(t)), d = p.next(); !d.done; d = p.next()) {

        var f = d.value
        , g = f.intersect(e)
        , y = void 0;
        if (1   == =  g.length ? (y = c.default.segment(e.start, g[0]).middle(),
        f.contains(y)  ||  (y = c.default.segment(g[0], e.end).middle())) : 2  <=  g.length ? y = c.default.segment(g[0], g[1]).middle() : f.contains(e)  &&  (y = e.middle()),
        y) {

            var m = e.tangentInStart().rotate90CW()
            , v = c.default.point(f.box.xmin, f.box.ymin);
            if (u.Utils.isZero(c.default.vector(0, 1).dot(m))  ||  u.Utils.isZero(c.default.vector(1, 0).dot(m))) {

                var w = y.clone();
                if (w.x = v.x + Math.max(Math.floor(y.x - v.x), 0),
                w.y = v.y + Math.max(Math.floor(y.y - v.y), 0),
                .05 < y.distanceTo(w)[0]) {

                    e = e.translate(c.default.vector(w.x - y.x, w.y - y.y)),
                    i = !0;
                    break
                }
        }
}
}
} catch (t) {

n = {

    error: t
}
} finally {

try {

    d  &&  !d.done  &&  (r = p.return)  &&  r.call(p)
} finally {

if (n)
throw n.error
}
}
if (i)
return "break"
}(p.value); p = h.next())
;
} catch (e) {

r = {

    error: e
}
} finally {

try {

    p  &&  !p.done  &&  (i = h.return)  &&  i.call(h)
} finally {

if (r)
throw r.error
}
}
return e
}
,
i = f;
function f(e) {

    return h.call(this, d.ToolType.mullion_cross_line, e)  ||  this
}
t.MullionCrossLine = i
}
