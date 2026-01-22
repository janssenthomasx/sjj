/**
 * Module: LoadKJL
 * Original ID: 299
 * Exports: LoadKJL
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
t.LoadKJL = void 0;
var a = o(n(0))
,
s = n(2)
,
l = n(13)
,
h = n(11)
,
c = n(1);
u.prototype.load = function(e) {

    var t = this
    ,
    n = this.shapeManager.displayTurningLabel
    ,
    r = this.shapeManager.withTurningFrame;
    this.shapeManager.displayTurningLabel = !0,
    this.shapeManager.withTurningFrame = !1;
    e = e.doorWindows;
    var o = []
    ,
    s = []
    ,
    h = [];
    return e.forEach((function(e) {

        try {

            var n, r, u, p, d, f, g = [];
            e.parts.some((function(e) {

                return t.kjlOutlineCategoryArr.includes(e.category)
            }
    )) ? (0  ! ==   (r = e.parts.filter((function(e) {

        return t.kjlZjlCategoryArr.includes(e.category)
    }
))).length  &&  (n = JSON.parse(e.parameters.find((function(e) {

    return "wallAngles"   == =  e.name
}
)).value)),
u = e.parts.filter((function(e) {

    return t.kjlOutlineCategoryArr.includes(e.category)
}
)),
p = [],
d = a.default.vector(),
u.forEach((function(e) {

    var t, i, o;
    p.push(e),
    n  &&  (t = n.find((function(t) {

        return t.aid   == =  e.id
    }
)))  &&  (i = t.aid + ", " + t.bid,
(o = r.find((function(e) {

    return e.parameters.find((function(e) {

        return "linkModelIds"   == =  e.name
    }
)).value   == =  i
}
)))  &&  (o.wallAngle = t.wallAngle,
p.push(o)))
}
)),
p.forEach((function(e) {

    var n, r, o;
    t.kjlOutlineCategoryArr.includes(e.category) ? (r = t.createWindow(e, d),
    g.push(r.custom),
    h.push.apply(h, i(r.glassInfos)),
    (n = e.parts.find((function(e) {

        return t.kjlLjjCategoryArr.includes(e.category)
    }
)))  &&  (o = (r = a.default.segment(a.default.point(parseFloat(n.profile2ds[0].p0.x.toFixed(1)), parseFloat(n.profile2ds[0].p0.y.toFixed(1))), a.default.point(parseFloat(n.profile2ds[0].p1.x.toFixed(1)), parseFloat(n.profile2ds[0].p1.y.toFixed(1)))).translate(d.invert())).tangentInStart().normalize().multiply(n.faceWidth),
(r = t.shapeManager.addConnector(r.middle()))  &&  (n.bgCode  &&  (s.push(n.bgCode),
r.attrs.code = n.bgCode),
r.resize(parseFloat(n.faceWidth.toFixed(1))),
r.updatePoly(),
d = d.subtract(o))),
l.ShapeActor.emitStructureChanged(t.view)) : t.kjlZjlCategoryArr.includes(e.category)  &&  (o = a.default.segment(a.default.point(parseFloat(e.profile2ds[0].p0.x.toFixed(1)), parseFloat(e.profile2ds[0].p0.y.toFixed(1))), a.default.point(parseFloat(e.profile2ds[0].p1.x.toFixed(1)), parseFloat(e.profile2ds[0].p1.y.toFixed(1)))).translate(d.invert()),
(o = t.shapeManager.addCornerJoiner(o.middle()))  &&  (e.bgCode  &&  (s.push(e.bgCode),
o.attrs.code = e.bgCode),
o.updateSkewAngle(e.wallAngle, t.view, c.SkewPartEnum.TopView),
o.resize(parseFloat(e.faceWidth.toFixed(1))),
o.updatePoly(),
d = d.subtract(a.default.vector(-e.faceWidth, 0))))
}
))) : (f = t.createWindow(e),
g.push(f.custom),
h.push.apply(h, i(f.glassInfos)),
l.ShapeActor.emitStructureChanged(t.view)),
o.push({

    drawingData: t.shapeManager.serialize(),
    img: t.shapeManager.toData(),
    custom: g,
    coupleCodes: Array.from(new Set(s)),
    glassCodes: Array.from(new Set(h)),
    error: ""
})
} catch (e) {

o.push({

    drawingData: "",
    img: "",
    custom: "",
    coupleCodes: [],
    glassCodes: [],
    error: ("" + e).split(/\r?\n/)[0]
})
}
t.shapeManager.clear()
}
)),
this.shapeManager.withTurningFrame = r,
this.shapeManager.displayTurningLabel = n,
o
}
,
u.prototype.createWindow = function(e, t) {

    var n = this;
    void 0   == =  t  &&  (t = a.default.vector());
    var r = e.doorWindowType
    ,
    o = e.parts
    ,
    l = e.parameters
    ,
    u = l.find((function(e) {

        return "H"   == =  e.name
    }
)).value
,
p = (new a.default.Matrix).scale(1, -1).translate(0, -u)
,
d = []
,
f = []
,
g = o.filter((function(e) {

    return n.kjlFrameCategoryArr.includes(e.category)
}
))
,
y = o.filter((function(e) {

    return n.kjlMullionCategoryArr.includes(e.category)
}
))
,
m = o.filter((function(e) {

    return n.kjlSashCategoryArr.includes(e.category)  ||  n.kjlScreenCategoryArr.includes(e.category)  ||  n.kjlDoublesashArr.includes(e.category)  ||  n.kjlSlideCategoryArr.includes(e.category)
}
))
,
v = o.filter((function(e) {

    return n.kjlZhkCategoryArr.includes(e.category)
}
));
o.filter((function(e) {

    return n.kjlGlassCategoryArr.includes(e.category)
}
)).forEach((function(e) {

    e = e.parts.find((function(e) {

        return 2070   == =  e.category
    }
)),
e  &&  e.bgCode  &&  f.push(e)
}
));
var w,
b,
S,
_ = g.map((function(e) {

    var n = e.profile2ds[0];
    if ("ARC2"  ! ==   n.tp)
    return {

        edge: a.default.segment(a.default.point(parseFloat(n.p0.x.toFixed(1)), parseFloat(n.p0.y.toFixed(1))), a.default.point(parseFloat(n.p1.x.toFixed(1)), parseFloat(n.p1.y.toFixed(1)))).transform(p).translate(t),
        modelId: e.id
    };
var r = n.circle;
return {

    edge: a.default.arc(a.default.point(parseFloat(r.c.x.toFixed(1)), parseFloat(r.c.y.toFixed(1))), parseFloat(r.r.toFixed(1)), n.s, n.e).transform(p).translate(t),
    modelId: e.id
}
}
)),
P = _.concat(),
x = JSON.parse(l.find((function(e) {

    return "produce"   == =  e.name
}
)).value),
D = x.crafts,
T = (e = x.profile,
u = x.customCode,
o = x.customParam,
[]),
O = [],
M = D.length,
E = [],
I = [];
e.length > M ? (e.forEach((function(e) {

    var t = a.default.point(parseFloat(e.startPoint._x.toFixed(1)), parseFloat(e.startPoint._y.toFixed(1)))
    , n = a.default.point(parseFloat(e.endPoint._x.toFixed(1)), parseFloat(e.endPoint._y.toFixed(1)))
    , r = a.default.segment(t, n);
    t = a.default.line(t, n).standard,
    n = h.Direction.Down;
    a.default.Utils.EQ_0(t[0])  &&  (n = a.default.Utils.EQ_0(t[2]) ? h.Direction.Down : h.Direction.Up),
    a.default.Utils.EQ_0(t[1])  &&  (n = a.default.Utils.EQ_0(t[2]) ? h.Direction.Left : h.Direction.Right),
    e.isVirtual  &&  E.push(n),
    I.push({

        edge: r,
        modelId: e.modelId,
        direction: n
    })
}
)),
w = [h.Direction.Left, h.Direction.Down, h.Direction.Right, h.Direction.Up],
b = I.sort((function(e, t) {

    return w.indexOf(e.direction) - w.indexOf(t.direction)
}
)),
S = b.length,
b.forEach((function(e, t) {

    var r, i, o, l = s.EdgeJointWay.Default, h = D.find((function(t) {

        return t.modelId   == =  e.modelId
    }
));
P.splice(P.findIndex((function(t) {

    return t.modelId   == =  e.modelId
}
)), 1),
h  &&  0  ! ==   h.startConnectType  &&  (""   == =  (i = b[(t + S - 1) % S]).modelId  ||  (o = i.edge,
r = n.checkHv(h.edge, o),
2   == =  h.startConnectType ? (l = "h"   == =  r.fst ? s.EdgeJointWay.Vertical : s.EdgeJointWay.Horizontal,
t = I.find((function(t) {

    return t.modelId   == =  e.modelId
}
)),
i = a.default.line(t.edge.start, t.edge.end),
o = a.default.line(o.start, o.end),
t.edge = a.default.segment(i.intersect(o)[0], t.edge.end)) : 1   == =  h.startConnectType  &&  (l = "h"   == =  r.fst ? s.EdgeJointWay.Horizontal : s.EdgeJointWay.Vertical)),
O.push(l)),
T.push(e.edge)
}
)),
T = T.map((function(e) {

    return e.transform(p).translate(t)
}
)),
k = new c.SingleTrackPolygon(a.default.point(), E, T),
1   == =  r  &&  1   == =  E.length  &&  E[0]   == =  h.Direction.Down  &&  (x = l.find((function(e) {

    return "SWDJ"   == =  e.name
}
)).value,
e = parseInt(l.find((function(e) {

    return "DJGD"   == =  e.name
}
)).value, 10),
k instanceof c.SingleTrackPolygon  &&  x  &&  k.pullingHeight.set(h.Direction.Down, e))) : (D.forEach((function(e, t) {

    var r, i, o, l, h = _.find((function(t) {

        return t.modelId   == =  e.modelId
    }
));
void 0  ! ==   h  &&  (P.splice(P.findIndex((function(t) {

    return t.modelId   == =  e.modelId
}
)), 1),
r = s.EdgeJointWay.Default,
h.edge instanceof a.default.Segment  &&  (0  ! ==   e.startConnectType  &&  (i = _.find((function(e) {

    return e.modelId   == =  D[(t + M - 1) % M].modelId
}
)).edge,
l = n.checkHv(h.edge, i),
2   == =  e.startConnectType ? (r = "h"   == =  l.fst ? s.EdgeJointWay.Vertical : s.EdgeJointWay.Horizontal,
o = a.default.line(h.edge.start, h.edge.end),
i = a.default.line(i.start, i.end),
h.edge = a.default.segment(o.intersect(i)[0], h.edge.end)) : 1   == =  e.startConnectType  &&  (r = "h"   == =  l.fst ? s.EdgeJointWay.Horizontal : s.EdgeJointWay.Vertical)),
2   == =  e.endConnectType  &&  (o = a.default.line(h.edge.start, h.edge.end),
l = _.find((function(e) {

    return e.modelId   == =  D[(t + 1) % M].modelId
}
)).edge,
l = a.default.line(l.start, l.end),
h.edge = a.default.segment(h.edge.start, o.intersect(l)[0]))),
T.push(h.edge),
O.push(r))
}
)),
k = new c.WinPolygon(T));
var C = this.shapeManager.add(k)
,
k = g[0].parameters.find((function(e) {

    return "H"   == =  e.name
}
)).value * Math.sqrt(3);
g = y.map((function(e) {

    return e = e.profile2ds,
    {

        seg: a.default.segment(a.default.point(parseFloat(e[0].p0.x.toFixed(1)), parseFloat(e[0].p0.y.toFixed(1))), a.default.point(parseFloat(e[0].p1.x.toFixed(1)), parseFloat(e[0].p1.y.toFixed(1)))).transform(p).translate(t),
        stDock: !1,
        edDock: !1
    }
}
));
0  ! ==   P.length  &&  (y = P.map((function(e) {

    return {

        seg: a.default.segment(e.edge.start, e.edge.end),
        stDock: !1,
        edDock: !1
    }
}
)),
g.push.apply(g, i(y))),
this.sortKjlMullionLines(g, T, k).forEach((function(e) {

    C.addMullion(a.default.line(e.middle(), e.tangentInStart().rotate90CW())),
    C.mulManager.toJSON(),
    C.draw(n.view)
}
));
v = v.map((function(e) {

    var n = e.profile2ds[0];
    return "ARC2"  ! ==   n.tp ? a.default.segment(a.default.point(parseFloat(n.p0.x.toFixed(1)), parseFloat(n.p0.y.toFixed(1))), a.default.point(parseFloat(n.p1.x.toFixed(1)), parseFloat(n.p1.y.toFixed(1)))).transform(p).translate(t) : (e = n.circle,
    a.default.arc(a.default.point(parseFloat(e.c.x.toFixed(1)), parseFloat(e.c.y.toFixed(1))), parseFloat(e.r.toFixed(1)), n.s, n.e).transform(p).translate(t))
}
));
var j = new c.WinPolygon(v);
m.forEach((function(e) {

    var o = e.profile2ds
    , s = e.parameters
    , l = [];
    o.forEach((function(e) {

        e = a.default.point(e.p0.x, e.p0.y),
        l.push(e)
    }
));
var u, d, g, y, m, v = new a.default.Polygon(l).box.center.transform(p).translate(t);
if (n.kjlDoublesashArr.includes(e.category))
e.parts.some((function(e) {

    return n.kjlSashCategoryArr.includes(e.category)
}
))  &&  (C.addDoubleSash(v),
d = e.parts.filter((function(e) {

    return n.kjlSashCategoryArr.includes(e.category)
}
)),
u = C.sashManager.doubleSashes.find((function(e) {

    return e.type   == =  c.ShapeType.DoubleSash  &&  e.polygon.contains(v)
}
)),
d.forEach((function(e, t) {

    n.PushSash_set(e.parts, e.parameters, u.sashes[t]),
    e = e.parts.filter((function(e) {

        return 2070   == =  e.category
    }
)),
f.push.apply(f, i(e))
}
)),
u.withTurningFrame = !!j.contains(v),
u.updatePoly()),
e.parts.some((function(e) {

    return n.kjlScreenCategoryArr.includes(e.category)
}
))  &&  (C.addDoubleSash(v, c.ShapeType.DoubleScreen),
d = e.parts.filter((function(e) {

    return n.kjlScreenCategoryArr.includes(e.category)
}
)),
g = C.sashManager.doubleSashes.find((function(e) {

    return e.type   == =  c.ShapeType.DoubleScreen  &&  e.polygon.contains(v)
}
)),
d.forEach((function(e, t) {

    n.PushSash_set(e.parts, e.parameters, g.sashes[t])
}
)),
g.updatePoly()),
e.parts.some((function(e) {

    return n.kjlSashCategoryArr.includes(e.category)
}
))  &&  ((m = C.sashManager.doubleSashes.find((function(e) {

    return e.type   == =  c.ShapeType.DoubleSash  &&  e.polygon.contains(v)
}
))).isDoor = 1   == =  r,
y = e.parameters.find((function(e) {

    return "windowPushOrPull"   == =  e.name
}
)).value,
m.openToward = n.kjlPushOrPullMap[y],
m.updatePoly()),
e.parts.some((function(e) {

    return n.kjlScreenCategoryArr.includes(e.category)
}
))  &&  ((y = C.sashManager.doubleSashes.find((function(e) {

    return e.type   == =  c.ShapeType.DoubleScreen  &&  e.polygon.contains(v)
}
))).isDoor = 1   == =  r,
m = e.parameters.find((function(e) {

    return "gauzePushOrPull"   == =  e.name
}
)).value,
y.openToward = n.kjlPushOrPullMap[m],
y.updatePoly());
else if (n.kjlSashCategoryArr.includes(e.category)) {

    C.addSash(v);
    var w = j.contains(v)
    , b = C.sashManager.sashes.find((function(e) {

        return e.polygon.contains(v)
    }
));
n.PushSash_set(e.parts, s, b, w),
b.isDoor = 1   == =  r,
w = e.parts.filter((function(e) {

    return 2070   == =  e.category
}
)),
f.push.apply(f, i(w))
} else if (n.kjlScreenCategoryArr.includes(e.category))
C.addSash(v, c.ShapeType.Screen),
b = C.sashManager.sashes.find((function(e) {

    return e.polygon.contains(v)
}
)),
n.PushSash_set(e.parts, s, b),
b.isDoor = 1   == =  r;
else if (n.kjlSlideCategoryArr.includes(e.category)) {

    if (w = e.parameters.find((function(e) {

        return "gridRegion"   == =  e.name
    }
)).value,
s = parseInt(w.split("-")[0], 10),
b = parseInt(w.split("-")[1], 10),
w = e.parts.map((function(e) {

    var t = JSON.parse(e.parameters.find((function(e) {

        return "cellPosition"   == =  e.name
    }
)).value)
, r = c.ShapeType.Glass;
return n.kjlSlideScreenCategoryArr.includes(e.category)  &&  (r = c.ShapeType.Screen),
{

    x: t.x,
    y: t.y,
    slideSashType: r
}
}
)),
w = n.kjlSlideMapping(s, b, w),
void 0   == =  w)
throw new Error("slide option not find!");
C.addSlide(v, w);
var S = C.sashManager.slides.find((function(e) {

    return e.polygon.contains(v)
}
));
S.isDoor = 1   == =  r,
e.parts.forEach((function(t) {

    var r = e.parts.filter((function(e) {

        return 2070   == =  e.category
    }
));
f.push.apply(f, i(r));
var o, a = JSON.parse(t.parameters.find((function(e) {

    return "cellPosition"   == =  e.name
}
)).value), s = (r = t.parameters.find((function(e) {

    return "openMode"   == =  e.name
}
)).value,
S.sashes.find((function(e) {

    return e.trackIndex   == =  a.y  &&  e.columnIndex   == =  a.x
}
)));
if (s.isFixed = !1,
s.updatePoly(),
s.draw(n.view),
"0"   == =  r ? (s.isFixed = !0,
s.updatePoly(),
s.draw(n.view)) : (s.hardwareManager.openDirection = n.openModeMap.get(parseInt(r, 10)),
s.hardwareManager.updatePoly(),
s.hardwareManager.draw(n.view)),
s.hardwareManager.locks.forEach((function(e) {

    return s.remove(e)
}
)),
s.hardwareManager.locks = [],
t.parts.some((function(e) {

    return 2249   == =  e.category  ||  2250   == =  e.category  ||  2243   == =  e.category  ||  2248   == =  e.category
}
))) {

    S.appliedOption.items.forEach((function(e, t) {

        e.forEach((function(e, n) {

            e  &&  s.columnIndex   == =  n  &&  s.trackIndex   == =  t  &&  (o = e)
        }
))
}
));
var l = S.expandHorizontally ? [h.Direction.Left, h.Direction.Right] : [h.Direction.Up, h.Direction.Down];
o  &&  1   == =  o.defaultLocks.length  &&  (l = o.defaultLocks);
for (var u = 0; u < 1; u++) {

    var p = c.Handle.lock(s.hardwareManager);
    p.edgeIndex = h.EdgeFinder.Instance.findIndex(l[u], s.polygon),
    p.updatePoly(),
    p.draw(n.view),
    s.hardwareManager.locks.push(p)
}
}
}
))
}
C.mulManager.toJSON()
}
)),
C.polygon.edges.forEach((function(e, t) {

    C.frameManager.ejw[t] = O[t]
}
)),
C.frameManager.recreated(C.polygon, this.view),
C.draw(this.view),
m = l.find((function(e) {

    return "materialBrandGoodId"   == =  e.name
}
)).value,
l = l.find((function(e) {

    return "materialBrandGoodIdB"   == =  e.name
}
)).value,
f.forEach((function(e) {

    var n, r = e.bgCode;
    void 0  ! ==   e.code  &&  (e = e.profile2ds,
    n = [],
    e.forEach((function(e) {

        return n.push(a.default.point(e.p0.x, e.p0.y))
    }
)),
e = new a.default.Polygon(n).box.center.transform(p).translate(t),
d.push({

    glassCode: r,
    center: e
}))
}
)),
this.kjlGlassSet(d, C);
var F = [];
return d.forEach((function(e) {

    return F.push(e.glassCode)
}
)),
{

    frame: C,
    custom: {

        customCode: u,
        customParam: o,
        outcolor: l,
        incolor: m
    },
glassInfos: F
}
}
,
u.prototype.PushSash_set = function(e, t, n, r) {

    void 0   == =  r  &&  (r = !1);
    var i = t.find((function(e) {

        return "windowOpenDirection"   == =  e.name
    }
))
,
o = t.find((function(e) {

    return "pushOrPull"   == =  e.name
}
));
t = t.find((function(e) {

    return "PJFS"   == =  e.name
}
));
n.hardwareManager.openDirection = this.kjlOpenDirectionMap.get(parseInt(i.value, 10)),
n.hardwareManager.openToward = this.kjlPushOrPullMap[o.value],
n.hardwareManager.updatePoly(),
n.withTurningFrame = r,
o = n.siblingSash,
o  &&  (o.withTurningFrame = r,
o.updatePoly(),
o.draw(this.view)),
n.jointWay = this.PJGYMap[parseInt(void 0   == =  t ? 0 : t.value, 10)],
n.updatePoly()
}
,
u.prototype.sortKjlMullionLines = function(e, t, n) {

    var r = []
    ,
    i = []
    ,
    o = e.concat();
    return 1   == =  o.length ? r.push(o[0].seg) : (e.forEach((function(e) {

        var o, s, l;
        e.stDock  ||  (o = e.seg.tangentInEnd().normalize().multiply(n),
        l = t.some((function(t) {

            return 0  ! ==   a.default.segment(e.seg.start.translate(o), e.seg.end).intersect(t).length
        }
)),
e.stDock = l),
e.edDock  ||  (s = e.seg.tangentInStart().normalize().multiply(n),
l = t.some((function(t) {

    return 0  ! ==   a.default.segment(e.seg.start, e.seg.end.translate(s)).intersect(t).length
}
)),
e.edDock = l),
e.stDock  &&  e.edDock  &&  (r.push(e.seg),
i.push(e.seg))
}
)),
e = e.filter((function(e) {

    return -1   == =  i.indexOf(e.seg)
}
)),
t = t.concat(i),
r.length < o.length  &&  (r = r.concat(this.sortKjlMullionLines(e, t, n)))),
r
}
,
u.prototype.checkHv = function(e, t) {

    var n = 0
    ,
    r = 0;
    return e instanceof a.default.Segment  &&  (n = e.slope),
    e instanceof a.default.Arc  &&  (n = a.default.segment(e.start, e.middle()).slope),
    t instanceof a.default.Segment  &&  (r = t.slope),
    t instanceof a.default.Arc  &&  (r = a.default.segment(t.start, t.middle()).slope),
    n = n > Math.PI ? n - Math.PI : n,
    r = r > Math.PI ? r - Math.PI : r,
    Math.abs(n - Math.PI / 2) > Math.abs(r - Math.PI / 2) ? {

        fst: "h",
        scd: "v"
    } : {

    fst: "v",
    scd: "h"
}
}
,
u.prototype.kjlSlideMapping = function(e, t, n) {

    var r = h.SlideOptions.Ins.options
    ,
    i = r.filter((function(n) {

        return n.columnsCount   == =  e  &&  n.tracksCount   == =  t  &&  !1   == =  n.isVerticalSlide
    }
));
return n.forEach((function(e) {

    i = i.filter((function(t) {

        return void 0  ! ==   t.items[e.y][e.x]  &&  t.items[e.y][e.x].fill   == =  e.slideSashType  &&  !t.items[e.y][e.x].hidden
    }
))
}
)),
0  ! ==   i.length ? r.findIndex((function(e) {

    return e   == =  i[0]
}
)) : void 0
}
,
u.prototype.kjlGlassSet = function(e, t) {

    i(t.mulManager.glasses.flat(), t.sashManager.allSashes.flat().map((function(e) {

        return e.mulManager.glasses
    }
)).flat()).forEach((function(t) {

    e.forEach((function(e) {

        t.polygon.contains(e.center)  &&  Object.assign(t.glassSpec, {

            customAttrs: {

                code: e.glassCode
            }
    })
}
))
}
))
}
,
n = u;
function u(e, t) {

    this.openModeMap = new Map([[0, l.OpenDirection.Custom], [2, l.OpenDirection.Left], [3, l.OpenDirection.Right]]),
    this.PJGYMap = [s.EdgeJointWay.Default,
        s.EdgeJointWay.Vertical,
        s.EdgeJointWay.Horizontal],
    this.kjlOpenDirectionMap = new Map([[0, l.OpenDirection.Left], [1, l.OpenDirection.Right], [2, l.OpenDirection.Up], [3, l.OpenDirection.Down], [5, l.OpenDirection.None], [6, l.OpenDirection.Left_With_Up], [7, l.OpenDirection.Left_With_Down], [8, l.OpenDirection.Right_With_Up], [9, l.OpenDirection.Right_With_Down]]),
    this.kjlPushOrPullMap = [l.OpenToward.Inward,
        l.OpenToward.Outward],
    this.kjlOutlineCategoryArr = [2080,
        2103,
        2104,
        2356,
        2134,
        2151],
    this.kjlFrameCategoryArr = [2072,
        2107,
        2106,
        2108,
        2109,
        2110,
        2111],
    this.kjlMullionCategoryArr = [2073,
        2074],
    this.kjlDoublesashArr = [2198],
    this.kjlSashCategoryArr = [2112,
        2336],
    this.kjlScreenCategoryArr = [2113,
        2337],
    this.kjlSlideCategoryArr = [2132],
    this.kjlSlideSashCategoryArr = [2115],
    this.kjlSlideScreenCategoryArr = [2116],
    this.kjlZhkCategoryArr = [2179,
        2094],
    this.kjlZjlCategoryArr = [713,
        2118],
    this.kjlLjjCategoryArr = [2119],
    this.kjlGlassCategoryArr = [2079],
    this.shapeManager = e,
    this.view = t
}
t.LoadKJL = n
}
