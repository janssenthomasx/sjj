/**
 * Module: DecorationBarCreator
 * Original ID: 258
 * Exports: DecorationBarCreator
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
t.DecorationBarCreator = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5),
c = n(1),
u = n(31);
Object.defineProperty(p, "Instance", {

    get: function() {

        return p.instance = p.instance ? p.instance : new p
    },
enumerable: !1,
configurable: !0
}),
p.prototype.create = function(e) {

    return this.slines[e]()
}
,
p.prototype.createChineseComponents = function(e, t, n, r, o, a) {

    void 0   == =  e  &&  (e = 0),
    void 0   == =  t  &&  (t = 0),
    void 0   == =  n  &&  (n = 0),
    void 0   == =  r  &&  (r = 0),
    void 0   == =  o  &&  (o = 0);
    var h = []
    ,
    p = a = void 0   == =  a ? (new l.Param).get(c.ShapeType.DecorationBar) / 2 : a
    ,
    d = s.default.matrix(1, 0, 0, 1, p, 0)
    ,
    f = s.default.matrix(1, 0, 0, 1, -p, 0)
    ,
    g = s.default.matrix(1, 0, 0, 1, 0, -p)
    ,
    y = s.default.matrix(1, 0, 0, 1, 0, p)
    ,
    m = new u.DecoraitonReference(0)
    ,
    v = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(2 * n, 2 * n), m), [new u.DecoraitonReferencePoint(s.default.point(n, 2 * n).transform(d), m), new u.DecoraitonReferencePoint(s.default.point(2 * n, n).transform(y), m)])
    ,
    w = new u.DecoraitonReference(1)
    ,
    b = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(-2 * n, 2 * n), w), [new u.DecoraitonReferencePoint(s.default.point(-n, 2 * n).transform(f), w), new u.DecoraitonReferencePoint(s.default.point(-2 * n, n).transform(y), w)]);
    p = new u.DecoraitonReference(2),
    y = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(2 * n, -2 * n), p), [new u.DecoraitonReferencePoint(s.default.point(n, -2 * n).transform(d), p), new u.DecoraitonReferencePoint(s.default.point(2 * n, -n).transform(g), p)]),
    d = new u.DecoraitonReference(3),
    g = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(-2 * n, -2 * n), d), [new u.DecoraitonReferencePoint(s.default.point(-n, -2 * n).transform(f), d), new u.DecoraitonReferencePoint(s.default.point(-2 * n, -n).transform(g), d)]);
    return h.push(v),
    h.push(b),
    h.push(y),
    h.push(g),
    g = [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n), m), new u.DecoraitonReferencePoint(s.default.point(-n, n), m)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n, 0), m), new u.DecoraitonReferencePoint(s.default.point(n, -n), m)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n, 0), w), new u.DecoraitonReferencePoint(s.default.point(-n, -n), w)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n), w), new u.DecoraitonReferencePoint(s.default.point(n, n), w)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n), p), new u.DecoraitonReferencePoint(s.default.point(-n, -n), p)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n, 0), p), new u.DecoraitonReferencePoint(s.default.point(n, n), p)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n, 0), d), new u.DecoraitonReferencePoint(s.default.point(-n, n), d)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n), d), new u.DecoraitonReferencePoint(s.default.point(n, -n), d))],
    g.push.apply(g, i(this.createChineseVerticalBars(e, n, o))),
    g.push.apply(g, i(this.createChineseHorizontalBars(t, n, r))),
    g.forEach((function(e) {

        return e.semiBarWidth = a
    }
)),
h.push(new u.DecorationPoly(g, [new u.DecoraitonReferencePoint(s.default.point(n, n), m), new u.DecoraitonReferencePoint(s.default.point(n, -n), p), new u.DecoraitonReferencePoint(s.default.point(-n, -n), d), new u.DecoraitonReferencePoint(s.default.point(-n, n), w)], ["seg", "seg", "seg", "seg"])),
h.forEach((function(e) {

    return e.semiBarWidth = a
}
)),
h
}
,
p.prototype.createChinese2Components = function(e, t, n, r) {

    void 0   == =  e  &&  (e = 100),
    void 0   == =  t  &&  (t = 120),
    void 0   == =  n  &&  (n = 80),
    void 0   == =  r  &&  (r = 50);
    var o = (new l.Param).get(c.ShapeType.DecorationBar) / 2
    ,
    h = e + t
    ,
    u = [];
    u.push.apply(u, i(this.edges(s.default.vector(e + n + o, e), s.default.vector(e + n + o, 0)))),
    u.push.apply(u, i(this.ratioEdges(.5, 0, h, [a.Top, a.Bottom]))),
    u.push.apply(u, i(this.edges(s.default.vector(e, e + n + o), s.default.vector(0, e + n + o)))),
    u.push.apply(u, i(this.edges(s.default.vector(e, e + n + o), s.default.vector(0, e + n + o)))),
    u.push.apply(u, i(this.ratioEdges(.25, 0, h, [a.Left, a.Right], -e))),
    u.push.apply(u, i(this.ratioEdges(.75, 0, h, [a.Left, a.Right], -e))),
    u.push.apply(u, i(this.middleEdges(0, e, e - r + o, [a.Left, a.Right]))),
    u.push.apply(u, i(this.middleEdges(0, e, -e + r - o, [a.Left, a.Right]))),
    u.push(this.centerEdge(s.default.vector(0, -e - o), s.default.vector(0, e + o))),
    u.push(this.poly([this.point(s.default.vector(h, h), a.TopLeft), this.point(s.default.vector(h, h), a.TopRight), this.middlePoint(s.default.vector(h, -h / 2), a.Right), this.middlePoint(s.default.vector(h, -h / 2), a.Left)])),
    u.push(this.poly([this.middlePoint(s.default.vector(h, h / 2), a.Right), this.middlePoint(s.default.vector(h, h / 2), a.Left), this.point(s.default.vector(h, h), a.BottomLeft), this.point(s.default.vector(h, h), a.BottomRight)])),
    u.push.apply(u, i(this.edges(s.default.vector(-10, e), s.default.vector(e, -10))));
    var p = this.point(s.default.vector(e, e + n), a.TopLeft)
    ,
    d = this.point(s.default.vector(e + n, e), a.TopLeft)
    ,
    f = this.point(s.default.vector(e + n, e), a.TopRight)
    ,
    g = this.point(s.default.vector(e, e + n), a.TopRight)
    ,
    y = this.middlePoint(s.default.vector(e, -e + r), a.Right)
    ,
    m = this.middlePoint(s.default.vector(e + n, -o), a.Right)
    ,
    v = this.middlePoint(s.default.vector(e + n, o), a.Right)
    ,
    w = this.middlePoint(s.default.vector(e + n, -o), a.Left)
    ,
    b = this.middlePoint(s.default.vector(e + n, o), a.Left)
    ,
    S = this.middlePoint(s.default.vector(e, e - r), a.Right)
    ,
    _ = this.middlePoint(s.default.vector(e, e - r), a.Left);
    t = this.point(s.default.vector(e, e + n), a.BottomLeft),
    h = this.point(s.default.vector(e + n, e), a.BottomLeft),
    o = this.point(s.default.vector(e + n, e), a.BottomRight),
    n = this.point(s.default.vector(e, e + n), a.BottomRight),
    r = this.middlePoint(s.default.vector(e, -e + r), a.Left);
    return u.push(this.poly([p, d, f, g, y, v, b, r])),
    u.push(this.poly([S, m, w, _, t, h, o, n])),
    u
}
,
p.prototype.createChinese3Components = function() {

    var e = (new l.Param).get(c.ShapeType.DecorationBar) / 2
    ,
    t = []
    ,
    n = e
    ,
    r = s.default.matrix(1, 0, 0, 1, n, 0)
    ,
    i = s.default.matrix(1, 0, 0, 1, -n, 0)
    ,
    o = s.default.matrix(1, 0, 0, 1, 0, -n)
    ,
    h = s.default.matrix(1, 0, 0, 1, 0, n)
    ,
    p = new u.DecoraitonReference(0)
    ,
    d = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(300, 400), p), [new u.DecoraitonReferencePoint(s.default.point(100, 400).transform(r), p), new u.DecoraitonReferencePoint(s.default.point(300, 200).transform(h), p)])
    ,
    f = new u.DecoraitonReference(1)
    ,
    g = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(-300, 400), f), [new u.DecoraitonReferencePoint(s.default.point(-100, 400).transform(i), f), new u.DecoraitonReferencePoint(s.default.point(-300, 200).transform(h), f)]);
    n = new u.DecoraitonReference(2),
    h = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(300, -400), n), [new u.DecoraitonReferencePoint(s.default.point(100, -400).transform(r), n), new u.DecoraitonReferencePoint(s.default.point(300, -200).transform(o), n)]),
    r = new u.DecoraitonReference(3),
    o = new u.DecorationCorner(new u.DecoraitonReferencePoint(s.default.point(-300, -400), r), [new u.DecoraitonReferencePoint(s.default.point(-100, -400).transform(i), r), new u.DecoraitonReferencePoint(s.default.point(-300, -200).transform(o), r)]);
    return t.push(d),
    t.push(g),
    t.push(h),
    t.push(o),
    o = [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 200), p), new u.DecoraitonReferencePoint(s.default.point(-200, 200), p)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(150, 0), p), new u.DecoraitonReferencePoint(s.default.point(150, -200), p)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-150, 0), f), new u.DecoraitonReferencePoint(s.default.point(-150, -200), f)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 200), f), new u.DecoraitonReferencePoint(s.default.point(200, 200), f)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -200), n), new u.DecoraitonReferencePoint(s.default.point(-200, -200), n)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(150, 0), n), new u.DecoraitonReferencePoint(s.default.point(150, 200), n)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-150, 0), r), new u.DecoraitonReferencePoint(s.default.point(-150, 200), r)),
        new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -200), r), new u.DecoraitonReferencePoint(s.default.point(200, -200), r))],
    o.forEach((function(t) {

        return t.semiBarWidth = e
    }
)),
t.push(new u.DecorationPoly(o, [new u.DecoraitonReferencePoint(s.default.point(150, 200), p), new u.DecoraitonReferencePoint(s.default.point(150, -200), n), new u.DecoraitonReferencePoint(s.default.point(-150, -200), r), new u.DecoraitonReferencePoint(s.default.point(-150, 200), f)], ["seg", "seg", "seg", "seg"])),
t.forEach((function(t) {

    return t.semiBarWidth = e
}
)),
t.push(new u.DecorationLine(this.point(s.default.vector(0, 100), a.TopLeft), this.point(s.default.vector(0, 100), a.TopRight))),
t.push(new u.DecorationLine(this.point(s.default.vector(0, 100), a.BottomLeft), this.point(s.default.vector(0, 100), a.BottomRight))),
t.push(new u.DecorationLine(this.middlePoint(s.default.vector(0, 0), a.Left), this.middlePoint(s.default.vector(0, 0), a.Right))),
t.push(new u.DecorationLine(this.middlePoint(s.default.vector(0, 0), a.Top), this.middlePoint(s.default.vector(0, 0), a.Bottom))),
t
}
,
p.prototype.createChinese4Components = function(e, t, n, r, o, a) {

    void 0   == =  e  &&  (e = 1),
    void 0   == =  t  &&  (t = 2),
    void 0   == =  n  &&  (n = 0),
    void 0   == =  r  &&  (r = 0),
    void 0   == =  o  &&  (o = 0),
    void 0   == =  a  &&  (a = (new l.Param).get(c.ShapeType.DecorationBar) / 2);
    var h = []
    ,
    p = new u.DecoraitonReference(0)
    ,
    d = new u.DecoraitonReference(1)
    ,
    f = new u.DecoraitonReference(2)
    ,
    g = new u.DecoraitonReference(3)
    ,
    y = [];
    return y.push.apply(y, i(this.createChineseVerticalBars(e, n, o))),
    y.push.apply(y, i(this.createChineseHorizontalBars(t, n, r))),
    y.forEach((function(e) {

        return e.semiBarWidth = a
    }
)),
h.push(new u.DecorationPoly(y, [new u.DecoraitonReferencePoint(s.default.point(n, n), p), new u.DecoraitonReferencePoint(s.default.point(n, -n), f), new u.DecoraitonReferencePoint(s.default.point(-n, -n), g), new u.DecoraitonReferencePoint(s.default.point(-n, n), d)], ["seg", "seg", "seg", "seg"])),
h.forEach((function(e) {

    return e.semiBarWidth = a
}
)),
h
}
,
p.prototype.createChinese = function() {

    var e = this.createChineseComponents(0, 0, 80, 40, 40);
    e = new u.DecorationBarChinese(e);
    return e.gap = 80,
    e.hSep = 40,
    e.vSep = 40,
    e
}
,
p.prototype.createChinese2 = function() {

    var e = this.createChinese2Components();
    return new u.DecorationBarChinese2(e)
}
,
p.prototype.createChinese3 = function() {

    var e = this.createChinese3Components();
    return new u.DecorationBarChinese3(e)
}
,
p.prototype.createSemiArc = function() {

    var e = this.createSemiArcComponents(3);
    e = new u.DecorationBarSemiArc(e);
    return e.count = 3,
    e
}
,
p.prototype.createChinese4 = function() {

    var e = this.createChinese4Components(1, 2, 80, 80, 40);
    e = new u.DecorationBarChinese4(e);
    return e.gap = 80,
    e.hSep = 80,
    e.vSep = 40,
    e.verticalBarCount = 1,
    e.horizontalBarCount = 2,
    e
}
,
p.prototype.createSemiArcComponents = function(e) {

    void 0   == =  e  &&  (e = 3);
    for (var t = [], n = Math.PI / (e + 1), r = 0; r < e; r++) {

        var i = n * (r + 1)
        ,
        o = 9999 * Math.cos(i)
        ,
        l = 9999 * Math.sin(i);
        i = this.middlePoint(s.default.vector(0, 0), a.Bottom),
        l = this.middlePoint(s.default.vector(o, l), a.Bottom);
        t.push(new u.DecorationLine(i, l))
    }
for (var h = []; 0 < t.length; ) {

    var c = t.pop()
    ,
    p = t.shift();
    c  &&  h.push(c),
    p  &&  h.push(p)
}
return h
}
,
p.prototype.createPrairieComponents = function(e, t, n, r, o, a, l, h) {

    void 0   == =  t  &&  (t = 0),
    void 0   == =  r  &&  (r = 0),
    void 0   == =  o  &&  (o = 0),
    void 0   == =  a  &&  (a = 0),
    void 0   == =  l  &&  (l = 0),
    void 0   == =  h  &&  (h = 0);
    var c = []
    ,
    p = new u.DecoraitonReference(0)
    ,
    d = new u.DecoraitonReference(1)
    ,
    f = new u.DecoraitonReference(2)
    ,
    g = new u.DecoraitonReference(3)
    ,
    y = new u.DecoraitonReference(3, u.decorationComponentReferenceType.edgeMiddle)
    ,
    m = new u.DecoraitonReference(1, u.decorationComponentReferenceType.edgeMiddle)
    ,
    v = new u.DecoraitonReference(0, u.decorationComponentReferenceType.edgeMiddle)
    ,
    w = new u.DecoraitonReference(2, u.decorationComponentReferenceType.edgeMiddle);
    if (0 < e  &&  0 < t)
    for (var b = 0; b < t; b++) {

        var S = (b + 1) * e;
        c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(S, 0), p), new u.DecoraitonReferencePoint(s.default.point(S, 0), f)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(-S, 0), d), new u.DecoraitonReferencePoint(s.default.point(-S, 0), g))]))
    }
if (0 < l  &&  l % 2  ==  1) {

    if (c.push(new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, 0), y), new u.DecoraitonReferencePoint(s.default.point(0, 0), m))),
    0 < h)
    for (b = 1; b  <=  (l - 1) / 2; b++) {

        var _ = b * h;
        c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(-_, 0), y), new u.DecoraitonReferencePoint(s.default.point(-_, 0), m)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(_, 0), y), new u.DecoraitonReferencePoint(s.default.point(_, 0), m))]))
    }
} else if (0 < l  &&  l % 2  ==  0  &&  0 < h)
for (b = 0; b < l / 2; b++)
c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(-(_ = b * h + h / 2), 0), y), new u.DecoraitonReferencePoint(s.default.point(-_, 0), m)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(_, 0), y), new u.DecoraitonReferencePoint(s.default.point(_, 0), m))]));
if (0 < n)
for (b = 0; b < r; b++)
c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, S = (b + 1) * n), p), new u.DecoraitonReferencePoint(s.default.point(0, S), d)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, -S), f), new u.DecoraitonReferencePoint(s.default.point(0, -S), g))]));
if (0 < o  &&  o % 2  ==  1) {

    if (c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, 0), v), new u.DecoraitonReferencePoint(s.default.point(0, 0), w))])),
    0 < a)
    for (b = 0; b < (o - 1) / 2; b++)
    c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, _ = (b + 1) * a), v), new u.DecoraitonReferencePoint(s.default.point(0, _), w)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, -_), v), new u.DecoraitonReferencePoint(s.default.point(0, -_), w))]))
} else if (0 < o  &&  o % 2  ==  0  &&  0 < a)
for (b = 0; b < o / 2; b++)
c.push.apply(c, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, _ = b * a + a / 2), v), new u.DecoraitonReferencePoint(s.default.point(0, _), w)), new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, -_), v), new u.DecoraitonReferencePoint(s.default.point(0, -_), w))]));
return c
}
,
p.prototype.createPrairie = function() {

    var e = this.createPrairieComponents(120, 1, 120, 1, 0, 100, 0, 100);
    e = new u.DecorationBarPrairie(e);
    return e.verEdgeSep = 120,
    e.verEdgeCount = 1,
    e.horEdgeCount = 1,
    e.horEdgeSep = 120,
    e.middleCount = 0,
    e.middleSep = 100,
    e.vMiddleCount = 0,
    e.vMiddleSep = 100,
    e
}
,
p.prototype.createChineseHorizontalBars = function(e, t, n) {

    var r = []
    ,
    o = new u.DecoraitonReference(0, u.decorationComponentReferenceType.edgeMiddle)
    ,
    a = new u.DecoraitonReference(2, u.decorationComponentReferenceType.edgeMiddle)
    ,
    l = .5 * e;
    return 1   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(t, 0), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(-t, 0), o))])) : 2   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n), o), new u.DecoraitonReferencePoint(s.default.point(-t, n), o))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n), a), new u.DecoraitonReferencePoint(s.default.point(t, -n), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n), a), new u.DecoraitonReferencePoint(s.default.point(t, n), a))])) : 3   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * l), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(t, 0), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, n * l), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * l), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(-t, 0), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * l), o))])) : 4   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * l), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, n * l), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * l), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * l), o))])) : 5   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * l), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(t, 0), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, n * l), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * l), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(-t, 0), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * l), o))])) : 6   == =  e  &&  r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * l), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 2)), a), new u.DecoraitonReferencePoint(s.default.point(t, -n * (l - 2)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 2)), a), new u.DecoraitonReferencePoint(s.default.point(t, n * (l - 2)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), a), new u.DecoraitonReferencePoint(s.default.point(t, n * (l - 1)), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), a), new u.DecoraitonReferencePoint(s.default.point(t, n * l), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * l), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, -n * (l - 2)), o), new u.DecoraitonReferencePoint(s.default.point(-t, -n * (l - 2)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 2)), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * (l - 2)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * (l - 1)), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * (l - 1)), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, n * l), o), new u.DecoraitonReferencePoint(s.default.point(-t, n * l), o))])),
    r
}
,
p.prototype.createChineseVerticalBars = function(e, t, n) {

    var r = []
    ,
    o = new u.DecoraitonReference(3, u.decorationComponentReferenceType.edgeMiddle)
    ,
    a = new u.DecoraitonReference(1, u.decorationComponentReferenceType.edgeMiddle)
    ,
    l = .5 * e;
    return 1   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(0, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(0, -t), o))])) : 2   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n, 0), a), new u.DecoraitonReferencePoint(s.default.point(-n, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n, 0), a), new u.DecoraitonReferencePoint(s.default.point(n, t), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n, 0), o), new u.DecoraitonReferencePoint(s.default.point(-n, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n, 0), o), new u.DecoraitonReferencePoint(s.default.point(n, -t), o))])) : 3   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * l, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(0, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(n * l, t), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * l, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(0, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(n * l, -t), o))])) : 4   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * l, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(n * l, t), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * l, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(n * l, -t), o))])) : 5   == =  e ? r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * l, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), a), new u.DecoraitonReferencePoint(s.default.point(0, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(n * l, t), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * l, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(0, 0), o), new u.DecoraitonReferencePoint(s.default.point(0, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(n * l, -t), o))])) : 6   == =  e  &&  r.push.apply(r, i([new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * l, t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 2), 0), a), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 2), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 2), 0), a), new u.DecoraitonReferencePoint(s.default.point(n * (l - 2), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), a), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), t), a)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), a), new u.DecoraitonReferencePoint(s.default.point(n * l, t), a))], [new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * l, -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(-n * (l - 2), 0), o), new u.DecoraitonReferencePoint(s.default.point(-n * (l - 2), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 2), 0), o), new u.DecoraitonReferencePoint(s.default.point(n * (l - 2), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), 0), o), new u.DecoraitonReferencePoint(s.default.point(n * (l - 1), -t), o)), new u.DecorationPolyEdge(new u.DecoraitonReferencePoint(s.default.point(n * l, 0), o), new u.DecoraitonReferencePoint(s.default.point(n * l, -t), o))])),
    r
}
,
p.prototype.createColonialComponents = function(e, t) {

    void 0   == =  e  &&  (e = 0),
    void 0   == =  t  &&  (t = 0);
    var n = []
    ,
    r = new u.DecoraitonReference(0, u.decorationComponentReferenceType.edge)
    ,
    o = new u.DecoraitonReference(1, u.decorationComponentReferenceType.edge)
    ,
    a = new u.DecoraitonReference(2, u.decorationComponentReferenceType.edge)
    ,
    l = new u.DecoraitonReference(3, u.decorationComponentReferenceType.edge);
    if (0 < e)
    for (var h = 1 / (e + 1), c = 0; c < e; c++)
    n.push.apply(n, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point(0, (c + 1) * h), r), new u.DecoraitonReferencePoint(s.default.point(0, -(1 - (c + 1) * h)), a))]));
    if (0 < t)
    for (h = 1 / (t + 1),
    c = 0; c < t; c++)
    n.push.apply(n, i([new u.DecorationLine(new u.DecoraitonReferencePoint(s.default.point((c + 1) * h, 0), o), new u.DecoraitonReferencePoint(s.default.point(-(1 - (c + 1) * h), 0), l))]));
    return n
}
,
p.prototype.createDiamondComponents = function(e, t) {

    var n = []
    ,
    r = new u.DecoraitonReference(0, u.decorationComponentReferenceType.vertex)
    ,
    o = new u.DecoraitonReference(1, u.decorationComponentReferenceType.vertex)
    ,
    a = new u.DecoraitonReference(2, u.decorationComponentReferenceType.vertex)
    ,
    l = new u.DecoraitonReference(3, u.decorationComponentReferenceType.vertex)
    ,
    h = new u.DecoraitonReference(0, u.decorationComponentReferenceType.edge)
    ,
    c = new u.DecoraitonReference(1, u.decorationComponentReferenceType.edge)
    ,
    p = new u.DecoraitonReference(2, u.decorationComponentReferenceType.edge)
    ,
    d = new u.DecoraitonReference(3, u.decorationComponentReferenceType.edge)
    ,
    f = []
    ,
    g = []
    ,
    y = []
    ,
    m = [];
    if (e  <=  0  ||  t  <=  0)
    return [];
    for (var v = 1 / (e + 1), w = 1 / (t + 1), b = 0; b < e; b++)
    g.push(new u.DecoraitonReferencePoint(s.default.point((b + 1) * v, 0), c)),
    m.push(new u.DecoraitonReferencePoint(s.default.point(-(b + 1) * v, 0), d));
    for (b = 0; b < t; b++)
    f.push(new u.DecoraitonReferencePoint(s.default.point(0, (b + 1) * w), h)),
    y.push(new u.DecoraitonReferencePoint(s.default.point(0, -(b + 1) * w), p));
    var S = f.map((function(e) {

        return e
    }
)).reverse()
,
_ = y.map((function(e) {

    return e
}
)).reverse()
,
P = m.map((function(e) {

    return e
}
)).reverse()
,
x = i(f.map((function(e) {

    return {

        pt: e,
        idx: 0
    }
}
)), [{

        pt: new u.DecoraitonReferencePoint(s.default.point(), a),
        idx: 0
    }], g.map((function(e) {

return {

    pt: e,
    idx: 1
}
}
)))
,
D = i(P.map((function(e) {

    return {

        pt: e,
        idx: 3
    }
}
)), [{

        pt: new u.DecoraitonReferencePoint(s.default.point(), o),
        idx: 2
    }], _.map((function(e) {

return {

    pt: e,
    idx: 2
}
}
)))
,
T = x.length;
for (b = 0; b < T; b++)
n.push(new u.DecorationLineArbitrary(x[b].pt, D[b].pt, x[b].idx, D[b].idx));
var O = i(g.map((function(e) {

    return {

        pt: e,
        idx: 1
    }
}
)), [{

        pt: new u.DecoraitonReferencePoint(s.default.point(), l),
        idx: 1
    }], y.map((function(e) {

return {

    pt: e,
    idx: 2
}
}
)))
,
M = i(S.map((function(e) {

    return {

        pt: e,
        idx: 0
    }
}
)), [{

        pt: new u.DecoraitonReferencePoint(s.default.point(), r),
        idx: 0
    }], P.map((function(e) {

return {

    pt: e,
    idx: 3
}
}
)))
,
E = O.length;
for (b = 0; b < E; b++)
n.push(new u.DecorationLineArbitrary(O[b].pt, M[b].pt, O[b].idx, M[b].idx));
return n
}
,
p.prototype.createColonial = function() {

    var e = this.createColonialComponents(2, 2);
    e = new u.DecorationBarColonial(e);
    return e.horEdgeCount = 2,
    e.verEdgeCount = 2,
    e
}
,
p.prototype.createDiamond = function() {

    var e = this.createDiamondComponents(1, 1);
    e = new u.DecorationBarDiamond(e);
    return e.hPtCount = 1,
    e.vPtCount = 1,
    e
}
,
p.prototype.point = function(e, t) {

    void 0   == =  t  &&  (t = a.TopLeft);
    var n = new u.DecoraitonReference(t);
    e = e.clone();
    return t  ! ==   a.TopRight  &&  t  ! ==   a.BottomRight  ||  (e.x  *=  -1),
    t  ! ==   a.BottomLeft  &&  t  ! ==   a.BottomRight  ||  (e.y  *=  -1),
    new u.DecoraitonReferencePoint(s.default.point(e.x, e.y), n)
}
,
p.prototype.middlePoint = function(e, t) {

    void 0   == =  t  &&  (t = a.Left);
    var n = new u.DecoraitonReference(t, u.decorationComponentReferenceType.edgeMiddle);
    e = e.clone();
    return t   == =  a.Right  &&  (e.x  *=  -1),
    t   == =  a.Bottom  &&  (e.y  *=  -1),
    new u.DecoraitonReferencePoint(s.default.point(e.x, e.y), n)
}
,
p.prototype.ratioPoint = function(e, t, n, r) {

    void 0   == =  n  &&  (n = a.Left),
    void 0   == =  r  &&  (r = 0);
    var o = new u.DecoraitonReference(n, u.decorationComponentReferenceType.edge);
    n  ! ==   a.Top  &&  n  ! ==   a.Right  ||  (e = 1 - e,
    e  *=  -1),
    n   == =  a.Right  &&  (t  *=  -1),
    n   == =  a.Bottom  &&  (t  *=  -1);
    var l = [];
    return n   == =  a.Left  ||  n   == =  a.Right ? (l.push(t),
    l.push(e)) : (l.push(e),
    l.push(t)),
    new u.DecoraitonReferencePoint(s.default.point.apply(s.default, i(l)), o, r)
}
,
p.prototype.centerPoint = function(e) {

    var t = new u.DecoraitonReference(0, u.decorationComponentReferenceType.center);
    return new u.DecoraitonReferencePoint(s.default.point(e.x, e.y), t)
}
,
p.prototype.edge = function(e, t, n) {

    return new u.DecorationPolyEdge(this.point(e, n), this.point(t, n))
}
,
p.prototype.edges = function(e, t, n) {

    var r = this;
    return (n = void 0   == =  n ? [a.TopLeft, a.BottomLeft, a.TopRight, a.BottomRight] : n).map((function(n) {

        return r.edge(e, t, n)
    }
))
}
,
p.prototype.middleEdge = function(e, t, n, r) {

    return new u.DecorationPolyEdge(this.middlePoint(s.default.vector(e, n), r), this.middlePoint(s.default.vector(t, n), r))
}
,
p.prototype.middleEdges = function(e, t, n, r) {

    var i = this;
    return r.map((function(r) {

        return i.middleEdge(e, t, n, r)
    }
))
}
,
p.prototype.ratioEdge = function(e, t, n, r, i) {

    return new u.DecorationPolyEdge(this.ratioPoint(e, t, r, i = void 0   == =  i ? 0 : i), this.ratioPoint(e, n, r, i))
}
,
p.prototype.ratioEdges = function(e, t, n, r, i) {

    var o = this;
    return void 0   == =  i  &&  (i = 0),
    r.map((function(r) {

        return o.ratioEdge(e, t, n, r, i)
    }
))
}
,
p.prototype.centerEdge = function(e, t) {

    return new u.DecorationPolyEdge(this.centerPoint(e), this.centerPoint(t))
}
,
p.prototype.poly = function(e) {

    return new u.DecorationPoly([], e, e.map((function(e) {

        return "seg"
    }
)))
}
,
n = p;
function p() {

    var e = this;
    this.slines = {
    },
this.slines[h.ToolType.decoration_bar_chinese] = function() {

    return e.createChinese()
}
,
this.slines[h.ToolType.decoration_bar_chinese2] = function() {

    return e.createChinese2()
}
,
this.slines[h.ToolType.decoration_bar_chinese3] = function() {

    return e.createChinese3()
}
,
this.slines[h.ToolType.decoration_bar_chinese4] = function() {

    return e.createChinese4()
}
,
this.slines[h.ToolType.decoration_bar_prairie] = function() {

    return e.createPrairie()
}
,
this.slines[h.ToolType.decoration_bar_colonial] = function() {

    return e.createColonial()
}
,
this.slines[h.ToolType.decoration_bar_diamond] = function() {

    return e.createDiamond()
}
,
this.slines[h.ToolType.decoration_bar_semi_arc] = function() {

    return e.createSemiArc()
}
}
t.DecorationBarCreator = n,
(n = a = a  ||  {
})[n.TopLeft = 0] = "TopLeft",
n[n.TopRight = 1] = "TopRight",
n[n.BottomLeft = 2] = "BottomLeft",
n[n.BottomRight = 3] = "BottomRight",
n[n.Left = 0] = "Left",
n[n.Bottom = 1] = "Bottom",
n[n.Right = 2] = "Right",
n[n.Top = 3] = "Top"
}
