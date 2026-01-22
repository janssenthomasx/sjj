/**
 * Module: Json3d
 * Original ID: 271
 * Exports: Json3d
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__assign  ||  function() {

        return (r = Object.assign  ||  function(e) {

            for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var i in t = arguments[n])
            Object.prototype.hasOwnProperty.call(t, i)  &&  (e[i] = t[i]);
            return e
        }
).apply(this, arguments)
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
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Json3d = void 0;
var l = s(n(0))
,
h = n(10)
,
c = n(8)
,
u = n(17)
,
p = n(2)
,
d = n(13)
,
f = n(11)
,
g = n(1);
Object.defineProperty(y.prototype, "wallThickness", {

    get: function() {

        return 240
    },
enumerable: !1,
configurable: !0
}),
y.prototype.backgroundWallStruct = function() {

    var e = this
    ,
    t = this.walls.find((function(e) {

        return e.isBackground
    }
));
if (t) {

    var n,
    r = this.makePath(t),
    i = r.path,
    o = r.pathFrames,
    a = [];
    i.forEach((function(t, r) {

        r = 0   == =  r ? void 0 : i[r - 1],
        r = e.makeSegment(t, n, r),
        a.push(r),
        n = r
    }
));
var s = this.visionIndexRange(i);
r = s.from,
s = s.end,
a = this.moveToCenter(a, o, r, s);
return this.align3DArcSide(i, a, r, s),
o = p.Utils.optimizeEdges(a, !1),
r = this.sideSegments(o, this.wallThickness / 2, !1),
s = this.sideSegments(o, this.wallThickness / 2 - 1, !1),
r = this.closeMirrorPath(r, s),
o = this.sideSegments(o, this.wallThickness / 2, !0),
o = this.closeMirrorPath(s, o),
t = t.polygon.box,
t = .001 * (t.ymax - t.ymin),
{

    innerSide: _.Ins.polygon(o, !1),
    outterSide: _.Ins.polygon(r, !1),
    height: t
}
}
}
,
y.prototype.makePath = function(e) {

    var t = this
    ,
    n = this.frames.map((function(e) {

        return e.polygon.box
    }
))
,
r = e.polygon.box
,
i = (e = Math.min.apply(Math, o([r.xmin], n.map((function(e) {

    return e.xmin
}
)))),
Math.max.apply(Math, o([r.xmax], n.map((function(e) {

    return e.xmax
}
)))))
,
a = this.view.shapeManager.cornerJoiners.slice();
a.sort((function(e, t) {

    return e.centerEdge.start.x - t.centerEdge.start.x
}
));
var s = [{

        type: "extend",
        from: e,
        to: 0 < a.length ? a[0].centerEdge.start.x : i
    }]
,
h = [!1];
return a.forEach((function(e, t) {

    s.push({

        type: "corner",
        from: e.centerEdge.start.x,
        to: t   == =  a.length - 1 ? i : a[t + 1].centerEdge.start.x,
        angle: e.skewAngle,
        size: e.size
    }),
h.push(!1)
}
)),
this.frames.forEach((function(e) {

    var n, r, i, a, c, u, d, f = e.polygon.box.xmin, y = e.polygon.box.xmax, m = s.findIndex((function(e) {

        var t = l.default.Utils.EQ_0(e.from - f)
        , n = l.default.Utils.EQ_0(y - e.to);
        return (!t  ||  !n)  &&  (e.from < f  ||  t)  &&  (y < e.to  ||  n)
    }
));
-1  ! ==   m  &&  (d = s[m],
h[m]  ||  (n = l.default.Utils.EQ_0(f - d.from),
r = l.default.Utils.EQ_0(y - d.to),
i = e instanceof g.ThreedArcFrame ? (c = t.connectors.find((function(t) {

    return p.Utils.polyConcideSeg(t.polygon, e.leftEdge)
}
)),
u = t.connectors.find((function(t) {

    return p.Utils.polyConcideSeg(t.polygon, e.rightEdge)
}
)),
a = e.arcInTopView,
i = (i = new l.default.Matrix).scale(1, -1),
a = a.transform(i),
{

    type: "arc",
    from: f,
    to: y,
    arc: a,
    connectorOnLeft: !!c,
    connectorOnRight: !!u
}) : {

type: "extend",
from: f,
to: y
},
a = [],
c = [],
"arc"  ! ==   d.type  &&  (u = "extend"   == =  d.type ? {

    type: "extend",
    from: d.from,
    to: f
} : {

type: "corner",
from: d.from,
to: f,
angle: d.angle,
size: d.size
},
d = {

    type: "extend",
    from: y,
    to: d.to
},
n  ||  (a.push(u),
c.push(!1)),
a.push(i),
c.push(!0),
r  ||  (a.push(d),
c.push(!1)),
s.splice.apply(s, o([m, 1], a)),
h.splice.apply(h, o([m, 1], c)))))
}
)),
{

    path: s,
    pathFrames: h
}
}
,
y.prototype.visionIndexRange = function(e) {

    for (var t = this.frames[0].polygon.box.center.x, n = e.findIndex((function(e) {

        return e.from < t  &&  t < e.to
    }
)), r = n; 0  ! ==   r  &&  "corner"  ! ==   e[r].type; )
r--;
var i = r;
for (r = n; r < e.length - 1  &&  "corner"  ! ==   e[r + 1].type  &&  r  ! ==   e.length - 1; )
r++;
return {

    from: i,
    end: r
}
}
,
y.prototype.moveToCenter = function(e, t, n, r) {

    var i = e.slice().splice(n, r - n + 1)
    ,
    o = t.slice().splice(n, r - n + 1)
    ,
    a = (n = i.filter((function(e, t) {

        return e instanceof l.default.Segment  &&  o[t]
    }
)),
i = i.filter((function(e) {

    return e instanceof l.default.Arc
}
)),
i = 0 < n.length ? n : i,
i = l.default.segment(i[0].start, i[i.length - 1].end),
i.tangentInStart().angleTo(l.default.vector(1, 0)))
,
s = i.middle();
return (e = e.map((function(e) {

    return e.translate(l.default.vector(s, l.default.point()))
}
))).map((function(e) {

    return e.rotate(a, l.default.point())
}
))
}
,
y.prototype.align3DArcSide = function(e, t, n, r) {

    for (var i, o = -1, a = n; a  <=  r; a++) {

        var s = t[a];
        if (s.start.x < 0  &&  0 < s.end.x) {

            o = a;
            break
        }
}
for (a = 0; a < o; a++)
"arc"   == =  (i = e[a]).type  &&  (i.connectorOnLeft  &&  this.leftSideTurnToArcLeft(a, e, t),
i.connectorOnRight  &&  this.arcTurnToRight(a, e, t));
for (a = o + 1; a < e.length; a++)
"arc"   == =  (i = e[a]).type  &&  (i.connectorOnRight  &&  this.rightSideTurnToArcRight(a, e, t),
i.connectorOnLeft  &&  this.arcTurnToLeft(a, e, t));
n = e[o],
"arc"   == =  n.type  &&  (n.connectorOnLeft  &&  this.leftSideTurnToArcLeft(o, e, t),
n.connectorOnRight  &&  this.rightSideTurnToArcRight(o, e, t))
}
,
y.prototype.leftSideTurnToArcLeft = function(e, t, n) {

    if (t = t[e],
    "arc"   == =  t.type) {

        t = t.arc.tangentInStart().invert();
        for (var r = n[e], i = l.default.segment(r.start, r.end).tangentInStart().invert().angleTo(t), o = 0; o < e; o++)
        n[o] = n[o].rotate(i, r.start)
    }
}
,
y.prototype.arcTurnToRight = function(e, t, n) {

    if ("arc"   == =  t[e].type  &&  (t = n[e + 1],
    t)) {

        t = (t instanceof l.default.Arc ? l.default.segment(t.start, t.end) : t).tangentInStart();
        for (var r = n[e], i = r.tangentInEnd().invert().angleTo(t), o = 0; o  <=  e; o++)
        n[o] = n[o].rotate(i, r.end)
    }
}
,
y.prototype.rightSideTurnToArcRight = function(e, t, n) {

    var r = t[e];
    if ("arc"   == =  r.type) {

        r = r.arc.tangentInEnd().invert();
        for (var i = n[e], o = l.default.segment(i.start, i.end).tangentInEnd().invert().angleTo(r), a = e + 1; a < t.length; a++)
        n[a] = n[a].rotate(o, i.end)
    }
}
,
y.prototype.arcTurnToLeft = function(e, t, n) {

    if ("arc"   == =  t[e].type) {

        var r = n[e - 1];
        if (r) {

            r = (r instanceof l.default.Arc ? l.default.segment(r.start, r.end) : r).tangentInEnd();
            for (var i = n[e], o = i.tangentInStart().invert().angleTo(r), a = e; a < t.length; a++)
            n[a] = n[a].rotate(o, i.start)
        }
}
}
,
y.prototype.makeSegment = function(e, t, n) {

    var r = (t = t  ||  l.default.segment(l.default.point(-1, 0), l.default.point())).end;
    t = (n  &&  "arc"   == =  n.type ? l.default.segment(t.start, t.end) : t).tangentInEnd().invert();
    if ("extend"   == =  e.type) {

        var i = e.to - e.from;
        return l.default.segment(r, r.translate(t.multiply(i)))
    }
if ("corner"   == =  e.type) {

    var o = e.to - e.from;
    i = t.rotate(Math.PI - e.angle * Math.PI / 180);
    return l.default.segment(r, r.translate(i.multiply(o)))
}
return o = e.arc.clone(),
e = l.default.vector(o.start, r),
r = l.default.segment(o.start, o.end).tangentInStart(),
(o = o.rotate(r.angleTo(t), o.start)).translate(e)
}
,
y.prototype.sideSegments = function(e, t, n) {

    void 0   == =  n  &&  (n = !1);
    for (var r = e.map((function(e) {

        return p.Utils.sideMirror(e, t, n)
    }
)), i = 0; i < r.length - 1; i++) {

    var o = r[i]
    ,
    a = r[(i + 1) % r.length];
    o instanceof l.default.Segment  &&  a instanceof l.default.Segment  &&  p.Utils.isParallel(o, a)  ||  h.Frametify.edgeIntersection(r, i)
}
return r
}
,
y.prototype.closeMirrorPath = function(e, t) {

    return (t = t.map((function(e) {

        return e.clone().reverse()
    }
))).reverse(),
new u.WinPolygon(o(e, [l.default.segment(e[e.length - 1].end, t[0].start)], t, [l.default.segment(t[t.length - 1].end, e[0].start)]))
}
,
Object.defineProperty(y.prototype, "cornerSize", {

    get: function() {

        return this.profileSizes  &&  this.profileSizes.cornerJoiner ? this.profileSizes.cornerJoiner : 150
    },
enumerable: !1,
configurable: !0
}),
y.prototype.output = function() {

    var e,
    t = this,
    n = {

        bgWall: this.backgroundWallStruct(),
        corners: this.corners.filter((function(e) {

            return e.hostFrame
        }
)).map((function(e) {

    return new v(e, t.view).output()
}
)),
connectors: this.connectors.map((function(e) {

    return new w(e).output()
}
)),
walls: this.walls.map((function(e) {

    return new b(e, t.view).output()
}
)),
frames: this.framesJson3d(),
unsupported: this.containUnsupported3DRender(),
thickness: 0,
version: "1.0.1"
};
return 0 < n.frames.length  &&  (n.thickness = n.frames.sort((function(e, t) {

    return t.thickness - e.thickness
}
))[0].thickness),
this.view.mometoManager.isDirty  &&  (this.view.mometoManager.checkPoint(),
e = c.DrawParams.Ins.sashMullionFixedToSashBottom,
c.DrawParams.Ins.sashMullionFixedToSashBottom = !1,
this.view.mometoManager.undo(),
c.DrawParams.Ins.sashMullionFixedToSashBottom = e),
n
}
,
y.prototype.containUnsupported3DRender = function() {

    return this.frames.some((function(e) {

        return !!e.polygon.circlePolygon()
    }
))
}
,
y.prototype.framesJson3d = function() {

    var e,
    t,
    n = {

        profileInjection: this.profileInjection,
        sizes: this.profileSizes,
        insertions: this.profileInsertions,
        usage: this.profileUsage,
        profileSeries: void 0,
        view: this.view
    },
r = this.frames.filter((function(e) {

    return void 0   == =  e.polygon.circlePolygon()
}
)).map((function(e) {

    return new S(e, n)
}
));
return this.corners.some((function(e) {

    return e instanceof g.PanoramicCornerJoiner
}
))  &&  this.frames.some((function(e) {

    return e.polygon instanceof u.SingleTrackPolygon
}
))  &&  (e = r.find((function(e) {

    return e.frame.polygon instanceof u.SingleTrackPolygon  &&  e.profileSeries  ! ==   m.Sash
}
))) ? (e = e.profileSeries,
t = Object.assign(n, {

    profileSeries: e
}),
r.map((function(e) {

    return (e.frame.polygon instanceof u.SingleTrackPolygon  &&  e.profileSeries   == =  m.Sash ? new S(e.frame, t) : e).output()
}
))) : r.map((function(e) {

    return e.output()
}
))
}
,
y.prototype.fetchProfileSizes = function(e) {

    var t = e.profiles.data;
    e = function(e) {

        var n = t.find((function(t) {

            return t.profileType  &&  e ? t.profileType.toLowerCase()   == =  e.toLowerCase() : t.profileType   == =  e
        }
));
return n ? 1e3 * n.widthm : void 0
}
;
return {

    frame: e(f.ccTypeEnum.frame),
    bead: e(f.ccTypeEnum.fixedBead),
    frameMullion: e(f.ccTypeEnum.mullion),
    sash: e(f.ccTypeEnum.Sash),
    screen: e(f.ccTypeEnum.Screen),
    antiTheftMullion: e(f.ccTypeEnum.antitheftMullion),
    cornerJoiner: e(f.ccTypeEnum.cornerJoiner),
    upTrack: e(f.ccTypeEnum.UpTrack),
    fixedUpTrack: e(f.ccTypeEnum.FixedUpTrack),
    downTrack: e(f.ccTypeEnum.DownTrack),
    fixedDownTrack: e(f.ccTypeEnum.FixedDownTrack),
    upDownTrack: e(f.ccTypeEnum.UpDownTrack),
    sideTrack: e(f.ccTypeEnum.SideTrack),
    slideSashUpBar: e(f.ccTypeEnum.SlideSashUpBar),
    slideSashDownBar: e(f.ccTypeEnum.SlideSashDownBar),
    slideSashCollisionLeftBar: e(f.ccTypeEnum.SlideSashCollisionLeftBar),
    slideSashCollisionRightBar: e(f.ccTypeEnum.SlideSashCollisionRightBar),
    slideSashEdgeBar: e(f.ccTypeEnum.SlideSashEdgeBar),
    slideSashSingleBar: e(f.ccTypeEnum.SlideSashSingleBar),
    slideSashDoubleBar: e(f.ccTypeEnum.SlideSashDoubleBar),
    slideSashNoneBar: e(f.ccTypeEnum.SlideSashNoneBar)
}
}
,
y.prototype.fetchProfileUsage = function(e) {

    var t = e.profiles.data;
    e = function(e) {

        return void 0  ! ==   t.find((function(t) {

            return t.profileType   == =  e
        }
))
}
;
return {

    sashBead: e(f.ccTypeEnum.sashBead),
    screenBead: e(f.ccTypeEnum.screenBead)
}
}
,
y.prototype.fetchProfileInsertions = function(e) {

    return e.profileCrosss.data.map((function(e) {

        return {

            from: e.profile_id_src,
            to: e.profile_id_des,
            offset: 1e3 * e.value,
            attrs: e.attrs
        }
}
))
}
,
n = y;
function y(e, t) {

    var n = this;
    this.view = e,
    this.profileInjection = !1,
    this.profileSizes = {
    },
this.profileInsertions = [],
this.profileUsage = {
},
this.view.mometoManager.checkPoint(!0),
_.Ins.canvasHeight = e.canvas.height() / e.canvas.scaleX(),
t  &&  (this.profileInjection = !0,
this.profileSizes = this.fetchProfileSizes(t),
this.profileInsertions = this.fetchProfileInsertions(t),
this.profileUsage = this.fetchProfileUsage(t)),
e = e.shapeManager,
this.corners = e.cornerJoiners,
this.corners.forEach((function(e) {

    var t = n.cornerSize;
    e.type   == =  g.ShapeType.WallCornerJoiner ? t = n.wallThickness : e.type   == =  g.ShapeType.PanoramicCornerJoiner  &&  (t = .001),
    e.resize(t)
}
)),
this.connectors = e.connectors,
e.shapem.filter((function(e) {

    return e instanceof g.ThreedArcFrame
}
)).forEach((function(e) {

    var t = 0
    , n = 0
    , r = e.findWall(!0);
    r  &&  (t = e.wallHeight(r),
    e.removeWall(r));
    var i = e.findWall(!1);
    i  &&  (n = e.wallHeight(i),
    e.removeWall(i)),
    e.resetArc();
    var o = e.arcLength
    , a = e.threedChordLength;
    r = e.threedHeight,
    i = l.default.vector(-a + o, 0);
    e.editDim(0, a / o, i, e.view, !1),
    e.threedHeight = r,
    t  &&  e.appendWall(t, !0),
    n  &&  e.appendWall(n, !1)
}
)),
this.walls = e.walls,
this.frames = e.shapem
}
t.Json3d = n;
var m,
v = (O.prototype.output = function() {

    var e = this.corner.centerEdge
    , t = new f.FrameUtil(this.view).getCoupleEdgeConnectedComponents(this.corner, this.corner.cornerEdge)
    , n = this.connectWalls(t.filter((function(e) {

        return e instanceof g.Frame
    }
)));
return t.push.apply(t, o(n)),
{

    id: this.corner.id,
    type: this.corner.type,
    squareCorner: this.corner.squareCorner,
    hostFrameId: this.corner.hostFrame.id,
    cornerFrameIds: t.map((function(e) {

        return e.id
    }
)),
angle: this.corner.skewAngle,
startPt: _.Ins.point(e.start),
endPt: _.Ins.point(e.end),
wh: this.corner.size / 1e3,
colors: {

    bar: this.corner.colorManager.toJSON().bn
},
marks: [this.corner.dimForWidth].filter((function(e) {

    return !e.hidden
}
)).map((function(e) {

    return _.Ins.dim(e)
}
))
}
}
,
O.prototype.connectWalls = function(e) {

    var t = [];
    return this.view.shapeManager.walls.forEach((function(n) {

        e.forEach((function(e) {

            f.EdgeFinder.Instance.isPolygonConnected(e.polygon, n.polygon)  &&  t.push(n)
        }
))
}
)),
t
}
,
O),
w = (T.prototype.output = function() {

    var e = this.connector.middleEdge;
    return {

        id: this.connector.id,
        width: this.connector.size / 1e3,
        startPt: _.Ins.point(e.start),
        endPt: _.Ins.point(e.end),
        colors: {

            bar: this.connector.colorManager.toJSON().bn
        },
    marks: [this.connector.dimForWidth].filter((function(e) {

        return !e.hidden
    }
)).map((function(e) {

    return _.Ins.dim(e)
}
))
}
}
,
T),
b = (D.prototype.output = function() {

    var e, t, n = this.wall.polygon.clone(), r = this.expand(f.Direction.Left), i = f.EdgeFinder.Instance.findIndex(f.Direction.Left, this.wall.polygon);
    n = n.dragEdge(i, l.default.vector(-r, 0)),
    i = this.expand(f.Direction.Right),
    r = f.EdgeFinder.Instance.findIndex(f.Direction.Right, this.wall.polygon);
    n = n.dragEdge(r, l.default.vector(i, 0));
    var o = "normal"
    , s = 0
    , h = !1;
    try {

        for (var c = a(this.view.shapeManager.shapem), u = c.next(); !u.done; u = c.next()) {

            var p = u.value;
            if (p instanceof g.ThreedArcFrame) {

                var d = p.findWall(!0)
                , y = p.findWall(!1);
                if (d  &&  d   == =  this.wall  ||  y  &&  y   == =  this.wall) {

                    o = "3dArc",
                    s = p.threedHeight / 1e3,
                    h = p.arcFaceInner;
                    break
                }
        }
}
} catch (t) {

e = {

    error: t
}
} finally {

try {

    u  &&  !u.done  &&  (t = c.return)  &&  t.call(c)
} finally {

if (e)
throw e.error
}
}
return {

    id: this.wall.id,
    pts: n.edges.map((function(e) {

        return _.Ins.point(e.start)
    }
)),
type: o,
arcHeight: s,
arcFaceInner: h,
marks: this.wall.dims.filter((function(e) {

    return !e.hidden
}
)).map((function(e) {

    return _.Ins.dim(e)
}
))
}
}
,
D.prototype.expand = function(e) {

    var t = this
    , n = f.EdgeFinder.Instance
    , r = this.view.shapeManager.shapem.filter((function(e) {

        return e.polygon.edges.filter((function(e) {

            return e instanceof l.default.Segment  &&  p.Utils.isSegHorizontal(e)
        }
)).some((function(e) {

    return n.isPolygonConnectedWithEdge(e, t.wall.polygon)
}
))
}
)).pop();
if (!r)
return 0;
var i = 0
, o = n.findIndex(e, r.polygon)
, a = new f.FrameUtil(this.view).connectedComponents(r, o).pop();
if (a instanceof g.Couple  ||  a instanceof g.CornerJoiner) {

    if (!this.wall.polygon.edges.map((function(e) {

        return e.start
    }
)).some((function(e) {

    return a.polygon.contains(e)
}
)))
return 0;
if (o = n.connectedEdgeIndex(this.wall.polygon, a.polygon),
n.findDirection(this.wall.polygon, o)   == =  e)
return 0
}
return a instanceof g.Couple  &&  (i = a.size / 2),
a instanceof g.CornerJoiner ? ((e = Math.abs(Math.tan(a.skewAngle / 180 * Math.PI / 2) * i)) + this.thickness / 2) * i / e : i
}
,
D),
S = (x.prototype.distinctTurningFrame = function() {

    var e = [];
    o(this.frm.sashManager.sashes, this.frm.sashManager.doubleSashes).forEach((function(t) {

        e.some((function(e) {

            return t.polyId.equalTo(e)
        }
)) ? t.withTurningFrame = !1 : e.push(t.polyId)
}
))
}
,
x.prototype.output = function() {

    var e, t = this, n = {

        id: this.frm.id,
        seriesId: this.profileSeries,
        thickness: this.thicknessOfSeries(this.profileSeries),
        glassLeafs: [],
        screenLeafs: [],
        glasses: [],
        shade: [],
        guardSash: [],
        panels: [],
        slides: [],
        foldLeafs: [],
        antiTheft: [],
        frameType: "normal",
        arcHeight: 0,
        arcFaceInner: !1,
        closeObject: [],
        mullions: [],
        sideTrackFixeds: [],
        fixedTurningFrames: [],
        sashTurningFrames: [],
        isSimpleClosed: this.frm.polygon.isSimpleClosed,
        boundary: this.frm.polygon.boundary
    };
Object.assign(n, this.frameTo3D()),
n.fixedTurningFrames = this.frm.mulManager.glasses.filter((function(e) {

    return e.withTurningFrame
}
)).map((function(e) {

    return t.turningFrameTo3D(e)
}
)),
n.sashTurningFrames = o(this.frm.sashManager.sashes, this.frm.sashManager.doubleSashes).filter((function(e) {

    return e.withTurningFrame
}
)).map((function(e) {

    return t.turningFrameTo3D(e)
}
)),
n.glasses = this.frm.mulManager.glasses.filter((function(e) {

    return e instanceof g.Glass
}
)).map((function(e) {

    return t.fixGlassTo3D(e)
}
)),
n.shade = this.frm.mulManager.glasses.filter((function(e) {

    return e instanceof g.Shade
}
)).map((function(e) {

    return t.fixShadeTo3D(e)
}
)),
n.sideTrackFixeds = n.glasses.map((function(e) {

    return e.sideTrackFixeds
}
)).flat(),
n.panels = this.frm.mulManager.glasses.filter((function(e) {

    return e instanceof g.Panel
}
)).map((function(e) {

    return t.fixPanelTo3D(e)
}
));
var r = this.doubles.filter((function(e) {

    return e.type   == =  g.ShapeType.DoubleScreen
}
)).map((function(e) {

    return t.doubleSashTo3D(e)
}
)).flat()
, i = this.doubles.filter((function(e) {

    return e.type  ! ==   g.ShapeType.DoubleScreen
}
)).map((function(e) {

    return t.doubleSashTo3D(e)
}
)).flat();
return (e = n.screenLeafs).push.apply(e, o(r)),
(e = n.glassLeafs).push.apply(e, o(i)),
r = this.pushableSashes.filter((function(e) {

    return e.type   == =  g.ShapeType.Screen
}
)).map((function(e) {

    return t.pushSashTo3D(e)
}
)),
i = this.pushableSashes.filter((function(e) {

    return e.type  ! ==   g.ShapeType.Screen
}
)).map((function(e) {

    return t.pushSashTo3D(e)
}
)),
(e = n.screenLeafs).push.apply(e, o(r)),
(r = n.glassLeafs).push.apply(r, o(i)),
n.guardSash = this.guardSashes.map((function(e) {

    return t.guardSashTo3D(e)
}
)),
n.slides = this.frm.sashManager.slides.map((function(e) {

    return t.slidesTo3D(e)
}
)),
n.antiTheft = this.frm.sashManager.thefts.map((function(e) {

    return t.theftTo3D(e)
}
)),
n.foldLeafs = this.frm.sashManager.folds.map((function(e) {

    return t.foldTo3D(e)
}
)),
"3dArc"   == =  n.frameType  &&  l.default.Utils.GE(Math.abs(n.arcHeight), 0)  &&  (this.handleThreeDFrameBars(n.closeObject.bars, n.arcHeight),
this.handleThreeDFrameBars(n.mullions, n.arcHeight),
n.glassLeafs.forEach((function(e) {

    t.handleThreeDFrameBars(e.closeObject.bars, n.arcHeight),
    t.handleThreeDFrameBars(e.mullions, n.arcHeight)
}
)),
n.screenLeafs.forEach((function(e) {

    t.handleThreeDFrameBars(e.closeObject.bars, n.arcHeight),
    t.handleThreeDFrameBars(e.mullions, n.arcHeight)
}
)),
n.slides.forEach((function(e) {

    e.slideLeafs.forEach((function(e) {

        e.forEach((function(e) {

            t.handleThreeDFrameBars(e.closeObject.bars, n.arcHeight),
            t.handleThreeDFrameBars(e.mullions, n.arcHeight)
        }
))
}
))
}
))),
n
}
,
Object.defineProperty(x.prototype, "pushableSashes", {

    get: function() {

        return o(this.frm.sashManager.sashes, this.frm.sashManager.kfcSashes, this.frm.sashManager.shadePushSashes)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "guardSashes", {

    get: function() {

        return this.frm.sashManager.guardSashes
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "doubles", {

    get: function() {

        return o(this.frm.sashManager.doubleSashes, this.frm.sashManager.doubleKfcSashes, this.frm.sashManager.doubleShadePushSashes)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "allKfcSashes", {

    get: function() {

        return o(this.frm.sashManager.kfcSashes, this.frm.sashManager.doubleKfcSashes.map((function(e) {

            return e.sashes
        }
)).flat())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "allPushableSashes", {

    get: function() {

        return o(this.pushableSashes, this.doubles.map((function(e) {

            return e.sashes
        }
)).flat())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(x.prototype, "frame", {

    get: function() {

        return this.frm
    },
enumerable: !1,
configurable: !0
}),
x.prototype.frameTo3D = function() {

    var e, t, n, r = this, a = this.anchor(), s = i(this.preHandleThreeDFrame(), 3), h = s[0], c = s[1], p = s[2], d = this.barsTo3d(this.frm.frameManager.bars, this.frm.polygon);
    this.frm.polygon instanceof u.SingleTrackPolygon  &&  (e = this.frm.polygon.hidden,
    y = new f.FrameUtil(this.view),
    e.some((function(e) {

        return e   == =  f.Direction.Left
    }
))  &&  (t = d.find((function(e) {

    return e.hasOwnProperty("attrs")  &&  e.attrs.direction   == =  f.Direction.Up
}
)),
n = d.find((function(e) {

    return e.hasOwnProperty("attrs")  &&  e.attrs.direction   == =  f.Direction.Down
}
)),
(s = y.getFrameEdgeConnectedComponents(this.frm, 0)[0])instanceof g.PanoramicCornerJoiner  &&  (s = s.skewAngle / 2,
void 0  ! ==   t  &&  Object.assign(t.attrs, {

    etCutAngle: s
}),
void 0  ! ==   n  &&  Object.assign(n.attrs, {

    stCutAngle: s
}))),
e.some((function(e) {

    return e   == =  f.Direction.Right
}
))  &&  (v = d.find((function(e) {

    return e.hasOwnProperty("attrs")  &&  e.attrs.direction   == =  f.Direction.Up
}
)),
w = d.find((function(e) {

    return e.hasOwnProperty("attrs")  &&  e.attrs.direction   == =  f.Direction.Down
}
)),
(m = y.getFrameEdgeConnectedComponents(this.frm, 2)[0])instanceof g.PanoramicCornerJoiner  &&  (b = m.skewAngle / 2,
void 0  ! ==   v  &&  Object.assign(v.attrs, {

    stCutAngle: b
}),
void 0  ! ==   w  &&  Object.assign(w.attrs, {

    etCutAngle: b
}))));
var y = this.frm.mulManager.bars.map((function(e) {

    return r.mulBarTo3d(e)
}
))
, m = this.frm.getIDimInfo().filter((function(e) {

    return e instanceof g.DimInfo
}
)).filter((function(e) {

    return e.dimSeg
}
)).map((function(e) {

    return {

        startPt: _.Ins.point(e.dimSeg.start),
        endPt: _.Ins.point(e.dimSeg.end)
    }
}
))
, v = this.frm.sashManager.allSashes.map((function(e) {

    return e.hardwareManager.hardwares
}
)).flat().filter((function(e) {

    return !e.hidden  &&  !e.dim.hidden
}
)).map((function(e) {

    return _.Ins.dim(e.dim)
}
))
, w = o(m, v)
, b = this.frm.colorManager.toJSON();
m = {

    bar: b.bn,
    bead: b.ben,
    glass: this.rgbToHex(b.g),
    hardware: b.hd
},
v = this.frm.polygon.isSimpleClosed,
b = this.frm.polygon.boundary.edges;
return {

    anchor: a,
    closeObject: {

        bars: d
    },
mullions: y,
frameType: h,
arcHeight: c,
colors: m,
arcFaceInner: p,
marks: w,
isSimpleClosed: v,
boundary: (b = this.frm.polygon.orientation   == =  l.default.ORIENTATION.CCW ? b.map((function(e) {

    return e.reverse()
}
)).reverse() : b).map((function(e) {

    return {

        startPt: _.Ins.point(e.start),
        endPt: _.Ins.point(e.end)
    }
}
)),
tCorner: this.frm.atTCorner
}
}
,
x.prototype.rgbToHex = function(e) {

    if (-1   == =  e.indexOf("rgb"))
    return e;
    var t = -1 < e.indexOf(", ") ? ", " : " "
    , n = -1   == =  e.indexOf("rgba") ? 4 : 5;
    e = e.substr(n).split(")")[0].split(t),
    n = (+e[0]).toString(16),
    t = (+e[1]).toString(16),
    e = (+e[2]).toString(16);
    return "#" + (n = 1   == =  n.length ? "0" + n : n) + (t = 1   == =  t.length ? "0" + t : t) + (1   == =  e.length ? "0" + e : e)
}
,
x.prototype.preHandleThreeDFrame = function() {

    var e = "normal"
    , t = 0
    , n = !1;
    return this.frm instanceof g.ThreedArcFrame  &&  (e = "3dArc",
    t = this.frm.threedHeight / 1e3,
    n = this.frm.arcFaceInner),
    [e, t, n]
}
,
x.prototype.handleThreeDFrameBars = function(e, t) {

    e.forEach((function(e) {

        p.Utils.isSegHorizontal(l.default.segment(l.default.point(e.startPt.x, e.startPt.y), l.default.point(e.endPt.x, e.endPt.y)))  &&  (e.arcHeight = t)
    }
))
}
,
x.prototype.shapeTypeToCcTypeEnum = function(e) {

    var t = new Map([[g.ShapeType.Frame, f.ccTypeEnum.frame], [g.ShapeType.FrameMullion, f.ccTypeEnum.mullion], [g.ShapeType.SashMullion, f.ccTypeEnum.sashMullion], [g.ShapeType.KfcWaist, f.ccTypeEnum.sashMullion], [g.ShapeType.ScreenMullion, f.ccTypeEnum.screenMullion], [g.ShapeType.AntiTheft, f.ccTypeEnum.AntiTheft], [g.ShapeType.Sash, f.ccTypeEnum.Sash], [g.ShapeType.Screen, f.ccTypeEnum.Screen], [g.ShapeType.KfcSash, f.ccTypeEnum.Sash], [g.ShapeType.AntiTheftMullion, f.ccTypeEnum.antitheftMullion], [g.ShapeType.UpTrack, f.ccTypeEnum.UpTrack], [g.ShapeType.FixedUpTrack, f.ccTypeEnum.FixedUpTrack], [g.ShapeType.DownTrack, f.ccTypeEnum.DownTrack], [g.ShapeType.FixedDownTrack, f.ccTypeEnum.FixedDownTrack], [g.ShapeType.UpDownTrack, f.ccTypeEnum.UpDownTrack], [g.ShapeType.SideTrack, f.ccTypeEnum.SideTrack], [g.ShapeType.DoubleSideTrack, f.ccTypeEnum.DoubleSideTrack], [g.ShapeType.SlideSashUpBar, f.ccTypeEnum.SlideSashUpBar], [g.ShapeType.SlideSashDownBar, f.ccTypeEnum.SlideSashDownBar], [g.ShapeType.SlideSashCollisionLeftBar, f.ccTypeEnum.SlideSashCollisionLeftBar], [g.ShapeType.SlideSashCollisionRightBar, f.ccTypeEnum.SlideSashCollisionRightBar], [g.ShapeType.SlideSashEdgeBar, f.ccTypeEnum.SlideSashEdgeBar], [g.ShapeType.SlideSashSingleBar, f.ccTypeEnum.SlideSashSingleBar], [g.ShapeType.SlideSashDoubleBar, f.ccTypeEnum.SlideSashDoubleBar], [g.ShapeType.SlideSashNoneBar, f.ccTypeEnum.SlideSashNoneBar], [g.ShapeType.KfcSashUpBar, f.ccTypeEnum.KfcSashUpBar], [g.ShapeType.KfcSashDownBar, f.ccTypeEnum.KfcSashDownBar], [g.ShapeType.KfcSashLeftBar, f.ccTypeEnum.KfcSashLeftBar], [g.ShapeType.KfcSashRightBar, f.ccTypeEnum.KfcSashRightBar], [g.ShapeType.ShadePushSash, f.ccTypeEnum.ShadePushSash], [g.ShapeType.GuardSash, f.ccTypeEnum.GuardSash]]).get(e);
    if (!t)
    throw new Error(e + " cannot convert to ccTypeEnum");
    return t
}
,
x.prototype.expandOffsets = function(e, t, n) {

    var r, i = this, o = this.containerOfShape(e);
    return o ? e.polygon.edDock.docks.map((function(e) {

        if (e.type   == =  p.DockType.None)
        return 1e-5;
        var a;
        e = e.dockBar(o);
        return e ? (i.slideCcBar.isSlideProfile(e.type)  &&  (r = i.shapeTypeToCcTypeEnum(e.type),
        a = i.matchInsertion(t, r, n)),
        a  ||  (r = i.shapeTypeToCcTypeEnum(e.where),
        a = i.matchInsertion(t, r, n)),
        a ? a.offset : (console.warn("No insertion information of " + t + " to " + r + "." + (n ? JSON.stringify(n) : "")),
        0)) : 0
    }
)) : (e = this.insertions.find((function(e) {

    return e.from   == =  t  &&  void 0   == =  e.to
}
)),
(e = e  ||  this.insertions.find((function(e) {

    return e.from   == =  t
}
))) ? e.offset : (console.warn("No insertion information of " + t),
0))
}
,
x.prototype.matchInsertion = function(e, t, n) {

    function r(e, t) {

        return void 0   == =  e  &&  void 0   == =  t  ||  void 0  ! ==   e  &&  void 0  ! ==   t  &&  e.toLowerCase()   == =  t.toLowerCase()
    }
var i = this.insertions.filter((function(t) {

    return r(t.from, e)
}
))
, o = i.find((function(t) {

    return r(t.from, e)
}
))
, a = i.find((function(n) {

    return r(n.from, e)  &&  r(n.to, t)
}
));
return i.find((function(i) {

    var o = i.attrs   == =  n;
    return i.attrs  &&  n  &&  (o = Object.keys(n).every((function(e) {

        return n[e]   == =  i.attrs[e]
    }
))),
r(i.from, e)  &&  r(i.to, t)  &&  o
}
))  ||  a  ||  o
}
,
x.prototype.fixGlassTo3D = function(e) {

    var t, n = this, r = [];
    this.frm.frameManager.bars.filter((function(e) {

        return e.type   == =  g.ShapeType.SideTrack
    }
)).forEach((function(t) {

    e.polygon.edges.forEach((function(e, n) {

        e instanceof l.default.Segment  &&  f.EdgeFinder.Instance.isPolygonConnectedWithEdge(e, t.polygon)  &&  r.push(n)
    }
))
}
));
var i = this.areaTo3D(e, this.frm, {
}, (function(e, n) {

n  &&  (t = n.edges.filter((function(e, t) {

    return r.some((function(e) {

        return t   == =  e
    }
))
}
)).map((function(e) {

    return {

        startPt: _.Ins.point(e.start),
        endPt: _.Ins.point(e.end)
    }
}
)))
}
))
, o = this.frm.sashManager.thefts.some((function(t) {

    return t.polyId.equalTo(e.polygon.polyId)
}
))
, a = [f.Direction.Left, f.Direction.Right].map((function(t) {

    var r = f.EdgeFinder.Instance.findIndex(t, e.polygon);
    return e.polygon.edDock.docks[r].dockBar(n.frm) ? {

        dockDirection: t,
        dockBar: !0
    } : {

    dockDirection: t,
    dockBar: !1
}
}
));
return Object.assign(i, {

    sideTrackFixeds: t,
    hasTheft: o,
    dockInfos: a
})
}
,
x.prototype.fixShadeTo3D = function(e) {

    var t = [];
    this.frm.frameManager.bars.filter((function(e) {

        return e.type   == =  g.ShapeType.SideTrack
    }
)).forEach((function(n) {

    e.polygon.edges.forEach((function(e, r) {

        e instanceof l.default.Segment  &&  f.EdgeFinder.Instance.isPolygonConnectedWithEdge(e, n.polygon)  &&  t.push(r)
    }
))
}
));
var n = this.areaTo3D(e, this.frm, {
});
return Object.assign(n, {

    padding: .001 * e.padding,
    shadeWidth: .001 * e.mulManager.width,
    gap: .001 * e.gap
})
}
,
x.prototype.fixPanelTo3D = function(e) {

    var t = _.Ins.polygon(e.polygon)
    , n = this.expandOffsets(e, f.ccTypeEnum.fixedPanel);
    return {

        pts: _.Ins.polygon(e.polygon.parallelPoly(n, !1)),
        opts: t
    }
}
,
x.prototype.anchor = function() {

    var e = this.frm.polygon.box;
    return _.Ins.point(l.default.point(e.center.x, e.ymax))
}
,
x.prototype.generateTrack = function(e) {

    var t = e.polygon;
    e = f.EdgeFinder.Instance.find(f.Direction.Up, t.edges, t.orientation).clone(),
    t = f.EdgeFinder.Instance.find(f.Direction.Down, t.edges, t.orientation).clone();
    return {

        up: {

            startPt: _.Ins.point(t.start),
            endPt: _.Ins.point(t.end)
        },
    down: {

        startPt: _.Ins.point(e.start),
        endPt: _.Ins.point(e.end)
    }
}
}
,
x.prototype.fetchSlideJoinType = function(e, t, n) {

    return e = e.sashes.filter((function(e) {

        return e.columnIndex   == =  t
    }
)),
0 < e.length ? e.find((function(e) {

    return e.trackIndex   == =  n
}
)) ? [f.slideJoinType.collision, 0] : (e = e.filter((function(e) {

    return e.trackIndex   == =  n - 1  ||  e.trackIndex   == =  n + 1
}
)).length,
0   == =  e ? [f.slideJoinType.none, 0] : [f.slideJoinType.overlap, e]) : [f.slideJoinType.none, 0]
}
,
x.prototype.isMarkedProfile = function(e) {

    var t = [g.ShapeType.KfcSashUpBar, g.ShapeType.KfcSashDownBar, g.ShapeType.KfcSashLeftBar, g.ShapeType.KfcSashRightBar].some((function(t) {

        return t   == =  e
    }
));
return this.slideCcBar.isSlideProfile(e)  ||  t
}
,
x.prototype.markKfcProfile = function(e) {

    var t = e.polygon.edges
    , n = e.polygon.box.center;
    t.forEach((function(t, r) {

        0 < l.default.segment(n, n.translate(0, -9999)).intersect(t).length ? e.frameManager.bars[r].type = g.ShapeType.KfcSashUpBar : 0 < l.default.segment(n, n.translate(9999, 0)).intersect(t).length ? e.frameManager.bars[r].type = g.ShapeType.KfcSashRightBar : 0 < l.default.segment(n, n.translate(0, 9999)).intersect(t).length ? e.frameManager.bars[r].type = g.ShapeType.KfcSashDownBar : 0 < l.default.segment(n, n.translate(-9999, 0)).intersect(t).length  &&  (e.frameManager.bars[r].type = g.ShapeType.KfcSashLeftBar)
    }
))
}
,
x.prototype.markSlideProfile = function(e) {

    var t = this
    , n = [];
    e.sashes.map((function(r, o) {

        r.frameManager.bars.forEach((function(a, s) {

            var l, h, c, u, p = r.trackIndex, d = r.columnIndex, g = f.EdgeFinder.Instance.findDirection(r.polygon, s);
            g   == =  f.Direction.Up ? g = f.Direction.Down : g   == =  f.Direction.Down  &&  (g = f.Direction.Up),
            g  &&  (h = f.slideJoinType.none,
            c = 0,
            c = e.expandHorizontally ? (g  ! ==   f.Direction.Down  &&  g  ! ==   f.Direction.Up  ||  (h = f.slideJoinType.none,
            c = 0),
            g   == =  f.Direction.Left ? 0   == =  d ? (h = f.slideJoinType.edge,
            0) : (h = (l = i(t.fetchSlideJoinType(e, d - 1, p), 2))[0],
            l[1]) : g   == =  f.Direction.Right ? d   == =  e.appliedOption.items[0].length - 1 ? (h = f.slideJoinType.edge,
            0) : (h = (u = i(t.fetchSlideJoinType(e, d + 1, p), 2))[0],
            u[1]) : (h = f.slideJoinType.none,
            0)) : (g  ! ==   f.Direction.Left  &&  g  ! ==   f.Direction.Right  ||  (h = f.slideJoinType.none,
            c = 0),
            g   == =  f.Direction.Down ? 0   == =  d ? (h = f.slideJoinType.edge,
            0) : (h = (u = i(t.fetchSlideJoinType(e, d - 1, p), 2))[0],
            u[1]) : g   == =  f.Direction.Up ? d   == =  e.appliedOption.items[0].length - 1 ? (h = f.slideJoinType.edge,
            0) : (h = (p = i(t.fetchSlideJoinType(e, d + 1, p), 2))[0],
            p[1]) : (h = f.slideJoinType.none,
            0)),
            n.push({

                sashIndex: o,
                barIndex: s,
                joinType: h,
                overlapsCount: c
            }),
        t.markSlideSashBarType(a, g, h, c))
    }
))
}
))
}
,
x.prototype.markSlideSashBarType = function(e, t, n, r) {

    if (n  ! ==   f.slideJoinType.none  ||  t  ! ==   f.Direction.Left  &&  t  ! ==   f.Direction.Right)
    if (t   == =  f.Direction.Down)
    e.type = g.ShapeType.SlideSashDownBar;
    else if (t   == =  f.Direction.Up)
    e.type = g.ShapeType.SlideSashUpBar;
    else if (n   == =  f.slideJoinType.edge)
    e.type = g.ShapeType.SlideSashEdgeBar;
    else if (n   == =  f.slideJoinType.collision  &&  t   == =  f.Direction.Left)
    e.type = g.ShapeType.SlideSashCollisionRightBar;
    else if (n   == =  f.slideJoinType.collision  &&  t   == =  f.Direction.Right)
    e.type = g.ShapeType.SlideSashCollisionLeftBar;
    else if (n   == =  f.slideJoinType.overlap  &&  1   == =  r)
    e.type = g.ShapeType.SlideSashSingleBar;
    else {

        if (n  ! ==   f.slideJoinType.overlap  ||  2  ! ==   r)
        throw new Error("unknown slide position");
        e.type = g.ShapeType.SlideSashDoubleBar
    }
else
e.type = g.ShapeType.SlideSashNoneBar
}
,
x.prototype.doubleSashTo3D = function(e) {

    var t = this
    , n = e.sashes[0];
    n = n.type   == =  g.ShapeType.Sash  ||  n.type   == =  g.ShapeType.KfcSash ? f.ccTypeEnum.Sash : f.ccTypeEnum.Screen,
    n = this.expandOffsets(e, n);
    return e.updatePoly(e.polygon.parallelPoly(n, !1)),
    e.sashes.map((function(e) {

        return e.polygon.edDock.docks = [],
        e.updatePoly(),
        e instanceof g.KfcSash  &&  t.markKfcProfile(e),
        t.pushableSashTo3D(e)
    }
))
}
,
x.prototype.slidesTo3D = function(e) {

    for (var t = this, n = f.SlideOptions.Ins.options[e.appliedOptionIndex], r = [], i = e.polygon, o = this, a = 0; a < n.tracksCount; a++)
    !function(n) {

        e.updatePoly(i);
        var a = o.expandOffsets(e, f.ccTypeEnum.Slide, {

            trackIndex: n
        });
    e.updatePoly(i.parallelPoly(a, !1)),
    a = e.sashes.filter((function(e) {

        return e.trackIndex   == =  n
    }
)),
a.forEach((function(e) {

    e.polygon.edDock.docks = [],
    e.updatePoly()
}
)),
o.markSlideProfile(e);
var s = e.pushOpenToward;
a = a.map((function(n) {

    var r = t.sashTo3D(n);
    return t.pushActionParams(n.pushSashHardwareManager, n.polygon, r),
    e.asPtDoor  &&  n.pushSashHardwareManager.openDirection   == =  d.OpenDirection.None  &&  (r.isOutward = s   == =  d.OpenToward.Outward),
    r.movex = e.expandHorizontally ? t.slideMovement(n, e) : 0,
    r.movey = e.expandHorizontally ? 0 : t.slideMovement(n, e),
    r.pathWay = n.trackIndex,
    r
}
));
r.push(a)
}(a);
var s = this.generateTrack(e);
return {

    slideLeafs: r,
    slidePathWayUp: s.up,
    slidePathWayDown: s.down,
    type: e.sashAssignWay,
    asPtDoor: e.asPtDoor
}
}
,
x.prototype.theftTo3D = function(e) {

    var t = this.expandOffsets(e, f.ccTypeEnum.AntiTheft);
    return e.updatePoly(e.polygon.parallelPoly(t, !1)),
    {

        closeObject: {

            bars: this.barsTo3d(e.frameManager.bars, e.polygon, f.ccTypeEnum.AntiTheft)
        },
    securityBoxArray: e.shutManager.bars.map((function(e) {

        return e = e.polygon.mulShape,
        {

            profileId: f.ccTypeEnum.antitheftMullion,
            isCenter: !0,
            startPt: _.Ins.point(e.start),
            endPt: _.Ins.point(e.end)
        }
}
))
}
}
,
x.prototype.foldTo3D = function(e) {

    var t = e.polygon.box;
    return {

        posLD: _.Ins.point(l.default.point(t.xmin, t.ymax)),
        posLU: _.Ins.point(l.default.point(t.xmin, t.ymin)),
        posRD: _.Ins.point(l.default.point(t.xmax, t.ymax)),
        posRU: _.Ins.point(l.default.point(t.xmax, t.ymin)),
        leftCount: e.leftCount,
        rightCount: e.rightCount,
        isOut: e.openToward   == =  d.OpenToward.Outward,
        horizontally: e.expandHorizontally
    }
}
,
x.prototype.slideMovement = function(e, t) {

    if (e.isFixed)
    return 0;
    var n = t.polygon.box
    , r = t.expandHorizontally
    , i = e.hardwareManager.openDirection;
    return r ? (t = e.polygon.box,
    i   == =  d.OpenDirection.None ? 0 : (i   == =  d.OpenDirection.Left ? -(t.xmin - n.xmin) : n.xmax - t.xmax) / 1e3) : this.slidableMovement(e, i, r)
}
,
x.prototype.slidableMovement = function(e, t, n) {

    return e = e.polygon.box,
    e = (n = void 0   == =  n  ||  n) ? e.xmax - e.xmin : e.ymax - e.ymin,
    t   == =  d.OpenDirection.None ? 0 : e / 1e3 * (n  &&  t   == =  d.OpenDirection.Left  ||  !n  &&  t   == =  d.OpenDirection.Down ? -1 : 1)
}
,
x.prototype.pushSashTo3D = function(e) {

    var t = this.expandOffsets(e, e.type   == =  g.ShapeType.Sash  ||  e.type   == =  g.ShapeType.KfcSash ? f.ccTypeEnum.Sash : f.ccTypeEnum.Screen);
    t = e.polygon.parallelPoly(t, !1);
    return t.edDock.docks = [],
    e.updatePoly(t),
    e instanceof g.KfcSash  &&  this.markKfcProfile(e),
    this.pushableSashTo3D(e)
}
,
x.prototype.turningFrameTo3D = function(e) {

    var t = e instanceof g.Area;
    t = this.expandOffsets(e, t ? f.ccTypeEnum.turningFrame : f.ccTypeEnum.sashTurningFrame);
    return {

        closeObject: {

            bars: e.polygon.clone().parallelPoly(t, !1).edges.map((function(e) {

                return {

                    startPt: _.Ins.point(e.start),
                    endPt: _.Ins.point(e.end),
                    startAngle: 45,
                    endAngle: 45
                }
        }
))
}
}
}
,
x.prototype.pushActionParams = function(e, t, n) {

    var r = e.hingeEdge  ||  e.edgeRotateBasedByOpenDirection()
    , i = r.middle()
    , o = _.Ins.point(r.start)
    , a = _.Ins.point(r.end)
    , s = i;
    i = [{

            x: o.x - a.x,
            y: o.y - a.y
        }],
o = -1,
a = e.openDirection;
a.endsWith("with_up") ? o = f.EdgeFinder.Instance.findIndex(f.Direction.Down, t) : a.endsWith("with_down")  &&  (o = f.EdgeFinder.Instance.findIndex(f.Direction.Up, t)),
-1  ! ==   o  &&  (a = t.edge(o),
t = _.Ins.point(a.start),
o = _.Ins.point(a.end),
s = l.default.line(a.start, a.end).intersect(l.default.line(r.start, r.end))[0],
i.push({

    x: t.x - o.x,
    y: t.y - o.y
})),
e.openDirection  ! ==   d.OpenDirection.None  &&  (n.isOutward = e.openToward   == =  d.OpenToward.Outward,
n.axis = _.Ins.point(s),
n.axisArrow = i,
[d.OpenDirection.Up_Rotate, d.OpenDirection.Down_Rotate, d.OpenDirection.Left_Rotate, d.OpenDirection.Right_Rotate].some((function(t) {

    return e.openDirection   == =  t
}
))  &&  (n.axis = _.Ins.point(e.sash.polygon.box.center),
n.axisArrow = []))
}
,
x.prototype.pushableSashTo3D = function(e) {

    var t = this.sashTo3D(e);
    return this.pushActionParams(e.hardwareManager, e.polygon, t),
    e instanceof g.PushSash  &&  (t.movex = this.slidableMovement(e, e.slide)),
    console.warn(t),
    t
}
,
x.prototype.hardwareToData = function(e) {

    return e.hardwares.filter((function(e) {

        return !e.hidden
    }
)).map((function(e) {

    var t = e.hardwareShapeLength
    , n = _.Ins.vector(e.hardwareShapeDirection());
    t = {

        type: e.hardwareShape,
        direction: n,
        length: t
    };
return Object.assign(t, _.Ins.point(e.position))
}
))
}
,
x.prototype.sashTo3D = function(e) {

    var t = this
    , n = e.polygon
    , r = {

        sashNumber: e.sashNumber,
        sashAssignWay: this.assignWayOfSash(e)
    }
, i = this.barsTo3d(e.frameManager.bars, n, void 0, r);
i.forEach((function(t) {

    e.type  ! ==   g.ShapeType.KfcSash  &&  (t.profileId = e.type   == =  g.ShapeType.Screen ? f.ccTypeEnum.Screen : f.ccTypeEnum.Sash)
}
));
var o = e.mulManager.bars.map((function(n) {

    return n = t.mulBarTo3d(n),
    n.profileId = e.type   == =  g.ShapeType.Screen ? f.ccTypeEnum.screenMullion : f.ccTypeEnum.sashMullion,
    Object.assign(n, r),
    n
}
))
, a = e.mulManager.glasses.filter((function(e) {

    return e instanceof g.Glass
}
)).map((function(n) {

    return t.areaTo3D(n, e, r)
}
))
, s = e.mulManager.glasses.filter((function(e) {

    return e instanceof g.ScreenFiller
}
)).map((function(n) {

    return t.areaTo3D(n, e, r)
}
))
, l = e.mulManager.glasses.filter((function(e) {

    return e instanceof g.Shade
}
)).map((function(n) {

    var i = n;
    n = t.areaTo3D(n, e, r);
    return Object.assign(n, {

        padding: .001 * i.padding,
        shadeWidth: .001 * i.mulManager.width,
        gap: .001 * i.gap
    })
}
))
, h = e.mulManager.glasses.filter((function(e) {

    return e instanceof g.Panel
}
)).map((function(n) {

    return t.areaTo3D(n, e, r)
}
));
n = !1;
return e instanceof g.PushSash ? n = e.isDoor : e instanceof g.KfcSash  &&  (n = !0),
{

    closeObject: {

        bars: i
    },
mullions: o,
glass: a,
flyScreen: s,
shade: l,
panel: h,
hardwares: this.hardwareToData(e.hardwareManager),
openDirection: e.hardwareManager.openDirection,
isDoor: n
}
}
,
x.prototype.guardSashTo3D = function(e) {

    var t = this
    , n = e.polygon
    , r = {

        sashNumber: e.sashNumber,
        sashAssignWay: this.assignWayOfSash(e)
    };
n = this.barsTo3d(e.frameManager.bars, n, void 0, r);
return n.forEach((function(e) {

    return e.profileId = f.ccTypeEnum.GuardSash
}
)),
{

    closeObject: {

        bars: n
    },
glass: e.mulManager.glasses.filter((function(e) {

    return e instanceof g.Glass
}
)).map((function(n) {

    return t.areaTo3D(n, e, r)
}
)),
openDirection: d.OpenDirection.None,
isDoor: !1
}
}
,
x.prototype.areaTo3D = function(e, t, n, r) {

    var i = this
    , o = e instanceof g.ScreenFiller
    , a = !0
    , s = t instanceof g.Frame ? (c = o ? f.ccTypeEnum.fixedNet : f.ccTypeEnum.fixedGlass,
    o ? f.ccTypeEnum.fixedNetBead : f.ccTypeEnum.fixedBead) : (c = o ? f.ccTypeEnum.screenNet : f.ccTypeEnum.sashGlass,
    a = o ? this.usage.screenBead : this.usage.sashBead,
    o ? f.ccTypeEnum.screenBead : f.ccTypeEnum.sashBead)
    , l = e.polygon
    , h = {

        pts: [],
        ptBulges: [],
        opts: [],
        optBulges: [],
        holes: [],
        closeObject: {

            bars: []
        },
    decBars: [],
    decPoly: [],
    withShade: !1
};
o = l.edges;
h.opts = o.map((function(e) {

    return _.Ins.point(e.start)
}
)),
h.optBulges = o.map((function(e) {

    return _.Ins.edgeBulge(e)
}
));
o = this.expandOffsets(e, c);
var c = l.parallelPoly(o, !1);
o = c.edges;
if (h.pts = o.map((function(e) {

    return _.Ins.point(e.start)
}
)),
h.ptBulges = o.map((function(e) {

    return _.Ins.edgeBulge(e)
}
)),
e instanceof g.Glass  &&  (h.holes = e.holes.map((function(e) {

    return _.Ins.polygon(e.holeShape()[0])
}
)),
h.withShade = e.withShade),
a  &&  e.bead) {

    a = this.expandOffsets(e, s);
    var u = l;
    try {

        u = l.parallelPoly(a, !1)
    } catch (e) {

    if (-1   == =  e.message.indexOf("invalid polygon"))
    throw e
}
t = new g.Area(t, u),
t.bead = new g.Bead(t),
u = t.bead.polygon,
h.closeObject.bars = this.barsTo3d(t.bead.frameManager.bars, t.bead.polygon, s, n),
t.remove(),
t.recycle(!0)
}
return r  &&  r(c, u),
r = e.host,
!(r instanceof g.Frame  ||  r instanceof g.Sash)  ||  (r = r.mulManager.decorationBarManager.getDecorationBar(e.polygon.polyId))  &&  (r.decorationBar.hostPoly = c = u  ||  c,
h.decBars = r.decorationBar.split().map((function(e) {

    return i.decorationPolygonTo3d(e)
}
)),
h.decPoly = _.Ins.polygon(c)),
h
}
,
x.prototype.assignWayOfSash = function(e) {

    var t = e.parent;
    return t instanceof g.Slide  ||  t instanceof g.Fold  ||  t instanceof g.DoubleSash ? t.sashAssignWay : e instanceof g.PushSash ? e.sashAssignWay : ""
}
,
x.prototype.barsTo3d = function(e, t, n, i) {

    var o = this;
    void 0   == =  i  &&  (i = {
    });
var a = t.edges;
return e.map((function(e) {

    var s = e.polygon.edges
    , l = e.polygon.mulShape
    , h = s.findIndex((function(e) {

        return l.contains(e.middle())
    }
))
, c = a.findIndex((function(e) {

    return l.contains(e.middle())
}
));
s = o.barTo3d(e, h);
return s.profileId = n  ||  o.shapeTypeToCcTypeEnum(o.isMarkedProfile(e.type) ? e.type : e.where),
h = o.containerOfShape(e),
h  &&  (s.startProfile = o.dockProfile(e.epDock.stDock, h),
s.endProfile = o.dockProfile(e.epDock.etDock, h)),
c = f.EdgeFinder.Instance.findDirection(t, c),
c   == =  f.Direction.Up ? c = f.Direction.Down : c   == =  f.Direction.Down  &&  (c = f.Direction.Up),
Object.assign(s.attrs, r({

    direction: c
}, i)),
s
}
)).filter((function(e) {

    return e
}
))
}
,
x.prototype.segmentBarTo3d = function(e, t) {

    var n = this.flattenEdges(e.polygon.edges, t);
    e = this.edgeAngle(l.default.vector(n.prevEdge.end, n.prevEdge.start), l.default.vector(n.currEdge.start, n.currEdge.end)),
    t = this.edgeAngle(l.default.vector(n.currEdge.end, n.currEdge.start), l.default.vector(n.nextEdge.start, n.nextEdge.end));
    return {

        startPt: _.Ins.point(n.currEdge.start),
        endPt: _.Ins.point(n.currEdge.end),
        startAngle: e,
        endAngle: t
    }
}
,
x.prototype.arcBarTo3d = function(e, t) {

    var n = e.polygon.mulShape;
    if (n.start.equalTo(n.end))
    return this.circleBarTo3d(e);
    var r = this.flattenEdges(e.polygon.edges, t)
    , i = n.start
    , o = n.end
    , a = r.oppoEdge.end
    , s = r.oppoEdge.start;
    e = i;
    return 0 < l.default.line(n.center, i).intersect(r.oppoEdge).length  &&  (e = n.center.translate(l.default.vector(n.center, a).normalize().multiply(n.r.valueOf()))),
    t = o,
    0 < l.default.line(n.center, o).intersect(r.oppoEdge).length  &&  (t = n.center.translate(l.default.vector(n.center, s).normalize().multiply(n.r.valueOf()))),
    {

        startPt: _.Ins.point(r.currEdge.start),
        endPt: _.Ins.point(r.currEdge.end),
        arcCenter: _.Ins.point(n.center),
        arcHeight: this.arcHeight(n),
        startOutPt: _.Ins.point(i),
        endOutPt: _.Ins.point(o),
        startInPt: _.Ins.point(a),
        endInPt: _.Ins.point(s),
        startOutRealPt: _.Ins.point(e),
        endOutRealPt: _.Ins.point(t)
    }
}
,
x.prototype.barTo3d = function(e, t) {

    var n = {

        profileId: "0",
        startPt: void 0,
        endPt: void 0,
        startAngle: void 0,
        endAngle: void 0,
        arcCenter: void 0,
        arcHeight: void 0,
        startOutPt: void 0,
        endOutPt: void 0,
        startInPt: void 0,
        endInPt: void 0,
        startOutRealPt: void 0,
        endOutRealPt: void 0,
        startProfile: void 0,
        endProfile: void 0,
        attrs: {

            type: this.slideCcBar.isSlideProfile(e.type) ? e.type : e.where,
            direction: void 0
        }
};
return Object.assign(n, e.polygon.mulShape instanceof l.default.Arc ? this.arcBarTo3d(e, t) : this.segmentBarTo3d(e, t))
}
,
x.prototype.circleBarTo3d = function(e) {

    return {

        arcCenter: _.Ins.point(e.polygon.mulShape.center),
        arcRadius: .001 * e.polygon.mulShape.r.valueOf()
    }
}
,
x.prototype.mulBarTo3d = function(e) {

    var t = this.slideCcBar.isSlideProfile(e.type) ? e.type : e.where;
    t = {

        profileId: this.shapeTypeToCcTypeEnum(t),
        opts: void 0,
        startPt: void 0,
        endPt: void 0,
        arcHeight: void 0,
        arcCenterPt: void 0,
        startOutPt: void 0,
        endOutPt: void 0,
        startInPt: void 0,
        endInPt: void 0,
        startOutRealPt: void 0,
        endOutRealPt: void 0,
        startProfile: void 0,
        endProfile: void 0,
        attrs: {

            type: t
        }
};
return Object.assign(t, e.polygon.mulShape instanceof l.default.Arc ? this.arcMulBarTo3d(e) : this.segmentMulBarTo3d(e))
}
,
x.prototype.arcMulBarTo3d = function(e) {

    var t = e.polygon.mulShape;
    if (t.start.equalTo(t.end))
    return this.circleBarTo3d(e);
    var n = this.segmentMulBarTo3d(e)
    , r = this.arcHeight(t)
    , i = e.polygon.edges.filter((function(e) {

        return e instanceof l.default.Arc
    }
));
2  ! ==   i.length  &&  console.error("edges count of the bar is not 2"),
i.sort((function(e, t) {

    return 0 < r ? e.r.valueOf() - t.r.valueOf() : t.r.valueOf() - e.r.valueOf()
}
));
var o = i[0]
, a = i[1];
t.counterClockwise  ! ==   a.counterClockwise  &&  (o = o.reverse(),
a = a.reverse());
var s, h, c = a.start;
e = a.end,
i = o.end,
t = o.start;
return s = 0 < l.default.line(a.center, c).intersect(o).length ? (s = l.default.vector(a.center, i),
a.center.translate(s.normalize().multiply(a.r.valueOf()))) : c,
h = 0 < l.default.line(a.center, e).intersect(o).length ? (h = l.default.vector(a.center, t),
a.center.translate(h.normalize().multiply(a.r.valueOf()))) : e,
r = this.arcHeight(l.default.Arc.arcSE(a.center, s, h, a.counterClockwise)),
Object.assign(n, {

    arcCenterPt: _.Ins.point(a.center),
    arcHeight: r,
    startOutPt: _.Ins.point(c),
    endOutPt: _.Ins.point(e),
    startInPt: _.Ins.point(i),
    endInPt: _.Ins.point(t),
    startOutRealPt: _.Ins.point(s),
    endOutRealPt: _.Ins.point(h)
})
}
,
x.prototype.containerOfShape = function(e) {

    var t, n = e.parent;
    if (n) {

        for (; !((t = n)instanceof g.Frame  ||  t instanceof g.Sash  ||  t instanceof g.Bead  ||  t instanceof g.AntiTheft); )
        if (!(n = n.parent))
        return;
        return n
    }
}
,
x.prototype.dockProfile = function(e, t) {

    t instanceof g.Bead  &&  (t = t.parent.parent);
    var n = e.dockBar(t);
    n = n ? n.type : void 0;
    return n   == =  g.ShapeType.SideTrack ? f.ccTypeEnum.SideTrack : n   == =  g.ShapeType.UpTrack ? f.ccTypeEnum.UpTrack : n   == =  g.ShapeType.FixedUpTrack ? f.ccTypeEnum.FixedUpTrack : n   == =  g.ShapeType.DownTrack ? f.ccTypeEnum.DownTrack : n   == =  g.ShapeType.FixedDownTrack ? f.ccTypeEnum.FixedDownTrack : n   == =  g.ShapeType.UpDownTrack ? f.ccTypeEnum.UpDownTrack : e.type   == =  p.DockType.Frame  &&  t instanceof g.Frame ? f.ccTypeEnum.frame : e.type   == =  p.DockType.Mullion  &&  t instanceof g.Frame ? f.ccTypeEnum.mullion : e.type   == =  p.DockType.Frame  &&  t instanceof g.Sash ? t.type   == =  g.ShapeType.Screen ? f.ccTypeEnum.Screen : f.ccTypeEnum.Sash : e.type   == =  p.DockType.Mullion  &&  t instanceof g.Sash ? t.type   == =  g.ShapeType.Screen ? f.ccTypeEnum.screenMullion : f.ccTypeEnum.sashMullion : void 0
}
,
x.prototype.decorationPolygonTo3d = function(e) {

    return {

        opts: e.edges.map((function(e) {

            return _.Ins.point(e.start)
        }
))
}
}
,
x.prototype.segmentMulBarTo3d = function(e) {

    var t, n, r = this.containerOfShape(e);
    return r  &&  (t = this.dockProfile(e.epDock.stDock, r),
    n = this.dockProfile(e.epDock.etDock, r)),
    r = e.polygon.mulShape,
    {

        startProfile: t,
        endProfile: n,
        opts: e.polygon.edges.map((function(e) {

            return _.Ins.point(e.start)
        }
)),
startPt: _.Ins.point(r.start),
endPt: _.Ins.point(r.end),
isVertical: l.default.Utils.EQ_0(r.start.x - r.end.x),
isHorizontal: l.default.Utils.EQ_0(r.start.y - r.end.y)
}
}
,
x.prototype.edgeAngle = function(e, t) {

    var n = 180 * e.angleTo(t) / Math.PI;
    e = 180 * t.angleTo(e) / Math.PI;
    return Math.min(n, e)
}
,
x.prototype.arcHeight = function(e) {

    return (e.middle().leftTo(l.default.line(e.start, e.end)) ? 1 : -1) * e.chordHeight() / 1e3
}
,
x.prototype.defaultProfileSize = function() {

    var e = {

        frame: 45,
        bead: 22,
        frameMullion: 32.4,
        sash: 67,
        screen: 67
    };
return new Map([[m.Sash, {

            frame: 59.5,
            bead: 24,
            frameMullion: 79.5,
            sash: 80.5,
            screen: 82.5
        }], [m.Slide2, {

        frame: 32.4,
        bead: 22,
        frameMullion: 32.4,
        sash: 72,
        screen: 72
    }], [m.Slide3, {

    frame: 32.4,
    bead: 22,
    frameMullion: 32.4,
    sash: 72,
    screen: 72
}], [m.AntiTheft, {

frame: 45,
bead: 22,
frameMullion: 45,
sash: 90,
screen: 90,
antiTheft: 25,
antiTheftMullion: 30
}], [m.Sash2, {

frame: 62,
bead: 22,
frameMullion: 84,
sash: 80,
screen: 86.5,
antiTheftMullion: 30
}], [m.KFC, {

frame: 44,
bead: 17,
frameMullion: 46,
sash: 65,
screen: 65,
kfcWaist: 136,
kfcSashUpBar: 65,
kfcSashRightBar: 60,
kfcSashDownBar: 120,
kfcSashLeftBar: 60
}], [m.AntiTheft2, {

frame: 56.5,
bead: 20,
frameMullion: 76,
sash: 76.3,
screen: 76.3,
antiTheft: 57.5,
antiTheftMullion: 28
}], [m.SashMullion, {

frame: 50,
bead: 23,
frameMullion: 50,
sash: 92,
screen: 89,
sashMullion: 88,
screenMullion: 83
}], [m.ScreenMullion, {

frame: 50,
bead: 23,
frameMullion: 50,
sash: 92,
screen: 89,
sashMullion: 88,
screenMullion: 83
}], [m.ChineseDecoration1, {

frame: 68,
bead: 19.8,
frameMullion: 83.2,
sash: 87.5,
sashMullion: 85.4
}], [m.ChineseDecoration2, {

frame: 53,
bead: 25,
frameMullion: 53,
sash: 87.5,
sashMullion: 87.5,
screen: 88,
screenMullion: 82
}], [m.Slide4, e], [m.Slide5, e], [m.Slide6, e], [m.Slide7, e]]).get(this.profileSeries)
}
,
x.prototype.defaultProfileUsage = function() {

    var e = new Map([[m.Sash2, {

                sashBead: !0,
                screenBead: !1
            }], [m.KFC, {

            sashBead: !0
        }]]).get(this.profileSeries);
return Object.assign({

    sashBead: !1,
    screenBead: !0
}, e)
}
,
x.prototype.defaultProfileInsertion = function() {

    var e = new Map([[m.AntiTheft, [{

                    from: f.ccTypeEnum.fixedBead,
                    offset: 4
                }, {

                from: f.ccTypeEnum.AntiTheft,
                offset: 5
            }]], [m.Sash2, [{

            from: f.ccTypeEnum.fixedGlass,
            offset: 30
        }, {

        from: f.ccTypeEnum.Sash,
        offset: 25.5
    }, {

    from: f.ccTypeEnum.Screen,
    offset: 28
}]], [m.Slide2, [{

from: f.ccTypeEnum.fixedBead,
offset: 0
}, {

from: f.ccTypeEnum.Slide,
offset: 0
}]], [m.Slide3, [{

from: f.ccTypeEnum.fixedBead,
offset: 0
}, {

from: f.ccTypeEnum.Slide,
offset: 0
}]], [m.Slide7, [{

from: f.ccTypeEnum.fixedBead,
offset: 0
}, {

from: f.ccTypeEnum.Slide,
offset: 24
}]], [m.KFC, [{

from: f.ccTypeEnum.Sash,
offset: 0
}, {

from: f.ccTypeEnum.fixedBead,
offset: 0
}, {

from: f.ccTypeEnum.sashBead,
offset: 0
}]], [m.AntiTheft2, [{

from: f.ccTypeEnum.Sash,
offset: -6
}, {

from: f.ccTypeEnum.Screen,
offset: 15
}, {

from: f.ccTypeEnum.AntiTheft,
offset: 25
}]], [m.SashMullion, [{

from: f.ccTypeEnum.fixedBead,
offset: 5
}, {

from: f.ccTypeEnum.Sash,
offset: 6
}, {

from: f.ccTypeEnum.Screen,
offset: 6
}]], [m.ScreenMullion, [{

from: f.ccTypeEnum.fixedBead,
offset: 5
}, {

from: f.ccTypeEnum.Sash,
offset: 6
}, {

from: f.ccTypeEnum.Screen,
offset: 6
}]], [m.ChineseDecoration1, [{

from: f.ccTypeEnum.fixedBead,
offset: 17
}, {

from: f.ccTypeEnum.Sash,
offset: 20
}]], [m.ChineseDecoration2, [{

from: f.ccTypeEnum.fixedBead,
offset: 5
}, {

from: f.ccTypeEnum.Sash,
offset: 5.5
}, {

from: f.ccTypeEnum.Screen,
offset: 6
}]]]).get(this.profileSeries)
, t = [{

        from: f.ccTypeEnum.fixedGlass,
        offset: 11
    }, {

    from: f.ccTypeEnum.fixedBead,
    offset: 23
}, {

from: f.ccTypeEnum.Sash,
offset: 25.5
}, {

from: f.ccTypeEnum.sashGlass,
offset: 11
}, {

from: f.ccTypeEnum.sashBead,
offset: 22.7
}, {

from: f.ccTypeEnum.Screen,
offset: 27.2
}, {

from: f.ccTypeEnum.screenNet,
offset: 20
}, {

from: f.ccTypeEnum.screenBead,
offset: 22.7
}]
, n = t.slice();
return e  &&  e.forEach((function(e) {

    var r = t.find((function(t) {

        return t.from   == =  e.from  &&  t.to   == =  e.to
    }
));
r ? r.offset = e.offset : n.push(e)
}
)),
n
}
,
x.prototype.applyProfileSizes = function() {

    var e = this;
    this.frm.frameManager.edgeWidth = this.frm.frameManager.allBars.map((function(t) {

        return t.type   == =  g.ShapeType.SideTrack  &&  e.profileSizes.sideTrack ? e.profileSizes.sideTrack : t.type   == =  g.ShapeType.UpTrack  &&  e.profileSizes.upTrack ? e.profileSizes.upTrack : t.type   == =  g.ShapeType.DownTrack  &&  e.profileSizes.downTrack ? e.profileSizes.downTrack : e.profileSizes.frame
    }
)),
this.frm.mulManager.splitter.lineProfileSizes = this.frm.mulManager.bars.map((function(t) {

    return t.type   == =  g.ShapeType.SideTrack  &&  e.profileSizes.sideTrack ? e.profileSizes.sideTrack : t.type   == =  g.ShapeType.FixedUpTrack  &&  e.profileSizes.fixedUpTrack ? e.profileSizes.fixedUpTrack : t.type   == =  g.ShapeType.FixedDownTrack  &&  e.profileSizes.fixedDownTrack ? e.profileSizes.fixedDownTrack : e.profileSizes.frameMullion
}
)),
this.frm.profileSizeManager.bead = this.profileSizes.bead,
this.allPushableSashes.forEach((function(t) {

    var n = t.frameManager.bars.map((function(n) {

        return n.type   == =  g.ShapeType.KfcSashUpBar  &&  e.profileSizes.kfcSashUpBar ? e.profileSizes.kfcSashUpBar : n.type   == =  g.ShapeType.KfcSashDownBar  &&  e.profileSizes.kfcSashDownBar ? e.profileSizes.kfcSashDownBar : n.type   == =  g.ShapeType.KfcSashLeftBar  &&  e.profileSizes.kfcSashLeftBar ? e.profileSizes.kfcSashLeftBar : n.type   == =  g.ShapeType.KfcSashRightBar  &&  e.profileSizes.kfcSashRightBar ? e.profileSizes.kfcSashRightBar : t.type   == =  g.ShapeType.Screen  &&  e.profileSizes.screen ? e.profileSizes.screen : e.profileSizes.sash
    }
));
t.frameManager.edgeWidth = n,
t.type  ! ==   g.ShapeType.KfcSash  &&  t.type  ! ==   g.ShapeType.Sash  ||  !e.profileSizes.sashMullion ? t.type   == =  g.ShapeType.Screen  &&  e.profileSizes.screenMullion  &&  (t.mulManager.allProfileSize = e.profileSizes.screenMullion) : t.mulManager.allProfileSize = e.profileSizes.sashMullion
}
)),
this.frm.sashManager.slides.forEach((function(t) {

    t.sashes.forEach((function(t) {

        var n = Array.isArray(e.profileSizes.sash) ? e.profileSizes.sash[0] : e.profileSizes.sash;
        t.type   == =  g.ShapeType.Screen  &&  (n = e.profileSizes.screen),
        t.frameManager.edgeWidth = t.frameManager.bars.map((function(t) {

            if (t.type   == =  g.ShapeType.SlideSashUpBar  &&  e.profileSizes.slideSashUpBar)
            return e.profileSizes.slideSashUpBar;
            if (t.type   == =  g.ShapeType.SlideSashDownBar  &&  e.profileSizes.slideSashDownBar)
            return e.profileSizes.slideSashDownBar;
            if (t.type   == =  g.ShapeType.SlideSashCollisionLeftBar  &&  e.profileSizes.slideSashCollisionLeftBar)
            return e.profileSizes.slideSashCollisionLeftBar;
            if (t.type   == =  g.ShapeType.SlideSashCollisionRightBar  &&  e.profileSizes.slideSashCollisionRightBar)
            return e.profileSizes.slideSashCollisionRightBar;
            if (t.type   == =  g.ShapeType.SlideSashEdgeBar  &&  e.profileSizes.slideSashEdgeBar)
            return e.profileSizes.slideSashEdgeBar;
            if (t.type   == =  g.ShapeType.SlideSashSingleBar  &&  e.profileSizes.slideSashSingleBar)
            return e.profileSizes.slideSashSingleBar;
            if (t.type   == =  g.ShapeType.SlideSashDoubleBar  &&  e.profileSizes.slideSashDoubleBar)
            return e.profileSizes.slideSashDoubleBar;
            if (t.type   == =  g.ShapeType.SlideSashNoneBar  &&  e.profileSizes.slideSashNoneBar)
            return e.profileSizes.slideSashNoneBar;
            if (!n)
            throw new Error("Sash profile size not found.");
            return n
        }
))
}
))
}
)),
this.frm.profileSizeManager.kfcWaist = this.profileSizes.kfcWaist,
this.frm.profileSizeManager.antiTheft = this.profileSizes.antiTheft,
this.frm.profileSizeManager.antiTheftMullion = this.profileSizes.antiTheftMullion,
this.frm.frameManager.recreated(this.frm.polygon)
}
,
x.prototype.matchProfileSeries = function() {

    if (this.frm.polygon instanceof u.KfcPolygon  ||  0 < this.frm.sashManager.kfcSashes.length  ||  0 < this.frm.sashManager.doubleKfcSashes.length)
    return m.KFC;
    if (this.hasChineseDecoration  &&  this.glassPushSashExists(d.OpenToward.Outward))
    return 0 < this.frm.sashManager.sashes.filter((function(e) {

        return e.type   == =  g.ShapeType.Screen
    }
)).length ? m.ChineseDecoration2 : m.ChineseDecoration1;
if (0 < this.frm.sashManager.thefts.length)
return this.glassPushSashExists(d.OpenToward.Inward)  ||  this.screenPushSashExists(d.OpenToward.Outward) ? m.AntiTheft2 : m.AntiTheft;
if (0 < this.frm.sashManager.folds.length)
return m.Fold;
var e = this.frm.sashManager.slides;
return 0 < e.length ? (e = f.SlideOptions.Ins.options[e[0].appliedOptionIndex].tracksCount,
1   == =  e ? m.Slide7 : 2   == =  e ? m.Slide2 : 3   == =  e ? m.Slide3 : 4   == =  e ? m.Slide4 : 5   == =  e ? m.Slide5 : m.Slide6) : 0 < this.allPushableSashes.filter((function(e) {

    return 0 < e.mulManager.bars.length
}
)).length ? 0 < this.allPushableSashes.filter((function(e) {

    return e.type   == =  g.ShapeType.Sash  &&  e.hardwareManager.openToward   == =  d.OpenToward.Outward
}
)).length ? m.SashMullion : m.ScreenMullion : o(this.frm.sashManager.sashes, this.frm.sashManager.doubleSashes.map((function(e) {

    return e.sashes
}
)).flat()).some((function(e) {

    return e.type   == =  g.ShapeType.Sash  &&  e.hardwareManager.openToward   == =  d.OpenToward.Inward
}
)) ? m.Sash2 : m.Sash
}
,
x.prototype.glassPushSashExists = function(e) {

    return this.frm.sashManager.sashes.filter((function(e) {

        return e.type   == =  g.ShapeType.Sash
    }
)).some((function(t) {

    return t.hardwareManager.openToward   == =  e
}
))
}
,
x.prototype.screenPushSashExists = function(e) {

    return this.frm.sashManager.sashes.filter((function(e) {

        return e.type   == =  g.ShapeType.Screen
    }
)).some((function(t) {

    return t.hardwareManager.openToward   == =  e
}
))
}
,
Object.defineProperty(x.prototype, "hasChineseDecoration", {

    get: function() {

        return o([this.frm.mulManager], this.frm.sashManager.sashes.map((function(e) {

            return e.mulManager
        }
))).some((function(e) {

    return Array.from(e.decorationBarManager.decorationBars.values()).map((function(e) {

        return e.decorationBar._type
    }
)).some((function(e) {

    return e   == =  g.DecorationBarType.decorationChinese  ||  e   == =  g.DecorationBarType.decorationChinese2
}
))
}
))
},
enumerable: !1,
configurable: !0
}),
x.prototype.thicknessOfSeries = function(e) {

    switch (e) {

        case m.Slide2:
        return 90;
        case m.Slide3:
        return 140;
        case m.Slide7:
        return 28;
        case m.AntiTheft:
        return 146;
        case m.Fold:
        return 74;
        case m.Sash2:
        return 130;
        case m.ChineseDecoration1:
        return 75;
        default:
        return 130
    }
}
,
x.prototype.flattenEdges = function(e, t) {

    var n = e[t];
    return {

        prevEdge: e[(t + e.length - 1) % e.length],
        currEdge: n,
        nextEdge: e[(t + 1) % e.length],
        oppoEdge: e[(t + 2) % e.length]
    }
}
,
x),
_ = (Object.defineProperty(P, "Ins", {

    get: function() {

        return P.instance = P.instance ? P.instance : new P
    },
enumerable: !1,
configurable: !0
}),
P.prototype.polygon = function(e, t) {

    void 0   == =  t  &&  (t = !0);
    var n = []
    , r = e.circlePolygon();
    return (r ? [r.toArc()] : e.edges).forEach((function(e) {

        var t;
        e instanceof l.default.Arc ? (t = p.Utils.splitArcToPoints(e, 50)).slice(0, t.length - 1).forEach((function(e) {

            return n.push(e)
        }
)) : n.push(e.start)
}
)),
n.map((function(e) {

    return P.Ins.point(e, t)
}
))
}
,
P.prototype.point = function(e, t) {

    return {

        x: .001 * e.x,
        y: .001 * ((t = void 0   == =  t  ||  t) ? this.canvasHeight - e.y : e.y)
    }
}
,
P.prototype.vector = function(e) {

    return {

        x: e.x,
        y: -e.y
    }
}
,
P.prototype.dim = function(e) {

    return {

        startPt: P.Ins.point(e.from),
        endPt: P.Ins.point(e.to)
    }
}
,
P.prototype.edgeBulge = function(e) {

    if (e instanceof l.default.Segment)
    return 0;
    var t = e.counterClockwise ? -1 : 1;
    return e = (e = e.counterClockwise ? e : e.reverse()).rotate(-e.startAngle, e.center),
    Math.tan(e.endAngle / 4) * t
}
,
P);
function P() {

    this.canvasHeight = 0
}
function x(e, t) {

    var n,
    r = this;
    this.frm = e,
    this.systemSizes = {

        frame: 60,
        bead: 15,
        frameMullion: 90,
        sash: 60,
        screen: 60,
        sashMullion: 60,
        kfcWaist: 200,
        antiTheft: 24,
        antiTheftMullion: 45,
        cornerJoiner: 100
    },
e instanceof g.ThreedArcFrame  &&  (n = e.threedHeight),
this.slideCcBar = new f.SlideCCBar([e]),
e.sashManager.slides.forEach((function(e) {

    return r.markSlideProfile(e)
}
)),
this.allKfcSashes.forEach((function(e) {

    return r.markKfcProfile(e)
}
)),
this.profileSeries = t.profileSeries  ||  this.matchProfileSeries(),
this.profileSizes = t.profileInjection ? t.sizes : this.defaultProfileSize(),
this.profileSizes = Object.assign(this.systemSizes, this.profileSizes),
this.insertions = t.profileInjection ? t.insertions : this.defaultProfileInsertion(),
this.usage = t.profileInjection ? t.usage : this.defaultProfileUsage(),
this.view = t.view,
this.applyProfileSizes(),
this.slideCcBar.markProfiles([e]),
this.distinctTurningFrame(),
e instanceof g.ThreedArcFrame  &&  (e.threedHeight = n)
}
function D(e, t) {

    this.wall = e,
    this.view = t,
    this.thickness = 240
}
function T(e) {

    this.connector = e
}
function O(e, t) {

    this.corner = e,
    this.view = t
}
(n = m = m  ||  {
})[n.Sash = 1] = "Sash",
n[n.Slide2 = 2] = "Slide2",
n[n.Slide3 = 3] = "Slide3",
n[n.AntiTheft = 4] = "AntiTheft",
n[n.Fold = 5] = "Fold",
n[n.Sash2 = 6] = "Sash2",
n[n.KFC = 7] = "KFC",
n[n.AntiTheft2 = 8] = "AntiTheft2",
n[n.SashMullion = 9] = "SashMullion",
n[n.ScreenMullion = 10] = "ScreenMullion",
n[n.ChineseDecoration1 = 11] = "ChineseDecoration1",
n[n.ChineseDecoration2 = 12] = "ChineseDecoration2",
n[n.Slide4 = 13] = "Slide4",
n[n.Slide5 = 14] = "Slide5",
n[n.Slide6 = 15] = "Slide6",
n[n.Slide7 = 16] = "Slide7"
}
