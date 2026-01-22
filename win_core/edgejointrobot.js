/**
 * Module: EdgeJointRobot
 * Original ID: 398
 * Exports: EdgeJointRobot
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
t.EdgeJointRobot = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(5),
c = (o = n(66),
n(7)),
u = n(1),
p = n(2);
a = o.BaseRobot,
i(d, a),
d.prototype.createAnchor = function(e) {

    this.isCircle = void 0  ! ==   e.polygon.circlePolygon();
    var t,
    n = e.polygon.edges;
    try {

        t = e.polygon.parallelPoly(60, !0).edges
    } catch (n) {

    t = e.polygon.edges
}
for (var r = 0; r < n.length; r++) {

    var i,
    o = n[r],
    a = t[r],
    l = e.polygon.ctlRobs.get(r);
    l  &&  !l.endpoint  ||  (i = this.create(s.default.segment(o.start, a.start), r, !1),
    this.shapes.push(i.shape),
    this.vshapes.push(i.vshape)),
    !e.dragModify  ||  l  &&  !l.arc  ||  (a = this.create(s.default.segment(o.middle(), a.middle()), r, !0),
    this.shapes.push(a.shape),
    this.vshapes.push(a.vshape))
}
}
,
d.prototype.create = function(e, t, n) {

    var r = e.middle()
    ,
    i = this.rsize
    ,
    o = new u.WinPolygon;
    return o.add(s.default.segment(s.default.point(0, 0), s.default.point(i, 0))),
    o.add(s.default.segment(s.default.point(i, 0), s.default.point(i, i))),
    o.add(s.default.segment(s.default.point(i, i), s.default.point(0, i))),
    o.doneSmart(),
    i = o.edges,
    i = s.default.point(i[0].middle().x, i[1].middle().y),
    r = s.default.vector(i, r),
    o.translate(r),
    r = l.Artisan.recycleShape(o, this.view),
    r.setAttr("data", {

        poly: o,
        fcolor: p.ShapeColor.dragRobot,
        drag: this.fm.host.dragModify
    }),
r.setAttr("robot", this),
r.setAttr("robData", {

    arc: n,
    idx: t,
    vertex: e.start,
    hid: this.fm.host.id
}),
r.setAttr("tool", h.ToolType.editEdgeRobot),
this.view.activeLayer.add(r),
{

    shape: o,
    vshape: r
}
}
,
d.prototype.hitBar = function(e) {

    var t = this;
    if (0 < this.vshapes.length  &&  !this.vshapes[0].isVisible())
    return !1;
    this.vshapes.forEach((function(e) {

        return p.DisplayUtils.highlight(!1, e)
    }
));
var n = this.shapes.findIndex((function(n) {

    var r = t.getMatrix(n.box.center);
    return n.clone().transform(r).contains(e)
}
))
,
r = this.vshapes[n];
return -1  ! ==   n  &&  void 0  ! ==   r  &&  (p.DisplayUtils.highlight(!0, r),
r.attrs.robData.arc  ||  this.isCircle  ||  this.view.eventBus.emit({

    type: c.EventType.frame_joint_way,
    payload: new c.FrameJointWay(this.fm, r.attrs.robData.idx, this.view)
}),
!0)
}
,
d.prototype.getMatrix = function(e) {

    var t = p.Utils.applyMatrixMultiply(this.fm.host.topFrame.getParentMatrices())
    ,
    n = e.transform(t);
    t = n.x - e.x,
    e = n.y - e.y;
    return s.default.matrix(1, 0, 0, 1, t, e)
}
,
d.prototype.attach = function(e) {

    var t = this;
    this.hide(),
    this.shapes = [],
    this.vshapes = [],
    this.createAnchor(e),
    this.vshapes.forEach((function(e, n) {

        var r = t.shapes[n].box.center;
        n = t.getMatrix(r),
        r = e.getTransform();
        r.m[0] = n.a,
        r.m[1] = n.b,
        r.m[2] = n.c,
        r.m[3] = n.d,
        r.m[4] = n.tx,
        r.m[5] = n.ty,
        e._setTransform(r.decompose()),
        e.moveToTop(),
        e.show()
    }
))
}
,
d.prototype.drag = function(e, t, n, r, i) {

    void 0   == =  i  &&  (i = s.default.point()),
    n ? this.fm.dragArc(e, t, this.view) : this.fm.dragVertex(e, t, r, this.view, i),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.shapeManager.refreshTotalWidth(),
    this.fm.host instanceof u.Frame  &&  1   == =  this.fm.innerPoly.length  &&  (this.fm.host.showExtraDimAngle(),
    this.fm.host.extraDimManager.draw(this.view)),
    this.attach(this.fm.host)
}
,
i = d;
function d(e, t) {

    var n = a.call(this, t)  ||  this;
    return n.fm = e,
    n.view = t,
    n.isCircle = !1,
    n
}
t.EdgeJointRobot = i
}
