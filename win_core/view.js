/**
 * Module: View
 * Original ID: 110
 * Exports: View
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.View = void 0;
var i = r(n(124))
,
o = r(n(55))
,
a = r(n(0))
,
s = n(126)
,
l = n(128)
,
h = n(7)
,
c = n(65)
,
u = n(5)
,
p = n(13)
,
d = n(508)
,
f = n(108)
,
g = n(2)
,
y = n(1)
,
m = n(8);
Object.defineProperty(v.prototype, "canvas", {

    get: function() {

        return this.stage
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "activeLayer", {

    get: function() {

        return this.layer
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "tmpLayer", {

    get: function() {

        return this.tLayer
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "isDragging", {

    get: function() {

        return o.default.isDragging()
    },
enumerable: !1,
configurable: !0
}),
v.prototype.serialize = function() {

    return this.shapeManager.serialize()
}
,
v.prototype.deserialize = function(e) {

    this.shapeManager.deserialize(e)
}
,
v.prototype.postDraw = function(e, t, n) {

    void 0   == =  n  &&  (n = !0),
    m.DimCraft.canDraw = !0,
    this.activeLayer.find((function(e) {

        return e instanceof o.default.Shape  &&  ((t = e).getAttr("data")  &&  t.getAttr("data").hasOwnProperty("segs")  &&  t.isVisible()  ||  (e = e).getAttr("robot")instanceof y.Hinge  ||  e.getAttr("robot")instanceof y.HingeOnCircle);
        var t
    }
)).forEach((function(r) {

    r.drawScene(e, t),
    n  &&  r.drawHit(e, t)
}
))
}
,
v.prototype.onPostDraw = function() {

    var e = this;
    this.layer.on(h.EventType.drawhit_webcc, (function(t) {

        e.layer.off(h.EventType.drawhit_webcc),
        e.postDraw(void 0, void 0)
    }
))
}
,
v.prototype.refresh = function() {

    m.DimCraft.canDraw = !1,
    this.onPostDraw(),
    this.stage.batchDraw()
}
,
v.prototype.destoryAll = function() {

    var e = this;
    this.tLayer.destroyChildren();
    var t = [];
    this.layer.children.forEach((function(n) {

        n  ! ==   e.dragRob.visualObj  &&  t.push(n)
    }
)),
t.forEach((function(e) {

    return e.destroy()
}
))
}
,
v.prototype.toScreen = function(e) {

    var t = this.stage.scaleX()
    ,
    n = t * e.x + this.stage.x();
    e = t * e.y + this.stage.y();
    return a.default.point(n, e)
}
,
v.prototype.centerShapes = function() {

    var e = document.getElementById(this.containerId);
    e  &&  (this.shapeManager.moveShapeToCenter(e),
    this.stage.batchDraw())
}
,
v.prototype.getCanvasScale = function(e, t, n, r) {

    return (r = void 0   == =  r ? 2e3 : r) / (n = void 0   == =  n ? 1e3 : n) < e / t ? e / r : t / n
}
,
Object.defineProperty(v.prototype, "enLangMode", {

    set: function(e) {

        var t = this;
        m.DrawParams.Ins.enLangMode  ! ==   e  &&  (m.DrawParams.Ins.langMode = e ? m.langMode.en_us : m.langMode.zh_cn,
        m.DrawParams.Ins.enLangMode = e,
        this.shapeManager.shapem.forEach((function(e) {

            e.topView.updatePoly(),
            e.topView.draw(t)
        }
)),
this.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "langMode", {

    set: function(e) {

        var t = this;
        m.DrawParams.Ins.langMode  ! ==   e  &&  (e   == =  m.langMode.en_us ? m.DrawParams.Ins.enLangMode = !0 : m.DrawParams.Ins.enLangMode = !1,
        m.DrawParams.Ins.langMode = e,
        this.shapeManager.shapem.forEach((function(e) {

            e.topView.updatePoly(),
            e.topView.draw(t)
        }
)),
this.refresh())
},
enumerable: !1,
configurable: !0
}),
v.prototype.lang = function(e) {

    return m.DrawParams.Ins.lang(e)
}
,
Object.defineProperty(v.prototype, "lenUnit", {

    get: function() {

        return m.DrawParams.Ins.unit
    },
set: function(e) {

    m.DrawParams.Ins.unit = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(v.prototype, "lenUnitDigits", {

    get: function() {

        return m.DrawParams.Ins.unitDigits
    },
set: function(e) {

    m.DrawParams.Ins.unitDigits = e
},
enumerable: !1,
configurable: !0
}),
n = v;
function v(e, t) {

    var n = this;
    void 0   == =  t  &&  (t = "webcc"),
    this.token = e,
    this.containerId = t,
    this.className = "wikywin-js",
    this.standardCanvas = [1e3,
        2e3,
        .29],
    l.Polyfill.initialize(),
    this.keys = new s.Tk(e),
    this.keys.v();
    var r = document.getElementById(this.containerId);
    if (!r)
    throw new Error("container not found");
    var a = r.clientWidth  ||  400;
    e = r.clientHeight  ||  400,
    r = this.standardCanvas[2] * this.getCanvasScale(a, e, this.standardCanvas[0], this.standardCanvas[1]);
    this.stage = new o.default.Stage({

        container: t,
        width: a,
        height: e,
        scale: {

            x: r,
            y: r
        },
    draggable: !0
}),
r = this.stage.getContent(),
r.className = this.className,
r.style.touchAction = "none",
window.addEventListener("resize", (function() {

    return n.centerShapes()
}
), !1),
this.layer = new o.default.CustomLayer,
this.tLayer = new o.default.CustomLayer,
this.stage.add(this.layer),
this.stage.add(this.tLayer),
this.params = new g.Param,
this.eventBus = new i.default,
this.toolManager = new u.ToolManager(this),
this.shapeManager = new p.ShapeManager(this),
this.mometoManager = new d.MometoManager(this),
this.dimManager = new f.IDimInfoManager(this),
this.dragRob = new c.DragRobot(this),
g.FillPattern.Instance.Prepare()
}
t.View = n
}
