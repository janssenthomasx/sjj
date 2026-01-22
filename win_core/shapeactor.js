/**
 * Module: ShapeActor
 * Original ID: 456
 * Exports: ShapeActor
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
o = this  &&  this.__values  ||  function(e) {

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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ShapeActor = void 0;
var s = a(n(0))
,
l = n(5)
,
h = n(7)
,
c = n(8)
,
u = n(82)
,
p = n(10)
,
d = n(13)
,
f = n(11)
,
g = n(2)
,
y = n(1);
Object.defineProperty(m.prototype, "forms", {

    get: function() {

        return i(this.shapem, this.couples)
    },
enumerable: !1,
configurable: !0
}),
m.prototype.addSubFrame = function(e) {

    e = new y.SubFrame(e, this.view),
    this.subFrames.push(e),
    e.updatePoly(),
    e.draw(),
    e.updateRelatedTargets(),
    this.view.refresh(),
    this.view.mometoManager.checkPoint()
}
,
m.prototype.drag = function(e, t, n, r) {

    var i,
    a;
    void 0   == =  n  &&  (n = s.default.point()),
    void 0   == =  r  &&  (r = !1);
    try {

        for (var l = o(this.shapem), h = l.next(); !h.done; h = l.next()) {

            var c = h.value;
            if (c.drag(e, t, n)) {

                r  ||  -1   == =  e.polyId.pos  ||  c.setBarDimAlign(e),
                c.draw(this.view);
                break
            }
    }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    h  &&  !h.done  &&  (a = l.return)  &&  a.call(l)
} finally {

if (i)
throw i.error
}
}
r  ||  this.optimizeHandleDim(),
this.refreshTotalHeight(),
this.refreshTotalWidth(),
this.view.refresh()
}
,
m.prototype.dragInner = function(e, t, n, r) {

    var i,
    a;
    void 0   == =  r  &&  (r = !1);
    try {

        try {

            for (var s = o(this.shapem), l = s.next(); !l.done; l = s.next()) {

                var h = l.value
                ,
                c = h;
                if (h.dragInner(e, t, n)) {

                    h.draw(this.view);
                    break
                }
        }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (a = s.return)  &&  a.call(s)
} finally {

if (i)
throw i.error
}
}
} catch (e) {

c.draw(this.view),
console.warn(("" + e).split(/\r?\n/)[0])
} finally {

this.view.refresh()
}
}
,
m.prototype.add = function(e) {

    return (e = new (e instanceof y.ThreeDimensionalArcPoly ? y.ThreedArcFrame : y.Frame)(e, this.view)).draw(this.view),
    this.shapem.push(e),
    new f.FrameUtil(this.view).snapFrame(e),
    this.refreshTotalHeight(),
    this.refreshTotalWidth(),
    this.view.refresh(),
    m.emitStructureChanged(this.view),
    e
}
,
m.prototype.addFrame = function(e) {

    e = e.map((function(e) {

        var t = s.default.segment(s.default.point(e.start.x, e.start.y), s.default.point(e.end.x, e.end.y));
        if (e.middle)
        return p.ArcUtils.CreateArcFrom3Points(t.start, t.end, s.default.point(e.middle.x, e.middle.y));
        if (e.chordHeight) {

            var n = t.tangentInStart();
            e = t.start.translate(n.multiply(t.length / 2).add(n.rotate90CW().multiply(e.chordHeight)));
            return p.ArcUtils.CreateArcFrom3Points(t.start, t.end, e)
        }
    return t
}
)),
this.add(new y.WinPolygon(e))
}
,
m.prototype.addSimpleFrame = function(e) {

    function t(e, t) {

        return f.EdgeFinder.Instance.find(e, t.edges, t.orientation)
    }
var n,
r,
i,
o,
a,
h,
c,
u,
p = "springline"   == =  e.type ? this.add(new y.SpringlinePoly(s.default.point(), e.width, e.height - e.arcHeight, e.arcHeight)) : this.addRectFrame(e.width, e.height);
e.widthL  &&  (n = t(f.Direction.Left, p.polygon),
r = this.addCornerJoiner(n.middle()),
u = this.addRectFrame(e.widthL, e.height, s.default.vector(-99999, 0)),
e.angleL  &&  r  &&  r.updateSkewAngle(e.angleL, this.view, y.SkewPartEnum.TopView)),
e.widthR  &&  (a = t(f.Direction.Right, p.polygon),
r = this.addCornerJoiner(a.middle()),
i = this.addRectFrame(e.widthR, e.height, s.default.vector(99999, 0)),
e.angleR  &&  r  &&  r.updateSkewAngle(e.angleR, this.view, y.SkewPartEnum.TopView)),
e.wallL  &&  (n = t(f.Direction.Left, (o = u  ||  p).polygon),
h = l.WallTool.makeWall(n, o.polygon.orientation, e.wallL),
this.addWall(h)),
e.wallR  &&  (a = t(f.Direction.Right, (o = i  ||  p).polygon),
h = l.WallTool.makeWall(a, o.polygon.orientation, e.wallR),
this.addWall(h)),
e.wallU  &&  (c = t(f.Direction.Down, p.polygon),
h = l.WallTool.makeWall(c, p.polygon.orientation, e.wallU),
this.addWall(h)),
e.wallD  &&  (c = t(f.Direction.Up, p.polygon),
h = l.WallTool.makeWall(c, p.polygon.orientation, e.wallD),
this.addWall(h),
u  &&  (c = t(f.Direction.Up, u.polygon),
u = l.WallTool.makeWall(c, u.polygon.orientation, e.wallD),
this.addWall(u)),
i  &&  (c = t(f.Direction.Up, i.polygon),
e = l.WallTool.makeWall(c, i.polygon.orientation, e.wallD),
this.addWall(e)))
}
,
m.prototype.addRectFrame = function(e, t, n) {

    return void 0   == =  n  &&  (n = s.default.vector()),
    n = y.PolygonCreator.Ins.joinRelativePro([s.default.vector(e, 0), s.default.vector(0, t), s.default.vector(-e, 0)]).translate(n),
    this.add(n)
}
,
m.prototype.addWall = function(e) {

    e = new y.Wall(e, this.view),
    e.updatePoly(),
    e.draw(this.view),
    this.walls.push(e),
    m.emitStructureChanged(this.view),
    this.updateAllDimToGround()
}
,
m.prototype.addNote = function(e, t) {

    t = new y.Note(e, t, t.translate(500, 0)),
    t.updatePoly(),
    t.draw(this.view),
    this.notes.push(t),
    this.view.refresh()
}
,
m.prototype.addExtraPersonImage = function(e, t, n, r, i, o, a, s) {

    s = new y.ExtraPersonImage(e, t, n, r, i, o, a, s),
    s.updatePoly(),
    s.draw(this.view),
    this.extraPersonImages.push(s),
    this.view.refresh()
}
,
m.prototype.addMullion = function(e) {

    var t,
    n;
    try {

        for (var r = o(this.shapem), i = r.next(); !i.done; i = r.next()) {

            var a = i.value;
            if (a.addMullion(e)) {

                a.draw(this.view),
                m.emitStructureChanged(this.view);
                break
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t)
throw t.error
}
}
this.view.refresh()
}
,
m.prototype.addDecorationBar = function(e, t) {

    var n,
    r;
    try {

        for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

            var s = a.value;
            if (s.addDecorationBar(e, t)) {

                s.draw(this.view);
                break
            }
    }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
}
,
m.prototype.addSash = function(e, t) {

    var n,
    r;
    void 0   == =  t  &&  (t = y.ShapeType.Sash);
    try {

        try {

            for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

                var s = a.value;
                if (s.addSash(e, t)) {

                    s.draw(this.view),
                    m.emitStructureChanged(this.view),
                    this.optimizeHandleDim();
                    break
                }
            if (void 0  ! ==   s.mulManager.hitTest(e)) {

                this.view.toolManager.releaseTool();
                break
            }
    }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.optimizeHandleDim = function() {

    this.optimizeDimToGround(),
    this.optimizeDimToSash()
}
,
m.prototype.optimizeDimToGround = function() {

    var e = this
    ,
    t = this.shapem.map((function(e) {

        return i(e.sashManager.sashes, e.sashManager.kfcSashes, e.sashManager.doubleSashes.map((function(e) {

            return e.sashes
        }
)).flat(), e.sashManager.doubleKfcSashes.map((function(e) {

    return e.sashes
}
)).flat())
}
)).flat().filter((function(e) {

    return !e.hardwareManager.handle.dim.hidden
}
)).map((function(e) {

    return e.hardwareManager.handle
}
))
,
n = new Map;
t.forEach((function(e) {

    e.dim.locate();
    var t = e.dim.value;
    n.has(t) ? n.get(t).push(e) : n.set(t, [e])
}
)),
n.forEach((function(t) {

    var n = -1   == =  (n = t.findIndex((function(e) {

        return !e.dim.hidden
    }
))) ? 0 : n;
t.forEach((function(t, r) {

    t.dim.hidden = !c.DrawParams.Ins.dimToGroundShown  ||  n  ! ==   r,
    t.dim.vshapes.forEach((function(e) {

        return e.moveToTop()
    }
)),
t.updatePoly(),
t.draw(e.view)
}
))
}
))
}
,
m.prototype.optimizeDimToSash = function() {

    var e = this
    ,
    t = this.shapem.map((function(e) {

        return i(e.sashManager.sashes, e.sashManager.kfcSashes, e.sashManager.doubleSashes.map((function(e) {

            return e.sashes
        }
)).flat(), e.sashManager.doubleKfcSashes.map((function(e) {

    return e.sashes
}
)).flat())
}
)).flat().filter((function(e) {

    return !e.hardwareManager.handle.dimToSash.hidden
}
)).map((function(e) {

    return e.hardwareManager.handle
}
))
,
n = new Map;
t.forEach((function(e) {

    e.dimToSash.locate();
    var t = e.dimToSash.value;
    n.has(t) ? n.get(t).push(e) : n.set(t, [e])
}
)),
n.forEach((function(t) {

    var n = -1   == =  (n = t.findIndex((function(e) {

        return !e.dimToSash.hidden
    }
))) ? 0 : n;
t.forEach((function(t, r) {

    t.dimToSash.hidden = n  ! ==   r,
    t.dimToSash.vshapes.forEach((function(e) {

        return e.moveToTop()
    }
)),
t.updatePoly(),
t.draw(e.view)
}
))
}
))
}
,
m.prototype.updateAllDimToGround = function() {

    var e = this;
    this.shapem.forEach((function(t) {

        t.sashManager.allSashes.filter((function(e) {

            return e instanceof y.PushSash  ||  e instanceof y.SlideSash  ||  e instanceof y.FoldSash
        }
)).forEach((function(t) {

    t = t.hardwareManager,
    (t instanceof d.SlideHardwareManager ? i(t.locks, t.lock2s) : [t.handle]).forEach((function(t) {

        var n = t.dim;
        t.lockDimToGround ? (t.updatePoly(),
        t.draw(e.view)) : t.hidden  ||  (n.updatePoly(),
        n.draw(e.view))
    }
))
}
))
}
))
}
,
m.prototype.refreshWalls = function() {

    var e = this;
    this.walls.forEach((function(t) {

        t.updatePoly(),
        t.draw(e.view)
    }
))
}
,
m.prototype.addKfcSash = function(e, t) {

    var n,
    r;
    void 0   == =  t  &&  (t = y.ShapeType.Sash);
    try {

        try {

            for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

                var s = a.value;
                if (s.addKfcSash(e, t)) {

                    s.draw(this.view),
                    m.emitStructureChanged(this.view),
                    this.optimizeHandleDim();
                    break
                }
            if (void 0  ! ==   s.mulManager.hitTest(e)) {

                this.view.toolManager.releaseTool();
                break
            }
    }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addDoubleKfcSash = function(e) {

    var t,
    n;
    try {

        try {

            for (var r = o(this.shapem), i = r.next(); !i.done; i = r.next()) {

                var a = i.value;
                if (a.addDoubleKfcSash(e)) {

                    a.draw(this.view),
                    m.emitStructureChanged(this.view),
                    this.optimizeHandleDim();
                    break
                }
            if (void 0  ! ==   a.mulManager.hitTest(e)) {

                this.view.toolManager.releaseTool();
                break
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t)
throw t.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addShutter = function(e) {

    var t,
    n;
    try {

        try {

            for (var r = o(this.shapem), i = r.next(); !i.done; i = r.next()) {

                var a = i.value;
                if (a.addShutter(e)) {

                    a.draw(this.view),
                    m.emitStructureChanged(this.view);
                    break
                }
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t)
throw t.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addDoubleSash = function(e, t) {

    var n,
    r;
    void 0   == =  t  &&  (t = y.ShapeType.DoubleSash);
    try {

        try {

            for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

                var s = a.value;
                if (s.addDoubleSash(e, t)) {

                    s.draw(this.view),
                    m.emitStructureChanged(this.view),
                    this.optimizeHandleDim();
                    break
                }
            if (void 0  ! ==   s.mulManager.hitTest(e)) {

                this.view.toolManager.releaseTool();
                break
            }
    }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addSlide = function(e, t) {

    var n,
    r;
    try {

        try {

            for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

                var s = a.value;
                if (s.addSlide(e, t)) {

                    s.draw(this.view),
                    m.emitStructureChanged(this.view);
                    break
                }
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addFold = function(e, t) {

    var n,
    r;
    void 0   == =  t  &&  (t = y.ShapeType.FoldSash);
    try {

        try {

            for (var i = o(this.shapem), a = i.next(); !a.done; a = i.next()) {

                var s = a.value;
                if (s.addFold(e, t)) {

                    s.draw(this.view),
                    m.emitStructureChanged(this.view);
                    break
                }
        }
} catch (e) {

n = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addShadePushSash = function(e) {

    var t,
    n;
    try {

        try {

            for (var r = o(this.shapem), i = r.next(); !i.done; i = r.next()) {

                var a = i.value;
                if (a.addShadePushSash(e)) {

                    a.draw(this.view),
                    m.emitStructureChanged(this.view);
                    break
                }
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t)
throw t.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addDoubleShadePushSash = function(e) {

    var t,
    n;
    try {

        try {

            for (var r = o(this.shapem), i = r.next(); !i.done; i = r.next()) {

                var a = i.value;
                if (a.addDoubleShadePushSash(e)) {

                    a.draw(this.view),
                    m.emitStructureChanged(this.view);
                    break
                }
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    i  &&  !i.done  &&  (n = r.return)  &&  n.call(r)
} finally {

if (t)
throw t.error
}
}
this.view.refresh()
} catch (e) {

console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addCornerJoiner = function(e, t) {

    void 0   == =  t  &&  (t = y.ShapeType.CornerJoiner);
    try {

        var n,
        r = y.CornerJoiner.createFromNearest(e, this.view, t);
        return void 0  ! ==   r  &&  (this.couples.push(r),
        (n = r.hostFrame)  &&  n instanceof y.Frame  &&  (n.topView.updatePoly(),
        n.topView.draw(this.view)),
        this.view.shapeManager.refreshDimStatus(),
        r.draw(this.view),
        m.emitStructureChanged(this.view)),
        this.refreshTotalHeight(),
        this.refreshTotalWidth(),
        this.view.refresh(),
        r
    } catch (e) {

    console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.addConnector = function(e) {

    try {

        var t = y.Connector.createFromNearest(e, this.view);
        return void 0  ! ==   t  &&  (this.couples.push(t),
        t.draw(this.view),
        this.view.shapeManager.refreshDimStatus(),
        m.emitStructureChanged(this.view)),
        this.refreshTotalHeight(),
        this.refreshTotalWidth(),
        this.view.refresh(),
        t
    } catch (e) {

    console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
m.prototype.equalizeMullion = function() {

    var e = this
    ,
    t = !1;
    this.shapem.forEach((function(n) {

        var r = !1;
        n.mulManager.bars.forEach((function(e) {

            e.highlighted  &&  (e = e.polyId.idx,
            n.mulManager.splitter.lines[e].equalSplit = g.EqualSplitType.Outter,
            r = t = !0)
        }
)),
r  &&  (n.updateFrame(n.mulManager.splitter.hasSplitBar),
n.draw(e.view))
}
)),
t  &&  (m.emitStructureChanged(this.view),
this.view.refresh())
}
,
m.prototype.remove = function() {

    var e,
    t,
    n,
    r = this,
    o = [];
    this.shapem.forEach((function(e) {

        e.delete(r.view)  ||  o.push(e)
    }
)),
this.shapem.length  ! ==   o.length  &&  (this.shapem.splice(0, this.shapem.length),
(e = this.shapem).push.apply(e, i(o)));
var a = [];
this.couples.forEach((function(e) {

    e.delete(r.view)  ||  a.push(e)
}
)),
this.couples.length  ! ==   a.length  &&  (this.couples.splice(0, this.couples.length),
(t = this.couples).push.apply(t, i(a)));
var s = [];
this.walls.forEach((function(e) {

    e.delete(r.view)  ||  s.push(e)
}
)),
this.walls.length  ! ==   s.length  &&  (this.walls.splice(0, this.walls.length),
(t = this.walls).push.apply(t, i(s))),
this.updateAllDimToGround();
var l = [];
this.notes.forEach((function(e) {

    e.delete(r.view)  ||  l.push(e)
}
)),
this.notes.length  ! ==   l.length  &&  (this.notes.splice(0, this.notes.length),
(n = this.notes).push.apply(n, i(l)));
var h = [];
this.extraPersonImages.forEach((function(e) {

    e.delete(r.view)  ||  h.push(e)
}
)),
this.extraPersonImages.length  ! ==   h.length  &&  (this.extraPersonImages.splice(0, this.extraPersonImages.length),
(n = this.extraPersonImages).push.apply(n, i(h))),
this.view.shapeManager.refreshDimStatus(),
this.view.mometoManager.checkPoint(),
m.emitStructureChanged(this.view),
this.refreshTotalHeight(),
this.refreshTotalWidth(),
this.view.refresh()
}
,
m.prototype.clear = function(e) {

    void 0   == =  e  &&  (e = !0),
    this.view.dragRob.hide(),
    this.subFrames.forEach((function(e) {

        return e.clear()
    }
)),
this.subFrames.splice(0, this.subFrames.length),
this.shapem.forEach((function(e) {

    return e.clearChildren()
}
)),
this.shapem.splice(0, this.shapem.length),
this.walls.forEach((function(e) {

    return e.clearChildren()
}
)),
this.walls.splice(0, this.walls.length),
this.couples.forEach((function(e) {

    return e.clearChildren()
}
)),
this.couples.splice(0, this.couples.length),
this.notes.forEach((function(e) {

    return e.clearChildren()
}
)),
this.notes.splice(0, this.notes.length),
this.extraPersonImages.forEach((function(e) {

    return e.clearChildren()
}
)),
this.extraPersonImages.splice(0, this.extraPersonImages.length),
this.hideTotalWidth(),
this.hideTotalHeight(),
this.view.destoryAll(),
this.view.mometoManager.checkPoint(),
e  &&  this.view.refresh()
}
,
m.prototype.hideAssist = function(e) {

    (e = void 0   == =  e  ||  e)  &&  this.view.dragRob.hide(),
    this.shapem.forEach((function(e) {

        return e.hideAssist()
    }
)),
this.walls.forEach((function(e) {

    return e.hideAssist()
}
)),
this.couples.forEach((function(e) {

    return e.hideAssist()
}
))
}
,
m.prototype.serialize = function(e) {

    return 0   == =  this.shapem.length  &&  0   == =  this.walls.length  &&  0   == =  this.notes.length ? "" : ((e = void 0  ! ==   e  &&  e)  &&  this.view.mometoManager.checkPoint(e),
    e = {

        sm: [],
        wall: [],
        cp: [],
        note: [],
        sbf: [],
        scale: 0
    },
e.sm = this.shapem.map((function(e) {

    return e.toJSON()
}
)),
e.wall = this.walls.map((function(e) {

    return e.toJSON()
}
)),
e.cp = this.couples.map((function(e) {

    return e.toJSON()
}
)),
e.note = this.notes.map((function(e) {

    return e.toJSON()
}
)),
e.sbf = this.subFrames.map((function(e) {

    return e.toJSON()
}
)),
e.epi = this.extraPersonImages.map((function(e) {

    return e.toJSON()
}
)),
e.twd = this.totalWidthDim ? this.totalWidthDim.toJSON() : void 0,
e.thd = this.totalHeightDim ? this.totalHeightDim.toJSON() : void 0,
e.wlc = g.ShapeColor.brick,
e.s = {

    cjs: this.view.params.cornerJoiner,
    cs: this.view.params.connector
},
JSON.stringify(e))
}
,
m.prototype.preHandle = function(e) {

    try {

        var t = JSON.parse(e);
        return (t = Array.isArray(t) ? {

            sm: t,
            wall: [],
            cp: [],
            note: []
        } : t).wall  ||  (t.wall = []),
    t.cp  ||  (t.cp = []),
    t.note  ||  (t.note = []),
    t
} catch (e) {

return {

    sm: [],
    wall: [],
    cp: [],
    note: []
}
}
}
,
m.prototype.deserialize = function(e) {

    this.hideAssist(),
    e = this.preHandle(e),
    this.deWallColor(e.wlc),
    this.deWall(e.wall),
    this.deFrame(e.sm),
    this.deCouple(e.cp),
    this.deNote(e.note),
    this.deSubFrame(e.sbf),
    this.deExtraPersonImage(e.epi),
    this.deExtraDim(),
    this.deTotalSizeDims(e.twd, e.thd),
    this.deSize(e),
    e = i(this.shapem, this.couples).pop(),
    e  &&  !e.uid  &&  this.resetAllUID(),
    m.emitStructureChanged(this.view)
}
,
m.prototype.deExtraDim = function() {

    var e = this;
    this.shapem.forEach((function(t) {

        return t.extraDimManager.extraDims.forEach((function(n) {

            n.updatePoly(t.polygon),
            n.draw(e.view)
        }
))
}
))
}
,
m.prototype.deTotalSizeDims = function(e, t) {

    e ? (this.showTotalWidth(),
    this.totalWidthDim.deserialize(e)) : this.hideTotalWidth(),
    t ? (this.showTotalHeight(),
    this.totalHeightDim.deserialize(t)) : this.hideTotalHeight()
}
,
m.prototype.deSize = function(e) {

    e.s  &&  (this.view.params.cornerJoiner = e.s.cjs,
    this.view.params.connector = e.s.cs)
}
,
m.prototype.deWallColor = function(e) {

    var t = this;
    e  &&  (g.ShapeColor.brick = e,
    g.FillPattern.Instance.Prepare(),
    setTimeout((function() {

        return t.view.refresh()
    }
), 100))
}
,
m.prototype.append = function(e) {

    var t = this;
    this.hideAssist(),
    e = this.preHandle(e),
    e.wall.forEach((function(e) {

        return t.appendWall(e)
    }
)),
e.sm.forEach((function(e) {

    return t.appendFrame(e, !0)
}
)),
e.cp.forEach((function(e) {

    return t.appendCouple(e)
}
)),
e.note.forEach((function(e) {

    return t.appendNote(e)
}
)),
void 0  ! ==   e.epi  &&  e.epi.forEach((function(e) {

    t.appendExtraPersonImage(e)
}
)),
m.emitStructureChanged(this.view)
}
,
m.prototype.deFrame = function(e) {

    var t = this;
    if (e.length < this.shapem.length) {

        for (var n = e.length; n < this.shapem.length; n++)
        this.shapem[n].remove();
        this.shapem.splice(e.length, this.shapem.length - e.length)
    }
e.forEach((function(e, n) {

    n < t.shapem.length ? t.shapem[n].deserialize(e, t.view) : t.appendFrame(e)
}
))
}
,
m.prototype.appendFrame = function(e, t) {

    var n;
    void 0   == =  t  &&  (t = !1),
    (n = new (y.PolyParser.parse(e.polygon)instanceof y.ThreeDimensionalArcPoly ? y.ThreedArcFrame : y.Frame)(new y.WinPolygon, this.view)).deserialize(e, this.view),
    t  &&  new f.FrameUtil(this.view).snapFrame(n, !0),
    this.shapem.push(n)
}
,
m.prototype.deWall = function(e) {

    var t = this;
    if (e.length < this.walls.length) {

        for (var n = e.length; n < this.walls.length; n++)
        this.walls[n].remove();
        this.walls.splice(e.length, this.walls.length - e.length)
    }
e.forEach((function(e, n) {

    n < t.walls.length ? t.walls[n].deserialize(e, t.view) : t.appendWall(e)
}
))
}
,
m.prototype.appendWall = function(e) {

    var t = new y.Wall(new y.WinPolygon, this.view);
    this.walls.push(t),
    t.deserialize(e, this.view)
}
,
m.prototype.deNote = function(e) {

    var t = this;
    if (e.length < this.notes.length) {

        for (var n = e.length; n < this.notes.length; n++)
        this.notes[n].remove();
        this.notes.splice(e.length, this.notes.length - e.length)
    }
e.forEach((function(e, n) {

    n < t.notes.length ? t.notes[n].deserialize(e, t.view) : t.appendNote(e)
}
))
}
,
m.prototype.deSubFrame = function(e) {

    var t = this;
    if (Array.isArray(e)) {

        if (e.length < this.subFrames.length) {

            for (var n = e.length; n < this.subFrames.length; n++)
            this.subFrames[n].clear();
            this.subFrames.splice(e.length, this.subFrames.length - e.length)
        }
    e.forEach((function(e, n) {

        n < t.subFrames.length ? t.subFrames[n].deserialize(e) : ((n = new y.SubFrame([], t.view)).deserialize(e),
        t.subFrames.push(n))
    }
))
}
}
,
m.prototype.appendNote = function(e) {

    var t = new y.Note;
    this.notes.push(t),
    t.deserialize(e, this.view)
}
,
m.prototype.deCouple = function(e) {

    var t = this;
    if (e.length < this.couples.length) {

        for (var n = e.length; n < this.couples.length; n++)
        this.couples[n].remove();
        this.couples.splice(e.length, this.couples.length - e.length)
    }
e.forEach((function(e, n) {

    n < t.couples.length ? t.couples[n].deserialize(e, t.view) : t.appendCouple(e)
}
)),
this.couples.forEach((function(e) {

    e instanceof y.CornerJoiner ? e.skewFrame(t.view) : e instanceof y.Connector  &&  e.skewTCorner()
}
))
}
,
m.prototype.appendCouple = function(e) {

    this.couples.push(y.Couple.deCouple(e, this.view))
}
,
m.prototype.deExtraPersonImage = function(e) {

    var t = this;
    if (void 0  ! ==   e) {

        if (e.length < this.extraPersonImages.length) {

            for (var n = e.length; n < this.extraPersonImages.length; n++)
            this.extraPersonImages[n].remove();
            this.extraPersonImages.splice(e.length, this.extraPersonImages.length - e.length)
        }
    e.forEach((function(e, n) {

        n < t.extraPersonImages.length ? t.extraPersonImages[n].deserialize(e, t.view) : t.appendExtraPersonImage(e)
    }
))
}
}
,
m.prototype.appendExtraPersonImage = function(e) {

    var t = new y.ExtraPersonImage;
    this.extraPersonImages.push(t),
    t.deserialize(e, this.view)
}
,
Object.defineProperty(m.prototype, "windowBox", {

    get: function() {

        var e = new s.default.Box;
        return this.shapem.forEach((function(t) {

            t = t.polygon.box,
            isNaN(t.xmax)  ||  (e = e.merge(t))
        }
)),
this.couples.forEach((function(t) {

    t = t.windowBox(),
    isNaN(t.xmax)  ||  (e = e.merge(t))
}
)),
c.DrawParams.Ins.subFrameOccupyHole  &&  0 < this.subFrames.length  &&  this.subFrames.forEach((function(t) {

    t = t.boundary.box,
    isNaN(t.xmax)  ||  (e = e.merge(t))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "windowWithDimBox", {

    get: function() {

        var e = new s.default.Box;
        return this.shapem.forEach((function(t) {

            t = t.boxWithoutTransform(),
            isNaN(t.xmax)  ||  (e = e.merge(t))
        }
)),
this.couples.forEach((function(t) {

    t = t.windowBox(),
    isNaN(t.xmax)  ||  (e = e.merge(t))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
m.prototype.checkTotalDimDuplicate = function(e) {

    var t = e.from
    ,
    n = (e = e.to,
    []);
    this.shapem.forEach((function(e) {

        n = i(n, e.dim.diMgr.visualDims.filter((function(e) {

            return e.type   == =  u.DimType.Line
        }
))),
e instanceof y.ThreedArcFrame  &&  n.push.apply(n, i(e.extraDimManager.extraDims))
}
));
var r = t.distanceTo(e)[0];
return g.Utils.isZero(t.y - e.y) ? !!n.find((function(e) {

    return e instanceof u.DimInfo ? void 0  ! ==   e.dimSeg  &&  g.Utils.isSegHorizontal(e.dimSeg)  &&  g.Utils.isZero(e.value - r) : g.Utils.isZero(r - e.value)
}
)) : !!n.find((function(e) {

    return e instanceof u.DimInfo  &&  void 0  ! ==   e.dimSeg  &&  g.Utils.isSegVertical(e.dimSeg)  &&  g.Utils.isZero(e.value - r)
}
))
}
,
m.prototype.refreshTotalHeight = function() {

    this.showTotalHeight(),
    this.updateTotalHeight();
    var e = this.totalHeightDim;
    this.checkTotalDimDuplicate(e)  &&  this.hideTotalHeight()
}
,
m.prototype.showTotalHeight = function() {

    var e = this;
    this.totalHeightDim  ||  (this.totalHeightDim = new y.Dimension,
    this.totalHeightDim.onEdit = function(t, n) {

        var r = t - n;
        e.shapem.forEach((function(t) {

            var n = f.EdgeFinder.Instance.findIndex2(f.Direction.Down, t.polygon)
            , i = t.frameManager.bars.find((function(e) {

                return e.polyId.idx   == =  n
            }
    ));
    t.dragFrame(i, s.default.vector(0, r)),
    t.draw(e.view)
}
)),
e.couples.forEach((function(t) {

    t.dragLength(2, s.default.vector(0, r)),
    t.draw(e.view)
}
)),
m.emitStructureChanged(e.view)
}
,
this.updateTotalHeight())
}
,
m.prototype.updateTotalHeight = function() {

    var e,
    t;
    this.totalHeightDim  &&  (e = this.windowBox,
    t = this.windowWithDimBox,
    void 0  ! ==   e.xmin  &&  void 0  ! ==   t.xmin  &&  (t = t.xmin - c.DrawParams.Ins.dimFontH / 2,
    this.totalHeightDim.from = s.default.point(t, e.low.y),
    this.totalHeightDim.to = s.default.point(t, e.high.y),
    this.totalHeightDim.updatePoly(),
    this.totalHeightDim.draw(this.view),
    this.view.refresh()))
}
,
m.prototype.hideTotalHeight = function() {

    this.totalHeightDim  &&  (this.totalHeightDim.hidden = !0,
    this.totalHeightDim.updatePoly(),
    this.totalHeightDim.draw(this.view),
    this.view.refresh(),
    this.totalHeightDim = void 0)
}
,
m.prototype.refreshTotalWidth = function() {

    this.showTotalWidth(),
    this.updateTotalWidth();
    var e = this.totalWidthDim;
    (this.checkTotalDimDuplicate(e)  ||  0 < this.couples.filter((function(e) {

        return e instanceof y.CornerJoiner
    }
)).length)  &&  this.hideTotalWidth()
}
,
m.prototype.showTotalWidth = function() {

    var e = this;
    this.totalWidthDim  ||  (this.totalWidthDim = new y.Dimension,
    this.totalWidthDim.onEdit = function(t, n) {

        var r = t - n;
        t = e.shapem[0],
        n = f.EdgeFinder.Instance.findIndex2(f.Direction.Down, t.polygon),
        t = t.dim.diMgr.findFrameDim(n);
        t  &&  (n = 0 < t.dir.x ? 1 : -1,
        t.applyDiff(t.value + n * r))
    }
,
this.updateTotalWidth())
}
,
m.prototype.updateTotalWidth = function() {

    var e,
    t,
    n;
    !this.totalWidthDim  ||  1   == =  this.shapem.length  &&  (this.shapem[0].polygon instanceof y.SpringlinePoly  ||  this.shapem[0].polygon instanceof y.CirclePoly)  ||  (e = this.windowBox,
    t = this.windowWithDimBox,
    void 0  ! ==   e.xmin  &&  void 0  ! ==   t.xmin  &&  (n = c.DrawParams.Ins.dimFontH,
    n = this.view.shapeManager.shapem.some((function(e) {

        return e.atTCorner
    }
)) ? t.ymin - n / 2 : t.ymax + n / 2,
this.totalWidthDim.from = s.default.point(e.low.x, n),
this.totalWidthDim.to = s.default.point(e.high.x, n),
this.totalWidthDim.updatePoly(),
this.totalWidthDim.draw(this.view),
this.view.refresh()))
}
,
m.prototype.hideTotalWidth = function() {

    this.totalWidthDim  &&  (this.totalWidthDim.hidden = !0,
    this.totalWidthDim.updatePoly(),
    this.totalWidthDim.draw(this.view),
    this.view.refresh(),
    this.totalWidthDim = void 0)
}
,
m.prototype.generateUID = function() {

    var e = this.forms.map((function(e) {

        return e.uid
    }
));
return 0 < e.length ? Math.max.apply(Math, i(e)) + 1 : 1
}
,
m.prototype.resetAllUID = function() {

    this.forms.forEach((function(e, t) {

        return e.uid = t
    }
))
}
,
m.prototype.hookEvent = function() {

    var e = this;
    this.view.eventBus.select(h.EventType.top_view_change).subscribe((function(t) {

        t = t.payload.frame.topView,
        t.updatePoly(),
        t.draw(e.view)
    }
)),
this.view.eventBus.select(h.EventType.structure_changed).subscribe((function(t) {

    y.Area.calcSerial(e.shapem),
    e.subFrames.forEach((function(e) {

        e.updatePoly(),
        e.draw()
    }
)),
e.refreshWalls(),
e.refreshTotalWidth(),
e.refreshTotalHeight(),
y.TopView.optimize(e.shapem)
}
))
}
,
m.emitStructureChanged = function(e) {

    e.eventBus.emit({

        type: h.EventType.structure_changed,
        payload: void 0
    })
}
,
n = m;
function m(e) {

    this.view = e,
    this.subFrames = [],
    this.shapem = [],
    this.couples = [],
    this.walls = [],
    this.notes = [],
    this.extraPersonImages = [],
    this.hookEvent()
}
t.ShapeActor = n
}
