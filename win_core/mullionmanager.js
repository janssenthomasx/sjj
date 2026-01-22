/**
 * Module: MullionManager
 * Original ID: 122
 * Exports: MullionManager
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
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.addDecorationBarRet = t.MullionManager = void 0;
var o,
a = i(n(0)),
s = n(65),
l = n(10),
h = n(7),
c = n(13),
u = n(1),
p = n(2);
Object.defineProperty(d.prototype, "allProfileSize", {

    set: function(e) {

        this.splitter.allProfileSize = e
    },
enumerable: !1,
configurable: !0
}),
d.prototype.addMullion = function(e) {

    var t = this
    ,
    n = this.bars.length;
    e = this.splitter.split(e, this.fillerManager);
    return 0  ! ==   e.length  &&  (e.forEach((function(e) {

        e = new u.Bar(e, t.where),
        t.host.add(e)
    }
)),
this.fillerManager.createFiller(),
e = this.bars.length,
e - n  ==  1  &&  this.bars[e - 1].setBarDimAlign(this.host.topFrame.view, this, !1),
!0)
}
,
d.prototype.addDecorationBar = function(e, t) {

    var n = this.glasses.find((function(t) {

        return t.polygon.contains(e)
    }
));
if (!n)
return o.notInArea;
var r = (n.bead ? n.bead.innerPoly[0] : n.polygon).clone();
return r.polyId.deserialize(n.polygon.polyId),
t.polygon = r,
t.decorationBar.hostPoly = r,
void 0  ! ==   this.decorationBarManager.getDecorationBar(r.polyId) ? o.alreadyExist : (this.decorationBarManager.addDecorationBar(n.polygon, t),
o.create)
}
,
d.prototype.dragMullion = function(e, t) {

    var n = this
    ,
    r = e.polygon.polyId.idx
    ,
    i = this.bars.find((function(t) {

        return t.polygon.polyId.equalTo(e.polygon.polyId)
    }
));
i = this.splitter.dragSplit(r, t, i);
return this.clear(),
0   == =  i.length ? (this.fillerManager.createFiller(),
!1) : (i.forEach((function(e) {

    e = new u.Bar(e, n.where),
    n.host.add(e)
}
)),
this.fillerManager.createFiller(),
this.decorationBarManager.updatePoly(),
this.host.borders.updatePoly(),
!0)
}
,
d.prototype.dragInnerMullion = function(e, t, n) {

    var r = this;
    n = this.splitter.dragInnerSplit(e, t, n);
    return 0  ! ==   n.length  &&  (0 < n.length  &&  this.clear(),
    n.forEach((function(e) {

        e = new u.Bar(e, r.where),
        r.host.add(e)
    }
)),
this.fillerManager.createFiller(),
!0)
}
,
d.prototype.delete = function(e, t) {

    var n = this;
    this.glasses.forEach((function(e) {

        return e.delete()
    }
)),
this.fillerManager.toJSON(),
this.decorationBarManager.decorationBars.forEach((function(e) {

    return e.delete(n.decorationBarManager)
}
));
var r = this.bars.find((function(e) {

    return e.highlighted
}
));
r  &&  (this.splitter.lines.splice(r.polyId.idx, 1),
this.updatePoly(!0),
this.hideAssist(),
this.bars.forEach((function(t) {

    return t.draw(e)
}
)),
this.glasses.forEach((function(t) {

    return t.draw(e)
}
)),
this.host instanceof u.Frame  &&  this.host.dim.diMgr.clear(),
r.where   == =  u.ShapeType.FrameMullion  &&  t  &&  (t.reLocateSashes(this.splitter.avaiablePoly, this.addFiller, e),
t.recreate(this.findPoly),
this.fillerManager.mergeFiller(),
this.fillerManager.createFiller()))
}
,
d.prototype.toJSON = function() {

    var e = [];
    return this.splitter.lines.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    sp: this.splitter.lines.map((function(e) {

        return e.toJSON()
    }
)),
fls: this.fillerManager.toJSON(),
lpfs: this.splitter.lineProfileSizes,
dbs: this.decorationBarManager.toJSON(),
phs: this.splitter.pullingHeights.map((function(e) {

    return {

        polyId: e.polyId.toJSON(),
        height: e.height
    }
}
))
}
}
,
d.prototype.deserialize = function(e) {

    var t = this;
    this.clear(),
    this.splitter.lines = [],
    this.splitter.lineProfileSizes = [],
    Array.isArray(e) ? e.forEach((function(e) {

        t.splitter.lines.push(p.SplitterObj.deserialize(e)),
        t.splitter.lineProfileSizes.push(t.host.topFrame.profileSizeManager.get(t.where))
    }
)) : (e.sp.forEach((function(n, r) {

    t.splitter.lines.push(p.SplitterObj.deserialize(n)),
    t.splitter.lineProfileSizes.push(e.lpfs ? e.lpfs[r] : t.host.topFrame.profileSizeManager.get(t.where))
}
)),
this.fillerManager.deserialize(e.fls),
e.phs  &&  Array.isArray(e.phs)  &&  (this.splitter.pullingHeights = e.phs.map((function(e) {

    return {

        polyId: new p.PolyId(e.polyId.idx, e.polyId.pos),
        height: e.height
    }
}
))))
}
,
d.prototype.clear = function() {

    var e = this;
    this.bars.forEach((function(t) {

        return e.host.remove(t)
    }
)),
this.glasses.forEach((function(t) {

    return e.host.remove(t)
}
)),
this.decorationBarManager.decorationBars.forEach((function(t) {

    return e.host.remove(t)
}
))
}
,
d.prototype.updatePoly = function(e) {

    var t = this;
    void 0   == =  e  &&  (e = !1),
    this.clear(),
    this.host instanceof u.Frame  &&  this.host.frameManager.recreateBars(),
    (e  &&  (this.splitter.updatePoly(e),
    this.host instanceof u.Frame  &&  this.host.frameManager.recreateBars()),
    this.splitter.updatePoly(e)).forEach((function(e) {

        e = new u.Bar(e, t.where),
        t.host.add(e)
    }
)),
e  &&  this.fillerManager.mergeFiller(),
this.fillerManager.createFiller(),
this.decorationBarManager.updatePoly()
}
,
d.prototype.setSplitOperator = function(e, t, n) {

    t ? this.splitter.lines[e].start.split = n : this.splitter.lines[e].end.split = n
}
,
Object.defineProperty(d.prototype, "dockMgr", {

    get: function() {

        return this.splitter.dockMgr
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "dockMgrForDim", {

    get: function() {

        var e = this
        , t = new p.DockManager
        , n = new Map;
        return this.dockMgr.dockData.forEach((function(t, r) {

            var i = [];
            t.forEach((function(t) {

                var n = t.idx.idx;
                n = e.splitter.lines[n];
                n  &&  n.line instanceof l.CutLine  &&  n.line.dimHiddenPos.some((function(e) {

                    return t.idx.pos   == =  e
                }
        ))  ||  void 0  ! ==   n  &&  !n.generateDockDataForDim  ||  (n = {

            type: t.type,
            idx: new p.PolyId(t.idx.idx, t.idx.pos),
            pt: t.pt.clone(),
            start: t.start
        },
    i.push(n))
}
)),
0 < i.length  &&  n.set(r, i)
}
)),
t.dockData = n,
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "hasSplitBar", {

    get: function() {

        return this.splitter.hasSplitBar
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "bars", {

    get: function() {

        var e = this
        , t = [];
        return this.host.children.forEach((function(n) {

            n instanceof u.Bar  &&  n.where   == =  e.where  &&  t.push(n)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "glasses", {

    get: function() {

        return this.fillerManager.fillers.filter((function(e) {

            return e instanceof u.Area
        }
)).map((function(e) {

    return e
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "shades", {

    get: function() {

        return this.fillerManager.fillers.filter((function(e) {

            return e instanceof u.Shade
        }
)).map((function(e) {

    return e
}
))
},
enumerable: !1,
configurable: !0
}),
d.prototype.translate = function(e) {

    this.bars.forEach((function(t) {

        return t.translate(e)
    }
)),
this.glasses.forEach((function(t) {

    return t.translate(e)
}
)),
this.shades.forEach((function(t) {

    return t.translate(e)
}
)),
this.splitter.translate(e),
this.decorationBarManager.translate(e)
}
,
d.prototype.snapEdge = function(e, t, n) {

    var i,
    o,
    a = this.bars;
    try {

        for (var s = r(a), l = s.next(); !l.done; l = s.next()) {

            var h = l.value.snapEdge(e, t, n);
            if (h)
            return h
        }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (o = s.return)  &&  o.call(s)
} finally {

if (i)
throw i.error
}
}
}
,
d.allBarsAlignedWith = function(e) {

    var t = e.topFrame.view
    ,
    n = e.polygon.mulShape;
    if (!(n instanceof a.default.Segment))
    return [];
    var r = []
    ,
    i = [];
    return t.shapeManager.shapem.forEach((function(e) {

        i.push(e),
        e.sashManager.allSashes.forEach((function(e) {

            return i.push(e)
        }
))
}
)),
i.forEach((function(t) {

    t.mulManager.bars.forEach((function(i) {

        var o;
        i.parentId   == =  e.parentId  &&  i.polygon.polyId.idx   == =  e.polygon.polyId.idx  ||  (o = i.polygon.mulShape)instanceof a.default.Segment  &&  p.Utils.canSnap(n, o, n.start, 0)  &&  r.push({

            iHost: t,
            bar: i
        })
}
))
}
)),
r
}
,
Object.defineProperty(d.prototype, "inactive", {

    get: function() {

        return this.bars.every((function(e) {

            return !e.highlighted
        }
))  &&  this.glasses.every((function(e) {

    return e.bead ? !e.highlighted  &&  e.bead.inactive : !e.highlighted
}
))
},
enumerable: !1,
configurable: !0
}),
d.prototype.highlight = function(e) {

    this.bars.forEach((function(t) {

        return t.highlight(e)
    }
)),
this.glasses.forEach((function(t) {

    t.highlight(e),
    t.bead  &&  t.bead.highlight(e)
}
))
}
,
d.prototype.hitBar = function(e, t) {

    var n,
    i,
    o,
    a,
    s,
    l;
    if (void 0  ! ==   this.mullionRobot  &&  this.mullionRobot.hitBar(e))
    return this.bars.forEach((function(e) {

        return e.highlight(!1)
    }
)),
p.HitResult.Control;
var c = p.HitResult.None;
if (this.bars.forEach((function(t) {

    var n = t.hitTest(e);
    t.highlight(n),
    n  &&  (c = p.HitResult.Bar)
}
)),
this.showMullionRobot(t),
c  ! ==   p.HitResult.None)
return c;
var u = this.glasses;
try {

    for (var d = r(u), f = d.next(); !f.done; f = d.next()) {

        var g = f.value
        ,
        y = g.hitBar(e, t)
        ,
        m = this.decorationBarManager.getDecorationBar(g.polygon.polyId);
        if (y   == =  p.HitResult.Glass) {

            t.eventBus.emit({

                type: h.EventType.filler_settings,
                payload: new h.FillerSettings(g.polygon.polyId, this, t)
            });
        var v = !0;
        if (void 0  ! ==   m) {

            m.decorationBar.emitEvent(g.polygon.polyId, this, t);
            var w = m.children;
            try {

                for (var b = (o = void 0,
                r(w)), S = b.next(); !S.done; S = b.next())
                if (S.value.hitTest(e)) {

                    v = !1;
                    break
                }
        } catch (e) {

        o = {

            error: e
        }
} finally {

try {

    S  &&  !S.done  &&  (a = b.return)  &&  a.call(b)
} finally {

if (o)
throw o.error
}
}
try {

    for (var _ = (s = void 0,
    r(w)), P = _.next(); !P.done; P = _.next())
    P.value.highlight(!1   == =  v)
} catch (e) {

s = {

    error: e
}
} finally {

try {

    P  &&  !P.done  &&  (l = _.return)  &&  l.call(_)
} finally {

if (s)
throw s.error
}
}
}
g.highlight(v)
} else
void 0  ! ==   m  &&  (w = m.children).forEach((function(e) {

    e.highlight(!1)
}
)),
g.highlight(!1);
y  ! ==   p.HitResult.None  &&  (c = y)
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    f  &&  !f.done  &&  (i = d.return)  &&  i.call(d)
} finally {

if (n)
throw n.error
}
}
return c
}
,
d.prototype.refreshMullionRobot = function(e, t) {

    this.mullionRobot.hide(),
    this.mullionRobot.attachTo(t)
}
,
d.prototype.showMullionRobot = function(e, t) {

    void 0   == =  this.mullionRobot  &&  (this.mullionRobot = new s.MullionRobot(this, e)),
    void 0  ! ==   (t = void 0   == =  t ? this.bars.find((function(e) {

        return e.highlighted
    }
)) : t) ? (this.mullionRobot.attachTo(t),
t.polygon.mulShape  &&  e.eventBus.emit({

    type: h.EventType.bar_modifier,
    payload: new h.BarModifier(this, t.polygon.polyId, t.polygon.mulShape.middle(), e)
})) : this.mullionRobot.hide()
}
,
d.prototype.hideAssist = function() {

    this.glasses.forEach((function(e) {

        return e.hideAssist()
    }
)),
void 0  ! ==   this.mullionRobot  &&  this.mullionRobot.hide()
}
,
d.prototype.refresh = function(e) {

    this.host.updateFrame(this.splitter.hasSplitBar),
    this.host.draw(e),
    e.activeLayer.batchDraw()
}
,
d.prototype.setEdgeWidth = function(e, t, n) {

    e < 0  ||  e  >=  this.splitter.lineProfileSizes.length  ||  (this.splitter.lineProfileSizes[e] = t,
    this.host instanceof u.Sash ? ((t = this.host).updatePoly(),
    t.draw(n),
    n.refresh()) : this.refresh(n))
}
,
n = d;
function d(e, t) {

    var n = this;
    void 0   == =  t  &&  (t = u.ShapeType.Glass),
    this.host = e,
    this.fillType = t,
    this.addFiller = function(e) {

        return n.fillerManager.addFiller(e)
    }
,
this.removeFiller = function(e) {

    return n.fillerManager.removeFiller(e)
}
,
this.findPoly = function(e) {

    return n.splitter.findPoly(e)
}
,
this.hitTest = function(e) {

    return n.splitter.hitTest(e)
}
,
this.where = u.Shape.frameToMullionType(this.host.type),
this.splitter = new l.SplitterAgent(this.host, this.where),
this.fillerManager = new c.FillerManager(this.host, t),
this.decorationBarManager = new c.DecorationBarManager(this.host)
}
t.MullionManager = n,
(t = o = t.addDecorationBarRet  ||  (t.addDecorationBarRet = {
})).notInArea = "notInArea",
t.alreadyExist = "alreadyExist",
t.create = "create"
}
