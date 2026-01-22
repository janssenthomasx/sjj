/**
 * Module: WallTool
 * Original ID: 140
 * Exports: WallTool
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
t.WallTool = void 0;
var l,
h = s(n(0)),
c = n(2),
u = n(5),
p = (s = n(45),
n(1));
l = s.DragDrawTool,
i(d, l),
Object.defineProperty(d.prototype, "clickShape", {

    get: function() {

        return p.PolygonCreator.Ins.rectangleShape(this.curPt, 2e3, 1200)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "isCLick", {

    get: function() {

        return this.curPt.equalTo(this.firstPt)
    },
enumerable: !1,
configurable: !0
}),
d.prototype.restart = function() {

    l.prototype.restart.call(this),
    this.view.toolManager.releaseTool()
}
,
d.prototype.finishDrag = function(e) {

    var t = this.view.shapeManager.shapem
    ,
    n = this.view.shapeManager.couples
    ,
    r = this.view.shapeManager.walls;
    r = this.isCLick ? d.wallShapeToAppend(a(t, n), r, this.curPt) : e;
    this.view.shapeManager.addWall(r  ||  e)
}
,
d.wallShapeToAppend = function(e, t, n, r) {

    if (void 0   == =  r  &&  (r = 500),
    n = d.getDockEdge(e, n),
    n)
    return d.generateWall(t, n, r)
}
,
d.getDockEdge = function(e, t) {

    var n = [];
    if (e.forEach((function(e) {

        var r = e.polygon.box.center;
        e.polygon.edges.filter((function(e) {

            return e instanceof h.default.Segment  ||  e instanceof h.default.Arc
        }
)).forEach((function(i) {

    return n.push({

        based: r,
        edge: i,
        distance: t.distanceTo(i)[0],
        orientation: e.polygon.orientation
    })
}
))
}
)),
0  ! ==   n.length)
return n.sort((function(e, t) {

    return e.distance - t.distance
}
))[0]
}
,
d.generateWall = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 500),
    !e.map((function(e) {

        return e.polygon
    }
)).map((function(e) {

    return e.edges
}
)).flat().some((function(e) {

    return e instanceof h.default.Segment  &&  t.edge instanceof h.default.Segment ? 2   == =  e.intersect(t.edge).length : e instanceof h.default.Arc  &&  t.edge instanceof h.default.Arc  &&  e.center.equalTo(t.edge.center)  &&  c.Utils.isZero(e.r.valueOf() - t.edge.r.valueOf())
}
)))
return d.makeWall(t.edge, t.orientation, n)
}
,
d.makeWall = function(e, t, n) {

    void 0   == =  n  &&  (n = 500);
    var r = h.default.vector(e.start, e.end).normalize();
    r = -1   == =  t ? r.rotate90CW() : r.rotate90CCW(),
    n = e.clone().translate(r.multiply(n)).reverse();
    return new p.WinPolygon([e, h.default.segment(e.end, n.start), n, h.default.segment(n.end, e.start)])
}
,
i = d;
function d(e) {

    var t = l.call(this, u.ToolType.wall, e)  ||  this;
    return t.view = e,
    t
}
t.WallTool = i
}
