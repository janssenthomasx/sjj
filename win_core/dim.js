/**
 * Module: Dim
 * Original ID: 349
 * Exports: Dim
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
a = this  &&  this.__values  ||  function(e) {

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
s = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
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
t.Dim = void 0;
var h,
c = l(n(0)),
u = n(5),
p = n(8),
d = n(11),
f = n(7),
g = n(82),
y = n(17),
m = n(2),
v = n(1);
h = v.Shape,
i(w, h),
Object.defineProperty(w.prototype, "box", {

    get: function() {

        var e = new c.default.Box;
        return this.diMgr.visualDims.forEach((function(t) {

            t.lines.forEach((function(n) {

                var r;
                e = e.merge(n.box),
                t.dimSeg  &&  (r = t.dimSeg.middle(),
                n = t.dimSeg.tangentInStart().rotate90CW(),
                e = (e = e.merge(r.translate(n.multiply(p.DrawParams.Ins.dimFontH / 2)).box)).merge(r.translate(n.invert().multiply(p.DrawParams.Ins.dimFontH / 2)).box))
            }
    ))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
w.prototype.setFrameDimStatus = function(e, t, n) {

    e = this.diMgr.findFrameDim(e),
    e  &&  (e.dimShow = t,
    this.draw(n))
}
,
w.prototype.draw = function(e, t) {

    var n = this;
    void 0   == =  t  &&  (t = !1);
    var r = this.diMgr.visualDims;
    this.vshapes.slice(r.length).forEach((function(e) {

        return e.hide()
    }
)),
this.vshapes = this.vshapes.slice(0, r.length),
r.forEach((function(r, i) {

    t  ||  (r.displayLength = void 0);
    var o = i  >=  n.vshapes.length
    , a = r.lines
    , s = o ? p.Artisan.recycleShape(a, e) : n.vshapes[i]
    , l = "red";
    r.frameDim  &&  (l = m.ShapeColor.darkMode ? "yellow" : "blue"),
    r.innerMullionDim  &&  (l = m.ShapeColor.darkMode ? "yellow" : "blue"),
    s.setAttr("data", {

        segs: a,
        stroke: l,
        drag: !0,
        dimInfo: r
    }),
s.setAttr("robot", n),
s.setAttr("tool", u.ToolType.editDim),
o  &&  (n.vshapes[i] = s),
n.addToGroup([s]),
s.moveToTop()
}
))
}
,
w.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e),
    this.maxdMap.clear(),
    this.createDimInfo(),
    this.createDimShapes()
}
,
w.prototype.toJSON = function() {

    return {

        dims: this.diMgr.toJSON()
    }
}
,
w.prototype.deserialize = function(e) {

    var t = this;
    e  &&  e.dims  &&  (this.diMgr.clear(),
    this.maxdMap.clear(),
    e.dims.forEach((function(e) {

        return t.diMgr.add(v.DimInfo.deDim(e))
    }
)),
this.createDimInfo(!0))
}
,
w.prototype.hitTest = function(e) {

    var t = m.Utils.applyMatrixMultiply(this.topFrame.getParentMatrices());
    return this.polygon.clone().transform(t).contains(e)
}
,
w.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    h.prototype.recycle.call(this, !1),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
w.prototype.translate = function(e) {

    this.diMgr.translate(e),
    this.vshapes.forEach((function(t) {

        t.getAttr("data").segs = t.getAttr("data").segs.map((function(t) {

            return t.translate(e)
        }
))
}
))
}
,
w.prototype.createDimInfo = function(e) {

    var t,
    n,
    r,
    i,
    a,
    s,
    l = this;
    void 0   == =  e  &&  (e = !1),
    this.polygon.isEmpty  ||  (t = this.polygon.initDimInfo(),
    this.host instanceof v.Frame  &&  this.checkDirty()  &&  (e ? t.forEach((function(e) {

        var t;
        (t = l.diMgr.findFrameDim(e.idx))  ||  (t = new v.DimInfo(e.idx),
        l.diMgr.add(t))
    }
)) : (this.diMgr.clear(),
t.forEach((function(e) {

    var t = l.diMgr.findFrameDim(e.idx);
    t  ||  (t = new v.DimInfo(e.idx),
    l.diMgr.add(t)),
    t.dimShow = e.dimShow
}
)))),
this.host instanceof v.Sash  &&  (t.forEach((function(e) {

    return e.dimShow = !1
}
)),
this.diMgr.forEach((function(e) {

    e.frameDim  &&  (e.dimShow = !1)
}
))),
this.diMgr.forEach((function(e) {

    e.innerMullionDim  &&  (e.dimShow = !1)
}
)),
e  ||  this.diMgr.forEach((function(e) {

    e.mullionDim  &&  e.type  ! ==   g.DimType.MullionChordHeight  &&  (e.dimShow = !1)
}
)),
n = this.polygon.edges,
r = this.host.mulManager.bars,
this.host instanceof v.KfcSash  ||  this.host instanceof v.DoubleKfcSash  ||  (e  ||  this.removeDirtyMullionInfo(this.host.mulManager.dockMgrForDim),
this.host.mulManager.dockMgrForDim.forDoTask((function(i, a) {

    if (0  <=  i.pos) {

        var s = r.find((function(e) {

            return 0   == =  e.polygon.polyId.pos  &&  e.polygon.polyId.idx   == =  i.idx
        }
));
if (!(s  &&  s.polygon.mulShape instanceof c.default.Segment))
return m.DockTaskStatus.Continue;
if (!m.Utils.isHorizOrVer(s.polygon.mulShape))
return m.DockTaskStatus.Continue;
var h = o(l.host.mulManager.dockMgrForDim.getDockBars(i, l.host.topFrame), 2)
, u = h[0]
, p = h[1];
void 0  ! ==   u  &&  (u.polygon.contains(s.polygon.mulShape.start)  ||  (u = (h = o([p, u], 2))[0],
p = h[1])),
void 0  ! ==   p  &&  p.polygon.contains(s.polygon.mulShape.start)  &&  (u = (g = o([p, u], 2))[0],
p = g[1]);
var d = i.idx
, f = a.length + 1;
if (1   == =  f)
return m.DockTaskStatus.Continue;
var g = l.diMgr.findInnerMulDim(d, 0);
g  ||  (g = new v.InnerMullionDimInfo(d, 0),
l.diMgr.add(g)),
u  &&  u.polygon.mulShape instanceof c.default.Segment  &&  m.Utils.isHorizOrVer(u.polygon.mulShape) ? g.dimShow = !0 : g.dimShow = !1;
for (var y = 1; y < f - 1; y++) {

    var w = l.diMgr.findInnerMulDim(d, y);
    w  ||  (w = new v.InnerMullionDimInfo(d, y),
    l.diMgr.add(w)),
    w.dimShow = !0
}
return (g = l.diMgr.findInnerMulDim(d, f - 1))  ||  (g = new v.InnerMullionDimInfo(d, f - 1),
l.diMgr.add(g)),
p  &&  p.polygon.mulShape instanceof c.default.Segment  &&  m.Utils.isHorizOrVer(p.polygon.mulShape) ? g.dimShow = !0 : g.dimShow = !1,
m.DockTaskStatus.OK
}
return function() {

    var r = i.idx
    , o = n[r]
    , s = t.find((function(e) {

        return e.idx   == =  r
    }
));
if (s  &&  s.mulHide)
return m.DockTaskStatus.Continue;
if (o instanceof c.default.Arc)
return m.DockTaskStatus.Continue;
var h, u = a.length + 1;
if (e)
for (p = 0; p < u; p++)
(h = l.diMgr.findMulDim(r, p))  ||  (h = new v.MullionDimInfo(r, p),
l.diMgr.add(h));
else
for (var p = 0; p < u; p++)
(h = l.diMgr.findMulDim(r, p))  ||  (h = new v.MullionDimInfo(r, p),
l.diMgr.add(h)),
h.dimShow = !0;
m.DockTaskStatus.OK
}(),
m.DockTaskStatus.OK
}
)),
this.host instanceof v.Frame  &&  p.DrawParams.Ins.showInnerSpaceDim ? e  ||  (i = this.diMgr.allDims.filter((function(e) {

    return e.type   == =  g.DimType.Line
}
)),
a = this.diMgr.allDims.filter((function(e) {

    return e.type   == =  g.DimType.Mullion
}
)),
s = this.diMgr.allDims.filter((function(e) {

    return e.type   == =  g.DimType.InnerMullion
}
)),
i.forEach((function(e) {

    var t;
    l.host.mulManager.dockMgrForDim.hasEdgeData(e.edgeIdx)  ||  (void 0   == =  (t = l.diMgr.findInnerSpaceDim(e.edgeIdx, -1, g.InnerSpaceDimRefType.frame))  &&  (t = new g.InnerSpaceDimInfo(e.edgeIdx, -1, g.InnerSpaceDimRefType.frame),
    l.diMgr.add(t)),
    t.dimShow = !0)
}
)),
a.forEach((function(e) {

    var t = l.diMgr.findInnerSpaceDim(e.edgeIdx, e.mulDimIdx, g.InnerSpaceDimRefType.mullion);
    void 0   == =  t  &&  (t = new g.InnerSpaceDimInfo(e.edgeIdx, e.mulDimIdx, g.InnerSpaceDimRefType.mullion),
    l.diMgr.add(t)),
    t.dimShow = !0
}
)),
s.forEach((function(e) {

    var t = l.diMgr.findInnerSpaceDim(e.edgeIdx, e.mulDimIdx, g.InnerSpaceDimRefType.innermullion);
    void 0   == =  t  &&  (t = new g.InnerSpaceDimInfo(e.edgeIdx, e.mulDimIdx, g.InnerSpaceDimRefType.innermullion),
    l.diMgr.add(t)),
    t.dimShow = !0
}
))) : this.diMgr.allDims.filter((function(e) {

    return e.type   == =  g.DimType.InnerSpace
}
)).forEach((function(e) {

    return l.diMgr.remove(e)
}
)),
this.diMgr.sortMulDimInfo()))
}
,
w.prototype.removeDirtyMullionInfo = function(e) {

    var t,
    n,
    r = this,
    i = [];
    e.forDoTask((function(e, t) {

        if (e.pos < 0)
        for (var n = t.length + 1, r = 0; r < n; r++)
        i.push({

            edix: e.idx,
            midx: r
        });
    return m.DockTaskStatus.Continue
}
));
var o = [];
try {

    for (var s = a(this.diMgr.allDims), l = s.next(); !l.done; l = s.next()) {

        var h = l.value;
        h.type  ! ==   g.DimType.Mullion  &&  h.type  ! ==   g.DimType.InnerSpace  ||  o.push(h)
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (n = s.return)  &&  n.call(s)
} finally {

if (t)
throw t.error
}
}
o.forEach((function(e) {

    void 0   == =  i.find((function(t) {

        return t.edix   == =  e.edgeIdx  &&  t.midx   == =  e.mulDimIdx
    }
))  &&  r.diMgr.remove(e)
}
))
}
,
w.prototype.checkDirty = function() {

    return this.diMgr.frameCount  ! ==   this.polygon.edges.length
}
,
w.prototype.createDimShapes = function() {

    var e = this;
    this.odist = 0;
    var t = this.host.frameManager.allBars
    ,
    n = this.host.polygon.edges
    ,
    r = this.host
    ,
    i = this.host instanceof v.Sash
    ,
    o = r instanceof v.Frame  &&  r.mulManager.splitter.hasPullingHeight ? r.polygon.bottomEdgeIndexes : [];
    this.ensureAlignment(),
    this.diMgr.forEach((function(r) {

        var a = n[r.edgeIdx];
        r.frameDim ? i  ||  e.createFrameDim(r, t, a, o) : r.mullionDim ? r.type   == =  g.DimType.MullionChordHeight ? e.createMulChordHeight(r) : (a = (a = e.polygon.edges[r.edgeIdx])instanceof c.default.Segment  &&  m.Utils.isSegVertical(a),
        i  &&  !a  ||  e.createMulDim(r, o)) : r.mullionProjectionDim ? e.createMulProjectionDim(r) : r.innerMullionDim  &&  (i  ||  e.createInnerMulDim(r))
    }
)),
this.diMgr.forEach((function(t) {

    t.innerSpace  &&  e.createInnerSpaceDim(t, r, o)
}
)),
this.diMgr.filterDuplicate(this.host.topFrame),
this.host.topFrame.view.shapeManager.shapem.filter((function(t) {

    return 0  <=  t.id  &&  t.id  ! ==   e.host.topFrame.id
}
)).forEach((function(e) {

    e.dim.draw(e.view)
}
))
}
,
w.prototype.createFrameDim = function(e, t, n, r) {

    var i,
    o,
    a,
    s,
    l,
    h,
    u = this;
    this.host.polygon instanceof y.CirclePoly ? (i = (o = this.host.polygon.box).xmin - 500,
    i = c.default.segment(c.default.point(i, o.ymin), c.default.point(i, o.ymax)),
    this.createDim(e, i, t[0], i.tangentInStart())) : n instanceof c.default.Segment ? (e.isArc = !1,
    o = t.find((function(t) {

        return t.polyId.idx   == =  (e.edgeIdx + 1) % u.host.polygon.edges.length
    }
)),
l = r.some((function(t) {

    return t   == =  e.edgeIdx
}
)) ? p.DrawParams.Ins.dimFontH : 0,
this.createDim(e, n, o, n.tangentInStart(), l)) : n instanceof c.default.Arc  &&  !(this.host.polygon instanceof y.ThreeDimensionalArcPoly)  &&  (h = e instanceof v.ChordDimInfo ? (a = n.start,
s = n.end,
e.isArc = !1,
c.default.segment(a, s)) : (e.isArc = !0,
a = n.start,
s = n.end,
l = n.center,
i = c.default.segment(a, s),
h = n.middle(),
l = c.default.vector(h.x - l.x, h.y - l.y),
h = h.distanceTo(i)[0],
h = m.Utils.lineDirPt(c.default.line(a, l.rotate90CCW()), h, a),
c.default.segment(a, h)),
this.createDim(e, h, t[0], h.tangentInStart()))
}
,
w.prototype.createDim = function(e, t, n, r, i, o) {

    void 0   == =  i  &&  (i = 0),
    void 0   == =  o  &&  (o = !1);
    var a = v.SubFrame.findBy(this.host.topFrame)
    ,
    s = this.polygon.orientation   == =  c.default.ORIENTATION.CCW ? t.tangentInStart().rotate90CW() : t.tangentInStart().rotate90CCW()
    ,
    l = 0
    ,
    h = 0
    ,
    u = i
    ,
    d = p.DrawParams.Ins.showInnerSpaceDim ? w.calcDist(t.slope, t.length) : 0;
    e instanceof g.InnerSpaceDimInfo ? (u  +=  d,
    a  &&  (u  +=  a.profileSize + 60),
    i = this.polygon.orientation,
    e.refType   == =  g.InnerSpaceDimRefType.innermullion  &&  (i = o ? c.default.ORIENTATION.CW : c.default.ORIENTATION.CCW),
    this.odist = this.odist < (l  +=  u) ? l : this.odist,
    e.createDim(n, t, r, u, i, !1)) : (u  +=  d,
    l  +=  d,
    this.host.mulManager.dockMgrForDim.hasEdgeData(e.edgeIdx)  &&  (d = p.DrawParams.Ins.dimFontH / 2,
    l  +=  h = p.DrawParams.Ins.dimFontH + d,
    t = t.translate(s.multiply(h))),
    a  &&  (u  +=  a.profileSize + 60,
    l  +=  a.profileSize + 60),
    l  +=  h = p.DrawParams.Ins.dimFontH,
    t = t.translate(s.multiply(h)),
    this.odist = this.odist < l ? l : this.odist,
    e.createDim(n, t, r, u, this.polygon.orientation, !1))
}
,
w.prototype.createMulDim = function(e, t) {

    var n,
    r = this.host instanceof v.Sash,
    i = this.polygon.edges,
    o = this.host.mulManager.bars,
    a = i[e.edgeIdx],
    s = a.start.y > a.end.y,
    l = this.calcMaxd(e.edgeIdx);
    this.host instanceof v.Frame  &&  p.DrawParams.Ins.showInnerSpaceDim  &&  (l  +=  w.calcDist(0, 0)),
    this.parent  &&  (n = v.SubFrame.findBy(this.topFrame))  &&  (l  +=  n.profileSize + 60),
    l  +=  t.some((function(t) {

        return t   == =  e.edgeIdx
    }
)) ? p.DrawParams.Ins.dimFontH : 0,
this.odist = this.odist < l ? l : this.odist;
var h = this.host.mulManager.dockMgrForDim.getEdgeData(e.edgeIdx);
if (h  &&  0  ! ==   h.length) {

    for (var u, d = a.start, f = this, g = 0; g < h.length; g++) {

        var y = function(t) {

            var n = h[t];
            u = o.find((function(e) {

                return e.polygon.polyId.equalTo(n.idx)
            }
    )),
    f.host.mulManager.splitter.lines[n.idx.idx].equalSplit,
    m.EqualSplitType.None;
    var i = u.polygon.mulShape
    ,
    p = f.diMgr.findMulDim(e.edgeIdx, t);
    if (!p)
    throw new Error("diminfo not found");
    if (p = f.calcMulDist(a, i, u, p, n.pt),
    t   == =  e.mulDimIdx)
    return r  &&  !s  &&  0   == =  t  ||  (t = c.default.segment(d, p[1].start),
    c.default.Utils.EQ_0(t.length) ? e.createDim(u, t, c.default.vector(-998.998, -998.998), l, f.polygon.orientation, n.start) : e.createDim(u, t, t.tangentInStart(), l, f.polygon.orientation, n.start)),
    {

        value: void 0
    };
d = p[1].start
}(g);
if ("object"  ==  typeof y)
return y.value
}
e.mulDimIdx   == =  h.length  &&  (r  &&  s  ||  (t = c.default.segment(d, a.end),
c.default.Utils.EQ_0(t.length) ? e.createDim(u, t, c.default.vector(-998.998, -998.998), l, this.polygon.orientation, h[h.length - 1].start) : e.createDim(u, t, t.tangentInEnd(), l, this.polygon.orientation, h[h.length - 1].start)))
}
}
,
w.prototype.createMulChordHeight = function(e) {

    var t,
    n,
    r = this.host.mulManager.bars.find((function(t) {

        return t.polyId.idx   == =  e.edgeIdx  &&  t.polyId.pos   == =  e.mulDimIdx
    }
));
!r  ||  (n = r.polygon.mulShape)instanceof c.default.Arc  &&  (e.isArc = !0,
t = c.default.segment(n.start, n.end).middle(),
n = n.middle(),
n = c.default.segment(t, n),
e.createDim(r, n, n.tangentInStart(), 0, 0, !1))
}
,
w.prototype.createInnerSpaceDim = function(e, t, n) {

    var r,
    i;
    if (!(t instanceof v.Sash)) {

        var o = t.frameManager.bars;
        if (1   == =  t.innerPoly.length) {

            var l = t.innerPoly[0].edges[e.edgeIdx];
            if (l instanceof c.default.Segment) {

                var h = t.profileSizeManager.frame
                ,
                u = n.some((function(t) {

                    return t   == =  e.edgeIdx
                }
        ));
        if (h  +=  u ? p.DrawParams.Ins.dimFontH : 0,
        e.refType   == =  g.InnerSpaceDimRefType.frame) {

            e.isArc = !1;
            var f = l;
            t.polygon instanceof y.SingleTrackPolygon  &&  t.polygon.hidden.some((function(e) {

                return e   == =  d.Direction.Down
            }
    ))  &&  (n = d.EdgeFinder.Instance.findIndex2(d.Direction.Down, t.polygon),
    e.edgeIdx   == =  n  &&  (h  -=  2 * t.profileSizeManager.frame)),
    u  &&  t.polygon.isRectangle  &&  0   == =  t.mulManager.splitter.lines.length  &&  (f = f.translate(0, t.mulManager.splitter.pullingHeights[0].height)),
    this.createDim(e, f, o[(e.edgeIdx + 1) % o.length], l.tangentInStart(), h)
} else if (e.refType   == =  g.InnerSpaceDimRefType.mullion) {

if (o = e.mulDimIdx,
void 0  ! ==   (F = t.mulManager.dockMgrForDim.getEdgeData(e.edgeIdx))) {

    var w,
    b = c.default.line(l.start, l.end),
    S = (l = s([l.start], F.map((function(e) {

        return e.pt.projectionOn(b)
    }
)), [l.end]),
c.default.segment(l[o], l[o + 1])),
_ = void 0;
try {

    for (var P = a(t.mulManager.splitter.subs), x = P.next(); !x.done; x = P.next())
    if (!(T = x.value).IsMullion) {

        var D = T.edges;
        if (_ = D.find((function(e) {

            return e instanceof c.default.Segment  &&  S.contains(e.start)  &&  S.contains(e.end)
        }
)))
break
}
} catch (e) {

r = {

    error: e
}
} finally {

try {

    x  &&  !x.done  &&  (i = P.return)  &&  i.call(P)
} finally {

if (r)
throw r.error
}
}
if (!_)
try {

    for (var T, O = a(t.mulManager.splitter.subs), M = O.next(); !M.done; M = O.next())
    !function(t) {

        if (!t.IsMullion) {

            var n = t.edges;
            t = t.edDock.docks.findIndex((function(t, r) {

                return t.type   == =  m.DockType.Frame  &&  (t.id.idx   == =  e.edgeIdx  &&  (r = n[r].middle().projectionOn(b),
                S.contains(r)))
            }
    ));
    -1  ! ==   t  &&  (_ = c.default.segment(n[t].start.projectionOn(b), n[t].end.projectionOn(b)))
}
}(T = M.value)
} catch (e) {

A = {

    error: e
}
} finally {

try {

    M  &&  !M.done  &&  (R = O.return)  &&  R.call(O)
} finally {

if (A)
throw A.error
}
}
void 0  ! ==   _  &&  _ instanceof c.default.Segment  &&  void 0  ! ==   (j = this.diMgr.findMulDim(e.edgeIdx, e.mulDimIdx))  &&  void 0  ! ==   j.targetBar  &&  (w = e.mulDimIdx   == =  F.length ? _.tangentInEnd() : _.tangentInStart(),
this.createDim(e, _, j.targetBar, w, h))
}
} else {

var E,
I,
C,
k,
j,
F,
A,
L = new m.PolyId(e.edgeIdx, 0),
R = t.mulManager.bars.find((function(e) {

    return e.polyId.equalTo(L)
}
));
R  &&  void 0  ! ==   (E = this.diMgr.findInnerMulDim(e.edgeIdx, e.mulDimIdx))  &&  void 0  ! ==   E.targetBar  &&  (I = R.polygon,
A = (A = (A = t.mulManager.splitter.subs.filter((function(e) {

    return !e.IsMullion
}
)).map((function(e) {

    var t, n, r = e.edges;
    try {

        for (var i = a(r), o = i.next(); !o.done; o = i.next()) {

            var s = o.value;
            if (s instanceof c.default.Segment  &&  m.Utils.polyConcideSeg(I, s))
            return {

                poly: e,
                edge: s
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
return {

    poly: e
}
}
))).filter((function(e) {

    return e.edge
}
))).filter((function(e) {

    return !!E.targetBar  &&  m.Utils.polyCoincide(e.poly, E.targetBar.polygon)
}
)),
(C = E.dimSeg)  &&  (k = c.default.line(C.start, C.end),
(j = (A = A.filter((function(e) {

    return e = e.edge.middle().projectionOn(k),
    C.contains(e)
}
))).pop())  &&  (R = j.edge,
A = (R = -1   == =  C.tangentInStart().dot(R.tangentInStart()) ? R.reverse() : R).start.projectionOn(k),
R = R.end.projectionOn(k),
_ = c.default.segment(A, R),
R = j.poly.box.center.leftTo(c.default.line(A, R)),
void 0  ! ==   (F = t.mulManager.dockMgrForDim.getData(L))  &&  (w = e.mulDimIdx   == =  F.length ? _.tangentInEnd() : _.tangentInStart(),
this.createDim(e, _, E.targetBar, w, h, R)))))
}
}
}
}
}
,
w.prototype.createMulProjectionDim = function(e) {

    var t = this.polygon.edges
    ,
    n = this.host.mulManager.bars
    ,
    r = t[e.edgeIdx]
    ,
    i = (r = c.default.segment(r.start, r.end),
    w.calcDist(0, 0));
    if (this.odist = this.odist < i ? i : this.odist,
    t = this.host.mulManager.dockMgrForDim.getEdgeData(e.edgeIdx),
    t  &&  0  ! ==   t.length) {

        var o = c.default.segment(r.start, r.end)
        ,
        a = c.default.line(r.start, r.end)
        ,
        s = t.map((function(e) {

            return e.pt = e.pt.projectionOn(a),
            e
        }
));
s.sort((function(e, t) {

    var n = o.start;
    return e.pt.distanceTo(n)[0] - t.pt.distanceTo(n)[0]
}
));
for (var l, h = r.start, u = this, p = 0; p < s.length; p++) {

    var d = function(t) {

        var o = s[t]
        ,
        a = (l = n.find((function(e) {

            return e.polygon.polyId.equalTo(o.idx)
        }
))).polygon.mulShape
,
p = u.diMgr.findMulProjectionDim(e.edgeIdx, t);
if (!p)
throw new Error("diminfo not found");
if (p = u.calcMulDist(r, a, l, p, o.pt),
t   == =  e.mulDimIdx)
return t = c.default.segment(h, p[1].start),
c.default.Utils.EQ_0(t.length) ? e.createDim(l, t, c.default.vector(-998.998, -998.998), i, u.polygon.orientation, o.start) : e.createDim(l, t, t.tangentInStart(), i, u.polygon.orientation, o.start),
{

    value: void 0
};
h = p[1].start
}(p);
if ("object"  ==  typeof d)
return d.value
}
e.mulDimIdx   == =  s.length  &&  (t = c.default.segment(h, r.end),
c.default.Utils.EQ_0(t.length) ? e.createDim(l, t, c.default.vector(-998.998, -998.998), i, this.polygon.orientation, s[s.length - 1].start) : e.createDim(l, t, t.tangentInEnd(), i, this.polygon.orientation, s[s.length - 1].start))
}
}
,
w.prototype.getAdjustedLength = function(e, t) {

    var n,
    r = this,
    i = this.host.topFrame.profileSizeManager,
    o = {

        sash: i.sash,
        frame: i.frame,
        frameMullion: i.frameMullion
    };
if (this.host.type   == =  v.ShapeType.Sash ? (o.frame = i.sash,
o.frameMullion = i.sashMullion) : this.host.type   == =  v.ShapeType.Screen  &&  (o.frame = i.screen),
e.type   == =  m.DockType.Frame)
a = o.frame;
else if (e.type   == =  m.DockType.Mullion) {

    var a = o.frameMullion / 2;
    i = e.dockBar(this.host);
    if (i)
    if (n = t,
    r = r.host.mulManager.dockMgrForDim.getData(i.polyId).find((function(e) {

        return e.idx.equalTo(n.polyId)
    }
)).pt,
t = t.polygon.mulShape,
i.dimAlignment   == =  v.AlignTypeEnum.center)
a = o.frameMullion / 2;
else if (i.dimAlignment   == =  v.AlignTypeEnum.left)
a = m.Utils.isSegVertical(t) ? c.default.Utils.LE(t.middle().y, r.y) ? 0 : o.frameMullion : c.default.Utils.LE(t.middle().x, r.x) ? 0 : o.frameMullion;
else {

    if (i.dimAlignment  ! ==   v.AlignTypeEnum.right)
    throw new Error("unknown align");
    a = m.Utils.isSegVertical(t) ? c.default.Utils.LE(t.middle().y, r.y) ? o.frameMullion : 0 : c.default.Utils.LE(t.middle().x, r.x) ? o.frameMullion : 0
}
} else
a = e.type   == =  m.DockType.Sash ? o.sash : 0;
return a
}
,
w.prototype.growByEpDock = function(e) {

    var t = e.polygon.mulShape
    ,
    n = t.start.clone()
    ,
    r = t.end.clone()
    ,
    i = e.polygon.epDock;
    if (m.Utils.isSegVertical(t)) {

        if (m.Utils.isZero(n.y - r.y))
        return t;
        var o = (r.y - n.y) / Math.abs(r.y - n.y)
        ,
        a = this.getAdjustedLength(i.stDock, e);
        n.y  -=  o * a,
        a = this.getAdjustedLength(i.etDock, e),
        r.y  +=  o * a
    } else {

    if (m.Utils.isZero(n.x - r.x))
    return t;
    o = (r.x - n.x) / Math.abs(r.x - n.x),
    a = this.getAdjustedLength(i.stDock, e),
    n.x  -=  o * a,
    a = this.getAdjustedLength(i.etDock, e),
    r.x  +=  o * a
}
return c.default.segment(n, r)
}
,
w.prototype.createInnerMulDim = function(e) {

    var t = this.host.mulManager.bars
    ,
    n = t.find((function(t) {

        return 0   == =  t.polygon.polyId.pos  &&  t.polygon.polyId.idx   == =  e.edgeIdx
    }
));
if (n  &&  n.polygon.mulShape instanceof c.default.Segment) {

    var r = this.growByEpDock(n)
    ,
    i = this.host.mulManager.dockMgrForDim.getData(JSON.stringify(new m.PolyId(e.edgeIdx, 0).toJSON()));
    if (i  &&  0  ! ==   i.length) {

        for (var o, a = r.start, s = this, l = 0; l < i.length; l++) {

            var h = function(n) {

                var l = i[n]
                ,
                h = (o = t.find((function(e) {

                    return e.polygon.polyId.equalTo(l.idx)
                }
        ))).polygon.mulShape
        ,
        u = s.diMgr.findInnerMulDim(e.edgeIdx, n);
        if (!u)
        throw new Error("innermuldim not exist");
        if (u = s.calcMulDist(r, h, o, u, l.pt),
        n   == =  e.mulDimIdx)
        return n = c.default.segment(a, u[1].start),
        c.default.Utils.EQ_0(n.length) ? e.createDim(o, n, c.default.vector(-998.998, -998.998), 0, s.polygon.orientation, l.start) : e.createDim(o, n, n.tangentInStart(), 0, s.polygon.orientation, l.start),
        {

            value: void 0
        };
    a = u[1].start
}(l);
if ("object"  ==  typeof h)
return h.value
}
e.mulDimIdx   == =  i.length  &&  this.diMgr.findInnerMulDim(e.edgeIdx, i.length)  &&  (n = c.default.segment(a, r.end),
c.default.Utils.EQ_0(n.length) ? e.createDim(o, n, c.default.vector(-998.998, -998.998), 0, this.polygon.orientation, i[i.length - 1].start) : e.createDim(o, n, n.tangentInEnd(), 0, this.polygon.orientation, i[i.length - 1].start))
}
}
}
,
w.prototype.calcMulDist = function(e, t, n, r, i) {

    var o = (t instanceof c.default.Segment  ||  t instanceof c.default.Arc)  &&  4   == =  n.polygon.vertices.length  &&  r.alignType  ! ==   v.AlignTypeEnum.center ? ((o = n.polygon.vertices).sort((function(e, t) {

        return e.distanceTo(i)[0] - t.distanceTo(i)[0]
    }
)),
(o = o.slice(0, 2)).sort((function(t, n) {

    return t.distanceTo(e.start)[0] - n.distanceTo(e.start)[0]
}
)),
r.alignType   == =  v.AlignTypeEnum.left ? e.distanceTo(o[0]) : e.distanceTo(o[1])) : e.distanceTo(i);
return o
}
,
w.prototype.calcMaxd = function(e) {

    if (this.maxdMap.has(e))
    return this.maxdMap.get(e);
    var t = this.host.mulManager.dockMgrForDim.getEdgeData(e);
    if (!t)
    return 0;
    var n = this.polygon.edges[e];
    if (n instanceof c.default.Arc)
    return 0;
    var r = 0;
    t.forEach((function(e, i) {

        r = 0   == =  i ? n.start.distanceTo(e.pt)[0] : Math.max(r, t[i - 1].pt.distanceTo(e.pt)[0]),
        i   == =  t.length - 1  &&  (r = Math.max(r, n.end.distanceTo(e.pt)[0]))
    }
));
var i = w.calcDist(n.slope, r);
return this.maxdMap.set(e, i),
i
}
,
w.calcDist = function(e, t) {

    return 2 * p.DrawParams.Ins.dimFontH
}
,
w.prototype.hitBar = function(e, t) {

    var n = this.diMgr.visualDims.find((function(t) {

        var n = new c.default.Box;
        if (t.lines.forEach((function(e) {

            n = n.merge(e.box)
        }
)),
void 0  ! ==   n.xmax)
return n.xmin  <=  e.x  &&  n.xmax  >=  e.x  &&  n.ymin  <=  e.y  &&  n.ymax  >=  e.y
}
));
return !!n  &&  (t.eventBus.emit({

    type: f.EventType.dim_setting,
    payload: new f.DimSetting(n, t)
}),
!0)
}
,
w.prototype.ensureAlignment = function() {

    this.host instanceof v.Frame  &&  this.host.mulManager.bars.forEach((function(e) {

        e.dimAlignment = e.dimAlignment
    }
))
}
,
i = w;
function w(e) {

    var t = h.call(this, v.ShapeType.Dim, e.polygon)  ||  this;
    return t.host = e,
    t.odist = 0,
    t.vshapes = [],
    t.diMgr = new v.DimInfoManager,
    t.maxdMap = new Map,
    t.updatePoly(t.polygon),
    t.host.add(t),
    t
}
t.Dim = i
}
