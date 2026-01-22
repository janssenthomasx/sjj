/**
 * Module: Connector
 * Original ID: 409
 * Exports: Connector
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
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Connector = void 0;
var s,
l = a(n(0)),
h = n(2),
c = n(5),
u = n(17),
p = n(65),
d = n(11),
f = n(7),
g = n(1);
s = g.Couple,
i(y, s),
Object.defineProperty(y.prototype, "profileSize", {

    get: function() {

        return this.size
    },
set: function(e) {

    this.size = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "toolType", {

    get: function() {

        return c.ToolType.editConnector
    },
enumerable: !1,
configurable: !0
}),
y.prototype.deserialize = function(e, t) {

    var n = this;
    return this.uid = e.uid  ||  0,
    e.size  &&  (this.size = e.size),
    this.colorManager.deserialize(e.cm, t, (function(e) {

        e  &&  (n.draw(e),
        e.activeLayer.draw())
    }
)),
this.polygon = u.PolyParser.parse(e.polygon),
this.updatePoly(this.polygon),
e.dimW  &&  (this.dimForWidth.deserialize(e.dimW),
this.dimForWidth.forHeight = l.default.Utils.EQ_0(this.polygon.mulShape.tangentInStart().y),
this.dimForWidth.updatePoly()),
void 0  ! ==   e.st  &&  (this.screwTimes = e.st),
e.attrs  &&  (this.attrs = e.attrs),
this.draw(t),
this
}
,
Object.defineProperty(y.prototype, "outerEdges", {

    get: function() {

        return [this.shapes[0].edge(3), this.shapes[0].edge(1)]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "middleEdge", {

    get: function() {

        return l.default.segment(this.shapes[0].edge(0).middle(), this.shapes[0].edge(2).middle())
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "centerEdge", {

    get: function() {

        return this.shapes[0].edge(3)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "edges", {

    get: function() {

        return this.polygon.edges
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "tCornerEdge", {

    get: function() {

        return this.middleEdge
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(y.prototype, "tCornerFrame", {

    get: function() {

        var e = this.tCornerEdge;
        return this.view.shapeManager.shapem.find((function(t) {

            return h.Utils.polyConcideSeg(t.polygon, e)
        }
))
},
enumerable: !1,
configurable: !0
}),
y.prototype.skewTCorner = function() {

    var e = this.tCornerFrame;
    e  &&  (e.tCornerStyle(),
    this.dimForWidth.position = d.Direction.Up)
}
,
y.prototype.resize = function(e, t) {

    var n = this
    ,
    r = (t = void 0  ! ==   t  &&  t) ? 3 : 1
    ,
    i = t ? 1 : 3
    ,
    o = this.edges[r]
    ,
    a = (t = new d.FrameUtil(this.view).getCoupleEdgeConnectedComponents(this, o),
    new d.FrameUtil(this.view).getConnectedComponentsOnce(this.edges[i], this))
    ,
    s = (o = o.tangentInStart(),
    (-1   == =  this.polygon.orientation ? o.rotate90CW() : o.rotate90CCW()).multiply(e - this.size));
    this.updatePoly(this.polygon.dragEdge(r, s)),
    this.draw(this.view),
    this.size = e,
    t.filter((function(e) {

        return !(0 < a.length  &&  a.some((function(t) {

            return t.frame.id   == =  e.id
        }
)))
}
)).forEach((function(e) {

    return e.translate(s)
}
)),
t.filter((function(e) {

    return !(0 < a.length  &&  a.some((function(t) {

        return t.frame.id   == =  e.id
    }
)))
}
)).forEach((function(e) {

    e instanceof g.CornerJoiner  &&  e.skewFrame(n.view)
}
)),
this.view.shapeManager.refreshDimStatus(),
this.view.refresh()
}
,
y.prototype.hitBar = function(e, t) {

    return e = s.prototype.hitBar.call(this, e, t),
    e  &&  t.eventBus.emit({

        type: f.EventType.connector_settings,
        payload: new f.CoupleSettings(this, t)
    }),
e
}
,
y.prototype.updatePoly = function(e) {

    s.prototype.updatePoly.call(this, e),
    this.shapes = [this.polygon.clone()],
    this.polygon.mulShape = this.polygon.edge(1)
}
,
y.prototype.showRobot = function(e) {

    void 0   == =  this.robot  &&  (this.robot = new p.ConnectorRobot(e)),
    this.highlighted ? this.robot.attachTo(this) : this.robot.hide()
}
,
y.create = function(e, t, n) {

    var r = e.projectionOn(l.default.line(t.start, t.end));
    e = l.default.vector(e, r).normalize(),
    r = h.Utils.vecDirPt(e, n.params.connector, t.start),
    e = h.Utils.vecDirPt(e, n.params.connector, t.end),
    t = new g.WinPolygon([l.default.segment(t.end, e), l.default.segment(e, r), l.default.segment(r, t.start), l.default.segment(t.start, t.end)]),
    n = new y(t, n);
    return n.polygon.mulShape = n.polygon.edge(1),
    n.shapes.push(t.clone()),
    n.dimForWidth.forHeight = l.default.Utils.EQ_0(n.polygon.mulShape.tangentInStart().y),
    n.dimForWidth.updatePoly(),
    n
}
,
y.createFromNearest = function(e, t) {

    var n = new d.FrameUtil(t)
    ,
    r = o(n.getNearestShape(e), 3);
    n = r[0],
    e = r[1];
    if (r[2],
    n  &&  e)
    return e = e.polygon.box.center,
    y.create(e, n, t)
}
,
y.prototype.delete = function(e) {

    return !!this.highlighted  &&  (this.hideAssist(),
    this.remove(),
    !0)
}
,
i = y;
function y(e, t) {

    return e = s.call(this, e, g.ShapeType.Connector, t)  ||  this,
    e.view = t,
    e.size = e.params.connector,
    e
}
t.Connector = i
}
