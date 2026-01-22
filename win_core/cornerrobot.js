/**
 * Module: CornerRobot
 * Original ID: 401
 * Exports: CornerRobot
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
t.CornerRobot = void 0;
var s,
l = a(n(0)),
h = n(5),
c = (a = n(66),
n(10)),
u = n(8),
p = n(2),
d = n(1);
s = a.BaseRobot,
i(f, s),
f.prototype.create = function(e) {

    this.shapes = [];
    var t = new d.WinPolygon
    ,
    n = this.rsize
    ,
    r = e.outerEdges[0]
    ,
    i = l.default.vector(0 - r.start.x, 0 - r.start.y)
    ,
    o = r.end.translate(i)
    ,
    a = l.default.vector(r.end.x - r.start.x, r.end.y - r.start.y).rotate90CW().normalize()
    ,
    s = a.multiply(n / 2)
    ,
    c = l.default.line(o.translate(s), l.default.point().translate(s))
    ,
    f = a.multiply(-n / 2);
    i = l.default.line(o.translate(f), l.default.point().translate(f)),
    s = l.default.vector(r.end.x - r.start.x, r.end.y - r.start.y).normalize(),
    o = s.multiply(n / 2),
    f = l.default.line(l.default.point(a.x, a.y).translate(o), l.default.point(o.x, o.y)),
    o = s.multiply(-n / 2),
    a = l.default.line(l.default.point(a.x, a.y).translate(o), l.default.point(o.x, o.y)),
    o = c.intersect(f)[0],
    c = c.intersect(a)[0],
    f = i.intersect(f)[0],
    a = i.intersect(a)[0];
    t.add(l.default.segment(o, c)),
    t.add(l.default.segment(c, a)),
    t.add(l.default.segment(a, f)),
    t.doneSmart(),
    this.shapes[0] = t,
    this.vshapes[0] = u.Artisan.recycleShape(t, this.view),
    this.vshapes[0].setAttr("data", {

        poly: t,
        fcolor: p.ShapeColor.dragRobot,
        drag: !0,
        isMiddleShape: !0
    }),
this.vshapes[0].setAttr("robot", this),
this.vshapes[0].setAttr("tool", h.ToolType.editCornerRobot),
f = e.polygon.box.center,
e = r.length,
r = p.Utils.vecDirPt(s, e / 2 - n / 2, f),
r = t.clone().translate(l.default.vector(r.x, r.y)),
this.shapes[1] = r,
this.vshapes[1] = u.Artisan.recycleShape(r, this.view),
this.vshapes[1].setAttr("data", {

    poly: r,
    fcolor: p.ShapeColor.dragRobot,
    drag: !0,
    isMiddleShape: !1,
    cornerEdgeIndex: 2,
    stroke: p.ShapeColor.windowStrokeColor,
    strokeWidth: u.DrawParams.Ins.windowStrokeWidth
}),
this.vshapes[1].setAttr("robot", this),
this.vshapes[1].setAttr("tool", h.ToolType.editCornerRobot),
f = p.Utils.vecDirPt(s.multiply(-1), e / 2 - n / 2, f),
f = t.clone().translate(l.default.vector(f.x, f.y)),
this.shapes[2] = f,
this.vshapes[2] = u.Artisan.recycleShape(f, this.view),
this.vshapes[2].setAttr("data", {

    poly: f,
    fcolor: p.ShapeColor.dragRobot,
    drag: !0,
    isMiddleShape: !1,
    cornerEdgeIndex: 0
}),
this.vshapes[2].setAttr("robot", this),
this.vshapes[2].setAttr("tool", h.ToolType.editCornerRobot)
}
,
f.prototype.attach = function(e) {

    var t = this;
    this.hide(),
    this.create(e);
    var n = (this.hostShape = e).polygon.box.center;
    void 0   == =  this.cpt  &&  (this.cpt = l.default.point(),
    this.cpt.x = n.x,
    this.cpt.y = n.y),
    n = l.default.vector(this.cpt.x, this.cpt.y),
    this.shapes[0].translate(n),
    this.vshapes.reverse().forEach((function(n) {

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
f.prototype.translate = function(e) {

    void 0  ! ==   this.cpt  &&  (this.cpt.x = this.cpt.x + e.x,
    this.cpt.y = this.cpt.y + e.y),
    0 < this.shapes.length  &&  this.shapes.forEach((function(t) {

        t.translate(e)
    }
))
}
,
f.prototype.drag = function(e, t) {

    var n = this.hostShape
    ,
    r = n.centerEdge
    ,
    i = (l.default.line(r.start, r.end),
    l.default.vector(r.start, r.end))
    ,
    a = e.projectionOn(i)
    ,
    s = 1
    ,
    h = n.polygon.box.center
    ,
    c = this.shapes[0].box.center;
    if (l.default.point(c.x + a.x, c.y + a.y).distanceTo(h)[0]  <=  15)
    a = (e = l.default.vector(h.x - c.x, h.y - c.y)).projectionOn(i),
    s = 0;
    else {

        var u = p.Utils.lineDirPt(r, this.rsize / 2, r.start)
        ,
        g = p.Utils.lineDirPt(l.default.segment(r.end, r.start), this.rsize / 2, r.end)
        ,
        y = (e = l.default.point(c.x + a.x, c.y + a.y),
        void 0);
        if (r.contains(e) ? ((y = e).distanceTo(r.start)[0]  <=  this.rsize / 2  &&  (y = u),
        e.distanceTo(r.end)[0]  <=  this.rsize / 2  &&  (y = g)) : y = r.start.distanceTo(e)[0] < r.end.distanceTo(e)[0] ? u : g,
        (a = l.default.vector(c, y)).equalTo(l.default.vector(0, 0)))
        return;
        c = l.default.vector(h, y),
        h = c.length,
        y = (i.length - this.rsize) / 2,
        c.normalize().equalTo(i.normalize()) ? 0  !=  y  &&  (s = -h / y) : 0  !=  y  &&  (s = h / y)
    }
y = o(f.getSkewInfo(s, this.hostShape), 3),
s = y[0],
y[1],
y = y[2],
this.cpt.x  +=  a.x,
this.cpt.y  +=  a.y,
this.shapes[0].translate(a),
n.skewCornerFrame(s, y, t, d.SkewPartEnum.Body),
n.updatePoly(n.polygon),
n.draw(this.view),
this.attach(this.hostShape)
}
,
f.prototype.dragLength = function(e, t, n, r) {

    var i;
    void 0  ! ==   this.hostShape  &&  (i = this.hostShape.centerEdge,
    i = l.default.vector(i.start, i.end),
    n = n.projectionOn(i),
    (i = this.hostShape.polygon.edges)[t] = i[t].translate(n),
    c.Frametify.edgeIntersection(i, t),
    c.Frametify.edgeIntersection(i, (t - 1 + i.length) % i.length),
    i = this.hostShape.polygon.cloneWith(i),
    e.translate(n),
    this.hostShape.updatePoly(i),
    this.hostShape.draw(r),
    this.cpt = this.hostShape.polygon.box.center.clone(),
    this.attach(this.hostShape))
}
,
f.getSkewInfo = function(e, t) {

    return [f.getAngleFromPortion(e, t),
        e = t.hostFramePos   == =  d.hostFramePos.right ? -e * Math.PI / 4 : e * Math.PI / 4,
        Math.tan(e)]
}
,
f.prototype.getMatrix = function(e) {

    if (!this.hostShape)
    return l.default.matrix(1, 0, 0, 1, 0, 0);
    var t = p.Utils.applyMatrixMultiply(this.hostShape.getParentMatrices())
    ,
    n = e.transform(t);
    t = n.x - e.x,
    e = n.y - e.y;
    return l.default.matrix(1, 0, 0, 1, t, e)
}
,
f.prototype.hitTest = function(e) {

    if (0   == =  this.vshapes.length  ||  !this.vshapes[0].isVisible())
    return !1;
    var t = !1
    ,
    n = this.hostShape ? this.getMatrix(this.hostShape.polygon.box.center) : l.default.matrix(1, 0, 0, 1, 0, 0);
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
f.getAngleFromPortion = function(e, t) {

    var n = (Math.PI + -e * Math.PI / 2) / Math.PI * 180;
    return p.Utils.isSegVertical(t.centerEdge)  &&  t.centerEdge.start.y < t.centerEdge.end.y ? (Math.PI + e * Math.PI / 2) / Math.PI * 180 : n
}
,
f.getPortionFromAngle = function(e, t) {

    return e = -2 * (e / 180 * Math.PI - Math.PI) / Math.PI,
    p.Utils.isSegVertical(t.centerEdge)  &&  t.centerEdge.start.y < t.centerEdge.end.y ? -e : e
}
,
f.prototype.updateByPortion = function(e) {

    var t = this.hostShape
    ,
    n = t.polygon.box.center
    ,
    r = t.centerEdge
    ,
    i = t.centerEdge;
    i = l.default.vector(i.start, i.end),
    e = (r.length - this.rsize) / 2 * -e;
    this.cpt = p.Utils.vecDirPt(i, e, n),
    this.hide(),
    this.create(t)
}
,
i = f;
function f(e) {

    var t = s.call(this, e)  ||  this;
    return t.view = e,
    t
}
t.CornerRobot = i
}
