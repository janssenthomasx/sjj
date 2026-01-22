/**
 * Module: JsonCc
 * Original ID: 273
 * Exports: JsonCc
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
t.JsonCc = void 0;
var l,
h,
c,
u,
p = s(n(0)),
d = n(2),
f = n(11),
g = n(13),
y = n(1);
m.prototype.serialize = function() {

    var e = this;
    this.view.mometoManager.checkPoint(!0),
    this.alignToGround();
    var t = this.shapeManager.shapem.map((function(t) {

        return e.frameToData(t)
    }
))
,
n = this.shapeManager.couples.map((function(t) {

    return e.coupleToData(t)
}
));
return n.push.apply(n, o(this.freeConnectOfFrames())),
this.view.mometoManager.isDirty  &&  (this.view.mometoManager.checkPoint(),
this.view.mometoManager.undo()),
{

    FrameList: t,
    JoinBarList: n
}
}
,
m.prototype.freeConnectOfFrames = function() {

    var e,
    t,
    n,
    i,
    o,
    s,
    l,
    h,
    u = [],
    f = [],
    g = this.shapeManager.shapem;
    try {

        for (var y = a(g), m = y.next(); !m.done; m = y.next()) {

            var v = m.value;
            try {

                for (var w = (n = void 0,
                a(g)), b = w.next(); !b.done; b = w.next()) {

                    var S = b.value;
                    if (v  ! ==   S) {

                        var _ = v.polygon
                        ,
                        P = S.polygon
                        ,
                        x = _.edges
                        ,
                        D = P.edges;
                        try {

                            for (var T = (o = void 0,
                            a(x)), O = T.next(); !O.done; O = T.next()) {

                                var M = O.value
                                ,
                                E = this;
                                try {

                                    for (var I = (l = void 0,
                                    a(D)), C = I.next(); !C.done; C = I.next())
                                    !function(e) {

                                        if (!(M instanceof p.default.Arc)  &&  !(e instanceof p.default.Arc)) {

                                            var t = d.Utils.roundSeg(M);
                                            e = d.Utils.roundSeg(e),
                                            t = t.intersect(e);
                                            if (2   == =  t.length) {

                                                var n = p.default.segment(t[0], t[1]);
                                                if (f.some((function(e) {

                                                    return e.contains(n.middle())
                                                }
                                        )))
                                        return;
                                        f.push(n);
                                        var i = d.Utils.isSegHorizontal(n);
                                        e = [v,
                                            S];
                                        e.sort((function(e, t) {

                                            return e = e.polygon.box,
                                            t = t.polygon.box,
                                            i ? e.center.x - t.center.x : e.center.y - t.center.y
                                        }
                                )),
                                t = i ? {

                                    UpGuidGroup: [e[0].id.toString()],
                                    DownGuidGroup: [e[1].id.toString()]
                                } : {

                                LeftGuidGroup: [e[0].id.toString()],
                                RightGuidGroup: [e[1].id.toString()]
                            },
                        e = r({

                            type: c.SeparationWithOutJoin,
                            CornerAngle: 0,
                            UpGuidGroup: [],
                            DownGuidGroup: [],
                            LeftGuidGroup: [],
                            RightGuidGroup: []
                        }, E.segmentToData(n)),
                    e = Object.assign(e, t),
                    u.push(e)
                }
        }
}(C.value)
} catch (e) {

l = {

    error: e
}
} finally {

try {

    C  &&  !C.done  &&  (h = I.return)  &&  h.call(I)
} finally {

if (l)
throw l.error
}
}
}
} catch (e) {

o = {

    error: e
}
} finally {

try {

    O  &&  !O.done  &&  (s = T.return)  &&  s.call(T)
} finally {

if (o)
throw o.error
}
}
}
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    b  &&  !b.done  &&  (i = w.return)  &&  i.call(w)
} finally {

if (n)
throw n.error
}
}
}
} catch (t) {

e = {

    error: t
}
} finally {

try {

    m  &&  !m.done  &&  (t = y.return)  &&  t.call(y)
} finally {

if (e)
throw e.error
}
}
return u
}
,
m.prototype.coupleToData = function(e) {

    var t,
    n = e.polygon,
    i = this.connectedFrame(e, f.Direction.Up),
    o = this.connectedFrame(e, f.Direction.Down),
    a = this.connectedFrame(e, f.Direction.Left),
    s = this.connectedFrame(e, f.Direction.Right),
    l = !1;
    a  &&  (t = f.EdgeFinder.Instance.findIndex(f.Direction.Right, a.polygon),
    a.frameManager.allBars[t].virtual  &&  (l = !0)),
    s  &&  (h = f.EdgeFinder.Instance.findIndex(f.Direction.Left, s.polygon),
    s.frameManager.allBars[h].virtual  &&  (l = !0));
    var h = c.Null;
    h = e instanceof y.CornerJoiner ? l ? c.WithFrameCorner : c.WithOutFrameCorner : l ? c.MiddleInFrame : c.SeparationWithJoin;
    return r({

        type: h,
        CornerAngle: e instanceof y.CornerJoiner ? e.skewAngle : 0,
        UpGuidGroup: i ? [i.id.toString()] : [],
        DownGuidGroup: o ? [o.id.toString()] : [],
        LeftGuidGroup: a ? [a.id.toString()] : [],
        RightGuidGroup: s ? [s.id.toString()] : []
    }, this.polygonToData(n))
}
,
m.prototype.connectedFrame = function(e, t) {

    return e = e.polygon,
    t = f.EdgeFinder.Instance.findIndex(t, e),
    t = new f.FrameUtil(this.view).getIntersectFrames(e.edge(t), void 0).pop(),
    t instanceof y.Frame ? t : void 0
}
,
m.prototype.connectedFrameIds = function(e, t) {

    return e = e.polygon,
    t = f.EdgeFinder.Instance.findIndex(t, e),
    new f.FrameUtil(this.view).getIntersectFrames(e.edge(t), void 0).map((function(e) {

        return e.id.toString()
    }
))
}
,
m.prototype.frameToData = function(e) {

    var t = this
    ,
    n = e.polygon;
    n.isRectangle() ? h = this.normalFrameBarToData(e) : n instanceof y.TrapezoidPoly  &&  n.direction   == =  f.Direction.Up ? h = this.bewFrameBarToData(e, n) : n instanceof y.PeakPentagonPoly  &&  (h = this.trFrameBarToData(e, n));
    var r = Object.assign({

        ProductID: 0,
        guid: e.id
    }, h)
,
i = e.mulManager.bars.map((function(e) {

    return t.mullionToData(e)
}
))
,
o = e.sashManager.sashes.filter((function(e) {

    return e.type   == =  y.ShapeType.Sash
}
)).map((function(e) {

    return t.pushSashToData(e)
}
))
,
a = e.sashManager.sashes.filter((function(e) {

    return e.type   == =  y.ShapeType.Screen
}
)).map((function(e) {

    return t.pushSashToData(e)
}
))
,
s = e.mulManager.glasses.map((function(e) {

    return t.glassToData(e)
}
))
,
l = e.sashManager.doubleSashes.filter((function(e) {

    return e.sashType   == =  y.ShapeType.Sash
}
)).map((function(e) {

    return t.doubleSashToData(e)
}
))
,
h = (n = e.sashManager.doubleSashes.filter((function(e) {

    return e.sashType   == =  y.ShapeType.Screen
}
)).map((function(e) {

    return t.doubleSashToData(e)
}
)),
e.sashManager.slides.filter((function(e) {

    return !e.appliedOption.screenOnly
}
)).map((function(e) {

    return t.slideToData(e)
}
)));
e = e.sashManager.slides.filter((function(e) {

    return e.appliedOption.screenOnly
}
)).map((function(e) {

    return t.slideToData(e)
}
));
return Object.assign(r, {

    Mullions: i,
    Leaves: o,
    ScreenLeaves: a,
    Glasses: s,
    FlyScreens: [],
    DoubleLeaves: l,
    DoubleScreenLeaves: n,
    Sashs: h,
    ScreenSashs: e
})
}
,
m.prototype.alignToGround = function() {

    var e = new p.default.Box;
    this.shapeManager.shapem.forEach((function(t) {

        isNaN(t.polygon.box.xmax)  ||  (e = e.merge(t.polygon.box))
    }
)),
this.shapeManager.walls.forEach((function(t) {

    isNaN(t.polygon.box.xmax)  ||  (e = e.merge(t.polygon.box))
}
)),
this.shapeManager.translate(p.default.vector(-e.center.x, -e.ymax))
}
,
m.prototype.slideToData = function(e) {

    var t = e.appliedOption;
    t = {

        count: t.columnsCount,
        openPath: t.serialInCC,
        barJoinType: this.joinWayToData(e.sashes[0].frameManager),
        fillerSpec: this.fillerSpecOfSash(e)
    };
return Object.assign(t, this.polygonToData(e.polygon))
}
,
m.prototype.glassToData = function(e) {

    var t = {

        spec: e.glassSpec.spec,
        rectHoleList: [],
        circleHoleList: []
    };
return Object.assign(t, this.polygonToData(e.polygon))
}
,
m.prototype.mullionToData = function(e) {

    return this.segmentToData(e.polygon.mulShape)
}
,
m.prototype.pushSashToData = function(e) {

    var t = {

        openWay: this.openWayOfPushSash(e),
        barJoinType: this.joinWayToData(e.frameManager),
        fillerSpec: this.fillerSpecOfSash(e)
    };
return Object.assign(t, this.polygonToData(e.polygon))
}
,
m.prototype.doubleSashToData = function(e) {

    var t = {

        openMethod: this.openWayOfDoubleSash(e),
        barJoinType: this.joinWayToData(e.sashes[0].frameManager),
        fillerSpec: this.fillerSpecOfSash(e)
    };
return Object.assign(t, this.polygonToData(e.polygon))
}
,
m.prototype.normalFrameBarToData = function(e) {

    var t = this
    ,
    n = e.polygon.edges.map((function(n, r) {

        return r = e.frameManager.allBars[r].virtual,
        n = t.edgeToData(n),
        Object.assign(n, {

            hidden: r
        })
}
));
return Object.assign({

    FrameType: 0,
    BarJoinType: this.joinWayToData(e.frameManager),
    edges: n
}, this.polygonToData(e.polygon))
}
,
m.prototype.bewFrameBarToData = function(e, t) {

    var n = t.edge(0).length
    ,
    r = t.edge(2).length;
    t = t.edge(1).length,
    e = this.normalFrameBarToData(e),
    t = Object.assign(e, {

        FrameType: 4,
        leftHeightMM: n,
        rightHeightMM: r,
        widthMM: t
    });
return t.quaDrangleBarJoinType = t.BarJoinType,
t
}
,
m.prototype.trFrameBarToData = function(e, t) {

    var n = t.height
    ,
    r = t.width;
    t = t.triangleHeight,
    e = this.normalFrameBarToData(e);
    return Object.assign(e, {

        FrameType: 3,
        heightMM: n,
        widthMM: r,
        triHeightMM: t
    })
}
,
m.prototype.pointToData = function(e) {

    return {

        x: e.x,
        y: -e.y
    }
}
,
m.prototype.segmentToData = function(e) {

    return {

        p1: this.pointToData(e.start),
        p2: this.pointToData(e.end)
    }
}
,
m.prototype.edgeToData = function(e) {

    var t = (t = new p.default.Matrix).scale(0, -1);
    return e.transform(t).toJSON()
}
,
m.prototype.polygonToData = function(e) {

    return e = e.box,
    {

        p1: this.pointToData(p.default.point(e.xmin, e.ymax)),
        p2: this.pointToData(p.default.point(e.xmax, e.ymin))
    }
}
,
m.prototype.joinWayToData = function(e) {

    return e = e.ejw.find((function(e) {

        return void 0  ! ==   e
    }
))  ||  d.EdgeJointWay.Default,
e   == =  d.EdgeJointWay.Default  ||  e   == =  d.EdgeJointWay.Diagonal ? u.Straight45 : e   == =  d.EdgeJointWay.Horizontal ? u.StraightH : e   == =  d.EdgeJointWay.Vertical ? u.StraightV : u.Straight45
}
,
m.prototype.openWayOfDoubleSash = function(e) {

    return e.openToward   == =  g.OpenToward.Outward ? h.Out : h.In
}
,
m.prototype.openWayOfPushSash = function(e) {

    var t = l.None
    ,
    n = e.hardwareManager;
    return this.openWayMap.forEach((function(e, r) {

        n.openToward  ! ==   e.toward  ||  n.openDirection  ! ==   e.direction  ||  e.isSlide  ||  (t = r)
    }
)),
t
}
,
m.prototype.fillerSpecOfSash = function(e) {

    return e = (e = e instanceof y.Sash ? e : e.sashes[0]).mulManager.glasses.slice().pop(),
    e ? e.glassSpec.spec : ""
}
,
Object.defineProperty(m.prototype, "openWayMap", {

    get: function() {

        return new Map([[l.OutwardRight, {

                    toward: g.OpenToward.Outward,
                    direction: g.OpenDirection.Right
                }], [l.OutwardLeft, {

                toward: g.OpenToward.Outward,
                direction: g.OpenDirection.Left
            }], [l.InwardRight, {

            toward: g.OpenToward.Inward,
            direction: g.OpenDirection.Right
        }], [l.InwardLeft, {

        toward: g.OpenToward.Inward,
        direction: g.OpenDirection.Left
    }], [l.OutwardUp, {

    toward: g.OpenToward.Outward,
    direction: g.OpenDirection.Down
}], [l.OutwardDown, {

toward: g.OpenToward.Outward,
direction: g.OpenDirection.Up
}], [l.InwardUp, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Up
}], [l.InwardDown, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Down
}], [l.OutwardRightDown, {

toward: g.OpenToward.Outward,
direction: g.OpenDirection.Right_With_Up
}], [l.OutwardLeftDown, {

toward: g.OpenToward.Outward,
direction: g.OpenDirection.Left_With_Up
}], [l.InwardRightDown, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Right_With_Up
}], [l.InwardLeftDown, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Left_With_Up
}], [l.OutwardRightUp, {

toward: g.OpenToward.Outward,
direction: g.OpenDirection.Right_With_Down
}], [l.OutwardLeftUp, {

toward: g.OpenToward.Outward,
direction: g.OpenDirection.Left_With_Down
}], [l.InwardRightUp, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Right_With_Down
}], [l.InwardLeftUp, {

toward: g.OpenToward.Inward,
direction: g.OpenDirection.Left_With_Down
}], [l.LeftPush, {

isSlide: !0,
direction: g.OpenDirection.Left
}], [l.RightPush, {

isSlide: !0,
direction: g.OpenDirection.Right
}]])
},
enumerable: !1,
configurable: !0
}),
n = m;
function m(e) {

    this.view = e,
    this.shapeManager = e.shapeManager
}
t.JsonCc = n,
(n = l = l  ||  {
})[n.None = 0] = "None",
n[n.OutwardRight = 1] = "OutwardRight",
n[n.OutwardLeft = 2] = "OutwardLeft",
n[n.InwardRight = 3] = "InwardRight",
n[n.InwardLeft = 4] = "InwardLeft",
n[n.OutwardUp = 5] = "OutwardUp",
n[n.OutwardDown = 6] = "OutwardDown",
n[n.InwardUp = 7] = "InwardUp",
n[n.InwardDown = 8] = "InwardDown",
n[n.OutwardRightDown = 9] = "OutwardRightDown",
n[n.OutwardLeftDown = 10] = "OutwardLeftDown",
n[n.InwardRightDown = 11] = "InwardRightDown",
n[n.InwardLeftDown = 12] = "InwardLeftDown",
n[n.OutwardRightUp = 13] = "OutwardRightUp",
n[n.OutwardLeftUp = 14] = "OutwardLeftUp",
n[n.InwardRightUp = 15] = "InwardRightUp",
n[n.InwardLeftUp = 16] = "InwardLeftUp",
n[n.LeftPush = 17] = "LeftPush",
n[n.RightPush = 18] = "RightPush",
n[n.UpPush = 19] = "UpPush",
n[n.InwardUpRightPush = 20] = "InwardUpRightPush",
n[n.InwardUpLeftPush = 21] = "InwardUpLeftPush",
n[n.OutPush = 22] = "OutPush",
(n = h = h  ||  {
})[n.Fixed = 0] = "Fixed",
n[n.In = 1] = "In",
n[n.Out = 2] = "Out",
(n = c = c  ||  {
})[n.Null = 0] = "Null",
n[n.SeparationWithJoin = 1] = "SeparationWithJoin",
n[n.SeparationWithOutJoin = 2] = "SeparationWithOutJoin",
n[n.MiddleInFrame = 3] = "MiddleInFrame",
n[n.WithOutFrameCorner = 4] = "WithOutFrameCorner",
n[n.WithFrameCorner = 5] = "WithFrameCorner",
(n = u = u  ||  {
})[n.Default = -1] = "Default",
n[n.StraightV = 0] = "StraightV",
n[n.StraightH = 1] = "StraightH",
n[n.Straight45 = 2] = "Straight45"
}
