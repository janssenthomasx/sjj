/**
 * Module: Wall
 * Original ID: 396
 * Exports: Wall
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
s = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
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
t.Wall = void 0;
var h,
c = l(n(0)),
u = n(5),
p = n(65),
d = n(8),
f = n(2),
g = n(11),
y = n(1);
h = y.Shape,
i(m, h),
Object.defineProperty(m.prototype, "box", {

    get: function() {

        return this.dimForHeight.box.merge(this.polygon.box)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "dims", {

    get: function() {

        return [this.dimForWidth, this.dimForHeight]
    },
enumerable: !1,
configurable: !0
}),
m.prototype.onEditHeight = function(e) {

    var t = this.polygon.box
    ,
    n = t.ymax - t.ymin
    ,
    r = t.center.y;
    t = this.besideFrame(g.Direction.Up) ? -1 : 1;
    this.polygon.translate(c.default.vector(0, -r)),
    this.polygon.transform((new c.default.Matrix).scale(1, e / n)),
    this.polygon.translate(c.default.vector(0, r + (e - n) / 2 * t)),
    this.updatePoly(),
    this.draw(this.view),
    this.view.shapeManager.updateAllDimToGround(),
    this.view.shapeManager.refreshDimStatus(),
    this.view.refresh()
}
,
m.prototype.onEditWidth = function(e) {

    var t = this
    ,
    n = this.polygon.box
    ,
    r = n.xmax - n.xmin
    ,
    i = n.center.x
    ,
    o = this.besideFrame(g.Direction.Right);
    n = o ? -1 : 1,
    o = g.EdgeFinder.Instance.findIndex(o ? g.Direction.Left : g.Direction.Right, this.polygon),
    o = new g.FrameUtil(this.view).getWallEdgeConnectedComponents(this, o);
    this.polygon.translate(c.default.vector(-i, 0)),
    this.polygon.transform((new c.default.Matrix).scale(e / r, 1)),
    this.polygon.translate(c.default.vector(i + (e - r) / 2 * n, 0)),
    this.updatePoly(),
    this.draw(this.view);
    var a = c.default.vector((e - r) * n, 0);
    o.forEach((function(e) {

        e.translate(a),
        e instanceof y.Frame  &&  e.sashManager.sashes.forEach((function(e) {

            e.opened  &&  e.draw(t.view)
        }
))
}
)),
o.filter((function(e) {

    return e instanceof y.CornerJoiner
}
)).forEach((function(e) {

    return e.skewFrame(t.view)
}
)),
this.view.shapeManager.updateAllDimToGround(),
this.view.shapeManager.refreshDimStatus(),
y.TopView.optimize(this.view.shapeManager.shapem)
}
,
m.prototype.besideFrame = function(e) {

    e = g.EdgeFinder.Instance.findIndex(e, this.polygon);
    var t = this.polygon.edge(e);
    return this.view.shapeManager.shapem.map((function(e) {

        return e.polygon
    }
)).some((function(e) {

    return g.EdgeFinder.Instance.isPolygonConnectedWithEdge(t, e)
}
))
}
,
m.prototype.hitWall = function(e, t) {

    return this.selected = this.polygon.contains(e),
    this.selected ? this.joint.attachTo(this) : this.joint.hide(),
    this.selected
}
,
m.prototype.delete = function(e) {

    return !!this.selected  &&  (this.hideAssist(),
    this.remove(),
    !0)
}
,
m.prototype.draw = function(e) {

    var t;
    void 0   == =  this.gshape  &&  (t = this.parent ? this.parent.gshape : void 0,
    this.gshape = d.Artisan.recycleGroup(e.activeLayer, t),
    this.gshape.setAttr("data", {
    }),
this.gshape.setAttr("robot", this)),
this.gshape.moveToBottom(),
void 0   == =  this.vshape  &&  (this.vshape = d.Artisan.recycleShape(this.polygon, e),
this.gshape.add(this.vshape)),
this.vshape.setAttr("data", {

    poly: this.polygon,
    fcolor: f.FillPatternType.Brick,
    stroke: "#B7B1AB",
    strokeWidth: 0,
    drag: !1,
    holes: this.holes
}),
this.vshape.setAttr("robot", this),
this.vshape.setAttr("tool", u.ToolType.editWallDragRobot),
this.children.forEach((function(t) {

    return t.draw(e)
}
))
}
,
Object.defineProperty(m.prototype, "isBackground", {

    get: function() {

        return 0 < this.coverComponents.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(m.prototype, "coverComponents", {

    get: function() {

        var e = this
        , t = this.view.shapeManager;
        return a(t.shapem, t.connectors, t.cornerJoiners, t.walls).filter((function(t) {

            return t  ! ==   e  &&  e.polygon.polygon.contains(t.polygon.polygon)
        }
))
},
enumerable: !1,
configurable: !0
}),
m.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e);
    var t = this.polygon.orientation
    ,
    n = this.coverComponents;
    e = 0 < n.length;
    this.bottomMarginDim.hidden = this.leftMarginDim.hidden = this.rightMarginDim.hidden = this.totalHeightDim.hidden = !e,
    e ? (this.holes = n.map((function(e) {

        var n = e.polygon.clone();
        n = (n = e.polygon.isSimpleClosed ? n : e.polygon.boundary).orientation  ! ==   t ? n.polygon : n.polygon.reverse(),
        n = Array.from(Array.from(n.faces)[0].edges).map((function(e) {

            return e.shape
        }
));
return {

    style: y.HoleStyle.Custom,
    edges: n
}
}
)),
e = d.DrawParams.Ins.dimFontSize / 120 * 90,
this.updateBottomMarginDim(n, e),
this.updateLeftMarginDim(n, e),
this.updateRightMarginDim(n, e),
this.updateTotalHeightDim(e),
this.dimForHeight.hidden = this.dimForWidth.hidden = !0) : this.holes = [],
this.bottomMarginDim.updatePoly(),
this.leftMarginDim.updatePoly(),
this.rightMarginDim.updatePoly(),
this.totalHeightDim.updatePoly(),
this.dims.forEach((function(e) {

    return e.updatePoly()
}
))
}
,
m.prototype.updateBottomMarginDim = function(e, t) {

    var n = this;
    t = c.default.vector(t, 0),
    t = this.polygon.box.high.translate(t),
    e = Math.max.apply(Math, a(e.map((function(e) {

        return e.polygon.box.high.y
    }
))));
this.bottomMarginDim.from = c.default.point(t.x, e),
this.bottomMarginDim.to = t,
c.default.Utils.EQ_0(this.bottomMarginDim.value)  &&  (this.bottomMarginDim.hidden = !0),
this.bottomMarginDim.onEdit = function(e, t) {

    var r = g.EdgeFinder.Instance.findIndex(g.Direction.Up, n.polygon);
    n.polygon = n.polygon.dragEdge(r, c.default.vector(0, e - t)),
    n.updatePoly(),
    n.draw(n.view)
}
}
,
m.prototype.updateLeftMarginDim = function(e, t) {

    var n = this
    ,
    r = c.default.vector(0, t);
    t = this.polygon.box,
    e = Math.min.apply(Math, a(e.map((function(e) {

        return e.polygon.box.xmin
    }
)))),
r = c.default.point(t.xmin, t.ymax).translate(r);
this.leftMarginDim.from = r,
this.leftMarginDim.to = c.default.point(e, r.y),
c.default.Utils.EQ_0(this.leftMarginDim.value)  &&  (this.leftMarginDim.hidden = !0),
this.leftMarginDim.onEdit = function(e, t) {

    var r = g.EdgeFinder.Instance.findIndex(g.Direction.Left, n.polygon);
    n.polygon = n.polygon.dragEdge(r, c.default.vector(e - t, 0).invert()),
    n.updatePoly(),
    n.draw(n.view)
}
}
,
m.prototype.updateRightMarginDim = function(e, t) {

    var n = this
    ,
    r = c.default.vector(0, t);
    t = this.polygon.box,
    e = Math.max.apply(Math, a(e.map((function(e) {

        return e.polygon.box.xmax
    }
)))),
r = c.default.point(t.xmax, t.ymax).translate(r);
this.rightMarginDim.from = r,
this.rightMarginDim.to = c.default.point(e, r.y),
c.default.Utils.EQ_0(this.rightMarginDim.value)  &&  (this.rightMarginDim.hidden = !0),
this.rightMarginDim.onEdit = function(e, t) {

    var r = g.EdgeFinder.Instance.findIndex(g.Direction.Right, n.polygon);
    n.polygon = n.polygon.dragEdge(r, c.default.vector(e - t, 0)),
    n.updatePoly(),
    n.draw(n.view)
}
}
,
m.prototype.updateTotalHeightDim = function(e) {

    var t = this
    ,
    n = c.default.vector(-e, 0);
    e = this.polygon.box;
    this.totalHeightDim.from = c.default.point(e.xmin, e.ymax).translate(n),
    this.totalHeightDim.to = c.default.point(e.xmin, e.ymin).translate(n),
    c.default.Utils.EQ_0(this.totalHeightDim.value)  &&  (this.totalHeightDim.hidden = !0),
    this.totalHeightDim.onEdit = function(e, n) {

        var r = g.EdgeFinder.Instance.findIndex(g.Direction.Down, t.polygon);
        t.polygon = t.polygon.dragEdge(r, c.default.vector(0, e - n).invert()),
        t.updatePoly(),
        t.draw(t.view)
    }
}
,
m.prototype.translate = function(e) {

    this.polygon.translate(e),
    this.joint.translate(e),
    this.dims.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
m.prototype.hideAssist = function() {

    this.joint.hide()
}
,
m.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    h.prototype.recycle.call(this, !0),
    void 0  ! ==   this.vshape  &&  this.vshape.visible()  &&  (this.vshape.hide(),
    this.vshape.moveTo(this.vshape.getLayer()),
    this.vshape = void 0)
}
,
m.prototype.toJSON = function() {

    return {

        type: this.type,
        polygon: this.polygon.toJSON(),
        dim: this.dimForHeight.toJSON(),
        dimW: this.dimForWidth.toJSON()
    }
}
,
m.prototype.deserialize = function(e, t) {

    this.polygon = y.PolyParser.parse(e.polygon),
    this.dimForHeight.deserialize(e.dim),
    e.dimW  &&  this.dimForWidth.deserialize(e.dimW),
    this.updatePoly(),
    this.draw(t)
}
,
m.prototype.snapEdge = function(e, t, n) {

    var r,
    i;
    if (!(n instanceof m  &&  n.id   == =  this.id))
    try {

        for (var o = s(this.polygon.edges), a = o.next(); !a.done; a = o.next()) {

            var l = a.value;
            if (l instanceof c.default.Segment  &&  f.Utils.canSnap(e, l, t))
            return l
        }
} catch (e) {

r = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (r)
throw r.error
}
}
}
,
m.prototype.snapVertex = function(e, t) {

    var n,
    r;
    if (t  ! ==   this.id) {

        t = this.polygon.edges;
        try {

            for (var i = s(t), o = i.next(); !o.done; o = i.next()) {

                var a = o.value;
                if (a.start.distanceTo(e)[0] < d.DrawParams.Ins.snapVertex)
                return a.start
            }
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n)
throw n.error
}
}
}
}
,
m.prototype.snapToFrame = function(e) {

    var t,
    n,
    r = e.polygon.edges;
    try {

        for (var i = s(r), o = i.next(); !o.done; o = i.next()) {

            var a = o.value;
            if (a instanceof c.default.Segment) {

                var l = this.snapEdge(a, a.middle());
                if (l  &&  f.Utils.isZero(l.middle().distanceTo(a)[0]))
                return l
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
}
,
i = m;
function m(e, t) {

    return e = h.call(this, y.ShapeType.Wall, e)  ||  this,
    e.view = t,
    e.selected = !1,
    e.holes = [],
    e.joint = new p.WallEdgeJointRobot(t),
    e.dimForHeight = new y.SizeDim(e),
    e.dimForWidth = new y.SizeDim(e, !1, !0),
    e.bottomMarginDim = new y.Dimension(e),
    e.leftMarginDim = new y.Dimension(e),
    e.rightMarginDim = new y.Dimension(e),
    e.totalHeightDim = new y.Dimension(e),
    e
}
t.Wall = i
}
