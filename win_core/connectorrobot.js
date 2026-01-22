/**
 * Module: ConnectorRobot
 * Original ID: 402
 * Exports: ConnectorRobot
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
t.ConnectorRobot = void 0;
var a,
s = o(n(0)),
l = n(5),
h = (o = n(66),
n(10)),
c = n(8),
u = n(1),
p = n(2);
a = o.BaseRobot,
i(d, a),
d.prototype.create = function(e) {

    this.shapes = [];
    var t = new u.WinPolygon
    ,
    n = this.rsize
    ,
    r = e.outerEdges[0]
    ,
    i = s.default.vector(0 - r.start.x, 0 - r.start.y)
    ,
    o = r.end.translate(i)
    ,
    a = s.default.vector(r.end.x - r.start.x, r.end.y - r.start.y).rotate90CW().normalize()
    ,
    h = a.multiply(n / 2)
    ,
    d = s.default.line(o.translate(h), s.default.point().translate(h))
    ,
    f = a.multiply(-n / 2);
    i = s.default.line(o.translate(f), s.default.point().translate(f)),
    h = s.default.vector(r.end.x - r.start.x, r.end.y - r.start.y).normalize(),
    o = h.multiply(n / 2),
    f = s.default.line(s.default.point(a.x, a.y).translate(o), s.default.point(o.x, o.y)),
    o = h.multiply(-n / 2),
    a = s.default.line(s.default.point(a.x, a.y).translate(o), s.default.point(o.x, o.y)),
    o = d.intersect(f)[0],
    d = d.intersect(a)[0],
    f = i.intersect(f)[0],
    a = i.intersect(a)[0];
    t.add(s.default.segment(o, d)),
    t.add(s.default.segment(d, a)),
    t.add(s.default.segment(a, f)),
    t.doneSmart(),
    f = e.polygon.box.center,
    e = r.length,
    r = p.Utils.vecDirPt(h, e / 2 - n / 2, f),
    r = t.clone().translate(s.default.vector(r.x, r.y)),
    this.shapes[0] = r,
    this.vshapes[0] = c.Artisan.recycleShape(r, this.view),
    this.vshapes[0].setAttr("data", {

        poly: r,
        fcolor: p.ShapeColor.dragRobot,
        drag: !0,
        isMiddleShape: !1,
        cornerEdgeIndex: 0
    }),
this.vshapes[0].setAttr("robot", this),
this.vshapes[0].setAttr("tool", l.ToolType.editConnectorRobot),
f = p.Utils.vecDirPt(h.multiply(-1), e / 2 - n / 2, f),
f = t.clone().translate(s.default.vector(f.x, f.y)),
this.shapes[1] = f,
this.vshapes[1] = c.Artisan.recycleShape(f, this.view),
this.vshapes[1].setAttr("data", {

    poly: f,
    fcolor: p.ShapeColor.dragRobot,
    drag: !0,
    isMiddleShape: !1,
    cornerEdgeIndex: 2
}),
this.vshapes[1].setAttr("robot", this),
this.vshapes[1].setAttr("tool", l.ToolType.editConnectorRobot)
}
,
d.prototype.attach = function(e) {

    var t = this;
    this.hide(),
    this.create(e),
    this.hostShape = e,
    this.vshapes.forEach((function(n) {

        var r = e.polygon.box.center
        , i = t.getMatrix(r);
        r = n.getTransform();
        r.m[0] = i.a,
        r.m[1] = i.b,
        r.m[2] = i.c,
        r.m[3] = i.d,
        r.m[4] = i.tx,
        r.m[5] = i.ty,
        n._setTransform(r.decompose()),
        n.moveToTop(),
        n.show()
    }
))
}
,
d.prototype.translate = function(e) {

    0 < this.shapes.length  &&  this.shapes.forEach((function(t) {

        t.translate(e)
    }
))
}
,
d.prototype.dragLength = function(e, t, n, r) {

    var i;
    void 0  ! ==   this.hostShape  &&  (i = this.hostShape.centerEdge,
    i = s.default.vector(i.start, i.end),
    n = n.projectionOn(i),
    (i = this.hostShape.polygon.edges)[t] = i[t].translate(n),
    h.Frametify.edgeIntersection(i, t),
    h.Frametify.edgeIntersection(i, (t - 1 + i.length) % i.length),
    i = this.hostShape.polygon.cloneWith(i),
    e.translate(n),
    this.hostShape.updatePoly(i),
    this.hostShape.draw(r),
    this.cpt = this.hostShape.polygon.box.center.clone(),
    this.attach(this.hostShape))
}
,
d.prototype.getMatrix = function(e) {

    if (!this.hostShape)
    return s.default.matrix(1, 0, 0, 1, 0, 0);
    var t = p.Utils.applyMatrixMultiply(this.hostShape.getParentMatrices())
    ,
    n = e.transform(t);
    t = n.x - e.x,
    e = n.y - e.y;
    return s.default.matrix(1, 0, 0, 1, t, e)
}
,
d.prototype.hitTest = function(e) {

    if (0   == =  this.vshapes.length  ||  !this.vshapes[0].isVisible())
    return !1;
    var t = !1
    ,
    n = this.hostShape ? this.getMatrix(this.hostShape.polygon.box.center) : s.default.matrix(1, 0, 0, 1, 0, 0);
    return this.shapes.forEach((function(r) {

        r.clone().transform(n).contains(e)  &&  (t = !0)
    }
)),
this.vshapes.forEach((function(e) {

    p.DisplayUtils.highlight(t, e)
}
)),
t
}
,
i = d;
function d(e) {

    var t = a.call(this, e)  ||  this;
    return t.view = e,
    t
}
t.ConnectorRobot = i
}
