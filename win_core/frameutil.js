/**
 * Module: FrameUtil
 * Original ID: 270
 * Exports: FrameUtil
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
i = this  &&  this.__read  ||  function(e, t) {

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
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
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
t.FrameUtil = void 0;
var s = a(n(0))
,
l = n(2)
,
h = n(1);
c.prototype.getIntersectFrames = function(e, t) {

    return this.intersectFrames.clear(),
    this.getIntersectFramesHelper(e, t)
}
,
c.prototype.getOneCoincidedCornerJoiner = function(e) {

    var t,
    n,
    i = this.view.shapeManager.cornerJoiners;
    try {

        for (var o = r(i.values()), a = o.next(); !a.done; a = o.next()) {

            var s = a.value
            ,
            l = this.getIntersectFrames(s.cornerEdge, void 0);
            if (0 < l.length  &&  l.find((function(t) {

                return t.id   == =  e.id
            }
    )))
    return s
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
}
,
c.prototype.getOneCoincidedCornerJoinerAll = function(e) {

    var t,
    n,
    i = this.view.shapeManager.cornerJoiners;
    try {

        for (var o = r(i.values()), a = o.next(); !a.done; a = o.next()) {

            var s = a.value
            ,
            l = s.outerEdges
            ,
            h = this.getIntersectFrames(l[0], void 0);
            if (0 < h.length  &&  h.find((function(t) {

                return t.id   == =  e.id
            }
    )))
    return s;
    if (0 < (h = this.getIntersectFrames(l[1], void 0)).length  &&  h.find((function(t) {

        return t.id   == =  e.id
    }
)))
return s
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
}
,
c.prototype.isCoincidedCouple = function(e) {

    var t = this.view.shapeManager.couples
    ,
    n = !1;
    return t.forEach((function(t) {

        t.outerEdges.forEach((function(t) {

            l.Utils.segCoincide(t, e)  &&  (n = !0)
        }
))
}
)),
n
}
,
c.prototype.getNearestFrame = function(e) {

    var t,
    n,
    i,
    a,
    l,
    h = Number.MAX_VALUE,
    c = o(this.view.shapeManager.shapem, this.view.shapeManager.walls);
    try {

        for (var u = r(c), p = u.next(); !p.done; p = u.next())
        !function(t) {

            t.polygon.edges.forEach((function(n, r) {

                var o;
                n instanceof s.default.Segment  &&  (o = e.distanceTo(n)[0]) < h  &&  (i = n,
                a = t,
                l = r,
                h = o)
            }
    ))
}(p.value)
} catch (e) {

t = {

    error: e
}
} finally {

try {

    p  &&  !p.done  &&  (n = u.return)  &&  n.call(u)
} finally {

if (t)
throw t.error
}
}
return [i,
    a,
    l]
}
,
c.prototype.getNearestShape = function(e) {

    var t,
    n,
    i,
    a,
    l,
    h = Number.MAX_VALUE,
    c = this.view.shapeManager.shapem;
    c = o(c, this.view.shapeManager.couples);
    try {

        for (var u = r(c), p = u.next(); !p.done; p = u.next())
        !function(t) {

            t.polygon.edges.forEach((function(n, r) {

                var o;
                n instanceof s.default.Segment  &&  (o = e.distanceTo(n)[0]) < h  &&  (i = n,
                a = t,
                l = r,
                h = o)
            }
    ))
}(p.value)
} catch (e) {

t = {

    error: e
}
} finally {

try {

    p  &&  !p.done  &&  (n = u.return)  &&  n.call(u)
} finally {

if (t)
throw t.error
}
}
return [i,
    a,
    l]
}
,
c.prototype.getIntersectFramesHelper = function(e, t) {

    var n,
    i,
    o,
    a,
    l = this.getIntersectFramesOnce(e, t);
    if (l)
    try {

        for (var h = r(l), c = h.next(); !c.done; c = h.next()) {

            var u = c.value;
            try {

                for (var p = (o = void 0,
                r(u.polygon.edges)), d = p.next(); !d.done; d = p.next()) {

                    var f = d.value;
                    f instanceof s.default.Segment  &&  this.getIntersectFramesHelper(f, t)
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
return Array.from(this.intersectFrames)
}
,
c.prototype.getIntersectFramesOnce = function(e, t) {

    var n,
    i,
    a,
    h,
    c = [],
    u = o(this.view.shapeManager.shapem, this.view.shapeManager.walls);
    try {

        for (var p = r(u), d = p.next(); !d.done; d = p.next()) {

            var f = d.value;
            if (!(t  &&  t.id   == =  f.id  ||  this.intersectFrames.has(f)))
            try {

                for (var g = (a = void 0,
                r(f.polygon.edges)), y = g.next(); !y.done; y = g.next()) {

                    var m = y.value;
                    if (m instanceof s.default.Segment  &&  l.Utils.segCoincide(e, m)) {

                        c.push(f),
                        this.intersectFrames.add(f);
                        break
                    }
            }
    } catch (e) {

    a = {

        error: e
    }
} finally {

try {

    y  &&  !y.done  &&  (h = g.return)  &&  h.call(g)
} finally {

if (a)
throw a.error
}
}
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    d  &&  !d.done  &&  (i = p.return)  &&  i.call(p)
} finally {

if (n)
throw n.error
}
}
return c
}
,
c.prototype.getFrameConnectedComponents = function(e) {

    var t = this
    ,
    n = new Set;
    return e.polygon.edges.forEach((function(r, i) {

        t.getFrameEdgeConnectedComponents(e, i).forEach((function(e) {

            return n.add(e)
        }
))
}
)),
Array.from(n)
}
,
c.prototype.getWallEdgeConnectedComponents = function(e, t) {

    return this.frameEdgeConnectedComponents.clear(),
    this.getConnectedComponentsHelper(e.polygon.edge(t), e)
}
,
c.prototype.getFrameEdgeConnectedComponents = function(e, t) {

    return this.frameEdgeConnectedComponents.clear(),
    this.getConnectedComponentsHelper(e.polygon.edge(t), e)
}
,
c.prototype.getCoupleEdgeConnectedComponents = function(e, t) {

    return this.frameEdgeConnectedComponents.clear(),
    this.getConnectedComponentsHelper(t, e)
}
,
c.prototype.getConnectedComponentsHelper = function(e, t) {

    var n,
    i,
    o,
    a,
    l,
    c,
    u,
    p,
    d,
    f,
    g = this.getConnectedComponentsOnce(e, t);
    if (g.length)
    try {

        for (var y = r(g), m = y.next(); !m.done; m = y.next()) {

            var v = m.value.frame;
            if (v instanceof h.Frame)
            try {

                for (var w = (o = void 0,
                r(v.polygon.edges)), b = w.next(); !b.done; b = w.next())
                (T = b.value)instanceof s.default.Segment  &&  this.getConnectedComponentsHelper(T, t)
            } catch (e) {

            o = {

                error: e
            }
    } finally {

    try {

        b  &&  !b.done  &&  (a = w.return)  &&  a.call(w)
    } finally {

    if (o)
    throw o.error
}
}
else if (v instanceof h.CornerJoiner)
try {

    for (var S = (l = void 0,
    r(v.outerEdges)), _ = S.next(); !_.done; _ = S.next()) {

        var P = _.value;
        this.getConnectedComponentsHelper(P, t)
    }
} catch (e) {

l = {

    error: e
}
} finally {

try {

    _  &&  !_.done  &&  (c = S.return)  &&  c.call(S)
} finally {

if (l)
throw l.error
}
}
else if (v instanceof h.Connector)
try {

    for (var x = (u = void 0,
    r(v.outerEdges)), D = x.next(); !D.done; D = x.next())
    P = D.value,
    this.getConnectedComponentsHelper(P, t)
} catch (e) {

u = {

    error: e
}
} finally {

try {

    D  &&  !D.done  &&  (p = x.return)  &&  p.call(x)
} finally {

if (u)
throw u.error
}
}
else if (v instanceof h.Wall)
try {

    for (var T, O = (d = void 0,
    r(v.polygon.edges)), M = O.next(); !M.done; M = O.next())
    (T = M.value)instanceof s.default.Segment  &&  this.getConnectedComponentsHelper(T, t)
} catch (e) {

d = {

    error: e
}
} finally {

try {

    M  &&  !M.done  &&  (f = O.return)  &&  f.call(O)
} finally {

if (d)
throw d.error
}
}
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    m  &&  !m.done  &&  (i = y.return)  &&  i.call(y)
} finally {

if (n)
throw n.error
}
}
return Array.from(this.frameEdgeConnectedComponents)
}
,
c.prototype.connectedComponents = function(e, t) {

    return t = e.polygon.edge(t),
    t instanceof s.default.Segment ? this.getConnectedComponentsOnce(t, e).map((function(e) {

        return e.frame
    }
)) : []
}
,
c.prototype.getConnectedComponentsOnce = function(e, t) {

    var n,
    i,
    o,
    a,
    h,
    c,
    u = [];
    try {

        for (var p = r(this.view.shapeManager.shapem), d = p.next(); !d.done; d = p.next()) {

            var f = d.value;
            if (!(t  &&  t.id   == =  f.id  ||  this.frameEdgeConnectedComponents.has(f)))
            for (var g = f.polygon.edges, y = 0; y < g.length; y++)
            if ((x = g[y])instanceof s.default.Segment  &&  l.Utils.segCoincide(e, x)) {

                u.push({

                    frame: f,
                    edge: x,
                    edgeIdx: y
                }),
            this.frameEdgeConnectedComponents.add(f);
            break
        }
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    d  &&  !d.done  &&  (i = p.return)  &&  i.call(p)
} finally {

if (n)
throw n.error
}
}
try {

    for (var m = r(this.view.shapeManager.couples), v = m.next(); !v.done; v = m.next()) {

        var w = v.value;
        if (!(t  &&  t.id   == =  w.id  ||  this.frameEdgeConnectedComponents.has(w)))
        for (var b = 0; b < w.outerEdges.length; b++) {

            var S = w.outerEdges[b];
            if (l.Utils.segCoincide(e, S)) {

                u.push({

                    frame: w,
                    edge: S,
                    edgeIdx: b
                }),
            this.frameEdgeConnectedComponents.add(w);
            break
        }
}
}
} catch (e) {

o = {

    error: e
}
} finally {

try {

    v  &&  !v.done  &&  (a = m.return)  &&  a.call(m)
} finally {

if (o)
throw o.error
}
}
try {

    for (var _ = r(this.view.shapeManager.walls), P = _.next(); !P.done; P = _.next()) {

        var x,
        D = P.value;
        if (!(t  &&  t.id   == =  D.id  ||  this.frameEdgeConnectedComponents.has(D)))
        for (g = D.polygon.edges,
        y = 0; y < g.length; y++)
        if ((x = g[y])instanceof s.default.Segment  &&  l.Utils.segCoincide(e, x)) {

            u.push({

                frame: D,
                edge: x,
                edgeIdx: y
            }),
        this.frameEdgeConnectedComponents.add(D);
        break
    }
}
} catch (e) {

h = {

    error: e
}
} finally {

try {

    P  &&  !P.done  &&  (c = _.return)  &&  c.call(_)
} finally {

if (h)
throw h.error
}
}
return u
}
,
c.prototype.snapTo = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    var r = e.polygon.box
    ,
    i = t.polygon.box
    ,
    o = (p = s.default.vector(i.center, r.center)).slope / (Math.PI / 4)
    ,
    a = !!n  ||  0  <=  o  &&  o  <=  1  ||  7  <=  o  &&  o  <=  8
    ,
    c = !n  &&  3  <=  o  &&  o  <=  5;
    if (t instanceof h.Couple)
    if (l.Utils.isSegVertical(t.centerEdge))
    a  ||  c  ||  (a = 0  <=  p.x ? !(c = !1) : !(c = !0));
    else {

        if (!l.Utils.isSegHorizontal(t.centerEdge))
        return;
        (a  ||  c)  &&  (a = c = !1)
    }
var u = !n  &&  5  <=  o  &&  o  <=  7;
n = i.ymax - i.ymin,
o = i.xmax - i.xmin;
if (c  ||  a) {

    if (!t.polygon.edges.some((function(e) {

        return e instanceof s.default.Segment  &&  l.Utils.isSegVertical(e)
    }
)))
return;
e.polygon = e.polygon.resize(void 0, n);
r = e.polygon.box;
var p = s.default.vector(i.center, r.center)
,
d = (o + (r.xmax - r.xmin)) / 2
,
f = s.default.vector(c ? -1 : 1, 0).multiply(d)
} else {

if (!t.polygon.edges.some((function(e) {

    return e instanceof s.default.Segment  &&  l.Utils.isSegHorizontal(e)
}
)))
return;
e.polygon = e.polygon.resize(o, void 0),
r = e.polygon.box,
p = s.default.vector(i.center, r.center),
d = (n + (r.ymax - r.ymin)) / 2,
f = s.default.vector(0, u ? -1 : 1).multiply(d)
}
e.updatePoly(),
e.translate(p.invert().add(f))
}
,
c.prototype.findRightEndElement = function() {

    return o(this.view.shapeManager.shapem, this.view.shapeManager.couples).sort((function(e, t) {

        return t.polygon.box.center.x - e.polygon.box.center.x
    }
))[0]
}
,
c.prototype.findNearestSnapElement = function(e) {

    var t,
    n,
    i,
    o,
    a,
    h,
    c,
    u = e.polygon.box.center,
    p = Number.MAX_VALUE;
    try {

        for (var d = r(this.view.shapeManager.shapem), f = d.next(); !f.done; f = d.next()) {

            var g = f.value;
            if (g.id  ! ==   e.id) {

                if (!g.polygon.edges.some((function(e) {

                    return e instanceof s.default.Segment  &&  l.Utils.isHorizOrVer(e)
                }
        )))
        return;
        (S = g.polygon.box.center.distanceTo(u)[0]) < p  &&  (p = S,
        c = g)
    }
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    f  &&  !f.done  &&  (n = d.return)  &&  n.call(d)
} finally {

if (t)
throw t.error
}
}
try {

    for (var y = r(this.view.shapeManager.couples), m = y.next(); !m.done; m = y.next()) {

        var v = m.value;
        l.Utils.isHorizOrVer(v.centerEdge)  &&  (S = v.polygon.box.center.distanceTo(u)[0]) < p  &&  (p = S,
        c = v)
    }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    m  &&  !m.done  &&  (o = y.return)  &&  o.call(y)
} finally {

if (i)
throw i.error
}
}
try {

    for (var w = r(this.view.shapeManager.walls), b = w.next(); !b.done; b = w.next()) {

        var S,
        _ = b.value;
        _.isBackground  ||  (S = _.polygon.box.center.distanceTo(u)[0]) < p  &&  (p = S,
        c = _)
    }
} catch (e) {

a = {

    error: e
}
} finally {

try {

    b  &&  !b.done  &&  (h = w.return)  &&  h.call(w)
} finally {

if (a)
throw a.error
}
}
return c
}
,
c.prototype.snapFrame = function(e, t) {

    var n = (t = void 0  ! ==   t  &&  t) ? this.findRightEndElement() : this.findNearestSnapElement(e);
    void 0  ! ==   n  &&  (this.unsnap(e.polygon)  ||  (this.snapTo(e, n, t),
    e.updateFrame(!0),
    e.draw(this.view),
    n instanceof h.CornerJoiner  &&  (n.draw(this.view),
    n.skewFrame(this.view))))
}
,
c.prototype.unsnap = function(e) {

    return !(e instanceof h.HalfCirclePoly  ||  e instanceof h.QuarterCirclePoly)  &&  e.edges.some((function(e) {

        return e instanceof s.default.Arc
    }
))
}
,
n = c;
function c(e) {

    this.view = e,
    this.intersectFrames = new Set,
    this.frameEdgeConnectedComponents = new Set
}
t.FrameUtil = n
}
