/**
 * Module: SplitterAgent
 * Original ID: 196
 * Exports: SplitterAgent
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
t.SplitterAgent = void 0;
var a = o(n(0))
,
s = n(8)
,
l = n(11)
,
h = n(1)
,
c = n(10)
,
u = n(2);
Object.defineProperty(p.prototype, "profileSize", {

    get: function() {

        return this.host.topFrame.profileSizeManager.get(this.where)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "hostProfileSize", {

    get: function() {

        return this.host.topFrame.profileSizeManager.get(h.ShapeType.Frame)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "allProfileSize", {

    set: function(e) {

        this.lineProfileSizes = this.lines.map((function() {

            return e
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "hasPullingHeight", {

    get: function() {

        return this.pullingHeights.some((function(e) {

            return 0 < e.height
        }
))
},
enumerable: !1,
configurable: !0
}),
p.prototype.allowPullingHeight = function(e) {

    if (!(this.host instanceof h.Frame))
    return !1;
    if (this.pullingHeights.find((function(t) {

        return t.polyId.equalTo(e.polyId)
    }
)))
return !0;
var t = e.edges[l.EdgeFinder.Instance.findIndex(l.Direction.Up, e)]
,
n = this.host.polygon.box.ymax;
return !!a.default.Utils.EQ_0(t.middle().y - n)  ||  this.host.frameManager.bars.some((function(e) {

    return e.polygon.mulShape instanceof a.default.Segment  &&  !!u.Utils.isSegHorizontal(e.polygon.mulShape)  &&  !!a.default.Utils.EQ_0(e.polygon.box.ymax - n)  &&  t instanceof a.default.Segment  &&  u.Utils.polyConcideSeg(e.polygon, t)
}
))
}
,
p.prototype.getPullingHeight = function(e) {

    return this.pullingHeights.find((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
p.prototype.setPullingHeight = function(e, t) {

    var n = this.pullingHeights.find((function(t) {

        return t.polyId.equalTo(e)
    }
));
n  ||  this.pullingHeights.push(n = {

    polyId: e,
    height: t
}),
n.height = t
}
,
p.prototype.removePullingHeight = function(e) {

    var t = this.pullingHeights.findIndex((function(t) {

        return t.polyId.equalTo(e)
    }
));
-1  ! ==   t  &&  this.pullingHeights.splice(t, 1)
}
,
p.prototype.removeVirtualBar = function(e, t) {

    var n,
    r;
    0   == =  t.frameManager._virtuals.length  ||  (n = t.frameManager.allBars.filter((function(e) {

        return e.virtual
    }
)).find((function(t) {

    return u.Utils.polyCoincide(t.polygon, e)
}
)))  &&  (r = t.frameManager._virtuals.findIndex((function(e) {

    return e.equalTo(n.polyId)
}
)),
t.frameManager._virtuals.splice(r, 1))
}
,
p.prototype.split = function(e, t) {

    var n = this
    ,
    r = this._hitTest(e.pt);
    if (void 0   == =  r)
    return [];
    e instanceof a.default.Line  &&  (i = r.intersect(e),
    o = a.default.segment(i[0], i[1]).middle(),
    e.pt = o);
    var i = t.findFillerType(r.polyId);
    this.host instanceof h.Frame  &&  (this.removePullingHeight(r.polyId),
    this.removeVirtualBar(r, this.host));
    var o = r.spLine.clone();
    o.line = e,
    this.lines.push(o),
    this.lineProfileSizes.push(this.profileSize),
    this.remove(r, t);
    e = r.split(e, this.profileSize, this.hostProfileSize);
    var s = 0
    ,
    l = this.lines.length - 1;
    return e.forEach((function(e) {

        e.polyId.idx = l,
        n.subs.push(e)
    }
)),
e.forEach((function(e) {

    e.IsMullion ? (e.polyId.pos = s++,
    n.addFrameDock(e)) : n.createEdgeDock(e)
}
)),
this.addMullionDock(this.subs.filter((function(e) {

    return e.IsMullion
}
))),
this.sortDockData(),
t.changeType(e.filter((function(e) {

    return !e.IsMullion
}
)), i),
this.subs.filter((function(e) {

    return e.IsMullion  &&  e.polyId.idx   == =  l
}
)).map((function(e) {

    return e.clone()
}
))
}
,
p.prototype.dragSplit = function(e, t, n) {

    var r = this;
    return e < 0  ||  e  >=  this.lines.length ? [] : (this.dragLine(e, t, n),
    this.spConstr.getPos(e).forEach((function(e) {

        return r.dragLine(e, t, n)
    }
)),
this.updatePoly())
}
,
p.prototype.dragInnerSplit = function(e, t, n) {

    var r = e.polygon.polyId.idx;
    return r < 0  ||  r  >=  this.lines.length ? [] : (e = e.polygon.spLine.line.innerEdgeIdx,
    this.lines[r].line = this.lines[r].line.dragInnerEdge(e, t, n, this.host.innerPoly),
    this.updatePoly())
}
,
p.prototype.dragLine = function(e, t, n) {

    var r;
    e < 0  ||  e  >=  this.lines.length  ||  ((r = n.polygon.mulShape)instanceof a.default.Segment ? this.lines[e].start.fixed  &&  this.lines[e].end.fixed  ||  (this.lines[e].end.fixed ? this.lines[e].line = a.default.line(r.start.translate(t), r.end) : this.lines[e].start.fixed ? this.lines[e].line = a.default.line(r.start, r.end.translate(t)) : (this.lines[e].drag(e, t, n),
    this.fixDockDataForDrag(e, t, n.polyId))) : this.lines[e].drag(e, t, n))
}
,
p.prototype.fixDockDataForDrag = function(e, t, n) {

    var r;
    e = this.lines[e].line;
    e instanceof a.default.Line  &&  (r = t.projectionOn(e.norm),
    this.subs.find((function(e) {

        return e.IsMullion  &&  e.polyId.equalTo(n)
    }
)).translate(r),
this.dockMgr.forDoTask((function(e, t) {

    return t.forEach((function(t) {

        var i = e.equalTo(n)
        , o = t.idx.equalTo(n);
        (i  ||  o)  &&  (t.pt = t.pt.translate(r))
    }
)),
u.DockTaskStatus.Continue
}
)))
}
,
p.prototype.transSplitter = function(e, t, n) {

    e < 0  ||  e  >=  this.lines.length  ||  ((n = n.polygon.mulShape)instanceof a.default.Segment ? this.lines[e].start.fixed  &&  this.lines[e].end.fixed  ||  (this.lines[e].end.fixed ? this.lines[e].line = a.default.line(n.start.translate(t), n.end) : this.lines[e].start.fixed ? this.lines[e].line = a.default.line(n.start, n.end.translate(t)) : this.lines[e].translate(t)) : this.lines[e].translate(t))
}
,
p.prototype.rotateSplitter = function(e, t, n) {

    if (e < 0  ||  e  >=  this.lines.length)
    return 0;
    var r = this.lines[e].clone()
    ,
    i = t[1];
    t = t[0].x;
    return n ? r.rotate(t, i) : t = r.rotateTo(t, i),
    this.lines[e] = r,
    t
}
,
p.prototype.tweak = function(e, t, n, r, i, o) {

    var l,
    h,
    u = this;
    if (void 0   == =  r  &&  (r = !0),
    void 0   == =  i  &&  (i = -1),
    void 0   == =  o  &&  (o = a.default.point()),
    !(e < 0  ||  e  >=  this.lines.length))
    if (3   == =  t.length)
    (h = this.lines[e].line)instanceof c.CutLine ? this.lines[e].line = h.dragArc(i, n, t[2]) : ((l = this.lines[e].clone()).line = a.default.line(t[0], t[1]),
    l.line.distanceTo(t[2])[0] > s.DrawParams.Ins.arcDummy  &&  (l.line = c.ArcUtils.CreateArcFrom3Points(t[0], t[1], t[2])),
    this.lines[e] = l);
    else {

        if ((h = this.lines[e].line)instanceof c.CutLine) {

            var p = h.dragVertex(i, n, o);
            if (p)
            return void (this.lines[e].line = p)
        }
    p = this.rotateSplitter(e, t, r),
    r  ||  (t[0].x = p),
    this.spConstr.getRot(e).forEach((function(e) {

        return u.rotateSplitter(e, t, !0)
    }
))
}
}
,
p.prototype.preEqualizeRequired = function(e) {

    var t = this
    ,
    n = [];
    return this.dockMgr.dockData.forEach((function(t, r) {

        var i = u.PolyId.createByJson(JSON.parse(r));
        i.pos < 0  ||  t.forEach((function(t) {

            t.idx.equalTo(e)  &&  n.push(i)
        }
))
}
)),
n.some((function(e) {

    return t.lines[e.idx].line instanceof a.default.Line  &&  t.lines[e.idx].equalSplit  ! ==   u.EqualSplitType.None
}
))
}
,
p.prototype.tweakEqualSplit = function() {

    var e,
    t = this,
    n = this.lines.length;
    0   == =  n  ||  this.lines.every((function(e) {

        return e.equalSplit   == =  u.EqualSplitType.None
    }
))  ||  (e = function(e) {

    t.dockMgr.forDoTask((function(r, i) {

        var o = r.idx;
        return 0 < r.pos ? u.DockTaskStatus.Continue : 0   == =  r.pos  &&  o < n  &&  !(t.lines[o].line instanceof a.default.Line) ? u.DockTaskStatus.Return : (e ? 0   == =  r.pos  &&  (t.equalizeMulMul(i, r),
        t.preEqualizeRequired(r)  &&  (t.twiceEqualSplitRequire = !0)) : -1   == =  r.pos  &&  t.equalizeFrameMul(i, r),
        u.DockTaskStatus.OK)
    }
))
}
,
0  ! ==   this.dockMgr.dockData.size  &&  (this.lines.forEach((function(e) {

    return e.equalSplitMaxCount = -1
}
)),
e(!0),
e(!1)))
}
,
p.prototype.equalizeFrameMul = function(e, t) {

    var n = this.host.polygon.edge(t.idx)
    ,
    r = this.host.innerPoly[0].edge(t.idx);
    n instanceof a.default.Segment  &&  (this.host instanceof h.Frame  &&  this.host.ignoreEqualSplit.some((function(e) {

        return e.equalTo(t)
    }
))  ||  this.equalizeEdge(e, r))
}
,
p.prototype.equalizeMulMul = function(e, t) {

    var n = this
    ,
    r = this.subs.find((function(e) {

        return e.IsMullion  &&  e.polyId.equalTo(t)
    }
))
,
i = r.mulShape;
i instanceof a.default.Segment  &&  this.groupDockDatasByBarSides(e, r, i).forEach((function(e) {

    n.equalizeEdge(e.docks, e.edge)
}
))
}
,
p.prototype.equalizeEdge = function(e, t) {

    if (this.hasEqSplit(e)) {

        this.sortDocksByEdge(e, t);
        var n = this.fetchEqRatios(t, e);
        if (this.equalizeForCalc  &&  this.host instanceof h.Frame) {

            var r = i(this.host.mulManager.glasses, this.host.sashManager.sashes.filter((function(e) {

                return e.type   == =  h.ShapeType.Sash
            }
    )), this.host.sashManager.slides, this.host.sashManager.doubleSashes, this.host.sashManager.folds);
    if (void 0   == =  (r = this.equalizeForCalc(t, n, r)))
    return
}
r = this.innerEqSplitPoints(t, n, e, r),
r  &&  this.applyNewLineForEq(e, r)
}
}
,
p.prototype.groupDockDatasByBarSides = function(e, t, n) {

    return 0   == =  e.length ? [] : t.edges.filter((function(e) {

        return e instanceof a.default.Segment
    }
)).map((function(t) {

    return {

        edge: 0 < t.length  &&  t.tangentInStart().dot(n.tangentInStart()) < 0 ? t.reverse() : t,
        docks: e.filter((function(e) {

            return t.contains(e.pt)
        }
))
}
}
)).filter((function(e) {

    return 0 < e.docks.length
}
))
}
,
p.prototype.applyNewLineForEq = function(e, t) {

    var n = this;
    e.forEach((function(r, i) {

        r = n.lines[r.idx.idx],
        r.equalSplitMaxCount > e.length  ||  (r.equalSplitMaxCount = e.length,
        r.line.pt = t[i])
    }
))
}
,
p.prototype.sortDocksByEdge = function(e, t) {

    e.sort((function(e, n) {

        var r = t.start;
        return e.pt.distanceTo(r)[0] - n.pt.distanceTo(r)[0]
    }
))
}
,
p.prototype.hasEqSplit = function(e) {

    var t = this;
    return !e.some((function(e) {

        return void 0   == =  t.lines[e.idx.idx]
    }
))  &&  e.some((function(e) {

    return t.lines[e.idx.idx].line instanceof a.default.Line  &&  t.lines[e.idx.idx].equalSplit  ! ==   u.EqualSplitType.None
}
))
}
,
p.prototype.fetchEqRatios = function(e, t) {

    var n = this
    ,
    r = this.host instanceof h.Frame ? this.host.equalSplitRatios.slice() : [];
    r.length  ! ==   t.length + 1  &&  (r = Array(t.length + 1).fill(1));
    var i = u.Utils.isSegVertical(e)
    ,
    o = i  &&  e.start.y > e.end.y  ||  !i  &&  e.start.x > e.end.x;
    o  &&  (r = r.reverse());
    var a = t.map((function(e) {

        if (n.lines[e.idx.idx].equalSplit   == =  u.EqualSplitType.None)
        return [!1, !1];
        if (e = n.lines[e.idx.idx].equalSplitSide,
        o) {

            if (e   == =  u.EqualSplitSide.LeftOrTop)
            return [!1, !0];
            if (e   == =  u.EqualSplitSide.RightOrBottom)
            return [!0, !1]
        } else {

        if (e   == =  u.EqualSplitSide.LeftOrTop)
        return [!0, !1];
        if (e   == =  u.EqualSplitSide.RightOrBottom)
        return [!1, !0]
    }
return [!0, !0]
}
))
,
s = Array(a.length + 1).fill(!1);
return s.forEach((function(e, t) {

    0   == =  t ? s[t] = a[0][0] : t   == =  s.length - 1 ? s[t] = a[a.length - 1][1] : s[t] = a[t - 1][1]  ||  a[t][0]
}
)),
s.forEach((function(e, t) {

    return r[t] = e ? r[t] : 0
}
)),
r
}
,
p.prototype.innerEqSplitPoints = function(e, t, n, r) {

    var i = this;
    void 0   == =  r  &&  (r = []);
    var o = n.map((function(t) {

        var n = i.lineProfileSizes[t.idx.idx];
        t = i.lines[t.idx.idx].line,
        t = Math.abs(t.slope % Math.PI - e.slope % Math.PI);
        return n / Math.sin(t)
    }
))
,
s = a.default.line(e.start, e.end)
,
l = n.map((function(e) {

    return e.pt.projectionOn(s)
}
))
,
h = t.map((function(r, i) {

    var a = 0   == =  i ? e.start : l[i - 1]
    , s = i   == =  n.length ? e.end : l[i];
    return a.distanceTo(s)[0] - (0   == =  i ? .5 * o[i] : i   == =  t.length - 1 ? .5 * o[i - 1] : .5 * o[i - 1] + .5 * o[i])
}
))
,
c = t.map((function(e, t) {

    return 0   == =  e ? h[t] : 0
}
))
,
p = t.reduce((function(e, t) {

    return e + t
}
))
,
d = c.reduce((function(e, t) {

    return e + t
}
))
,
f = o.reduce((function(e, t) {

    return e + t
}
))
,
g = (e.length - d - f) / p
,
y = t.map((function(e) {

    return e * g
}
));
p = t.every((function(e, t) {

    return 0   == =  e  ||  a.default.Utils.EQ_0(y[t] - h[t])
}
));
if (!this.equalizeForCalc  ||  p) {

    for (var m = 0, v = n.map((function(e, n) {

        var r = (0   == =  t[n] ? c : y)[n];
        return m  +=  r + o[n] * (0   == =  n ? .5 : 1)
    }
)), w = [], b = 0; b < n.length; b++) {

    var S = r[b] ? v[b] + r[b] : v[b];
    w.push(u.Utils.lineDirPt(e, S, e.start))
}
return w
}
}
,
p.prototype.updatePoly = function(e) {

    void 0   == =  e  &&  (e = !1),
    this.twiceEqualSplitRequire = !1;
    var t = [];
    t = this.updatePolyMain(e);
    return this.twiceEqualSplitRequire ? this.updatePolyMain(e) : t
}
,
p.prototype.updatePolyMain = function(e) {

    var t = this;
    (e = void 0  ! ==   e  &&  e)  ||  this.tweakEqualSplit(),
    this.clear(),
    this.host.innerPoly.forEach((function(e, n) {

        return t.subs[n] = e
    }
)),
this.initEdgeDock(this.subs);
for (var n, r, i = [], o = 0, s = this, l = 0; l < this.lines.length; l++)
!function(n) {

    var r = s.lines[n];
    s.lineProfileSizes[n]  ||  (s.lineProfileSizes[n] = s.profileSize);
    var l = []
    ,
    h = !1;
    s.subs.forEach((function(s) {

        var c, u, p = e ? s.contains(r.position) : r.polyId.equalTo(s.polyId);
        !s.IsMullion  &&  p ? (h = !0,
        i.push(n),
        e  &&  (r.polyId = s.polyId.clone()),
        (p = (c = s.split(r.line, t.lineProfileSizes[n], t.hostProfileSize)).find((function(e) {

            return e.IsMullion
        }
)))  &&  (r.line instanceof a.default.Arc ? r.line = p.mulShape.clone() : r.line instanceof a.default.Line  &&  (r.line.pt = p.mulShape.middle())),
u = 0,
c.forEach((function(e) {

    e.polyId.idx = n + o,
    e.IsMullion  &&  (e.polyId.pos = u++),
    l.push(e)
}
))) : l.push(s)
}
)),
e  &&  !h  &&  o--,
s.clear(),
l.forEach((function(e) {

    return t.subs[t.subs.length] = e
}
))
}(l);
e  &&  (n = [],
r = [],
this.lines.forEach((function(e, o) {

    i.some((function(e) {

        return e   == =  o
    }
))  &&  (n.push(e),
r.push(t.lineProfileSizes[o]))
}
)),
this.lines = n,
this.lineProfileSizes = r),
this.splitBar();
var c,
u = [];
return this.subs.forEach((function(e) {

    var n;
    e.IsMullion ? (n = e.clone(),
    u.push(n),
    t.addFrameDock(n)) : t.createEdgeDock(e)
}
)),
this.addMullionDock(u),
this.sortDockData(),
u.sort((function(e, t) {

    return e.polyId.idx - t.polyId.idx
}
)),
this.host instanceof h.Frame  &&  (c = u.filter((function(e) {

    return e.IsMullion
}
)),
this.pullingHeightForBars(c),
this.hideVirtualBars(),
this.pullingHeightForSubs()),
e  &&  this.tweakEqualSplit(),
u
}
,
p.prototype.pullingHeightForSubs = function() {

    var e = this.host
    ,
    t = this.pullingHeights
    ,
    n = [];
    this.subs.forEach((function(r) {

        if (r.IsMullion)
        return r;
        var i = t.find((function(e) {

            return e.polyId.equalTo(r.polyId)
        }
));
if (!i)
return r;
var o = l.EdgeFinder.Instance.findIndex(l.Direction.Up, r)
, s = 0
, h = r.edDock.docks[o];
!h.id  ||  h.type  ! ==   u.DockType.Frame  ||  (p = e.frameManager.allBars.find((function(e) {

    return e.polyId.equalTo(h.id)
}
)))  &&  p.virtual  &&  (s = e.frameManager.getEdgeWidth(p.polyId.idx),
n.push(h));
var p = r.edges;
p[o] = p[o].translate(a.default.vector(0, -i.height + s)),
c.Frametify.edgeIntersection(p, (o - 1 + p.length) % p.length),
c.Frametify.edgeIntersection(p, o),
r.setEdges(p)
}
)),
n.forEach((function(e) {

    e.type = u.DockType.None,
    e.id = void 0
}
))
}
,
p.prototype.pullingHeightForBars = function(e) {

    var t = this
    ,
    n = this.host.frameManager.bars;
    n.forEach((function(r) {

        var o, s, l = r.polygon.mulShape;
        !(l instanceof a.default.Segment  &&  u.Utils.isSegHorizontal(l))  ||  l.middle().y < r.polygon.box.center.y  ||  (o = t.subs.filter((function(e) {

            return !e.IsMullion
        }
)).find((function(e) {

    return u.Utils.polyCoincide(r.polygon, e)
}
)))  &&  (!(s = t.pullingHeights.find((function(e) {

    return e.polyId.equalTo(o.polyId)
}
)))  ||  o.box.center.y > r.polygon.box.center.y  ||  (l = n.filter((function(e) {

    return e  ! ==   r
}
)).map((function(e) {

    return e.polygon
}
)),
l = i(l, e).filter((function(e) {

    return t.pullingRequire(r.polygon, e)
}
)),
i([r.polygon], l).forEach((function(e) {

    return t.liftBar(e, s.height)
}
))))
}
))
}
,
p.prototype.pullingRequire = function(e, t) {

    var n = [e.stIdx,
        e.etIdx].map((function(t) {

        return e.edge(t)
    }
))
,
r = [t.stIdx,
    t.etIdx].map((function(e) {

    return t.edge(e)
}
));
return n.some((function(e) {

    return r.some((function(t) {

        return e instanceof a.default.Segment  &&  t instanceof a.default.Segment  &&  u.Utils.segCoincide(e, t)
    }
))
}
))
}
,
p.prototype.hideVirtualBars = function() {

    var e = this.host;
    e.frameManager.bars.forEach((function(t) {

        e.frameManager._virtuals.find((function(e) {

            return e.equalTo(t.polyId)
        }
))  &&  (t.virtual = !0)
}
))
}
,
p.prototype.liftBar = function(e, t) {

    var n,
    r,
    i,
    o = e.mulShape;
    o instanceof a.default.Segment  &&  (u.Utils.isSegHorizontal(o) ? e.translate(a.default.vector(0, -t)) : u.Utils.isSegVertical(o)  &&  (n = e.edges,
    r = [e.stIdx, e.etIdx].find((function(t) {

        return n[t].middle().y > e.box.center.y
    }
)),
i = a.default.vector(0, -t),
o = (t = o.start.y < o.end.y ? o.end : o.start).translate(i),
e.updateMulShape(o, t),
n[r] = n[r].translate(i),
c.Frametify.edgeIntersection(n, (r - 1 + n.length) % n.length),
c.Frametify.edgeIntersection(n, r),
e.setEdges(n)))
}
,
p.prototype.sortDockData = function() {

    var e = this
    ,
    t = this.host.polygon.edges;
    this.dockMgr.forDoTask((function(n, r) {

        var i = n.pos < 0 ? t[n.idx] : e.subs.find((function(e) {

            return e.IsMullion  &&  e.polyId.equalTo(n)
        }
)).mulShape;
return r.sort((function(e, t) {

    var n = i instanceof a.default.Segment
    , r = n ? i.start : i.center;
    return (n ? e.pt.distanceTo(r)[0] : a.default.vector(r, e.pt).slope) - (n ? t.pt.distanceTo(r)[0] : a.default.vector(r, t.pt).slope)
}
)),
u.DockTaskStatus.OK
}
))
}
,
p.prototype.addFrameDock = function(e) {

    var t,
    n,
    r,
    o,
    a,
    s = this;
    e.IsMullion  &&  (a = e.polyId.idx,
    t = this.lines[a],
    n = this.host.innerPoly[0].edges,
    r = this.host.innerPoly[0].edDock.docks,
    this.host.innerPoly.forEach((function(e, t) {

        0 < t  &&  n.push.apply(n, i(e.edges))
    }
)),
this.host.innerPoly.forEach((function(e, t) {

    0 < t  &&  r.push.apply(r, i(e.edDock.docks))
}
)),
o = this.host.polygon.edges,
(a = function(i, a) {

    var l = (a ? t.start : t.end).split
    , h = l ? o.findIndex((function(e) {

        return e.contains(i)
    }
)) : n.findIndex((function(e) {

    return e.contains(i)
}
))
, c = h;
0  <=  (h = l ? h : s.host.polygon.idxFromInner(h))  &&  (h = new u.PolyId(h),
h = JSON.stringify(h.toJSON()),
s.dockMgr.push(h, {

    idx: e.polyId,
    type: s.host.type,
    pt: i,
    start: a
}),
c = !l  &&  r[c]  ||  u.Dock.None(),
e.epDock.setDock(a, c))
}
)(e.mulShape.start, !0),
a(e.mulShape.end, !1))
}
,
p.prototype.addMullionDock = function(e) {

    var t,
    n = this;
    this.dockMgr.removeMulData(),
    0  ! ==   e.length  &&  (t = function(t, r, i) {

        var o = JSON.stringify(t.polyId.toJSON())
        , a = e.filter((function(e) {

            if (e   == =  t)
            return !1;
            var n = i ? e.mulShape.start : e.mulShape.end;
            return r.some((function(e) {

                return e.contains(n)
            }
    ))
}
));
0 < a.length  &&  a.forEach((function(e) {

    var r = i ? e.mulShape.start : e.mulShape.end;
    r = {

        idx: e.polyId,
        type: n.host.type,
        pt: r,
        start: i
    };
n.dockMgr.push(o, r),
e.epDock.setDock(i, u.Dock.Mullion(t.polyId))
}
))
}
,
e.forEach((function(e) {

    var n = e.edges.filter((function(t) {

        if (e.mulShape instanceof a.default.Segment) {

            var n = a.default.line(t.start, t.end)
            , r = a.default.line(e.mulShape.start, e.mulShape.end);
            return t instanceof a.default.Segment  &&  u.Utils.isZero(n.norm.cross(r.norm), 1e-4)
        }
    return t instanceof a.default.Arc  &&  t.center.equalTo(e.mulShape.center)
}
));
t(e, n, !0),
t(e, n, !1)
}
)))
}
,
p.prototype.initEdgeDock = function(e) {

    var t = this
    ,
    n = -1;
    e.forEach((function(e) {

        var r = e.edDock.docks;
        e.edges.forEach((function(e, i) {

            var o;
            n++,
            void 0   == =  r[i]  &&  (o = t.host.polygon.idxFromInner(n),
            r[i] = u.Dock.Frame(new u.PolyId(o)))
        }
))
}
))
}
,
p.prototype.createEdgeDock = function(e) {

    var t,
    n,
    r,
    i = this;
    e.IsMullion  ||  (t = this.host.polygon,
    n = this.host.innerPoly.map((function(e) {

        return e.edges
    }
)).flat(),
r = this.host.innerPoly.map((function(e) {

    return e.edDock.docks
}
)).flat(),
e.edges.forEach((function(o, s) {

    var l, c, p = o.middle(), d = n.findIndex((function(e) {

        return e.contains(p)
    }
));
-1  ! ==   d ? (c = r[d],
l = t.idxFromInner(d),
1 < (d = i.host.children.filter((function(e) {

    return e instanceof h.Bar  &&  e.where   == =  i.host.type  &&  e.polygon.polyId.idx   == =  l  &&  e.polygon.polyId.pos < 0
}
))).length  &&  o instanceof a.default.Segment  &&  (d = d.find((function(e) {

    return u.Utils.polyConcideSeg(e.polygon, o)
}
)))  &&  (c = u.Dock.Frame(d.polyId)),
e.edDock.docks[s] = c) : (c = i.subs.filter((function(e) {

    return e.IsMullion
}
)).find((function(e) {

    return e.edges.some((function(e) {

        return e.contains(p)
    }
))
}
)),
e.edDock.docks[s] = u.Dock.Mullion(c ? c.polyId : void 0))
}
)))
}
,
p.prototype.splitBar = function() {

    try {

        for (var e = 0; e < this.lines.length; e++) {

            var t = this.lines[e];
            t.start.split  ! ==   u.EndpointSplitWay.None  &&  this._splitBar(e, !0, t.start.split),
            t.end.split  ! ==   u.EndpointSplitWay.None  &&  this._splitBar(e, !1, t.end.split)
        }
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
p.prototype._splitBar = function(e, t, n) {

    var r,
    i,
    o,
    s,
    l,
    p,
    d = this,
    f = this.subs.findIndex((function(t) {

        return t.IsMullion  &&  t.polyId.idx   == =  e
    }
)),
g = this.subs[f];
g  &&  (r = t ? g.mulShape.start : g.mulShape.end,
(p = this.host.children.find((function(e) {

    return e instanceof h.Bar  &&  e.where   == =  d.host.type  &&  e.polygon.inBoundary(r)
}
)))  &&  (i = new c.SplitBar(p.polygon, g, r).run(),
this.subs[f] = g.cloneWith(i.nedges).updateMulShape(i.npt, r),
o = [p],
0 < i.nbPoly.length  &&  (p.updatePoly(i.nbPoly[0]),
2   == =  i.nbPoly.length  &&  (l = new h.Bar(i.nbPoly[1], p.where),
this.host.add(l),
o.push(l)),
g = this.host.children.filter((function(e) {

    var t = e.polygon.polyId;
    return e instanceof h.Bar  &&  e.where   == =  d.host.type  &&  t.idx   == =  i.nbPoly[0].polyId.idx  &&  t.pos < 0
}
)),
s = -1,
g.forEach((function(e) {

    return e.polygon.polyId.pos = s--
}
)),
p = n   == =  u.EndpointSplitWay.LeftOrTopJoin,
l = n   == =  u.EndpointSplitWay.RightOrBottomJoin,
(p  ||  l)  &&  (g = this.subs[f].mulShape,
n = this.host.topFrame.polygon.edge(o[0].polyId.idx),
n = g instanceof a.default.Segment  &&  u.Utils.isHorizOrVer(g)  &&  n instanceof a.default.Segment  &&  u.Utils.isHorizOrVer(n),
!p  &&  !l  ||  n ? (p = this.host.topFrame.frameManager.getEdgeWidth(o[0].polyId.idx),
n = this.lineProfileSizes[this.subs[f].polyId.idx]  ||  this.profileSize,
(new c.JoinBarAfterSplit).join(o.map((function(e) {

    return e.polygon
}
)), this.subs[f], l, p, n)) : t ? this.lines[e].start.split = u.EndpointSplitWay.Through : this.lines[e].end.split = u.EndpointSplitWay.Through))))
}
,
p.prototype._hitTest = function(e) {

    if (0  ! ==   this.subs.length)
    return this.subs.find((function(t) {

        return !t.IsMullion  &&  t.contains(e)
    }
))
}
,
p.prototype.hitTest = function(e) {

    if (e = this._hitTest(e),
    void 0  ! ==   e)
    return e.clone()
}
,
p.prototype.findPoly = function(e) {

    var t = this.subs.find((function(t) {

        return !t.IsMullion  &&  t.polyId.equalTo(e)
    }
));
if (void 0  ! ==   t)
return t.clone()
}
,
p.prototype.remove = function(e, t) {

    var n;
    0  ! ==   this.subs.length  &&  (0  <=  (n = this.subs.indexOf(e))  &&  this.subs.splice(n, 1),
    t.removeFiller(e.polyId))
}
,
p.prototype.clear = function() {

    this.dockMgr.clear(),
    0  ! ==   this.subs.length  &&  (this.subs = [])
}
,
p.prototype.translate = function(e) {

    var t = this;
    this.subs.forEach((function(n) {

        t.host.innerPoly.find((function(e) {

            return e   == =  n
        }
))  ||  n.translate(e)
}
)),
this.lines.forEach((function(t) {

    return t.translate(e)
}
)),
this.dockMgr.translate(e)
}
,
Object.defineProperty(p.prototype, "avaiablePoly", {

    get: function() {

        var e = [];
        return this.where   == =  h.ShapeType.AntiTheftMullion  ||  this.subs.forEach((function(t) {

            t.IsMullion  ||  e.push(t.clone())
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "hasSplitBar", {

    get: function() {

        return this.lines.some((function(e) {

            return e.split
        }
))
},
enumerable: !1,
configurable: !0
}),
n = p;
function p(e, t) {

    this.host = e,
    this.where = t,
    this.subs = [],
    this.lines = [],
    this.lineProfileSizes = [],
    this.dockMgr = new u.DockManager,
    this.twiceEqualSplitRequire = !1,
    this.pullingHeights = [],
    (t = this.subs).push.apply(t, i(e.innerPoly)),
    this.initEdgeDock(this.subs),
    this.spConstr = new c.SplitterConstraint
}
t.SplitterAgent = n
}
