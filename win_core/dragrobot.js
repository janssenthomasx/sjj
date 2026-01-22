/**
 * Module: DragRobot
 * Original ID: 397
 * Exports: DragRobot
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
t.DragRobot = void 0;
var a,
s = o(n(0)),
l = (o = n(66),
n(8)),
h = n(5),
c = n(1),
u = n(2);
a = o.BaseRobot,
i(p, a),
p.prototype.attachTo = function(e) {

    a.prototype.attachTo.call(this, e)
}
,
p.prototype.hide = function() {

    this.vshapes[0].hide()
}
,
p.prototype.attach = function(e) {

    var t = (this.hostShape = e).polygon.edge(0).start;
    u.ShapeHelper.restoreShapeMatrix(this.vshapes[0]);
    var n = this.rsize;
    e = this.shapes[0].edges,
    n = s.default.point(t.x - n / 5 - n / 2, t.y - n / 5 - n / 2),
    e = s.default.point(e[0].middle().x, e[1].middle().y),
    n = s.default.vector(e, n);
    this.shapes[0].translate(n),
    this.vshapes[0].moveToTop(),
    this.vshapes[0].show()
}
,
p.prototype.hitBar = function(e) {

    return !!this.vshapes[0].isVisible()  &&  (e = this.shapes[0].contains(e),
    u.DisplayUtils.highlight(e, this.vshapes[0]),
    e)
}
,
p.prototype.drag = function(e) {

    void 0  ! ==   this.hostShape  &&  (this.hostShape.translate(e),
    this.hostShape.draw(this.view))
}
,
Object.defineProperty(p.prototype, "visualObj", {

    get: function() {

        return this.vshapes[0]
    },
enumerable: !1,
configurable: !0
}),
p.prototype.createDragShape = function(e) {

    var t = 1.8 * e
    ,
    n = .23 * t
    ,
    r = n
    ,
    i = .16 * t;
    e = (2 * r - (t - 2 * n - 2 * i)) / 2;
    return c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-r, n), s.default.vector(e, 0), s.default.vector(0, i), s.default.vector(-i, 0), s.default.vector(0, -e), s.default.vector(-n, r), s.default.vector(n, r), s.default.vector(0, -e), s.default.vector(i, 0), s.default.vector(0, i), s.default.vector(-e, 0), s.default.vector(r, n), s.default.vector(r, -n), s.default.vector(-e, 0), s.default.vector(0, -i), s.default.vector(i, 0), s.default.vector(0, e), s.default.vector(n, -r), s.default.vector(-n, -r), s.default.vector(0, e), s.default.vector(-i, 0), s.default.vector(0, -i), s.default.vector(e, 0)], s.default.point(0, -t / 2))
}
,
i = p;
function p(e) {

    var t = a.call(this, e)  ||  this;
    return t.view = e,
    t.shapes[0] = t.createDragShape(t.rsize),
    t.vshapes[0] = l.PolyCraft.create(t.shapes[0], e),
    t.vshapes[0].setAttr("data", {

        poly: t.shapes[0],
        fcolor: u.ShapeColor.dragRobot,
        drag: !0
    }),
t.vshapes[0].name("stub"),
t.vshapes[0].setAttr("tool", h.ToolType.editDragRobot),
t.vshapes[0].hide(),
e.activeLayer.add(t.vshapes[0]),
t
}
t.DragRobot = i
}
