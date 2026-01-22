/**
 * Module: SubFrame
 * Original ID: 427
 * Exports: SubFrame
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
t.SubFrame = void 0;
var a = o(n(0))
,
s = n(62)
,
l = n(10)
,
h = n(13)
,
c = n(17)
,
u = n(11)
,
p = n(7)
,
d = n(2)
,
f = n(1);
g.findBy = function(e) {

    return e.view.shapeManager.subFrames.find((function(t) {

        return t.components.some((function(t) {

            return t   == =  e
        }
))
}
))
}
,
Object.defineProperty(g.prototype, "frames", {

    get: function() {

        return this.components.filter((function(e) {

            return e instanceof f.Frame
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "cornerJoiners", {

    get: function() {

        return this.components.filter((function(e) {

            return e instanceof f.CornerJoiner
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "connectors", {

    get: function() {

        return this.components.filter((function(e) {

            return e instanceof f.Connector
        }
))
},
enumerable: !1,
configurable: !0
}),
g.prototype.hitBar = function(e) {

    var t = this.parts.some((function(t) {

        return t.frameManager.bars.some((function(t) {

            return t.polygon.contains(e)
        }
))
}
));
return this.parts.forEach((function(e) {

    return e.frameManager.highlight(t)
}
)),
t  &&  this.view.eventBus.emit({

    type: p.EventType.sub_frame_settings,
    payload: new p.SubFrameSettings(this, this.view)
}),
t
}
,
g.prototype.draw = function() {

    var e = this
    ,
    t = this.view.shapeManager.cornerJoiners;
    this.parts.forEach((function(n) {

        var r;
        n.draw(e.view),
        n.cornerJoinerId  &&  (r = t.find((function(e) {

            return e.id   == =  n.cornerJoinerId
        }
)))  &&  r.skewGShape.add(n.gshape)
}
))
}
,
g.prototype.clear = function() {

    this.parts.forEach((function(e) {

        e.clearChildren(),
        e.recycle(!0)
    }
)),
this.parts = []
}
,
g.prototype.updatePoly = function() {

    var e = this;
    this.clear();
    var t = this.xmin(this.components)
    ,
    n = this.xmax(this.components)
    ,
    r = this.ymin(this.components)
    ,
    i = this.ymax(this.components);
    this.computeOverallBoundary(t, r, n, i);
    var o = [];
    i = this.components.filter((function(e) {

        return e.gshape.parent instanceof s.Layer
    }
));
o.push({

    components: i
});
var l = this.cornerJoiners;
l.map((function(e) {

    var t = e.skewGShape.children.filter((function(e) {

        return !e.attrs.data.isCornerGroup
    }
)).map((function(e) {

    return e.attrs.robot
}
)).filter((function(e) {

    return e instanceof f.Frame  ||  e instanceof f.CornerJoiner  ||  e instanceof f.Connector
}
));
0 < t.length  &&  o.push({

    cjId: e.id,
    components: t
})
}
)),
o.forEach((function(r) {

    var i = e.xmin(r.components)
    , o = e.xmax(r.components)
    , s = r.components.filter((function(e) {

        return e instanceof f.CornerJoiner
    }
))
, h = r.components.filter((function(e) {

    return !(e instanceof f.CornerJoiner)
}
));
s.forEach((function(t) {

    t = e.halfCj(t, i, o, !1),
    h.push(t)
}
)),
r.cjId  &&  (g = l.find((function(e) {

    return e.id   == =  r.cjId
}
)),
y = e.halfCj(g, i, o, !0),
h.push(y));
var p = e.unifyShapePolygon(h)
, d = [u.Direction.Left, u.Direction.Right]
, g = a.default.Utils.EQ_0(i - t)
, y = a.default.Utils.EQ_0(o - n);
g  &&  (d = d.filter((function(e) {

    return e  ! ==   u.Direction.Left
}
))),
y  &&  (d = d.filter((function(e) {

    return e  ! ==   u.Direction.Right
}
))),
e.hiddenSides.forEach((function(e) {

    d.some((function(t) {

        return t   == =  e
    }
))  ||  d.push(e)
}
));
g = [u.Direction.Left, u.Direction.Right, u.Direction.Up, u.Direction.Down].filter((function(e) {

    return !d.some((function(t) {

        return t   == =  e
    }
))
}
)).map((function(e) {

    return u.EdgeFinder.Instance.findIndex2(e, p)
}
));
var m = Array(p.edges.length).fill(0);
g.forEach((function(t) {

    return m[t] = e.profileSize
}
)),
p = e.findInnerPoly(p, m),
y = c.SingleTrackPolygon.createFromBox(p.box, d),
g = new f.PartialSubFrame(e),
e.parts.push(g),
g.cornerJoinerId = r.cjId,
g.polygon = y,
g.frameManager.create()
}
))
}
,
g.prototype.toJSON = function() {

    return {

        cs: this.components.map((function(e) {

            return e.uid
        }
)),
ps: this.profileSize,
ejw: this.edgeJointWay,
hs: this.hiddenSides
}
}
,
g.prototype.deserialize = function(e) {

    var t = this.view.shapeManager;
    t = i(t.shapem, t.cornerJoiners, t.connectors);
    this.components = t.filter((function(t) {

        return e.cs.some((function(e) {

            return t.uid   == =  e
        }
))
}
)),
this.profileSize = e.ps,
this.edgeJointWay = e.ejw,
this.hiddenSides = e.hs
}
,
g.prototype.updateRelatedTargets = function() {

    var e = this
    ,
    t = this.frames;
    t.forEach((function(t) {

        t.dim.updatePoly(),
        t.dim.draw(e.view)
    }
)),
i(this.cornerJoiners, this.connectors).forEach((function(t) {

    t.updatePoly(),
    t.draw(e.view)
}
));
var n = this.view.shapeManager;
n.refreshTotalWidth(),
n.refreshTotalHeight(),
f.TopView.optimize(t)
}
,
g.prototype.halfCj = function(e, t, n, r) {

    var i = [e.hostEdge,
        e.cornerEdge].find((function(e) {

        var i = [t, n].some((function(t) {

            return a.default.Utils.EQ_0(t - e.start.x)
        }
));
return r ? i : !i
}
));
return this.join2Edges(i, e.centerEdge)
}
,
g.prototype.join2Edges = function(e, t) {

    return a.default.Utils.EQ_0(e.tangentInStart().y - t.tangentInStart().y)  &&  (t = t.reverse()),
    e = [e,
        a.default.segment(e.end, t.start),
        t,
        a.default.segment(t.end, e.start)],
    new f.WinPolygon(e)
}
,
g.prototype.computeOverallBoundary = function(e, t, n, r) {

    var i = this
    ,
    o = this.polyFrom2Pts(e, t, n, r)
    ,
    a = (r = [u.Direction.Left, u.Direction.Right, u.Direction.Up, u.Direction.Down].filter((function(e) {

        return !i.hiddenSides.some((function(t) {

            return t   == =  e
        }
))
}
)).map((function(e) {

    return u.EdgeFinder.Instance.findIndex2(e, o)
}
)),
Array(o.edges.length).fill(0));
r.forEach((function(e) {

    return a[e] = i.profileSize
}
)),
this.boundary = this.findInnerPoly(o, a)
}
,
g.prototype.findInnerPoly = function(e, t) {

    return new f.WinPolygon(l.Frametify.findParallelEdges(e.edges, t, !1, e.orientation, !0))
}
,
g.prototype.xmin = function(e) {

    var t = e[0].polygon.box.xmin;
    return e.forEach((function(e) {

        t = Math.min(e.polygon.box.xmin, t)
    }
)),
t
}
,
g.prototype.xmax = function(e) {

    var t = e[0].polygon.box.xmax;
    return e.forEach((function(e) {

        t = Math.max(e.polygon.box.xmax, t)
    }
)),
t
}
,
g.prototype.ymin = function(e) {

    var t = e[0].polygon.box.ymin;
    return e.forEach((function(e) {

        t = Math.min(e.polygon.box.ymin, t)
    }
)),
t
}
,
g.prototype.ymax = function(e) {

    var t = e[0].polygon.box.ymax;
    return e.forEach((function(e) {

        t = Math.max(e.polygon.box.ymax, t)
    }
)),
t
}
,
g.prototype.unifyShapePolygon = function(e) {

    e = e.map((function(e) {

        return e instanceof f.Shape ? e.polygon : e
    }
)).sort((function(e, t) {

    return e.box.center.x - t.box.center.x
}
)).map((function(e) {

    return e.orientation   == =  a.default.ORIENTATION.CCW ? e.polygon.clone().reverse() : e.polygon.clone()
}
));
var t = new a.default.Polygon;
return e.forEach((function(e) {

    return t = a.default.BooleanOperations.unify(t, e)
}
)),
e = Array.from(t.faces)[0].shapes,
e = d.Utils.optimizeEdges(e, !0),
new f.WinPolygon(e)
}
,
g.prototype.polyFrom2Pts = function(e, t, n, r) {

    return r = new a.default.Box(e, t, n, r),
    new f.WinPolygon(r.toSegments())
}
,
n = g;
function g(e, t) {

    this.components = e,
    this.view = t,
    this.profileSize = 24,
    this.edgeJointWay = d.EdgeJointWay.Default,
    this.parts = [],
    this.hiddenSides = [],
    this.boundary = new f.WinPolygon,
    this.colorManager = new h.ColorManager
}
t.SubFrame = n
}
