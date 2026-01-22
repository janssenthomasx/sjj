/**
 * Module: AlignTypeEnum
 * Original ID: 82
 * Exports: DimType, DimInfoManager, InnerSpaceDimInfo, InnerSpaceDimRefType, InnerMullionDimInfo, MullionProjectionDimInfo, MulChordHeightDimInfo, MullionDimInfo, ChordDimInfo, DimInfo, AlignTypeEnum, Chord, Mullion, MullionChordHeight, MullionProjection, InnerMullion, InnerSpace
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
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DimType = t.DimInfoManager = t.InnerSpaceDimInfo = t.InnerSpaceDimRefType = t.InnerMullionDimInfo = t.MullionProjectionDimInfo = t.MulChordHeightDimInfo = t.MullionDimInfo = t.ChordDimInfo = t.DimInfo = t.AlignTypeEnum = void 0;
var l,
h = s(n(0)),
c = n(83),
u = n(5),
p = n(13),
d = n(2),
f = n(1);
function g(e, t) {

    void 0   == =  t  &&  (t = A.Line),
    this.edgeIdx = e = void 0   == =  e ? -1 : e,
    this.type = t,
    this.mulDimIdx = -1,
    this.name = "",
    this.value = 0,
    this.dimShow = !1,
    this.offvec = h.default.vector(),
    this.dir = h.default.vector(),
    this.isArc = !1,
    this.mulStart = !1,
    this.alignType = l.center,
    this.manualConfirmed = !1,
    this.segs = []
}
(s = l = t.AlignTypeEnum  ||  (t.AlignTypeEnum = {
}))[s.center = 0] = "center",
s[s.left = 1] = "left",
s[s.right = 2] = "right",
Object.defineProperty(g.prototype, "frameDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "mullionDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "innerMullionDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "mullionProjectionDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "innerSpace", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "lines", {

    get: function() {

        var e = this;
        return this.segs.map((function(t) {

            return t.translate(e.offvec)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "obj", {

    get: function() {

        return this
    },
enumerable: !1,
configurable: !0
}),
g.prototype.createDim = function(e, t, n, r, i, o) {

    var a,
    s;
    h.default.Utils.EQ_0(t.length) ? (this.targetBar = e,
    this.dir = n,
    this.value = 0,
    this.segs = []) : (this.targetBar = e,
    this.dir = n,
    this.value = t.length,
    s = t.slope,
    s = i   == =  h.default.ORIENTATION.CCW ? s - Math.PI / 2 : s + Math.PI / 2,
    a = d.Utils.slopeDirPt(t.start, .5 * r, s),
    e = d.Utils.slopeDirPt(t.end, .5 * r, s),
    n = c.DrawParams.Ins.dimLineH,
    i = d.Utils.slopeDirPt(a, n, s),
    t = d.Utils.slopeDirPt(e, n, s),
    r = d.Utils.slopeDirPt(a, -n, s),
    s = d.Utils.slopeDirPt(e, -n, s),
    this.segs = [h.default.segment(r, i), h.default.segment(s, t), h.default.segment(a, e)]),
    this.mulStart = o
}
,
g.prototype.applyDiff = function(e, t) {

    var n;
    void 0   == =  t  &&  (t = h.default.point()),
    !h.default.Utils.EQ_0(e - this.value)  &&  this.targetBar  &&  (n = this.targetBar.topFrame.view,
    this.frameDim ? this.applyFrame(e) : this.applyMullion(this.targetBar, e, t),
    p.ShapeActor.emitStructureChanged(n))
}
,
g.prototype.applyMullion = function(e, t, n) {

    var r = e.topFrame.view
    ,
    i = (t = t - this.value,
    this.dir.multiply(t))
    ,
    o = e.parentId
    ,
    a = new Map;
    p.MullionManager.allBarsAlignedWith(e).forEach((function(t) {

        t.bar.where   == =  f.ShapeType.FrameMullion  &&  e.where   == =  f.ShapeType.SashMullion  ||  (t.iHost.mulManager.splitter.transSplitter(t.bar.polygon.polyId.idx, i, t.bar),
        t.bar.parentId  ! ==   o  &&  a.set(t.iHost.id, t.iHost))
    }
)),
a.forEach((function(e) {

    e.updatePoly(),
    e.draw(r)
}
)),
e.editTool  &&  e.editTool   == =  u.ToolType.editInnerSplitter ? r.shapeManager.dragInner(e, i, n) : ((n = e.parent).mulManager.splitter.transSplitter(e.polygon.polyId.idx, i, e),
n.mulManager.dockMgr.forDoTask((function(t, n) {

    return n.forEach((function(t) {

        t.idx.equalTo(e.polyId)  &&  (t.pt = t.pt.translate(i))
    }
)),
d.DockTaskStatus.Continue
}
)),
n.updatePoly(),
n.draw(r))
}
,
g.prototype.applyFrame = function(e, t) {

    void 0   == =  t  &&  (t = u.ExpandDirection.LeftOrUp);
    var n = this.targetBar.parent;
    this.isArc ? n.editArcDim(this.edgeIdx, e) : this instanceof m ? n.editChordDim(this.edgeIdx, e) : n.editDimInfo(this, e, this.value, t),
    n.updateFrame(!0),
    n.draw(n.view),
    n.view.shapeManager.couples.forEach((function(e) {

        e.updatePoly(e.polygon),
        e.draw(n.view)
    }
)),
t = f.SubFrame.findBy(n),
t  &&  (t.updatePoly(),
t.draw()),
n.view.refresh()
}
,
g.prototype.translate = function(e) {

    var t = this;
    this.segs.forEach((function(n, r) {

        return t.segs[r] = n.translate(e)
    }
))
}
,
g.prototype.toJSON = function() {

    return {

        type: this.type,
        eidx: this.edgeIdx,
        midx: this.mulDimIdx,
        name: this.name,
        ds: this.dimShow,
        ov: this.offvec.toJSON(),
        at: this.alignType
    }
}
,
g.prototype.deserialize = function(e) {

    return this.type = e.type,
    this.edgeIdx = e.eidx,
    this.mulDimIdx = e.midx,
    this.name = e.name,
    this.dimShow = e.ds,
    this.offvec = h.default.vector(e.ov.x, e.ov.y),
    this.alignType = e.at  ||  0,
    this
}
,
Object.defineProperty(g.prototype, "dimSeg", {

    get: function() {

        return this.segs.length < 3 ? void 0 : this.segs[2]
    },
enumerable: !1,
configurable: !0
}),
g.prototype.likeTo = function(e) {

    if (this   == =  e)
    return !1;
    var t = this.dimSeg;
    e = e.dimSeg;
    if (!t  ||  !e)
    return !1;
    if (d.Utils.isSegVertical(t)) {

        if (!d.Utils.isParallel(t, e))
        return !1;
        var n = h.default.Utils.EQ_0(t.start.y - e.start.y)  &&  h.default.Utils.EQ_0(t.end.y - e.end.y)
        ,
        r = h.default.Utils.EQ_0(t.start.y - e.end.y)  &&  h.default.Utils.EQ_0(t.end.y - e.start.y);
        return n  ||  r
    }
return !!d.Utils.isSegHorizontal(t)  &&  !!d.Utils.isParallel(t, e)  &&  (n = h.default.Utils.EQ_0(t.start.x - e.start.x)  &&  h.default.Utils.EQ_0(t.end.x - e.end.x),
r = h.default.Utils.EQ_0(t.start.x - e.end.x)  &&  h.default.Utils.EQ_0(t.end.x - e.start.x),
n  ||  r)
}
,
g.deDim = function(e) {

    return (new (e.type   == =  A.Line ? g : e.type   == =  A.Chord ? m : e.type   == =  A.InnerMullion ? I : e.type   == =  A.MullionProjection ? T : e.type   == =  A.InnerSpace ? j : e.type   == =  A.MullionChordHeight ? P : b)).deserialize(e)
}
,
g.isUp = function(e) {

    return 225 < e  &&  e < 315
}
,
g.isDown = function(e) {

    return 45 < e  &&  e < 135
}
,
g.isLeft = function(e) {

    return 135  <=  e  &&  e  <=  225
}
,
g.isRight = function(e) {

    return 0  <=  e  &&  e  <=  45  ||  315  <=  e  &&  e  <=  360
}
,
g.prototype.isReverse = function(e) {

    var t = !0
    ,
    n = Math.round(180 * this.dir.slope / Math.PI);
    return !((g.isRight(n)  ||  g.isDown(n))  &&  e   == =  u.ExpandDirection.RightOrDown  ||  (g.isLeft(n)  ||  g.isUp(n))  &&  e   == =  u.ExpandDirection.LeftOrUp)  &&  t
}
,
n = g,
t.DimInfo = n;
var y,
m = (i(v, y = n),
v);
function v(e) {

    return y.call(this, e = void 0   == =  e ? -1 : e, A.Chord)  ||  this
}
t.ChordDimInfo = m;
var w,
b = (i(S, w = n),
Object.defineProperty(S.prototype, "frameDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(S.prototype, "mullionDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
S);
function S(e, t) {

    return void 0   == =  t  &&  (t = -1),
    e = w.call(this, e = void 0   == =  e ? -1 : e, A.Mullion)  ||  this,
    e.mulDimIdx = t,
    e.dimShow = !1,
    e
}
t.MullionDimInfo = b;
var _,
P = (i(x, _ = n),
Object.defineProperty(x.prototype, "frameDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "mullionDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
x);
function x(e) {

    void 0   == =  e  &&  (e = new d.PolyId);
    var t = _.call(this, e.idx, A.MullionChordHeight)  ||  this;
    return t.mulDimIdx = e.pos,
    t
}
t.MulChordHeightDimInfo = P;
var D,
T = (i(O, D = n),
Object.defineProperty(O.prototype, "frameDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(O.prototype, "mullionProjectionDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
O);
function O(e, t) {

    return void 0   == =  t  &&  (t = -1),
    e = D.call(this, e = void 0   == =  e ? -1 : e, A.MullionProjection)  ||  this,
    e.mulDimIdx = t,
    e.dimShow = !1,
    e
}
t.MullionProjectionDimInfo = T;
var M,
E,
I = (i(C, E = n),
Object.defineProperty(C.prototype, "frameDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(C.prototype, "innerMullionDim", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
C);
function C(e, t) {

    return void 0   == =  t  &&  (t = -1),
    e = E.call(this, e = void 0   == =  e ? -1 : e, A.InnerMullion)  ||  this,
    e.mulDimIdx = t,
    e.dimShow = !0,
    e
}
t.InnerMullionDimInfo = I,
(s = M = t.InnerSpaceDimRefType  ||  (t.InnerSpaceDimRefType = {
})).frame = "frame",
s.mullion = "mullion",
s.innermullion = "innermullion";
var k,
j = (i(F, k = n),
Object.defineProperty(F.prototype, "frameDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(F.prototype, "innerMullionDim", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(F.prototype, "innerSpace", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
F.prototype.toJSON = function() {

    var e = k.prototype.toJSON.call(this);
    return e.rt = this.refType,
    e
}
,
F.prototype.deserialize = function(e) {

    return k.prototype.deserialize.call(this, e),
    this.refType = e.rt,
    this
}
,
F.prototype.applyDiff = function(e, t) {

    var n, r, i;
    void 0   == =  t  &&  (t = h.default.point()),
    !h.default.Utils.EQ_0(e - this.value)  &&  this.targetBar  &&  (n = this.targetBar.topFrame.view,
    this.refType   == =  M.frame ? (r = this.targetBar.topFrame.dim.diMgr.findFrameDim(this.edgeIdx))  &&  (i = e - this.value,
    r.applyDiff(r.value + i, t)) : this.applyMullion(this.targetBar, e, t),
    p.ShapeActor.emitStructureChanged(n))
}
,
F);
function F(e, t, n) {

    return void 0   == =  t  &&  (t = -1),
    void 0   == =  n  &&  (n = M.frame),
    e = k.call(this, e = void 0   == =  e ? -1 : e, A.InnerSpace)  ||  this,
    e.mulDimIdx = t,
    e.refType = n,
    e.dimShow = !0,
    e
}
t.InnerSpaceDimInfo = j;
var A;
L.prototype.add = function(e) {

    0  <=  this._dimInfos.indexOf(e)  ||  this._dimInfos.push(e)
}
,
L.prototype.remove = function(e) {

    e = this._dimInfos.indexOf(e),
    e < 0  ||  this._dimInfos.splice(e, 1)
}
,
L.prototype.clear = function() {

    this._dimInfos.splice(0, this._dimInfos.length)
}
,
L.prototype.findFrameDim = function(e) {

    return this._dimInfos.find((function(t) {

        return t.type   == =  A.Line  &&  t.edgeIdx   == =  e
    }
))
}
,
L.prototype.findChordDim = function(e) {

    return this._dimInfos.find((function(t) {

        return t.type   == =  A.Chord  &&  t.edgeIdx   == =  e
    }
))
}
,
L.prototype.findMulDim = function(e, t) {

    return this._dimInfos.find((function(n) {

        return n.type   == =  A.Mullion  &&  n.edgeIdx   == =  e  &&  n.mulDimIdx   == =  t
    }
))
}
,
L.prototype.findMulChordHeightDim = function(e) {

    return this._dimInfos.find((function(t) {

        return t.type   == =  A.MullionChordHeight  &&  t.edgeIdx   == =  e.idx  &&  t.mulDimIdx   == =  e.pos
    }
))
}
,
L.prototype.findMulProjectionDim = function(e, t) {

    return this._dimInfos.find((function(n) {

        return n.type   == =  A.MullionProjection  &&  n.edgeIdx   == =  e  &&  n.mulDimIdx   == =  t
    }
))
}
,
L.prototype.findInnerSpaceDim = function(e, t, n) {

    return this._dimInfos.find((function(r) {

        return r.type   == =  A.InnerSpace  &&  r.edgeIdx   == =  e  &&  r.mulDimIdx   == =  t  &&  r.refType   == =  n
    }
))
}
,
L.prototype.findInnerMulDim = function(e, t) {

    return this._dimInfos.find((function(n) {

        return n.type   == =  A.InnerMullion  &&  n.edgeIdx   == =  e  &&  n.mulDimIdx   == =  t
    }
))
}
,
Object.defineProperty(L.prototype, "visualDims", {

    get: function() {

        return c.DrawParams.Ins.withoutDims ? [] : this._dimInfos.filter((function(e) {

            return e.dimShow  &&  0 < e.value
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(L.prototype, "allDims", {

    get: function() {

        return this._dimInfos
    },
enumerable: !1,
configurable: !0
}),
L.prototype.toJSON = function() {

    var e = [];
    return this.visualDims.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
e
}
,
L.prototype.translate = function(e) {

    this._dimInfos.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
L.prototype.forEach = function(e) {

    this._dimInfos.forEach((function(t) {

        return e(t)
    }
))
}
,
Object.defineProperty(L.prototype, "frameCount", {

    get: function() {

        var e = 0;
        return this._dimInfos.forEach((function(t) {

            t.type   == =  A.Line  &&  e++
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
L.prototype.filterDuplicate = function(e) {

    var t,
    n,
    r,
    i = this;
    -1  ! ==   e.id  &&  (t = e.view.shapeManager.shapem.filter((function(e) {

        return 0  <=  e.id
    }
)),
n = e.view.shapeManager.couples,
r = [],
t.find((function(t) {

    return t.id   == =  e.id
}
))  ||  t.push(e),
t.forEach((function(t) {

    return r.push.apply(r, a(i.fdims(t, e)))
}
)),
n = t.some((function(e) {

    return e.atTCorner
}
)) ? this.calcDimTCornerWeight(r, t, n, e.view) : this.calcDimWeight(r, t, n, e.view),
this.hideDim(r, n))
}
,
L.prototype.fdims = function(e, t) {

    var n;
    if (e.id   == =  t.id)
    n = this._dimInfos;
    else {

        if (!e.dim  ||  !e.dim.diMgr)
        return [];
        n = e.dim.diMgr.allDims
    }
return n.filter((function(e) {

    return (e.type   == =  A.Line  ||  e.type   == =  A.Mullion  ||  e.type   == =  A.InnerMullion  ||  e.type   == =  A.MullionProjection  ||  e.type   == =  A.InnerSpace)  &&  !e.isArc  &&  0 < e.lines.length  &&  d.Utils.isHorizOrVer(e.lines[2])
}
))
}
,
L.prototype.inArea = function(e, t, n, r) {

    return t.some((function(t) {

        return t.polygon.contains(e)
    }
))  ||  n.some((function(t) {

    return t.polygon.contains(e)
}
))  ||  r.some((function(t) {

    return t.polygon.contains(e)
}
))
}
,
L.prototype.calcDimTCornerWeight = function(e, t, n, r) {

    var i = this
    ,
    o = [];
    return e.filter((function(e) {

        return e.type  ! ==   A.InnerMullion
    }
)).forEach((function(a, s) {

    if (a.dimSeg  &&  d.Utils.isSegHorizontal(a.dimSeg)) {

        var l = a.targetBar.topFrame;
        if (!l.atTCorner  &&  a.dimSeg.middle().y > l.polygon.box.center.y)
        return void o.push({

            isUsed: !1,
            dim: a,
            val: s + +e.length
        })
}
l = a.dimSeg.middle(),
l = i.inArea(l, t, n, r.shapeManager.walls) ? 1 : 0,
o.push({

    isUsed: !1,
    dim: a,
    val: s + e.length * l
})
}
)),
o
}
,
L.prototype.calcDimWeight = function(e, t, n, r) {

    var i = this
    ,
    o = [];
    return e.filter((function(e) {

        return e.type  ! ==   A.InnerMullion
    }
)).forEach((function(a, s) {

    var l = a.dimSeg.middle();
    l = i.inArea(l, t, n, r.shapeManager.walls) ? 1 : 0;
    o.push({

        isUsed: !1,
        dim: a,
        val: s + e.length * l
    })
}
)),
o
}
,
L.prototype.hideDim = function(e, t) {

    t.forEach((function(e) {

        var n;
        e.isUsed  ||  ((n = a([e], t.filter((function(t) {

            return !1   == =  t.isUsed  &&  t.dim.likeTo(e.dim)
        }
)))).sort((function(e, t) {

    return e.val - t.val
}
)),
n.forEach((function(e, t) {

    e.dim.dimShow = 0   == =  t,
    e.isUsed = !0
}
)))
}
)),
e.filter((function(e) {

    return e.type   == =  A.InnerMullion
}
)).forEach((function(t) {

    t.dimShow  &&  0 < e.filter((function(e) {

        return t.likeTo(e)  &&  e.dimShow
    }
)).length  &&  (t.dimShow = !1)
}
)),
e.forEach((function(t) {

    var n;
    t.type   == =  A.InnerSpace  &&  t instanceof j  &&  t.refType   == =  M.innermullion  &&  (n = e.find((function(e) {

        return e.type   == =  A.InnerMullion  &&  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx   == =  t.mulDimIdx
    }
)),
t.dimShow = !!n  &&  n.dimShow)
}
))
}
,
L.prototype.filterDuplicateInner = function(e) {

    var t = this;
    e.mulManager.dockMgrForDim.forDoTask((function(n, r) {

        return -1   == =  n.pos ? d.DockTaskStatus.Continue : (r.forEach((function(i, o) {

            var a, s = e.mulManager.bars[i.idx.idx];
            !s  ||  (s = s.polygon.mulShape)instanceof h.default.Segment  &&  d.Utils.isHorizOrVer(s)  &&  (a = !1,
            e.mulManager.dockMgrForDim.forDoTask((function(t, n) {

                return -1   == =  t.pos  &&  e.polygon.edges[t.idx]instanceof h.default.Segment ? n.find((function(e) {

                    return e.idx.equalTo(i.idx)
                }
        )) ? (a = !0,
        d.DockTaskStatus.Return) : d.DockTaskStatus.OK : d.DockTaskStatus.Continue
    }
)),
e.polygon.isRectangle()  &&  a  &&  0  ! ==   o  &&  o  ! ==   r.length - 1  &&  ((s = t.findInnerMulDim(n.idx, o))  &&  s.dimShow  &&  (s.dimShow = !1),
(o = t.findInnerMulDim(n.idx, o + 1))  &&  o.dimShow  &&  (o.dimShow = !1)))
}
)),
d.DockTaskStatus.OK)
}
))
}
,
L.prototype.sortMulDimInfo = function() {

    var e = this._dimInfos.filter((function(e) {

        return e.type   == =  A.Mullion
    }
))
,
t = this._dimInfos.filter((function(e) {

    return e.type   == =  A.MullionProjection
}
))
,
n = this._dimInfos.filter((function(e) {

    return e.type   == =  A.InnerMullion
}
))
,
r = this._dimInfos.filter((function(e) {

    return e.type   == =  A.InnerSpace
}
))
,
i = this._dimInfos.filter((function(e) {

    return e.type  ! ==   A.Mullion  &&  e.type  ! ==   A.InnerMullion  &&  e.type  ! ==   A.MullionProjection  &&  e.type  ! ==   A.InnerSpace
}
));
this._dimInfos = a(i, e.sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
)), t.sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
)), n.sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
)), r.sort((function(e, t) {

    return e.edgeIdx < t.edgeIdx  ||  e.edgeIdx   == =  t.edgeIdx  &&  e.mulDimIdx  <=  t.mulDimIdx ? -1 : 1
}
)))
}
,
n = L;
function L() {

    this._dimInfos = []
}
t.DimInfoManager = n,
(t = A = t.DimType  ||  (t.DimType = {
})).Line = "line",
t.Chord = "chord",
t.Mullion = "mullion",
t.MullionChordHeight = "mullionChordHeight",
t.MullionProjection = "mullionProjection",
t.InnerMullion = "innermullion",
t.InnerSpace = "innerSpace"
}
