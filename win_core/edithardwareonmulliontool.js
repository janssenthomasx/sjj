/**
 * Module: EditHardwareOnMullionTool
 * Original ID: 148
 * Exports: EditHardwareOnMullionTool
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EditHardwareOnMullionTool = void 0;
var o,
a = n(2),
s = n(5);
o = n(5).EditHardwareTool,
i(l, o),
l.prototype.doTask = function() {

    var e,
    t;
    void 0  ! ==   this.hardware  &&  void 0  ! ==   this.hardware.edge  &&  (t = this.hardware.edge,
    (e = a.Utils.projectionOnEdge(this.curPt, t))  &&  (t = a.Utils.distanceFromEdgeStart(e, t) / t.length,
    this.hardware.move(t),
    this.hardware.updatePoly(),
    this.hardware.draw(this.view),
    this.onHardwareEdited(t)))
}
,
l.prototype.onHardwareEdited = function(e, t) {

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
)).forEach((function(t) {

    t.move(e, void 0, n.hardware),
    t.updatePoly(),
    t.draw(n.view)
}
))
}
,
i = l;
function l(e, t) {

    return void 0   == =  e  &&  (e = s.ToolType.editHardwareOnMullion),
    e = o.call(this, e, t)  ||  this,
    e.view = t,
    e
}
t.EditHardwareOnMullionTool = i
}
