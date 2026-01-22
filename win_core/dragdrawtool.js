/**
 * Module: DragDrawTool
 * Original ID: 45
 * Exports: DragDrawTool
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
t.DragDrawTool = void 0;
var a,
s = o(n(0)),
l = n(8),
h = (o = n(5),
n(2)),
c = n(1);
a = o.Tool,
i(u, a),
Object.defineProperty(u.prototype, "defaultColor", {

    get: function() {

        return h.ShapeColor.darkMode ? "yellow" : "blue"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "fillColor", {

    get: function() {

        return "none"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "strokeColor", {

    get: function() {

        return this.defaultColor
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "strokeWidth", {

    get: function() {

        return 15
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "dashed", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "shouldRelease", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
u.prototype.restart = function() {

    a.prototype.restart.call(this),
    this.shouldRelease  &&  !h.SystemParam.isMobileDevice  &&  this.view.toolManager.releaseTool()
}
,
u.prototype.mousedown = function(e) {

    a.prototype.mousedown.call(this, e),
    this.auxDrawing = !0,
    this.firstPt = this.curPt,
    this.view.shapeManager.hideAssist()
}
,
u.prototype.mousemove = function(e) {

    a.prototype.mousemove.call(this, e),
    this.auxDrawing  &&  (this.makeAux(),
    this.drawAux())
}
,
u.prototype.mouseup = function(e) {

    a.prototype.mouseup.call(this, e),
    this.auxDrawing  &&  (this.makeAux(!0),
    this.finishDrag(this.aux),
    this.auxDrawing = !1,
    this.recyleAux(),
    this.shouldRelease  &&  this.view.toolManager.releaseTool(),
    this.restart(),
    this.view.mometoManager.checkPoint())
}
,
u.prototype.cleanup = function() {

    this.recyleAux(),
    this.view.canvas.draggable(!0)
}
,
Object.defineProperty(u.prototype, "clickShape", {

    get: function() {

        return new c.WinPolygon([s.default.segment(this.curPt, s.default.point(this.curPt.x + 1, this.curPt.y))])
    },
enumerable: !1,
configurable: !0
}),
u.prototype.makeAux = function(e) {

    var t,
    n = (e = void 0  ! ==   e  &&  e) ? 500 : .001;
    this.firstPt.distanceTo(this.curPt)[0] < n ? this.aux = this.clickShape : (t = s.default.segment(this.firstPt, this.curPt).middle(),
    e = Math.ceil(Math.abs(this.firstPt.x - this.curPt.x)),
    n = Math.ceil(Math.abs(this.firstPt.y - this.curPt.y)),
    this.aux = c.PolygonCreator.Ins.rectangleShape(t, e, n))
}
,
u.prototype.drawAux = function() {

    void 0   == =  this.vshapeOfAux  &&  (this.vshapeOfAux = l.Artisan.recycleShape(this.aux, this.view),
    this.view.activeLayer.add(this.vshapeOfAux)),
    this.vshapeOfAux.setAttr("data", {

        poly: this.aux,
        fcolor: this.fillColor,
        stroke: this.strokeColor,
        strokeWidth: this.strokeWidth,
        dashed: this.dashed
    }),
this.vshapeOfAux.moveToTop(),
this.view.refresh()
}
,
u.prototype.recyleAux = function() {

    this.vshapeOfAux  &&  (this.vshapeOfAux.hide(),
    this.vshapeOfAux = void 0,
    this.aux = new c.WinPolygon),
    this.view.refresh()
}
,
i = u;
function u(e, t) {

    return e = a.call(this, e, t)  ||  this,
    e.auxDrawing = !1,
    e.aux = new c.WinPolygon,
    t.canvas.draggable(!1),
    e
}
t.DragDrawTool = i
}
