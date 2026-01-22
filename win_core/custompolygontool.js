/**
 * Module: CustomPolygonTool
 * Original ID: 143
 * Exports: CustomPolygonTool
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
t.CustomPolygonTool = void 0;
var l,
h = s(n(55)),
c = s(n(0)),
u = n(60),
p = n(1),
d = n(2),
f = n(5),
g = n(8);
l = f.Tool,
i(y, l),
y.prototype.mousedown = function(e) {

    l.prototype.mousedown.call(this, e),
    this.toolStep   == =  f.ToolStep.None  &&  (this.snapGridPoint(),
    this.firstPt = this.curPt,
    this.toolStep = f.ToolStep.Start)
}
,
y.prototype.mousemove = function(e) {

    l.prototype.mousemove.call(this, e),
    this.toolStep   == =  f.ToolStep.Start  &&  (this.adjustCurPt(e.shiftKey),
    this.drawAux(this.appendAuxEdge(this.curPt)),
    this.closedToStart(this.curPt)  &&  0 < this.aux.edges.length ? (this.hideSnaps(),
    this.displayCircleSnap(this.firstPt)) : (this.hideSnaps(),
    e = this.getSnapGridPoint(),
    this.displayCircleSnap(e, 10 / this.view.canvas.scaleX())))
}
,
y.prototype.getSnapGridPoint = function() {

    var e = this.gridInterval / this.view.canvas.scaleX()
    ,
    t = function(t) {

        return [Math.floor(t / e),
            Math.ceil(t / e)]
    }
,
n = o(t(this.curPt.x), 2)
,
r = n[0]
,
i = n[1];
n = c.default.point();
return Math.abs(this.curPt.x - r * e)  >=  Math.abs(this.curPt.x - i * e) ? n.x = i * e : n.x = r * e,
r = o(t(this.curPt.y), 2),
t = r[0],
r = r[1],
Math.abs(this.curPt.y - t * e)  >=  Math.abs(this.curPt.y - r * e) ? n.y = r * e : n.y = t * e,
n
}
,
y.prototype.snapGridPoint = function() {

    this.curPt = this.getSnapGridPoint()
}
,
y.prototype.mouseup = function(e) {

    l.prototype.mouseup.call(this, e),
    this.adjustCurPt(e.shiftKey),
    this.snapGridPoint();
    var t = this.closedToStart(this.curPt);
    if (t  &&  this.aux.edges.length < 2)
    return this.drawAux(this.aux),
    void this.hideSnaps();
    e = t ? this.firstPt : this.curPt,
    this.aux = this.appendAuxEdge(e),
    this.drawAux(this.aux),
    t  &&  (this.view.shapeManager.add(this.aux),
    (t = this.view.shapeManager.shapem[this.view.shapeManager.shapem.length - 1]).showExtraDimAngle(!1),
    t.extraDimManager.draw(this.view),
    this.restart())
}
,
y.prototype.restart = function() {

    l.prototype.restart.call(this),
    this.recyleAux(),
    this.hideSnaps(),
    this.view.toolManager.releaseTool()
}
,
y.prototype.adjustCurPt = function(e) {

    e  &&  (e = 0 < (e = this.aux.edges).length ? e[e.length - 1].end : this.firstPt,
    Math.abs(e.x - this.curPt.x) < Math.abs(e.y - this.curPt.y) ? this.curPt = c.default.point(e.x, this.curPt.y) : this.curPt = c.default.point(this.curPt.x, e.y))
}
,
y.prototype.closedToStart = function(e) {

    return e.distanceTo(this.firstPt)[0]  <=  g.DrawParams.Ins.snapVertex
}
,
y.prototype.appendAuxEdge = function(e) {

    var t = this.aux.edges
    ,
    n = 0 < t.length ? t[t.length - 1].end : this.firstPt;
    e = c.default.segment(n, e);
    return new p.WinPolygon(a(t, [e]))
}
,
y.prototype.recyleAux = function() {

    this.vshapeOfAux  &&  (this.vshapeOfAux.hide(),
    this.vshapeOfAux = void 0,
    this.aux = new p.WinPolygon,
    this.view.refresh())
}
,
y.prototype.drawAux = function(e) {

    void 0   == =  this.vshapeOfAux  &&  (this.vshapeOfAux = g.Artisan.recycleShape(e, this.view),
    this.view.activeLayer.add(this.vshapeOfAux)),
    this.vshapeOfAux.setAttr("data", {

        poly: e,
        fcolor: "none",
        stroke: d.ShapeColor.darkMode ? "yellow" : "blue",
        strokeWidth: 15,
        dashed: !1
    }),
this.vshapeOfAux.moveToTop(),
this.view.refresh()
}
,
y.prototype.showGrid = function() {

    var e,
    t = this,
    n = this.view.activeLayer.findOne((function(e) {

        return "auxGrid"   == =  e.attrs.artType
    }
));
void 0   == =  n ? (e = new h.default.Shape({

    artType: "auxGrid",
    sceneFunc: function(e, n) {

        function r(t, n, r, i) {

            null  ! ==   e  &&  (e.beginPath(),
            e.moveTo(t, n),
            e.lineTo(r, i),
            e.stroke())
        }
    e.save(),
    e.strokeStyle = "black",
    e.lineWidth = .5 / t.view.canvas.scaleX();
    for (var i, o = t.gridInterval / t.view.canvas.scaleX(), a = -t.view.canvas.x() / t.view.canvas.scaleX() - .5, s = a + t.view.canvas.width() / t.view.canvas.scaleX(), l = -t.view.canvas.y() / t.view.canvas.scaleY() - .5, h = l + t.view.canvas.height() / t.view.canvas.scaleY(), c = (Math.floor(l / o) - 1) * o, u = (Math.floor(h / o) + 1) * o, p = (Math.floor(a / o) - 1) * o, d = (Math.floor(s / o) + 1) * o, f = c; f  <=  u; f  +=  o)
    r(p, f, d, f);
    for (f = p; f  <=  d; f  +=  o)
    r(f, c, f, u);
    e.restore(),
    i = 5 / t.view.canvas.scaleX(),
    h = "green",
    null  ! ==   e  &&  (e.save(),
    e.fillStyle = h,
    e.beginPath(),
    e.arc(0, 0, i, 0, 2 * Math.PI),
    e.fill(),
    e.restore()),
    s = t.view.canvas.width() / t.view.canvas.scaleX(),
    h = t.view.canvas.height() / t.view.canvas.scaleY(),
    i = a,
    a = l,
    l = 3 / t.view.canvas.scaleX(),
    null  ! ==   e  &&  (e.save(),
    e.lineWidth = l,
    e.strokeStyle = "red",
    r(i, 0, i + s, 0),
    e.strokeStyle = "blue",
    r(0, a, 0, a + h),
    e.restore())
},
stroke: "black",
strokeWidth: g.DrawParams.Ins.strokeWidth,
draggable: !1
}),
this.view.activeLayer.add(e),
this.view.refresh()) : n.show()
}
,
y.prototype.hideGrid = function() {

    var e = this.view.activeLayer.findOne((function(e) {

        return "auxGrid"   == =  e.attrs.artType
    }
));
void 0  ! ==   e  &&  (e.hide(),
this.view.refresh())
}
,
y.prototype.initialTool = function() {

    l.prototype.initialTool.call(this),
    this.showGrid()
}
,
y.prototype.cleanup = function() {

    l.prototype.cleanup.call(this),
    this.hideGrid()
}
,
i = y;
function y(e) {

    var t = l.call(this, u.ToolType.frame_polygon, e)  ||  this;
    return t.gridInterval = 20,
    t.aux = new p.WinPolygon,
    e.canvas.draggable(!1),
    t
}
t.CustomPolygonTool = i
}
