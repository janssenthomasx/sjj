/**
 * Module: SlidePosition
 * Original ID: 276
 * Exports: SlideCCBar, SlidePosition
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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SlideCCBar = t.SlidePosition = void 0;
var a,
s = n(2),
l = n(11),
h = n(1);
function c(e, t) {

    void 0   == =  t  &&  (t = []),
    this.frames = e,
    this.cjs = t,
    this.markProfiles(this.frames)
}
(n = a = t.SlidePosition  ||  (t.SlidePosition = {
})).up = "up",
n.down = "down",
n.collisionLeft = "collisionLeft",
n.collisionRight = "collisionRight",
n.edge = "edge",
n.single = "single",
n.double = "double",
n.none = "none",
c.prototype.isSlideProfile = function(e) {

    return [h.ShapeType.UpTrack,
        h.ShapeType.FixedUpTrack,
        h.ShapeType.DownTrack,
        h.ShapeType.FixedDownTrack,
        h.ShapeType.SideTrack,
        h.ShapeType.DoubleSideTrack,
        h.ShapeType.UpDownTrack,
        h.ShapeType.SlideSashUpBar,
        h.ShapeType.SlideSashDownBar,
        h.ShapeType.SlideSashCollisionLeftBar,
        h.ShapeType.SlideSashCollisionRightBar,
        h.ShapeType.SlideSashEdgeBar,
        h.ShapeType.SlideSashSingleBar,
        h.ShapeType.SlideSashDoubleBar,
        h.ShapeType.SlideSashNoneBar].some((function(t) {

        return t   == =  e
    }
))
}
,
c.prototype.parseSlideAux = function(e) {

    this.parseSlideCountAux(e),
    this.parseSideTrackAux(e),
    this.parseBead(e)
}
,
c.prototype.addSlideInfo = function(e, t) {

    var n = this;
    e.forEach((function(e) {

        function i(e, t) {

            var n = u.sashes.filter((function(t) {

                return t.columnIndex   == =  e
            }
    ));
    return 0 < n.length ? n.find((function(e) {

        return e.trackIndex   == =  t
    }
)) ? [l.slideJoinType.collision, 0] : (n = n.filter((function(e) {

    return e.trackIndex   == =  p - 1  ||  e.trackIndex   == =  p + 1
}
)).length,
0   == =  n ? [l.slideJoinType.none, 0] : [l.slideJoinType.overlap, n]) : [l.slideJoinType.none, 0]
}
e.trackIndex = t.trackNo,
e.trackCount = t.host.realTracksCount,
e.screenTracksCount = t.host.screenTracksCount;
var o, a, s, h, c, u = t.host, p = t.trackIndex, d = t.columnIndex;
u.expandHorizontally ? (e.position  ! ==   l.Direction.Down  &&  e.position  ! ==   l.Direction.Up  ||  (e.slideJoinType = l.slideJoinType.none,
e.slideOverlapCount = 0),
e.position   == =  l.Direction.Left ? 0   == =  d ? (e.slideJoinType = l.slideJoinType.edge,
e.slideOverlapCount = 0) : (a = (s = r(i(d - 1, p), 2))[0],
s = s[1],
e.slideJoinType = a,
e.slideOverlapCount = s) : e.position   == =  l.Direction.Right ? d   == =  u.appliedOption.items[0].length - 1 ? (e.slideJoinType = l.slideJoinType.edge,
e.slideOverlapCount = 0) : (h = (o = r(i(d + 1, p), 2))[0],
c = o[1],
e.slideJoinType = h,
e.slideOverlapCount = c) : (e.slideJoinType = l.slideJoinType.none,
e.slideOverlapCount = 0)) : (e.position  ! ==   l.Direction.Left  &&  e.position  ! ==   l.Direction.Right  ||  (e.slideJoinType = l.slideJoinType.none,
e.slideOverlapCount = 0),
e.position   == =  l.Direction.Down ? 0   == =  d ? (e.slideJoinType = l.slideJoinType.edge,
e.slideOverlapCount = 0) : (a = (o = r(i(d - 1, p), 2))[0],
s = o[1],
e.slideJoinType = a,
e.slideOverlapCount = s) : e.position   == =  l.Direction.Up ? d   == =  u.appliedOption.items[0].length - 1 ? (e.slideJoinType = l.slideJoinType.edge,
e.slideOverlapCount = 0) : (h = (d = r(i(d + 1, p), 2))[0],
c = d[1],
e.slideJoinType = h,
e.slideOverlapCount = c) : (e.slideJoinType = l.slideJoinType.none,
e.slideOverlapCount = 0)),
n.getSlidePosition(e)
}
)),
this.addSlidePosType(e, t)
}
,
c.prototype.addSlidePosType = function(e, t) {

    var n = t.frameManager.ejw[0]
    ,
    r = function(t) {

        var n = e.find((function(e) {

            return e.position   == =  t
        }
));
return n ? n.slidePosition : a.none
}
,
i = r(l.Direction.Left)
,
o = r(l.Direction.Right)
,
h = (t = r(l.Direction.Up),
r = r(l.Direction.Down),
[i, o])
,
c = [t,
    r]
,
u = [a.none,
    a.none];
e.forEach((function(e) {

    n  ! ==   s.EdgeJointWay.Horizontal  ||  e.position  ! ==   l.Direction.Left  &&  e.position  ! ==   l.Direction.Right ? n  ! ==   s.EdgeJointWay.Vertical  ||  e.position  ! ==   l.Direction.Up  &&  e.position  ! ==   l.Direction.Down ? e.slidePosType = u : e.slidePosType = h : e.slidePosType = c
}
))
}
,
c.prototype.getSlidePosition = function(e) {

    if (e.slideJoinType  ! ==   l.slideJoinType.none  ||  e.position  ! ==   l.Direction.Left  &&  e.position  ! ==   l.Direction.Right)
    if (e.position   == =  l.Direction.Down)
    e.slidePosition = a.down;
    else if (e.position   == =  l.Direction.Up)
    e.slidePosition = a.up;
    else if (e.slideJoinType   == =  l.slideJoinType.edge)
    e.slidePosition = a.edge;
    else if (e.slideJoinType   == =  l.slideJoinType.collision  &&  e.position   == =  l.Direction.Left)
    e.slidePosition = a.collisionRight;
    else if (e.slideJoinType   == =  l.slideJoinType.collision  &&  e.position   == =  l.Direction.Right)
    e.slidePosition = a.collisionLeft;
    else if (e.slideJoinType   == =  l.slideJoinType.overlap  &&  1   == =  e.slideOverlapCount)
    e.slidePosition = a.single;
    else {

        if (e.slideJoinType  ! ==   l.slideJoinType.overlap  ||  2  ! ==   e.slideOverlapCount)
        throw new Error("unknown slide position");
        e.slidePosition = a.double
    }
else
e.slidePosition = a.none
}
,
c.prototype.parseSlideCountAux = function(e) {

    var t = new Map
    ,
    n = new Map;
    this.frames.forEach((function(e) {

        var r = i(e.frameManager.bars, e.mulManager.bars);
        e.sashManager.slides.forEach((function(e) {

            e.polygon.edges.map((function(i, o) {

                var a = l.EdgeFinder.Instance.findConnectedEdge(i, r).bar;
                a  &&  (void 0  ! ==   (i = t.get(a.id)) ? e.realTracksCount > i  &&  t.set(a.id, e.realTracksCount) : (t.set(a.id, e.realTracksCount),
                n.set(a.id, e.screenTracksCount)))
            }
    ))
}
))
}
)),
e.forEach((function(e) {

    e.type  ! ==   h.ShapeType.SideTrack  &&  e.type  ! ==   h.ShapeType.UpDownTrack  &&  e.type  ! ==   h.ShapeType.UpTrack  &&  e.type  ! ==   h.ShapeType.DownTrack  &&  e.type  ! ==   h.ShapeType.FixedDownTrack  &&  e.type  ! ==   h.ShapeType.FixedUpTrack  ||  void 0  ! ==   t.get(e.shapeId)  &&  (e.trackCount = t.get(e.shapeId),
    e.screenTracksCount = n.get(e.shapeId))
}
))
}
,
c.prototype.markDoubleSideTrack = function() {

    var e,
    t;
    0  ! ==   this.frames.length  &&  (e = this.frames[0].view.shapeManager.shapem.map((function(e) {

        return e.sashManager.slides
    }
)).flat(),
t = this.frames[0].view.shapeManager.shapem.map((function(e) {

    return e.mulManager.glasses
}
)).flat(),
this.frames.map((function(e) {

    return i(e.frameManager.bars, e.mulManager.bars)
}
)).flat().forEach((function(n) {

    n.type   == =  h.ShapeType.SideTrack  &&  2  <=  n.polygon.edges.filter((function(n) {

        var r = e.some((function(e) {

            return l.EdgeFinder.Instance.isPolygonConnectedWithEdge(n, e.polygon)
        }
))
, i = t.some((function(e) {

    return l.EdgeFinder.Instance.isPolygonConnectedWithEdge(n, e.polygon)
}
));
return r  ||  i
}
)).length  &&  (n.type = h.ShapeType.DoubleSideTrack)
}
)))
}
,
c.prototype.parseSideTrackAux = function(e) {

    var t = this
    ,
    n = []
    ,
    r = this.frames.map((function(e) {

        return e.sashManager.slides
    }
)).flat()
,
o = this.frames.map((function(e) {

    return e.mulManager.glasses
}
)).flat().filter((function(e) {

    return e.bead
}
)).map((function(e) {

    return e.bead.frameManager.bars
}
)).flat()
,
a = this.frames.map((function(e) {

    return i(e.frameManager.bars, e.mulManager.bars)
}
)).flat().filter((function(e) {

    return e.type   == =  h.ShapeType.SideTrack  ||  e.type   == =  h.ShapeType.DoubleSideTrack
}
))
,
c = this.cjs.filter((function(e) {

    return r.some((function(t) {

        return s.Utils.polyCoincide(e.polygon, t.polygon)
    }
))
}
));
i(a, c).forEach((function(a) {

    a.polygon.edges.forEach((function(a) {

        var h, c = o.filter((function(e) {

            return a.contains(e.polygon.mulShape.middle())
        }
)), u = r.find((function(e) {

    return s.Utils.edgeCoincidedPolyEdges(a, e.polygon.edges)
}
));
c.forEach((function(t) {

    var r = e.find((function(e) {

        return e.shapeId   == =  t.id  &&  e.type   == =  l.ccTypeEnum.fixedBead
    }
));
r  &&  ((r = Object.assign({
}, r)).type = u ? l.ccTypeEnum.sideTrackFixed : l.ccTypeEnum.sideTrackCouple,
r.shapeId = -1,
n.push(r))
}
)),
1 < c.length  &&  (h = t.matchSideTrackThroughFixed(c, e).map((function(t) {

    var n = e.find((function(e) {

        return e.shapeId   == =  t.id  &&  e.type   == =  l.ccTypeEnum.fixedBead
    }
))
, r = Object.assign({
}, n);
n = new s.EndpointDock;
return n.stDock = t.stDock.clone(),
n.etDock = t.etDock.clone(),
r.posType = n.posType(c[0].topFrame),
r.cutAngle = [t.stAngle, t.etAngle].sort().reverse().join("-"),
r.cc = t.cc,
r.type = u ? l.ccTypeEnum.sideTrackThroughFixed : l.ccTypeEnum.sideTrackThroughCouple,
r
}
)),
n.push.apply(n, i(h)))
}
))
}
)),
this.frames.forEach((function(r) {

    return t.parseSlideSideTrack(r, e, n)
}
)),
e.push.apply(e, i(n))
}
,
c.prototype.matchSideTrackThroughFixed = function(e, t) {

    for (var n = e.map((function(e) {

        var n = t.find((function(t) {

            return t.shapeId   == =  e.id  &&  (t.type   == =  l.ccTypeEnum.fixedBead  ||  t.type   == =  l.ccTypeEnum.fixedNetBead  ||  t.type   == =  l.ccTypeEnum.fixedPanelBead)
        }
));
return {

    id: e.id,
    stDock: e.epDock.stDock,
    etDock: e.epDock.etDock,
    stAngle: e.stAngle,
    etAngle: e.etAngle,
    cc: n.cc,
    combined: !1
}
}
)), r = this.findSameDockBeadsInList(n); void 0  ! ==   r; )
[r.jIndex,
    r.mIndex].sort().reverse().forEach((function(e) {

    return n.splice(e, 1)
}
)),
n.push(r.combined),
r = this.findSameDockBeadsInList(n);
return n.filter((function(e) {

    return e.combined
}
))
}
,
c.prototype.findSameDockBeadsInList = function(e) {

    for (var t = 0; t < e.length; t++)
    for (var n = e[t], r = 0; r < e.length; r++) {

        var i = e[r];
        if (t  ! ==   r) {

            var o = n.id
            ,
            a = new s.Dock
            ,
            l = new s.Dock
            ,
            h = -1
            ,
            c = -1
            ,
            u = n.cc + i.cc;
            if (n.stDock.equalTo(i.stDock))
            a = n.etDock,
            l = i.etDock,
            h = n.etAngle,
            c = i.etAngle;
            else if (n.stDock.equalTo(i.etDock))
            a = n.etDock,
            l = i.stDock,
            h = n.etAngle,
            c = i.stAngle;
            else if (n.etDock.equalTo(i.stDock))
            a = n.stDock,
            l = i.etDock,
            h = n.stAngle,
            c = i.etAngle;
            else {

                if (!n.etDock.equalTo(i.etDock))
                continue;
                a = n.stDock,
                l = i.stDock,
                h = n.stAngle,
                c = i.stAngle
            }
        return {

            jIndex: t,
            mIndex: r,
            combined: {

                id: o,
                stDock: a,
                etDock: l,
                stAngle: h,
                etAngle: c,
                cc: u,
                combined: !0
            }
    }
}
}
}
,
c.prototype.parseSlideSideTrack = function(e, t, n) {

    var r = this
    ,
    i = new Map;
    t.filter((function(t) {

        return t.frameId   == =  e.id  &&  t.type   == =  h.ShapeType.Slide
    }
)).forEach((function(e) {

    var t, a, s, c, u;
    if (!i.has(e.id)) {

        var p = void 0;
        try {

            for (var d = o(r.frames), f = d.next(); !f.done; f = d.next()) {

                var g = f.value.sashManager.slides.find((function(t) {

                    return t.id   == =  e.id
                }
        ));
        if (g) {

            p = g;
            break
        }
}
} catch (e) {

u = {

    error: e
}
} finally {

try {

    f  &&  !f.done  &&  (c = d.return)  &&  c.call(d)
} finally {

if (u)
throw u.error
}
}
if (p) {

    var y = p.columnCount
    , m = []
    , v = []
    , w = []
    , b = [];
    if (p.expandHorizontally)
    for (var S = 1; S  <=  p.realTracksCount; S++)
    !function(e) {

        p.emptyTrackAppended   == =  h.EmptyTrackPosition.Bottom  &&  1   == =  e  ||  p.emptyTrackAppended   == =  h.EmptyTrackPosition.Top  &&  e   == =  p.realTracksCount  ||  ((void 0  ! ==   p.sashes.find((function(t) {

            return t.trackNo   == =  e  &&  0   == =  t.columnIndex
        }
)) ? m : v).push(e),
(void 0  ! ==   p.sashes.find((function(t) {

    return t.trackNo   == =  e  &&  t.columnIndex   == =  y - 1
}
)) ? w : b).push(e))
}(S);
else
m.push(1),
w.push(1);
i.set(e.id, [m, w, v, b, p])
}
}
e.sizeType  ! ==   l.sizeTypeEnum.height  ||  void 0  ! ==   (t = i.get(e.id))  &&  (a = t[0],
s = t[1],
c = t[2],
u = t[3],
p = t[4],
e.position   == =  l.Direction.Left ? (a.forEach((function(t) {

    var r = Object.assign({
    }, e);
r.type = l.ccTypeEnum.sideTrackSlide,
r.trackNo = t,
r.shapeId = -1,
n.push(r)
}
)),
p.expandHorizontally  &&  c.forEach((function(t) {

    var r = Object.assign({
    }, e);
r.type = l.ccTypeEnum.sideTrackSlideEmbedded,
r.trackNo = t,
r.shapeId = -1,
n.push(r)
}
))) : e.position   == =  l.Direction.Right  &&  (s.forEach((function(t) {

    var r = Object.assign({
    }, e);
r.type = l.ccTypeEnum.sideTrackSlide,
r.trackNo = t,
r.shapeId = -1,
n.push(r)
}
)),
p.expandHorizontally  &&  u.forEach((function(t) {

    var r = Object.assign({
    }, e);
r.type = l.ccTypeEnum.sideTrackSlideEmbedded,
r.trackNo = t,
r.shapeId = -1,
n.push(r)
}
))))
}
))
}
,
c.prototype.markProfiles = function(e) {

    var t = this;
    e.forEach((function(e) {

        var n = new Map
        , r = i(e.frameManager.bars, e.mulManager.bars);
        e.sashManager.slides.forEach((function(i) {

            return t.markSlideProfiles(e, n, r)
        }
)),
r.forEach((function(e) {

    var t = n.get(e.id);
    t  &&  t.find((function(e) {

        return e   == =  h.ShapeType.FixedUpTrack
    }
))  &&  t.find((function(e) {

    return e   == =  h.ShapeType.FixedDownTrack
}
))  &&  (e.type = h.ShapeType.UpDownTrack)
}
))
}
)),
this.markDoubleSideTrack()
}
,
c.prototype.markSlideProfiles = function(e, t, n) {

    e.sashManager.slides.forEach((function(e) {

        e.polygon.edges.map((function(r, i) {

            var o = l.EdgeFinder.Instance.findDirection(e.polygon, i);
            i = l.EdgeFinder.Instance.findConnectedEdge(r, n).bar;
            i  &&  (r = t.get(i.id),
            [l.Direction.Left, l.Direction.Right].some((function(e) {

                return e   == =  o
            }
    )) ? i.type = h.ShapeType.SideTrack : o   == =  l.Direction.Down ? (i.type = "FrameMullion"   == =  i.where ? h.ShapeType.FixedUpTrack : h.ShapeType.UpTrack,
    r ? r.push(i.type) : t.set(i.id, [i.type])) : o   == =  l.Direction.Up  &&  (i.type = "FrameMullion"   == =  i.where ? h.ShapeType.FixedDownTrack : h.ShapeType.DownTrack,
    r ? r.push(i.type) : t.set(i.id, [i.type])))
}
))
}
))
}
,
c.prototype.parseBead = function(e) {

    var t = this;
    e.forEach((function(n) {

        var i, o, a;
        -1  ! ==   [l.ccTypeEnum.fixedBead, l.ccTypeEnum.sashBead, l.ccTypeEnum.fixedBead, l.ccTypeEnum.panelBead, l.ccTypeEnum.screenBead, l.ccTypeEnum.fixedNetBead, l.ccTypeEnum.foldSashBead, l.ccTypeEnum.slideSashBead, l.ccTypeEnum.doubleSashBead, l.ccTypeEnum.fixedPanelBead, l.ccTypeEnum.foldScreenBead, l.ccTypeEnum.doubleScreenBead].indexOf(n.type)  &&  (n.installPosition = "unknown",
        (i = n.position)  ! ==   l.Direction.Up  &&  i  ! ==   l.Direction.Down  ||  (i = l.EdgeFinder.Instance.getOppositeDirection(i)),
        a = (o = r(t.findBead(n), 2))[0],
        o = o[1],
        !a  ||  (a = l.EdgeFinder.Instance.find(i, a.polygon.edges, a.polygon.orientation))  &&  (t.changeInstallPosition(n, o.frameManager.bars, e, a)  ||  t.changeInstallPosition(n, o.mulManager.bars, e, a)))
    }
))
}
,
c.prototype.findBead = function(e) {

    var t,
    n,
    r,
    i,
    a,
    s,
    l,
    h,
    c,
    u,
    p,
    d,
    f,
    g;
    try {

        for (var y = o(this.frames), m = y.next(); !m.done; m = y.next()) {

            var v = m.value;
            try {

                for (var w = (r = void 0,
                o(v.mulManager.glasses)), b = w.next(); !b.done; b = w.next())
                if ((T = b.value).bead) {

                    try {

                        for (var S = (a = void 0,
                        o(T.bead.frameManager.bars)), _ = S.next(); !_.done; _ = S.next())
                        if ((E = _.value).id   == =  e.shapeId) {

                            f = E,
                            g = v;
                            break
                        }
                } catch (e) {

                a = {

                    error: e
                }
        } finally {

        try {

            _  &&  !_.done  &&  (s = S.return)  &&  s.call(S)
        } finally {

        if (a)
        throw a.error
    }
}
if (f)
break
}
} catch (e) {

r = {

    error: e
}
} finally {

try {

    b  &&  !b.done  &&  (i = w.return)  &&  i.call(w)
} finally {

if (r)
throw r.error
}
}
if (f)
break;
try {

    for (var P = (l = void 0,
    o(v.sashManager.allSashes)), x = P.next(); !x.done; x = P.next()) {

        var D = x.value;
        try {

            for (var T, O = (c = void 0,
            o(D.mulManager.glasses)), M = O.next(); !M.done; M = O.next())
            if ((T = M.value).bead) {

                try {

                    for (var E, I = (p = void 0,
                    o(T.bead.frameManager.bars)), C = I.next(); !C.done; C = I.next())
                    if ((E = C.value).id   == =  e.shapeId) {

                        f = E,
                        g = D;
                        break
                    }
            } catch (e) {

            p = {

                error: e
            }
    } finally {

    try {

        C  &&  !C.done  &&  (d = I.return)  &&  d.call(I)
    } finally {

    if (p)
    throw p.error
}
}
if (f)
break
}
} catch (e) {

c = {

    error: e
}
} finally {

try {

    M  &&  !M.done  &&  (u = O.return)  &&  u.call(O)
} finally {

if (c)
throw c.error
}
}
}
} catch (e) {

l = {

    error: e
}
} finally {

try {

    x  &&  !x.done  &&  (h = P.return)  &&  h.call(P)
} finally {

if (l)
throw l.error
}
}
if (f)
break
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    m  &&  !m.done  &&  (n = y.return)  &&  n.call(y)
} finally {

if (t)
throw t.error
}
}
return [f,
    g]
}
,
c.prototype.changeInstallPosition = function(e, t, n, r) {

    var i;
    return !(!(i = t.find((function(e) {

        return e.polygon.edges.some((function(e) {

            return e.contains(r.middle())
        }
))
}
)))  ||  (n = n.find((function(e) {

    return e.shapeId   == =  i.id
}
)),
!n))  &&  (e.installPosition = n.type,
!0)
}
,
n = c,
t.SlideCCBar = n
}
