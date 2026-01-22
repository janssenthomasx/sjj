/**
 * Module: EditDragRobotTool
 * Original ID: 150
 * Exports: EditDragRobotTool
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
o = this  &&  this.__assign  ||  function() {

    return (o = Object.assign  ||  function(e) {

        for (var t, n = 1, r = arguments.length; n < r; n++)
        for (var i in t = arguments[n])
        Object.prototype.hasOwnProperty.call(t, i)  &&  (e[i] = t[i]);
        return e
    }
).apply(this, arguments)
}
,
a = this  &&  this.__read  ||  function(e, t) {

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
s = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(a(arguments[t]));
    return e
}
,
l = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditDragRobotTool = void 0;
var h,
c = l(n(0)),
u = n(2),
p = n(11),
d = n(5),
f = n(1);
h = d.Tool,
i(g, h),
Object.defineProperty(g.prototype, "rob", {

    get: function() {

        return this.view.dragRob
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "host", {

    get: function() {

        return this.rob.hostShape
    },
enumerable: !1,
configurable: !0
}),
g.prototype.dragstart = function(e) {

    h.prototype.dragstart.call(this, e),
    this.prevPt = this.curPt,
    this.host  &&  this.host instanceof f.Frame  &&  this.host.clearCornerStyle()
}
,
g.prototype.dragmove = function(e) {

    var t = this;
    h.prototype.dragmove.call(this, e);
    var n,
    r,
    i = this.curPt;
    e = c.default.vector(i.x - this.prevPt.x, i.y - this.prevPt.y);
    this.rob.drag(e),
    this.prevPt = i,
    this.host  &&  (this.hideSnaps(),
    this.currSnapOption = void 0,
    n = (n = s(this.view.shapeManager.shapem, this.view.shapeManager.walls, this.view.shapeManager.cornerJoiners, this.view.shapeManager.connectors)).filter((function(e) {

        return e  ! ==   t.host
    }
)),
i = this.host.polygon.edges.filter((function(e) {

    return e instanceof c.default.Segment
}
)),
r = [],
i.forEach((function(e) {

    e = t.snapOptions(e, n),
    r.push.apply(r, s(e))
}
)),
r.sort((function(e, t) {

    return e.distance - t.distance
}
)),
(i = r.shift())  &&  (i.distance > this.snapDistance  ||  (this.displaySnap(i.edgeFrom.start, i.edgeFrom.end),
this.displaySnap(i.snapEdge.start, i.snapEdge.end),
i.snapPt  &&  this.displayCircleSnap(i.snapPt),
this.currSnapOption = i)))
}
,
g.prototype.mousedone = function(e) {

    var t;
    h.prototype.mousedone.call(this, e),
    this.host instanceof f.Frame  &&  this.host.clearCornerStyle(),
    this.hideSnaps(),
    this.currSnapOption  &&  (this.snap(this.currSnapOption),
    this.host instanceof f.Frame  &&  (t = this.host.tCornerConnector)  &&  this.host.tCornerStyle()),
    this.view.shapeManager.refreshWalls(),
    this.refreshDim(t),
    this.view.mometoManager.checkPoint()
}
,
g.prototype.refreshDim = function(e) {

    var t = this;
    this.view.shapeManager.shapem.forEach((function(e) {

        e.dim.updatePoly(),
        e.dim.draw(t.view)
    }
)),
e  &&  (e.dimForWidth.position = p.Direction.Up,
e.updatePoly(),
e.draw(this.view)),
this.view.shapeManager.refreshTotalWidth()
}
,
g.prototype.snap = function(e) {

    e.ptFrom  &&  e.snapPt ? this.rob.drag(c.default.vector(e.ptFrom, e.snapPt)) : (e = e.edgeFrom.distanceTo(e.snapEdge)[1],
    this.rob.drag(c.default.vector(e.start, e.end)))
}
,
g.prototype.snapOptions = function(e, t) {

    var n = this
    ,
    r = [];
    return t.forEach((function(t) {

        var i = t.polygon.edges;
        if (t instanceof f.Connector) {

            var a = t.tCornerEdge;
            if (u.Utils.isParallel(a, e)  &&  0 < t.polygon.intersect(e).length)
            return a = n.tCornerSnapPt(e, a),
            void r.push(o(o({

                edgeFrom: e,
                snapTarget: t,
                snapEdge: t.tCornerEdge
            }, a), {

            distance: 0
        }))
}
i.forEach((function(i) {

    var a;
    i instanceof c.default.Segment  &&  u.Utils.isParallel(i, e)  &&  (a = n.findSnapPt(e, i),
    r.push(o(o({

        edgeFrom: e,
        snapTarget: t,
        snapEdge: i
    }, a), {

    distance: e.distanceTo(i)[0]
})))
}
))
}
)),
r
}
,
g.prototype.tCornerSnapPt = function(e, t) {

    return e = [e.start,
        e.end],
    t = [t.start,
        t.end],
    {

        ptFrom: e.sort((function(e, t) {

            return e.y - t.y
        }
))[0],
snapPt: t.sort((function(e, t) {

    return e.y - t.y
}
))[0]
}
}
,
g.prototype.findSnapPt = function(e, t) {

    t = [c.default.segment(e.start, t.start),
        c.default.segment(e.start, t.end),
        c.default.segment(e.end, t.start),
        c.default.segment(e.end, t.end)],
    t.sort((function(e, t) {

        return e.length - t.length
    }
));
var n,
r;
t = t.shift();
return t  &&  t.length < this.snapDistance  &&  (n = t.start,
r = t.end),
{

    ptFrom: n,
    snapPt: r
}
}
,
i = g;
function g(e) {

    var t = h.call(this, d.ToolType.editDragRobot, e)  ||  this;
    return t.view = e,
    t.prevPt = new c.default.Point,
    t.snapDistance = 80,
    t
}
t.EditDragRobotTool = i
}
