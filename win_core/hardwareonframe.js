/**
 * Module: HardwareOnFrame
 * Original ID: 369
 * Exports: DockSide, HardwareOnFrame, Outside, Inside, Middle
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DockSide = t.HardwareOnFrame = void 0;
var a,
s,
l = o(n(0)),
h = n(5),
c = n(13),
u = n(2),
p = n(11),
d = n(1);
s = d.HardwareOnEdge,
i(f, s),
Object.defineProperty(f.prototype, "_distanceFromBaseline", {

    get: function() {

        var e = this.sash.frameManager.getEdgeWidth(this.edgeIndex)  ||  this.sash.profileSize;
        return this._dockSide   == =  a.Middle ? e / 2 : this._dockSide   == =  a.Inside ? e : 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "edge", {

    get: function() {

        if (-1  ! ==   this._edgeIndex)
        return this.polygon.edge(this._edgeIndex)
    },
enumerable: !1,
configurable: !0
}),
f.prototype.create = function() {

    return this.ignore()  ||  (this.preCreate(),
    this.lockDimToGround ? this.setOffsetByDistanceToGround(this.dim.length) : this.lockDimToSash  &&  this.setOffsetByDistanceToSash(this.dimToSash.length),
    this.createShapes(),
    this.dim.updatePoly(),
    this.dimToSash.updatePoly(),
    this.dimToMid.updatePoly()),
    this
}
,
f.prototype.translate = function(e) {

    s.prototype.translate.call(this, e),
    this.dimToMid.translate(e)
}
,
f.prototype.fixData = function(e) {

    return void 0   == =  (e = s.prototype.fixData.call(this, e)).edgeIndex  &&  (e.edgeIndex = -1),
    e
}
,
f.prototype.computeEdge = function() {

    var e = this.polygon.edges;
    this._ignoreArcEdge  &&  (e = this.polygon.edges.filter((function(e) {

        return e instanceof l.default.Segment
    }
))),
this._edgeIndex = p.EdgeFinder.Instance.findIndex(f.directionByOpenDirection(this.manager.openDirection, this._dockOppositeWithOpenDirection), this.polygon, e)
}
,
f.directionByOpenDirection = function(e, t) {

    void 0   == =  t  &&  (t = !1);
    var n = new Map([[c.OpenDirection.Up, p.Direction.Down], [c.OpenDirection.Down, p.Direction.Up], [c.OpenDirection.Left, p.Direction.Left], [c.OpenDirection.Left_With_Up, p.Direction.Left], [c.OpenDirection.Left_With_Down, p.Direction.Left], [c.OpenDirection.Right, p.Direction.Right], [c.OpenDirection.Right_With_Up, p.Direction.Right], [c.OpenDirection.Right_With_Down, p.Direction.Right]])
    ,
    r = new Map([[c.OpenDirection.Up, p.Direction.Up], [c.OpenDirection.Down, p.Direction.Down], [c.OpenDirection.Left, p.Direction.Right], [c.OpenDirection.Left_With_Up, p.Direction.Right], [c.OpenDirection.Left_With_Down, p.Direction.Right], [c.OpenDirection.Right, p.Direction.Left], [c.OpenDirection.Right_With_Up, p.Direction.Left], [c.OpenDirection.Right_With_Down, p.Direction.Left]]);
    return (t ? r : n).get(e)  ||  p.Direction.Right
}
,
f.prototype.alignTo = function(e, t) {

    (t = void 0  ! ==   t  &&  t)  &&  (this.edgeIndex = e.edgeIndex);
    var n = e.edge.tangentInStart();
    t = this.edge.tangentInStart(),
    t = this.manager.isVertical ? n.x * t.x < 0 : n.y * t.y < 0;
    this.percentOffset = t ? 1 - e.percentOffset : e.percentOffset
}
,
f.prototype.setOffsetByDistanceToGround = function(e) {

    var t = this.edge
    ,
    n = this.top;
    e = l.default.line(n.groundLine.pt.translate(0, -e), l.default.vector(0, 1)).intersect(t)[0];
    return !!e  &&  (this.percentOffset = u.Utils.distanceFromEdgeStart(e, t) / t.length,
    !0)
}
,
f.prototype.setDistanceToGround = function(e, t, n) {

    var r = this;
    void 0   == =  n  &&  (n = !0);
    var i = this.top.view
    ,
    o = this.allHardwaresAlignedWith();
    this.setOffsetByDistanceToGround(e)  &&  (e = this.lockDimToGround,
    this.lockDimToGround = !1,
    this.updatePoly(),
    this.lockDimToGround = e,
    this.draw(i),
    n  &&  o.forEach((function(e) {

        e.setDistanceToGround(r.dim.value, e.dim.value, !1),
        e.updatePoly(),
        e.draw(i)
    }
)),
i.refresh())
}
,
f.prototype.setOffsetByDistanceToSash = function(e) {

    var t = this.edge
    ,
    n = this.manager.sash
    ,
    r = this.hardwareShapeDirection();
    if (n.polygon.isRectangle()  &&  0   == =  r.dot(l.default.vector(0, 1))) {

        var i = l.default.line(l.default.point(n.polygon.box.xmax, 0), l.default.vector(-1, 0));
        if (i = l.default.line(i.pt.translate(-e, 0), l.default.vector(-1, 0)).intersect(t)[0])
        return this.percentOffset = u.Utils.distanceFromEdgeStart(i, t) / t.length,
        !0
    } else if (n = l.default.line(l.default.point(0, n.polygon.box.ymax), l.default.vector(0, 1)),
i = l.default.line(n.pt.translate(0, -e), l.default.vector(0, 1)).intersect(t)[0])
return this.percentOffset = u.Utils.distanceFromEdgeStart(i, t) / t.length,
!0;
return !1
}
,
f.prototype.setDistanceToSash = function(e, t, n) {

    var r = this;
    void 0   == =  n  &&  (n = !0);
    var i = this.top.view
    ,
    o = this.allHardwaresAlignedWith();
    this.setOffsetByDistanceToSash(e)  &&  (e = this.lockDimToSash,
    this.lockDimToSash = !1,
    this.updatePoly(),
    this.lockDimToSash = e,
    this.draw(i),
    n  &&  o.forEach((function(e) {

        e.setDistanceToSash(r.dimToSash.value, e.dimToSash.value, !1),
        e.updatePoly(),
        e.draw(i)
    }
)),
i.refresh())
}
,
f.prototype.move = function(e, t, n) {

    var r = this.topFrame.view;
    void 0  ! ==   t  &&  this.edgeIndex  ! ==   t  &&  (this.edgeIndex = t);
    var i = !1;
    n  &&  (t = n.edge.tangentInStart(),
    n = this.edge.tangentInStart(),
    i = this.manager.isVertical ? t.x * n.x < 0 : t.y * n.y < 0),
    this.percentOffset = i ? 1 - e : e,
    this.updatePoly(),
    this.draw(r)
}
,
f.prototype.cloneFrom = function(e) {

    return s.prototype.cloneFrom.call(this, e),
    this._dockSide = e._dockSide,
    this.dimToMid = new d.DimToMid(this).cloneFrom(e.dimToMid),
    this
}
,
f.prototype.copyCommonSettings = function(e) {

    s.prototype.copyCommonSettings.call(this, e),
    e instanceof f  &&  (this.dimToMid.hidden = e.dimToMid.hidden)
}
,
i = f;
function f() {

    var e = null  ! ==   s  &&  s.apply(this, arguments)  ||  this;
    return e.dimToMid = new d.DimToMid(e),
    e.editTool = h.ToolType.editHardwareOnFrame,
    e._dockOppositeWithOpenDirection = !1,
    e._dockSide = a.Middle,
    e
}
t.HardwareOnFrame = i,
(t = a = t.DockSide  ||  (t.DockSide = {
}))[t.Outside = 0] = "Outside",
t[t.Inside = 1] = "Inside",
t[t.Middle = 2] = "Middle"
}
