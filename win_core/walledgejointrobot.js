/**
 * Module: WallEdgeJointRobot
 * Original ID: 400
 * Exports: WallEdgeJointRobot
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
t.WallEdgeJointRobot = void 0;
var a,
s = o(n(0)),
l = n(5),
h = (o = n(66),
n(1)),
c = n(8),
u = n(2);
a = o.BaseRobot,
i(p, a),
p.prototype.attach = function(e) {

    this.wall = e,
    this.hide(),
    this.createAnchors(),
    this.vshapes.forEach((function(e) {

        e.moveToTop(),
        e.show()
    }
))
}
,
p.prototype.drag = function(e, t, n) {

    e.equalTo(s.default.vector())  ||  (e = n ? this.wall.polygon.dragVertex(t, e, !1) : this.wall.polygon.dragEdge(t, e),
    this.wall.updatePoly(e),
    this.wall.draw(this.view))
}
,
p.prototype.dragTo = function(e, t, n, r) {

    var i;
    void 0   == =  r  &&  (r = !1),
    i = n ? (n = this.wall.polygon.edges[t].start,
    this.wall.polygon.dragVertex(t, s.default.vector(n, e), !1)) : (i = this.wall.polygon.edges[t],
    i = e.projectionOn(s.default.line(i.start, i.end)),
    i = s.default.vector(i, e),
    r  ||  (i = this.roundDragOffset(i)),
    this.wall.polygon.dragEdge(t, i)),
    this.wall.updatePoly(i),
    this.wall.draw(this.view)
}
,
p.prototype.roundDragOffset = function(e) {

    return s.default.vector(Math.round(e.x), Math.round(e.y))
}
,
p.prototype.translate = function(e) {

    this.shapes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
p.prototype.anchorShape = function(e, t) {

    var n = new h.WinPolygon;
    return n.add(s.default.segment(s.default.point(-e / 2, -t / 2), s.default.point(e / 2, -t / 2))),
    n.add(s.default.segment(s.default.point(e / 2, -t / 2), s.default.point(e / 2, t / 2))),
    n.add(s.default.segment(s.default.point(e / 2, t / 2), s.default.point(-e / 2, t / 2))),
    n.doneSmart(),
    n
}
,
p.prototype.createAnchors = function() {

    var e = this;
    this.wall.polygon.edges.forEach((function(t, n) {

        e.createEdgeAnchor(t, n),
        e.createEdgeAnchor(t, n, !0)
    }
))
}
,
p.prototype.createEdgeAnchor = function(e, t, n) {

    var r = (n = void 0  ! ==   n  &&  n) ? this.anchorShape(c.DrawParams.Ins.robotSize, c.DrawParams.Ins.robotSize) : this.anchorShape(3 * c.DrawParams.Ins.robotSize, c.DrawParams.Ins.robotSize)
    ,
    i = n ? e.start : e.middle();
    r.rotate(e.tangentInStart().slope, s.default.point()),
    r.translate(s.default.vector(i.x, i.y)),
    this.shapes.push(r),
    e = c.Artisan.recycleShape(r, this.view),
    e.setAttr("data", {

        poly: r,
        fcolor: u.ShapeColor.dragRobot,
        drag: !0
    }),
e.setAttr("robot", this),
e.setAttr("robData", {

    idx: t,
    vertex: i,
    vertexControl: n,
    hid: this.wall.id
}),
e.setAttr("tool", l.ToolType.editWallEdgeRobot),
this.view.activeLayer.add(e),
this.vshapes.push(e)
}
,
i = p;
function p(e) {

    var t = a.call(this, e)  ||  this;
    return t.view = e,
    t
}
t.WallEdgeJointRobot = i
}
