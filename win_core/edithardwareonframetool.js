/**
 * Module: EditHardwareOnFrameTool
 * Original ID: 147
 * Exports: EditHardwareOnFrameTool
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
t.EditHardwareOnFrameTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(7),
c = n(5),
u = n(1),
p = n(13);
a = c.EditHardwareTool,
i(d, a),
d.prototype.allowEdgeChanging = function() {

    return this.sash.isStandalone  ||  this.sash instanceof u.SlideSash  ||  this.sash instanceof u.FoldSash  &&  this.hardware.hardwareShape   == =  u.HardwareShape.Lock
}
,
d.prototype.doTask = function(e) {

    var t,
    n,
    r,
    i;
    void 0  ! ==   this.hardware  &&  void 0  ! ==   this.hardware.edge  &&  (r = this.sash.polygon.edges,
    n = (t = this.allowEdgeChanging() ? l.Utils.indexOfClosestEdge(this.curPt, r) : void 0)  ! ==   this.hardware.edgeIndex,
    !(i = void 0   == =  t ? this.hardware.edge : r[t])  ||  (r = l.Utils.projectionOnEdge(this.curPt, i))  &&  (i = l.Utils.distanceFromEdgeStart(r, i) / i.length,
    this.hardware.move(i, t),
    e  ||  this.view.shapeManager.optimizeHandleDim(),
    n  &&  (this.hardware.dimToMid.offset = s.default.vector()),
    this.hardware.updatePoly(),
    this.hardware.draw(this.view),
    this.manager instanceof p.PushableHardwareManager  &&  (this.manager instanceof p.PushSashHardwareManager  &&  this.manager.slide  ! ==   p.OpenDirection.None  ||  this.manager.openDirection   == =  p.OpenDirection.None  ||  (this.manager.matchOpenDirection(),
    this.broadcastTopViewChange())),
    this.sash instanceof u.SlideSash  &&  !this.sash.host.locksSameHeight  ||  this.onHardwareEdited(i, t)))
}
,
d.prototype.onHardwareEdited = function(e, t) {

    var n = this;
    this.sash.topFrame.sashManager.allSashes.filter((function(e) {

        return e  ! ==   n.sash
    }
)).filter((function(e) {

    return e.polyId.equalTo(n.sash.polyId)
}
)).map((function(e) {

    return e.hardwareManager.hardwares
}
)).flat().filter((function(e) {

    return !e.hidden
}
)).filter((function(e) {

    return e.hardwareShape   == =  n.hardware.hardwareShape
}
)).forEach((function(e) {

    e.alignTo(n.hardware),
    e.updatePoly(),
    e.draw(n.view)
}
))
}
,
d.prototype.broadcastTopViewChange = function() {

    this.view.eventBus.emit({

        type: h.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: this.hardware.topFrame
        }
})
}
,
i = d;
function d(e, t) {

    return void 0   == =  e  &&  (e = c.ToolType.editHardwareOnFrame),
    e = a.call(this, e, t)  ||  this,
    e.view = t,
    e
}
t.EditHardwareOnFrameTool = i
}
